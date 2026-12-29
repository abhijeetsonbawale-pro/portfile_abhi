
 // Print resume or save as PDF
function printResume() {
    window.print();
}

// Display profile photo
document.querySelectorAll(".photo img").forEach(function (image) {
    const placeholder = image.previousElementSibling;

    function showPhoto() {
        image.hidden = false;
        placeholder.hidden = true;
    }

    function showPlaceholder() {
        image.hidden = true;
        placeholder.hidden = false;
    }

    image.addEventListener("load", showPhoto);
    image.addEventListener("error", showPlaceholder);

    if (image.complete) {
        if (image.naturalWidth > 0) {
            showPhoto();
        } else {
            showPlaceholder();
        }
    }
});

// Dark mode
const themeButton = document.querySelector(".theme-toggle");

try {
    document.documentElement.classList.toggle(
        "dark",
        localStorage.getItem("portfolio-theme") === "dark"
    );
} catch (e) {}

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const dark = document.documentElement.classList.toggle("dark");

        themeButton.setAttribute("aria-pressed", String(dark));

        try {
            localStorage.setItem(
                "portfolio-theme",
                dark ? "dark" : "light"
            );
        } catch (e) {}
    });
}

// Persistent hamburger navigation menu
const menuButton = document.querySelector(".menu-toggle");
const siteMenu = document.getElementById("site-menu");

if (menuButton && siteMenu) {

    function setMenu(open) {
        siteMenu.hidden = !open;

        try {
            localStorage.setItem(
                "portfolio-menu-open",
                String(open)
            );
        } catch (e) {}

        menuButton.setAttribute("aria-expanded", String(open));

        menuButton.setAttribute(
            "aria-label",
            open ? "Close navigation menu" : "Open navigation menu"
        );
    }

    // Open or close menu when clicked
    menuButton.addEventListener("click", () => {
        setMenu(siteMenu.hidden);
    });

    // Close menu using Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !siteMenu.hidden) {
            setMenu(false);
            menuButton.focus();
        }
    });

    // Restore previous menu state
    let savedOpen = false;

    try {
        savedOpen =
            localStorage.getItem("portfolio-menu-open") === "true";
    } catch (e) {}

    if (new URLSearchParams(location.search).get("menu") === "open") {
        savedOpen = true;
    }

    setMenu(savedOpen);

    // Keep menu open while switching pages
    siteMenu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
            if (!siteMenu.hidden) {
                const url = new URL(a.href);
                url.searchParams.set("menu", "open");
                a.href = url.href;
            }
        });
    });
}
