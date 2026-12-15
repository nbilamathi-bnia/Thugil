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

    if (shouldAnimate !== "true") return;

    sessionStorage.removeItem(
        "thugil-page-transition"
    );

    const overlay = document.createElement("div");

    overlay.className =
        "page-transition-overlay page-entering";

    overlay.setAttribute("aria-hidden", "true");

    document.body.appendChild(overlay);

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

    if (document.readyState === "complete") {
        revealPage();
    } else {
        window.addEventListener(
            "load",
            revealPage,
            { once: true }
        );
    }

});

/* Restore the page when using browser Back */

window.addEventListener("pageshow", event => {

    if (event.persisted) {

        isNavigating = false;

        document.body.classList.remove("page-leaving");

        document.querySelectorAll(".page-transition-overlay")
            .forEach(overlay => overlay.remove());

    }

});
