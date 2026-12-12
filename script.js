
// ========================================
// REUSABLE TABS FUNCTION
// ========================================

function createTabs(containerId, tabs) {

    const container = document.getElementById(containerId);

    if (!container) {
        console.error(`Container "${containerId}" not found.`);
        return;
    }

    if (!Array.isArray(tabs)) {
        console.error("Invalid tabs data.");
        return;
    }

    // Create navigation
    const tabNavigation = document.createElement("div");
    tabNavigation.className = "tabs";
    tabNavigation.setAttribute("role", "tablist");

    // Create content wrapper
    const tabContentWrapper = document.createElement("div");

    // Generate tabs
    tabs.forEach((tab, index) => {

        const tabId = tab.id || `tab-${index + 1}`;
        const panelId = `${containerId}-${tabId}-panel`;

        // Create button
        const button = document.createElement("button");

        button.type = "button";
        button.className = "tab-button";
        button.textContent = tab.title;

        button.id = `${containerId}-${tabId}`;
        button.setAttribute("role", "tab");
        button.setAttribute("aria-controls", panelId);
        button.setAttribute("aria-selected", index === 0 ? "true" : "false");
        button.tabIndex = index === 0 ? 0 : -1;

        // Create content panel
        const content = document.createElement("div");

        content.className = "tab-content";
        content.id = panelId;
        content.setAttribute("role", "tabpanel");
        content.setAttribute("aria-labelledby", button.id);
        content.tabIndex = 0;

        if (index === 0) {
            button.classList.add("active");
            content.classList.add("active");
        }

        // Only use trusted HTML from your JSON file
        content.innerHTML = tab.content;

        // Handle tab click
        button.addEventListener("click", () => {

            // Deactivate all buttons
            tabNavigation.querySelectorAll(".tab-button")
                .forEach(btn => {
                    btn.classList.remove("active");
                    btn.setAttribute("aria-selected", "false");
                    btn.tabIndex = -1;
                });

            // Deactivate all panels
            tabContentWrapper.querySelectorAll(".tab-content")
                .forEach(panel => {
                    panel.classList.remove("active");
                });

            // Activate selected tab
            button.classList.add("active");
            button.setAttribute("aria-selected", "true");
            button.tabIndex = 0;

            content.classList.add("active");

        });

        // Add elements
        tabNavigation.appendChild(button);
        tabContentWrapper.appendChild(content);

    });

    // Render tabs
    container.replaceChildren(
        tabNavigation,
        tabContentWrapper
    );
}


// ========================================
// LOAD JSON DATA
// ========================================

async function loadTabs(containerId, jsonFile) {

    const container = document.getElementById(containerId);

    try {

        const response = await fetch(jsonFile);

        if (!response.ok) {
            throw new Error(
                `Unable to load ${jsonFile}: ${response.status}`
            );
        }

        const data = await response.json();

        if (!data || !Array.isArray(data.tabs)) {
            throw new Error("Invalid JSON structure.");
        }

        createTabs(containerId, data.tabs);

    } catch (error) {

        console.error("Error loading tabs:", error);

        if (container) {
            container.textContent =
                "Unable to load tabs. Please check tabs.json and your local server.";
        }

    }
}


// ========================================
// INITIALIZE PROJECT
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    loadTabs("myTabs", "tabs.json");

});
