chrome.runtime.onInstalled.addListener(() => {
  console.log("Vue 3 Sidebar extension installed!");
});

// Optional: open the sidebar when user clicks the icon
chrome.action.onClicked.addListener(async (tab) => {
  await chrome.sidePanel.open({ tabId: tab.id });
  await chrome.sidePanel.setOptions({
    tabId: tab.id,
    path: "index.html",
    enabled: true
  });
});
