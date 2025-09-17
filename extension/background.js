let linkedinActive = false;
let timeSpent = 0;
let timer = null;

function startTimer() {
  if (!timer) {
    timer = setInterval(() => {
      timeSpent += 1;
      chrome.storage.local.set({ timeSpent });
    }, 1000); // increment every second
  }
}

function stopTimer() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

// Detect tab switches to LinkedIn
chrome.tabs.onActivated.addListener(activeInfo => {
  chrome.tabs.get(activeInfo.tabId, tab => {
    if (tab && tab.url && tab.url.includes("linkedin.com")) {
      linkedinActive = true;
      startTimer();
    } else {
      linkedinActive = false;
      stopTimer();
    }
  });
});

// Detect if user changes URL
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.url) {
    if (changeInfo.url.includes("linkedin.com")) {
      linkedinActive = true;
      startTimer();
    } else {
      linkedinActive = false;
      stopTimer();
    }
  }
});

// Pause when browser window loses focus
chrome.windows.onFocusChanged.addListener(windowId => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    stopTimer();
  } else if (linkedinActive) {
    startTimer();
  }
});
