document.getElementById("blockBtn").addEventListener("click", () => {
    const site = document.getElementById("siteInput").value;
    
    // 1. Get current list
    chrome.storage.sync.get(['blockedSites'], function(result) {
        let blockedSites = result.blockedSites || [];
        
        // 2. Add new site
        blockedSites.push(site);
        
        // 3. Save back to storage
        chrome.storage.sync.set({ blockedSites: blockedSites }, function() {
            document.getElementById("status").innerText = "Blocked: " + site;
        });
    });
});