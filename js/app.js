

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // CYBERNAUT HUB - ELEMENTS
    // =================================

    const dashboard = document.getElementById("dashboard");
    const menuToggle = document.getElementById("menuToggle");
    const sidebarOverlay = document.getElementById("sidebarOverlay");

    const sidebarLinks = document.querySelectorAll(".sidebar nav a");
    const pageViews = document.querySelectorAll(".page-view");

    // =================================
    // SIDEBAR CONTROL
    // =================================

    function closeSidebar() {
        if (dashboard) {
            dashboard.classList.remove("sidebar-open");
        }
    }

    if (menuToggle && dashboard) {
        menuToggle.addEventListener("click", function () {
            dashboard.classList.toggle("sidebar-open");
        });
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener("click", closeSidebar);
    }

    // =================================
    // PAGE NAVIGATION
    // =================================

    const pageMap = {
        "#home": "dashboardPage",
        "#profile": "profilePage",
        "#projects": "projectsPage",
        "#programming": "programmingPage",
        "#learning": "learningPage"
    };

    sidebarLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

      
const target = this.getAttribute("href");

if (target === "#connect") {
    event.preventDefault();
    closeSidebar();

    const connectSection = document.getElementById("connect");

    if (connectSection) {
        connectSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    return;
}

const pageId = pageMap[target];

if (!pageId) return;


            const selectedPage = document.getElementById(pageId);

            if (!selectedPage) {
                console.warn("Page not found:", pageId);
                return;
            }

            event.preventDefault();

            pageViews.forEach(function (page) {
                page.classList.remove("active");
            });

            selectedPage.classList.add("active");

            closeSidebar();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });

    // =================================
    // LIVE TANZANIA CLOCK
    // =================================

    function updateDateTime() {

        const now = new Date();

        const clock = document.getElementById("liveClock");
        const date = document.getElementById("liveDate");

        if (clock) {
            clock.textContent = now.toLocaleTimeString("en-GB", {
                timeZone: "Africa/Dar_es_Salaam",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            });
        }

        if (date) {
            // UPDATE SYSTEM OVERVIEW LIVE CLOCK
const overviewCards = document.querySelectorAll(".overview-card");

overviewCards.forEach(function(card) {

    const label = card.querySelector("p");
    const clockDisplay = card.querySelector("h2");

    if (
        label &&
        clockDisplay &&
        label.textContent.trim().toUpperCase() === "LOCAL TIME"
    ) {
        clockDisplay.textContent = now.toLocaleTimeString("en-GB", {
            timeZone: "Africa/Dar_es_Salaam",
            hour12: false
        });
    }

});
            date.textContent = now.toLocaleDateString("en-GB", {
                timeZone: "Africa/Dar_es_Salaam",
                day: "2-digit",
                month: "short",
                year: "numeric"
            });
        }
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    // =================================
    // NOTIFICATION SYSTEM
    // =================================

    const notificationButton = document.querySelector(".notification-button");
    const notificationPanel = document.getElementById("notificationPanel");
    const markReadButton = document.getElementById("markRead");
    const notificationCount = document.querySelector(".notification-count");

    if (notificationButton && notificationPanel) {

        notificationButton.addEventListener("click", function (event) {
            event.stopPropagation();
            notificationPanel.classList.toggle("active");
        });

        notificationPanel.addEventListener("click", function (event) {
            event.stopPropagation();
        });

        document.addEventListener("click", function () {
            notificationPanel.classList.remove("active");
        });

    }

    if (markReadButton) {

        markReadButton.addEventListener("click", function () {

            document.querySelectorAll(".notification-dot").forEach(function (dot) {
                dot.style.display = "none";
            });

            if (notificationCount) {
                notificationCount.textContent = "00";
            }

            markReadButton.textContent = "ALL CAUGHT UP";

        });

    }

    // =================================
    // SYSTEM STATUS
    // =================================

    console.log("CYBERNAUT HUB ONLINE");
    console.log("LIVE CLOCK ACTIVE");
    console.log("PAGE NAVIGATION ACTIVE");
    console.log("NOTIFICATION SYSTEM ACTIVE");

});
