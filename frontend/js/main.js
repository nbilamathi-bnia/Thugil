"use strict";

document.addEventListener("DOMContentLoaded", () => {
    console.log("THUGIL - Global JavaScript loaded successfully.");
});

/* ========================================
   THUGIL - Page Transition Controller
======================================== */

let isNavigating = false;

function navigateWithTransition(url) {

    if (isNavigating) return;

    isNavigating = true;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        window.location.href = url;
        return;
    }

    const overlay = document.createElement("div");

    overlay.className = "page-transition-overlay";
    overlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(overlay);

    sessionStorage.setItem(
        "thugil-page-transition",
        "true"
    );

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            document.body.classList.add("page-leaving");

            setTimeout(() => {

                window.location.href = url;

            }, 850);

        });

    });

}

/* Smooth entrance into the next page */

document.addEventListener("DOMContentLoaded", () => {

    const shouldAnimate = sessionStorage.getItem(
    "thugil-page-transition"
);

const isMainPage =
    document.body.classList.contains("entrance-page");

const isPurchasePage =
    document.body.classList.contains("purchase-page");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {

    sessionStorage.removeItem(
        "thugil-page-transition"
    );

    document.getElementById("initial-page-overlay")
        ?.remove();

    return;

}

if (
    shouldAnimate !== "true" &&
    !isMainPage &&
    !isPurchasePage
) {
    return;
}

    const overlay =
    document.getElementById("initial-page-overlay")
    || document.createElement("div");

overlay.className =
    "page-transition-overlay page-entering";

overlay.setAttribute("aria-hidden", "true");

if (!overlay.isConnected) {

    document.body.appendChild(overlay);

}
    function revealPage() {

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                overlay.style.transition =
                    "opacity 1s ease-in-out";

                overlay.classList.remove("page-entering");

                setTimeout(() => {
                    overlay.remove();
                }, 1100);

            });

        });

    }

    /* Wait for the destination page to become ready */

const isEntrancePage =
    document.body.classList.contains("entrance-page");

let hasRevealed = false;
let readinessTimeout;

function revealWhenReady() {

    if (hasRevealed) return;

    hasRevealed = true;

    clearTimeout(readinessTimeout);

    window.removeEventListener(
        "thugil:entrance-ready",
        revealWhenReady
    );

    revealPage();

}

if (isEntrancePage) {

    if (window.thugilEntranceReady) {

        revealWhenReady();

    } else {

        window.addEventListener(
            "thugil:entrance-ready",
            revealWhenReady,
            { once: true }
        );

        /* Safety fallback */

        readinessTimeout = setTimeout(() => {

            console.warn(
                "THUGIL — Entrance readiness timeout."
            );

            revealWhenReady();

        }, 8000);

    }

} else {

    if (document.readyState === "complete") {

        revealWhenReady();

    } else {

        window.addEventListener(
            "load",
            revealWhenReady,
            { once: true }
        );

    }

}

});

/* ========================================
   Restore and replay cached page transitions
======================================== */

window.addEventListener("pageshow", event => {

    if (!event.persisted) return;

    /* Reset previous navigation state */

    isNavigating = false;

    document.body.classList.remove("page-leaving");

    document.querySelectorAll(".page-transition-overlay")
        .forEach(overlay => overlay.remove());

    /* Respect reduced-motion preferences */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    /* Create a fresh transition overlay */

    const overlay = document.createElement("div");

    overlay.className =
        "page-transition-overlay page-entering";

    overlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(overlay);

    /* Replay the entrance dissolve */

    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            overlay.style.transition =
                "opacity 1s ease-in-out";

            overlay.classList.remove("page-entering");

            setTimeout(() => {

                overlay.remove();

            }, 1100);

        });

    });

});
/* ========================================
   THUGIL - Purchasing Page Navigation
======================================== */

document.addEventListener("click", event => {

    const link = event.target.closest(
        ".catalogue-card, .purchase-page .site-header a"
    );

    if (!link || event.defaultPrevented) return;

    /* Preserve standard browser link behaviour */

    if (
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return;
    }

    /* Retrieve the destination */

    const destination = link.getAttribute("href");

    if (!destination || destination.startsWith("#")) {
        return;
    }

    /* Prevent immediate navigation */

    event.preventDefault();

    /* Reuse the existing cinematic transition */

    navigateWithTransition(destination);

});