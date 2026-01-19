// Ghost Job Filter - Content Script v2.0.0
(function() {
  'use strict';

  // Constants
  const SELECTORS = {
    jobCards: [
      '.job-card-container',
      '.jobs-search-results__list-item',
      'li[data-occludable-job-id]',
      '.scaffold-layout__list-item'
    ],
    title: [
      '.job-card-list__title',
      '.job-card-container__link',
      'a[href*="/jobs/view"]',
      'h3[class*="title"]'
    ],
    company: [
      '.job-card-container__company-name',
      'h4[class*="subtitle"]',
      '.artdeco-entity-lockup__subtitle'
    ],
    salary: [
      '.job-card-container__salary-info',
      '.job-search-card__salary-info',
      '.job-card-list__salary',
      '.salary-main-rail__data-value',
      '[class*="salary"]',
      '[class*="compensation"]'
    ],
    detailPanel: [
      '.jobs-details',
      '.jobs-unified-top-card',
      '.jobs-search__job-details',
      '[class*="jobs-unified-top-card"]'
    ],
    footer: [
      '.job-card-container__footer',
      '.job-card-container__metadata-wrapper',
      '.base-search-card__metadata'
    ]
  };

  const DEFAULT_SETTINGS = {
    filterNoSalary: true,
    filterOldJobs: true,
    filterReposted: true,
    filterExpMismatch: true,
    filterEasyApply: false,
    maxAgeDays: 30,
    displayMode: 'badge',
    extensionEnabled: true,
    highlightKeywords: false
  };

  // Use keywords from external file (keywords.js)
  const KEYWORDS = window.GHOST_KEYWORDS || {};

  // State
  let settings = { ...DEFAULT_SETTINGS };
  let seenJobs = {};
  let hiddenJobs = {};
  let stats = { totalScanned: 0, hiddenNoSalary: 0, hiddenOldJobs: 0, repostWarnings: 0, expMismatchFlags: 0, easyApplyFlags: 0, session: { scanned: 0, filtered: 0 } };
  let processTimeout = null;
  let statsTimer = null;
  let lastHighlightedJobId = null;

  // Utility Functions
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const findFirst = (selectors, ctx = document) => {
    for (const sel of selectors) {
      const el = $(sel, ctx);
      if (el) return el;
    }
    return null;
  };

  const hash = (str) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) - h) + str.charCodeAt(i);
      h = h & h;
    }
    return Math.abs(h).toString(36);
  };

  const getFingerprint = (company, title) => {
    const normalized = title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
    return hash(`${company.toLowerCase()}-${normalized}`);
  };

  const parseDays = (text) => {
    if (!text) return null;
    const t = text.toLowerCase();
    const match = t.match(/(\d+)\s*(hour|day|week|month)/);
    if (!match) return null;
    const n = parseInt(match[1]);
    const unit = match[2];
    if (unit.startsWith('hour')) return 0;
    if (unit.startsWith('day')) return n;
    if (unit.startsWith('week')) return n * 7;
    if (unit.startsWith('month')) return n * 30;
    return null;
  };

  const getJobId = (card) => {
    const id = card.getAttribute('data-job-id') || card.getAttribute('data-occludable-job-id');
    if (id) return id;
    const parent = card.closest('[data-occludable-job-id],[data-job-id]');
    if (parent) return parent.getAttribute('data-occludable-job-id') || parent.getAttribute('data-job-id');
    const link = $('a[href*="/jobs/view"]', card);
    const match = link?.href?.match(/\/jobs\/view\/(\d+)/);
    return match ? match[1] : null;
  };

  const getCurrentJobId = () => new URLSearchParams(window.location.search).get('currentJobId');

  const hideCard = (card) => {
    card.classList.add('ghost-hidden');
    card.style.display = 'none';
    const parent = card.parentElement;
    if (parent?.tagName === 'LI') parent.style.display = 'none';
  };

  // Storage Functions
  const isContextValid = () => {
    try {
      return chrome.runtime?.id != null;
    } catch {
      return false;
    }
  };

  const safeStorageSet = (data) => {
    if (!isContextValid()) return;
    try {
      chrome.storage.local.set(data);
    } catch (e) {
      console.warn('Ghost Job Filter: Storage unavailable');
    }
  };

  const loadStorage = () => {
    if (!isContextValid()) return;
    try {
      chrome.storage.local.get(['settings', 'seenJobs', 'hiddenJobs', 'stats'], (result) => {
        if (chrome.runtime.lastError) return;
        // Merge with defaults to handle missing keys from older versions
        settings = { ...DEFAULT_SETTINGS, ...(result.settings || {}) };
        seenJobs = result.seenJobs || {};
        hiddenJobs = result.hiddenJobs || {};
        stats = result.stats || stats;
        if (settings.extensionEnabled !== false) processJobs();
      });
    } catch (e) {
      console.warn('Ghost Job Filter: Could not load storage');
    }
  };

  const saveStats = () => {
    if (statsTimer) return;
    statsTimer = setTimeout(() => {
      safeStorageSet({ stats });
      statsTimer = null;
    }, 500);
  };

  const updateStats = (type) => {
    stats.totalScanned++;
    stats.session.scanned++;
    if (type) {
      stats.session.filtered++;
      const map = { noSalary: 'hiddenNoSalary', oldJob: 'hiddenOldJobs', repost: 'repostWarnings', mismatch: 'expMismatchFlags', easyApply: 'easyApplyFlags' };
      if (map[type]) stats[map[type]] = (stats[map[type]] || 0) + 1;
    }
    saveStats();
  };

  // Filter Functions
  const checkNoSalary = (card) => {
    if (!settings.filterNoSalary) return null;

    // Check for salary elements
    const hasSalaryElement = SELECTORS.salary.some(sel => $(sel, card));
    if (hasSalaryElement) return null;

    // Check card text for salary patterns
    const text = card.textContent || '';
    const salaryPatterns = [
      /\$[\d,]+(?:\.\d+)?(?:K|k)?(?:\s*[-–]\s*\$?[\d,]+(?:\.\d+)?(?:K|k)?)?(?:\s*\/\s*(?:yr|year|hr|hour|mo|month))?/i,
      /[\d,]+(?:\.\d+)?(?:K|k)\s*[-–]\s*[\d,]+(?:\.\d+)?(?:K|k)(?:\s*\/\s*(?:yr|year))?/i,
      /(?:salary|pay|compensation)[\s:]+\$?[\d,]+/i,
      /\$\d+\.?\d*[Kk]?\s*\/\s*(?:yr|hr)/i
    ];

    for (const pattern of salaryPatterns) {
      if (pattern.test(text)) return null;
    }

    return { type: 'noSalary', message: '💰 No salary listed' };
  };

  const checkAge = (card) => {
    if (!settings.filterOldJobs) return null;
    const text = card.textContent || '';
    const match = text.match(/(?:posted|reposted)\s+(\d+\s*(?:hours?|days?|weeks?|months?)\s*ago)/i);
    if (!match) return null;
    const days = parseDays(match[1]);
    if (days !== null && days > settings.maxAgeDays) {
      return { type: 'oldJob', message: `📅 Posted ${days} days ago` };
    }
    return null;
  };

  const checkEasyApply = (card) => {
    if (!settings.filterEasyApply) return null;
    const text = (card.textContent || '').toLowerCase();
    // Check for various Easy Apply patterns
    if (text.includes('easy apply') || text.includes('easyapply')) {
      return { type: 'easyApply', message: '⚡ Easy Apply' };
    }
    return null;
  };

  const checkExpMismatch = (card, title) => {
    if (!settings.filterExpMismatch) return null;

    const titleLower = title.toLowerCase();
    const cardText = (card.textContent || '').toLowerCase();

    // Determine job level from title
    const levels = {
      intern: { max: 0, label: 'Intern' },
      entry: { max: 2, label: 'Entry-level' },
      junior: { max: 2, label: 'Junior' },
      associate: { max: 3, label: 'Associate' },
      mid: { max: 5, label: 'Mid-level' },
      senior: { max: null, min: 4, label: 'Senior' },
      lead: { max: null, min: 5, label: 'Lead' },
      principal: { max: null, min: 7, label: 'Principal' },
      staff: { max: null, min: 6, label: 'Staff' },
      director: { max: null, min: 8, label: 'Director' }
    };

    let detectedLevel = null;

    // Check title for level indicators
    if (/\bintern(ship)?\b/.test(titleLower)) {
      detectedLevel = levels.intern;
    } else if (/\b(entry[- ]?level|new\s+grad|graduate|fresh(er)?)\b/.test(titleLower)) {
      detectedLevel = levels.entry;
    } else if (/\bjr\.?\b|\bjunior\b/.test(titleLower)) {
      detectedLevel = levels.junior;
    } else if (/\bassociate\b/.test(titleLower) && !/\bsenior\b/.test(titleLower)) {
      detectedLevel = levels.associate;
    } else if (/\b(senior|sr\.?)\b/.test(titleLower)) {
      detectedLevel = levels.senior;
    } else if (/\blead\b/.test(titleLower) && !/\bleads?\s+to\b/.test(titleLower)) {
      detectedLevel = levels.lead;
    } else if (/\bprincipal\b/.test(titleLower)) {
      detectedLevel = levels.principal;
    } else if (/\bstaff\b/.test(titleLower)) {
      detectedLevel = levels.staff;
    } else if (/\b(director|head\s+of|vp|vice\s+president)\b/.test(titleLower)) {
      detectedLevel = levels.director;
    }

    if (!detectedLevel) return null;

    // Extract years of experience from card text
    const expPatterns = [
      /(\d+)\+?\s*(?:years?|yrs?)(?:\s+of)?\s+(?:experience|exp)/i,
      /(?:minimum|min|at\s+least)\s*(\d+)\s*(?:years?|yrs?)/i,
      /(\d+)\s*-\s*(\d+)\s*(?:years?|yrs?)(?:\s+(?:of\s+)?(?:experience|exp))?/i,
      /(?:experience|exp)[:\s]+(\d+)\+?\s*(?:years?|yrs?)/i
    ];

    let requiredYears = null;

    for (const pattern of expPatterns) {
      const match = cardText.match(pattern);
      if (match) {
        // For range pattern, use the lower bound
        requiredYears = parseInt(match[1]);
        break;
      }
    }

    // Also check detail panel for current job
    const jobId = getJobId(card);
    const currentId = getCurrentJobId();
    if (!requiredYears && jobId && currentId && jobId === currentId) {
      const panel = findFirst(SELECTORS.detailPanel);
      if (panel) {
        const panelText = (panel.textContent || '').toLowerCase();
        for (const pattern of expPatterns) {
          const match = panelText.match(pattern);
          if (match) {
            requiredYears = parseInt(match[1]);
            break;
          }
        }
      }
    }

    if (requiredYears === null) return null;

    // Check for mismatch
    let mismatch = false;
    let reason = '';

    if (detectedLevel.max !== null && requiredYears > detectedLevel.max) {
      mismatch = true;
      reason = `${detectedLevel.label} requiring ${requiredYears}+ yrs`;
    } else if (detectedLevel.min !== null && requiredYears < detectedLevel.min - 2) {
      mismatch = true;
      reason = `${detectedLevel.label} with only ${requiredYears} yrs required`;
    }

    if (mismatch) {
      return { type: 'mismatch', message: `⚠️ ${reason}` };
    }

    return null;
  };

  const checkRepost = (card, title, company) => {
    if (!settings.filterReposted) return null;

    // Check card text for repost
    const cardText = card.textContent || '';
    const repostMatch = cardText.match(/\bre-?posted\s*(\d*\s*(?:hours?|days?|weeks?|months?)?\s*(?:ago)?)?/i);
    if (repostMatch) {
      const time = repostMatch[1]?.trim();
      return { type: 'repost', message: `🔄 Reposted${time ? ' ' + time : ''}` };
    }

    // Check detail panel for current job
    const jobId = getJobId(card);
    const currentId = getCurrentJobId();
    if (jobId && currentId && jobId === currentId) {
      const panel = findFirst(SELECTORS.detailPanel);
      if (panel) {
        const panelText = panel.textContent || '';
        const panelMatch = panelText.match(/\bre-?posted\s*(\d*\s*(?:hours?|days?|weeks?|months?)?\s*(?:ago)?)?/i);
        if (panelMatch) {
          const time = panelMatch[1]?.trim();
          return { type: 'repost', message: `🔄 Reposted${time ? ' ' + time : ''}` };
        }
      }
    }

    // Fingerprint tracking
    const fp = getFingerprint(company, title);
    const now = new Date().toISOString();
    if (seenJobs[fp]) {
      const job = seenJobs[fp];
      job.timesSeen++;
      job.lastSeen = now;
      const daysDiff = (Date.now() - new Date(job.firstSeen).getTime()) / 86400000;
      if (job.timesSeen >= 2 && daysDiff >= 7) {
        safeStorageSet({ seenJobs });
        return { type: 'repost', message: `🔄 Seen ${job.timesSeen}x in ${Math.round(daysDiff)}d` };
      }
    } else {
      seenJobs[fp] = { title, company, firstSeen: now, lastSeen: now, timesSeen: 1 };
    }
    safeStorageSet({ seenJobs });
    return null;
  };

  // Keyword Highlighting
  const removeKeywordHighlights = () => {
    $$('.ghost-keyword').forEach(mark => {
      const text = document.createTextNode(mark.textContent);
      mark.parentNode.replaceChild(text, mark);
    });
    $$('[data-ghost-keywords-processed]').forEach(el => {
      delete el.dataset.ghostKeywordsProcessed;
    });
  };

  const highlightKeywordsInPanel = () => {
    if (!settings.highlightKeywords || !settings.extensionEnabled) return;

    const currentJobId = getCurrentJobId();

    // Check if job changed - if so, clear old highlights
    if (currentJobId && currentJobId !== lastHighlightedJobId) {
      removeKeywordHighlights();
      lastHighlightedJobId = currentJobId;
    }

    const panel = findFirst(SELECTORS.detailPanel);
    if (!panel) return;

    // Find the job description container
    const descriptionSelectors = [
      '.jobs-description__content',
      '.jobs-description',
      '.jobs-box__html-content',
      '[class*="description"]'
    ];

    let descContainer = null;
    for (const sel of descriptionSelectors) {
      descContainer = $(sel, panel);
      if (descContainer) break;
    }
    if (!descContainer) descContainer = panel;

    // Don't reprocess same content
    if (descContainer.dataset.ghostKeywordsProcessed === currentJobId) return;
    descContainer.dataset.ghostKeywordsProcessed = currentJobId || 'true';

    // Categories to highlight (exclude noSponsorship - handled separately with warning style)
    const highlightCategories = ['technical', 'data', 'business', 'pharma', 'science', 'requirements', 'softSkills', 'benefits'];

    // Build combined regex for each category
    const highlightText = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (!text.trim()) return;

        let html = text;
        let hasMatch = false;

        // First, highlight NO SPONSORSHIP warnings (bold yellow)
        if (KEYWORDS.noSponsorship && KEYWORDS.noSponsorship.length > 0) {
          const noSponsorPattern = new RegExp(`(${KEYWORDS.noSponsorship.join('|')})`, 'gi');
          if (noSponsorPattern.test(html)) {
            hasMatch = true;
            html = html.replace(noSponsorPattern, `<mark class="ghost-keyword ghost-keyword-noSponsorship">$1</mark>`);
          }
        }

        // Process each regular category
        for (const category of highlightCategories) {
          const keywords = KEYWORDS[category];
          if (!keywords || keywords.length === 0) continue;
          const pattern = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
          if (pattern.test(html)) {
            hasMatch = true;
            html = html.replace(pattern, `<mark class="ghost-keyword ghost-keyword-${category}">$1</mark>`);
          }
        }

        if (hasMatch) {
          const span = document.createElement('span');
          span.innerHTML = html;
          node.parentNode.replaceChild(span, node);
        }
      } else if (node.nodeType === Node.ELEMENT_NODE && !['SCRIPT', 'STYLE', 'MARK'].includes(node.tagName)) {
        // Process child nodes (create array to avoid live collection issues)
        Array.from(node.childNodes).forEach(highlightText);
      }
    };

    highlightText(descContainer);
  };

  // Badge Injection
  const injectBadge = (card, flags) => {
    if ($('.ghost-job-badges', card)) return;
    const container = document.createElement('div');
    container.className = 'ghost-job-badges';
    flags.forEach(f => {
      const badge = document.createElement('span');
      badge.className = `ghost-badge ghost-badge-${f.type}`;
      badge.textContent = f.message;
      container.appendChild(badge);
    });
    const footer = findFirst(SELECTORS.footer, card);
    (footer || card).appendChild(container);
  };

  // Job Processing
  const findJobCards = () => {
    for (const sel of SELECTORS.jobCards) {
      const cards = $$(sel);
      if (cards.length > 0) return cards.filter(c => !c.dataset.ghostProcessed);
    }
    return [];
  };

  const processJob = (card) => {
    if (!settings.extensionEnabled) return false;
    if (card.dataset.ghostProcessed === 'true') return false;
    card.dataset.ghostProcessed = 'true';

    const titleEl = findFirst(SELECTORS.title, card);
    const companyEl = findFirst(SELECTORS.company, card);
    if (!titleEl || !companyEl) return false;

    const title = titleEl.textContent?.trim();
    const company = companyEl.textContent?.trim();
    if (!title || !company) return false;

    const fp = getFingerprint(company, title);

    // Check if already hidden
    if (hiddenJobs[fp] && settings.displayMode === 'hide') {
      hideCard(card);
      return true;
    }

    // Run all filters
    const flags = [
      checkNoSalary(card),
      checkAge(card),
      checkRepost(card, title, company),
      checkExpMismatch(card, title),
      checkEasyApply(card)
    ].filter(Boolean);

    if (flags.length > 0) {
      updateStats(flags[0].type);
      if (settings.displayMode === 'hide') {
        hiddenJobs[fp] = { title, company, reason: flags[0].type, hiddenAt: Date.now() };
        safeStorageSet({ hiddenJobs });
        hideCard(card);
        return true;
      } else {
        card.classList.add('ghost-dimmed');
        injectBadge(card, flags);
      }
    } else {
      updateStats(null);
    }
    return false;
  };

  const processJobs = () => {
    if (processTimeout || document.readyState !== 'complete') return;
    processTimeout = setTimeout(() => {
      const cards = findJobCards();
      cards.forEach(card => {
        try {
          if (processJob(card) && settings.displayMode === 'hide') {
            hideCard(card);
          }
        } catch (e) {
          console.warn('Ghost Job Filter: Error processing job', e);
        }
      });
      processTimeout = null;
    }, 50);
  };

  // Detail Panel Repost Check
  const checkDetailPanelRepost = () => {
    if (!settings.filterReposted || !settings.extensionEnabled) return;

    const panel = findFirst(SELECTORS.detailPanel);
    if (!panel) return;

    const text = panel.textContent || '';
    if (!text.toLowerCase().includes('reposted')) return;

    const currentId = getCurrentJobId();
    if (!currentId) return;

    const card = $(`li[data-occludable-job-id="${currentId}"]`) ||
                 $(`[data-job-id="${currentId}"]`);
    if (!card || $('.ghost-badge-repost', card)) return;

    const match = text.match(/\bre-?posted\s*(\d*\s*(?:hours?|days?|weeks?|months?)?\s*(?:ago)?)?/i);
    if (match) {
      const time = match[1]?.trim();
      const flag = { type: 'repost', message: `🔄 Reposted${time ? ' ' + time : ''}` };

      if (settings.displayMode === 'hide') {
        hideCard(card);
      } else {
        injectBadge(card, [flag]);
      }
      updateStats('repost');
    }
  };

  // Observer
  const initObserver = () => {
    let timeout = null;
    const observer = new MutationObserver(() => {
      if (!settings.extensionEnabled) return;
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(processJobs, 500);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  };

  // Toast Notification
  const showActivationToast = () => {
    if ($('.ghost-toast')) return; // Already showing

    const toast = document.createElement('div');
    toast.className = 'ghost-toast';
    toast.innerHTML = `
      <div class="ghost-toast-content">
        <span class="ghost-toast-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2C7.58 2 4 5.58 4 10v11c0 .55.45 1 1 1 .28 0 .53-.11.71-.29L7.41 20l1.88 1.71c.39.35.99.35 1.38 0L12 20.5l1.33 1.21c.39.35.99.35 1.38 0L16.59 20l1.7 1.71c.18.18.43.29.71.29.55 0 1-.45 1-1V10c0-4.42-3.58-8-8-8z"/>
            <circle cx="9" cy="10" r="1.5" fill="currentColor"/>
            <circle cx="15" cy="10" r="1.5" fill="currentColor"/>
          </svg>
        </span>
        <div class="ghost-toast-text">
          <strong>Ghost Job Filter Active</strong>
          <span>Scanning for ghost jobs...</span>
        </div>
      </div>
    `;
    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.add('ghost-toast-visible');
    });

    // Remove after 3 seconds
    setTimeout(() => {
      toast.classList.remove('ghost-toast-visible');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  // Initialization
  const init = () => {
    console.log('👻 Ghost Job Filter v2.3.0');
    loadStorage();
    showActivationToast();

    if (document.readyState === 'complete') {
      initObserver();
      setTimeout(processJobs, 300);
    } else {
      window.addEventListener('load', () => {
        initObserver();
        setTimeout(processJobs, 300);
      });
    }

    // Periodic checks
    setInterval(() => {
      if (settings.extensionEnabled && isContextValid()) {
        processJobs();
        checkDetailPanelRepost();
        highlightKeywordsInPanel();
      }
    }, 2000);

    // Click handler for detail panel updates
    document.addEventListener('click', (e) => {
      if (e.target.closest(SELECTORS.jobCards.join(','))) {
        setTimeout(() => {
          checkDetailPanelRepost();
          highlightKeywordsInPanel();
        }, 1000);
      }
    });

    // Settings change listener
    if (isContextValid()) {
      try {
        chrome.storage.onChanged.addListener((changes) => {
          if (!isContextValid()) return;
          if (changes.settings) {
            const oldMode = settings.displayMode;
            const oldHighlight = settings.highlightKeywords;
            // Merge with defaults to handle missing keys
            settings = { ...DEFAULT_SETTINGS, ...(changes.settings.newValue || {}) };
            if (oldMode !== settings.displayMode) {
              $$('[data-ghost-processed]').forEach(card => {
                card.dataset.ghostProcessed = '';
                card.classList.remove('ghost-hidden', 'ghost-dimmed');
                card.style.display = '';
                $('.ghost-job-badges', card)?.remove();
              });
            }
            // Handle keyword highlight toggle
            if (oldHighlight !== settings.highlightKeywords) {
              if (settings.highlightKeywords) {
                highlightKeywordsInPanel();
              } else {
                removeKeywordHighlights();
              }
            }
            processJobs();
          }
          if (changes.seenJobs) seenJobs = changes.seenJobs.newValue || {};
          if (changes.hiddenJobs) hiddenJobs = changes.hiddenJobs.newValue || {};
        });
      } catch (e) {
        console.warn('Ghost Job Filter: Could not setup storage listener');
      }
    }
  };

  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
