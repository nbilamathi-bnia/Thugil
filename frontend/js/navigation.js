"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       1. SELECT NAVIGATION ELEMENTS
    ======================================== */

    const header = document.getElementById("site-header");

    if (!header) return;

    const navigationLinks = header.querySelectorAll(
        'a[href^="#"]'
    );

    /* ========================================
       2. ACCESSIBILITY CHECK
    ======================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ========================================
       3. SMOOTH ANCHOR NAVIGATION
    ======================================== */

    navigationLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            const target = targetId === "#"
                ? 0
                : document.getElementById(targetId.slice(1));

            if (target === null) return;

            event.preventDefault();

            const headerOffset =
                header.getBoundingClientRect().bottom + 25;

            /* Reduced-motion fallback */

            if (reducedMotion) {

                window.scrollTo({
                    top: target === 0
                        ? 0
                        : target.getBoundingClientRect().top
                            + window.scrollY
                            - headerOffset,

                    behavior: "instant"
                });

                return;

            }

            /* Lenis smooth scrolling */

            if (window.thugilScroll) {

                window.thugilScroll.scrollTo(target, {

                    offset: target === 0
                        ? 0
                        : -headerOffset,

                    duration: 2,

                    easing: t =>
                        t < 0.5
                            ? 4 * t * t * t
                            : 1 - Math.pow(-2 * t + 2, 3) / 2

                });

            } else {

                /* Native scrolling fallback */

                window.scrollTo({

                    top: target === 0
                        ? 0
                        : target.getBoundingClientRect().top
                            + window.scrollY
                            - headerOffset,

                    behavior: "smooth"

                });

            }

        });

    });

    console.log(
        "THUGIL — Smooth navigation initialized."
    );

});