chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // Only run if the URL actually changed/loaded
    if (changeInfo.status === 'complete' && tab.url) {
        
        // 1. Get the list of blocked sites from storage
        chrome.storage.sync.get(['blockedSites'], function(result) {
            let blockedSites = result.blockedSites || [];
            
            // 2. Check if current URL contains any blocked word
            for (let site of blockedSites) {
                if (tab.url.includes(site)) {
                    // 3. Redirect to our local blocked.html page
                    chrome.tabs.update(tabId, { url: "blocked.html" });
                }
            }
        });
    }
});