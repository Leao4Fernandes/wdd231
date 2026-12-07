
/* ========================================
   1. FOOTER DATES
======================================== */

const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    const modifiedDate = new Date(document.lastModified);

    lastModified.textContent = `Last Modified: ${new Intl.DateTimeFormat(
        "en-GB",
        {
            dateStyle: "medium",
            timeStyle: "short"
        }
    ).format(modifiedDate)}`;
}

/* ========================================
   2. MOBILE NAVIGATION
======================================== */

const navButton = document.querySelector("#ham-btn");
const navBar = document.querySelector("#nav-bar");

if (navButton && navBar) {
    navButton.addEventListener("click", () => {
        const isOpen = navBar.classList.toggle("show");

        navButton.classList.toggle("show", isOpen);
        navButton.setAttribute("aria-expanded", String(isOpen));
    });
}