chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
    if (req.action === "getSelectedText") {
      const selection = window.getSelection().toString();
      sendResponse({ text: selection });
    }
  });
  