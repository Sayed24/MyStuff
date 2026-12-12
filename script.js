// Reusable Tabs Function
function createTabs(containerId, tabs) {

    const container = document.getElementById(containerId);

    if (!container) {
        console.error(`Container "${containerId}" not found.`);
        return;
    }

    // Create navigation
    const tabNavigation = document.createElement("div");
    tabNavigation.className = "tabs";

    // Create content wrapper
    const tabContentWrapper = document.createElement("div");

    tabs.forEach((tab, index) => {

        // Create button
        const button = document.createElement("button");

        button.className = `tab-button ${index === 0 ? "active" : ""}`;
        button.textContent = tab.title;
        button.type = "button";

        // Create content
        const content = document.createElement("div");

        content.className = `tab-content ${index === 0 ? "active" : ""}`;
        content.innerHTML = tab.content;

        // Click event
        button.addEventListener("click", () => {

            // Remove active classes
            tabNavigation.querySelectorAll(".tab-button")
                .forEach(btn => btn.classList.remove("active"));

            tabContentWrapper.querySelectorAll(".tab-content")
                .forEach(panel => panel.classList.remove("active"));

            // Activate selected tab
            button.classList.add("active");
            content.classList.add("active");

        });

        // Append elements
        tabNavigation.appendChild(button);
        tabContentWrapper.appendChild(content);

    });

    // Add to container
    container.replaceChildren(tabNavigation, tabContentWrapper);
}


// ==================================
// INITIALIZE YOUR TABS HERE
// ==================================

const myTabData = [
    {
        title: "Home",
        content: `
            <h3>Home Tab</h3>
            <p>Welcome to the home page!</p>
        `
    },
    {
        title: "About",
        content: `
            <h3>About Tab</h3>
            <p>This is the about section.</p>
        `
    },
    {
        title: "Services",
        content: `
            <h3>Services Tab</h3>
            <p>Here are our services.</p>
        `
    },
    {
        title: "Contact",
        content: `
            <h3>Contact Tab</h3>
            <p>Get in touch with us.</p>
        `
    },
    {
        title: "Test",
        content: `
            <h3>Test Tab</h3>
            <p>This is just for test purpose.</p>
        `
    }
];

// Initialize component
createTabs("myTabs", myTabData);
