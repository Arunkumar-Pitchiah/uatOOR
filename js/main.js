// Dynamic Active Navigation Link Highlighter

document.addEventListener("DOMContentLoaded", () => {

    // Get current page filename
    const currentPath = window.location.pathname.split("/").pop();

    // Navigation ID mapping
    const pageMap = {
        "": "nav-home",
        "index.html": "nav-home",
        "about.html": "nav-about",
        "shopping.html": "nav-shopping",
        "dining.html": "nav-dining",
        "entertainment.html": "nav-entertainment",
        "electronics-ev.html": "nav-tech",
        "events-hall.html": "nav-events",
        "partner.html": "nav-partner",
        "contact.html": "nav-contact"
    };

    // Find active nav item
    const activeId = pageMap[currentPath];

    if (activeId) {
        const activeLink = document.getElementById(activeId);

        if (activeLink) {
            activeLink.classList.add("active");
        }
    }
});