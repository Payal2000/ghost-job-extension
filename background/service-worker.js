// Ghost Job Filter - Service Worker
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

const DEFAULT_STATS = {
  totalScanned: 0,
  hiddenNoSalary: 0,
  hiddenOldJobs: 0,
  repostWarnings: 0,
  expMismatchFlags: 0,
  easyApplyFlags: 0,
  session: { scanned: 0, filtered: 0, startTime: Date.now() }
};

const initStorage = () => {
  chrome.storage.local.get(['settings', 'stats'], (result) => {
    if (!result.settings) chrome.storage.local.set({ settings: DEFAULT_SETTINGS });
    if (!result.stats) chrome.storage.local.set({ stats: DEFAULT_STATS });
  });
};

const cleanupOldJobs = () => {
  const NINETY_DAYS = 90 * 24 * 60 * 60 * 1000;
  chrome.storage.local.get(['seenJobs', 'hiddenJobs'], (result) => {
    const now = Date.now();

    if (result.seenJobs) {
      const seenJobs = Object.fromEntries(
        Object.entries(result.seenJobs).filter(([, job]) =>
          job?.lastSeen && (now - new Date(job.lastSeen).getTime()) < NINETY_DAYS
        )
      );
      chrome.storage.local.set({ seenJobs });
    }

    if (result.hiddenJobs) {
      const hiddenJobs = Object.fromEntries(
        Object.entries(result.hiddenJobs).filter(([, job]) =>
          job?.hiddenAt && (now - job.hiddenAt) < NINETY_DAYS
        )
      );
      chrome.storage.local.set({ hiddenJobs });
    }
  });
};

chrome.runtime.onInstalled.addListener(() => {
  initStorage();
  cleanupOldJobs();
});

chrome.runtime.onStartup.addListener(cleanupOldJobs);
