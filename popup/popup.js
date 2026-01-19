// Ghost Job Filter - Popup
const $ = (id) => document.getElementById(id);
const CHECKBOXES = ['extensionEnabled', 'filterNoSalary', 'filterOldJobs', 'filterReposted', 'filterExpMismatch', 'filterEasyApply', 'highlightKeywords'];
const DEFAULT_OFF = ['filterEasyApply', 'highlightKeywords'];

const loadSettings = () => {
  chrome.storage.local.get(['settings'], ({ settings: s = {} }) => {
    CHECKBOXES.forEach(id => $(id).checked = DEFAULT_OFF.includes(id) ? s[id] === true : s[id] !== false);
    $('maxAgeDays').value = s.maxAgeDays || 30;
    document.querySelector(`input[name="displayMode"][value="${s.displayMode || 'badge'}"]`).checked = true;
  });
};

const saveSettings = () => {
  const settings = { maxAgeDays: parseInt($('maxAgeDays').value), displayMode: document.querySelector('input[name="displayMode"]:checked').value };
  CHECKBOXES.forEach(id => settings[id] = $(id).checked);
  chrome.storage.local.set({ settings });
};

const updateStats = () => {
  chrome.storage.local.get(['stats'], ({ stats: s = {} }) => {
    const session = s.session || {};
    $('sessionScanned').textContent = session.scanned || 0;
    $('sessionFiltered').textContent = session.filtered || 0;
    $('statNoSalary').textContent = s.hiddenNoSalary || 0;
    $('statOldJobs').textContent = s.hiddenOldJobs || 0;
    $('statRepost').textContent = s.repostWarnings || 0;
    $('statMismatch').textContent = s.expMismatchFlags || 0;
    $('statEasyApply').textContent = s.easyApplyFlags || 0;
    $('totalScanned').textContent = s.totalScanned || 0;
    $('totalFiltered').textContent = (s.hiddenNoSalary || 0) + (s.hiddenOldJobs || 0) + (s.repostWarnings || 0) + (s.expMismatchFlags || 0) + (s.easyApplyFlags || 0);
  });
};

const clearHistory = () => {
  if (!confirm('Clear all history and statistics?')) return;
  chrome.storage.local.set({
    seenJobs: {}, hiddenJobs: {},
    stats: { totalScanned: 0, hiddenNoSalary: 0, hiddenOldJobs: 0, repostWarnings: 0, expMismatchFlags: 0, easyApplyFlags: 0, session: { scanned: 0, filtered: 0 } }
  });
  updateStats();
};

// Events
CHECKBOXES.forEach(id => $(id).addEventListener('change', saveSettings));
$('maxAgeDays').addEventListener('change', saveSettings);
document.querySelectorAll('input[name="displayMode"]').forEach(r => r.addEventListener('change', saveSettings));
$('clearHistory').addEventListener('click', clearHistory);

loadSettings();
updateStats();
setInterval(updateStats, 2000);
