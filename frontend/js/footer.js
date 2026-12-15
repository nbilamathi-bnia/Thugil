
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const closingStatement =
        document.getElementById("closing-statement");

    const footer =
        document.getElementById("footer");

    const backToTop =
        document.getElementById("back-to-top");

    const footerYear =
        document.getElementById("footer-year");

    const dotsGroup =
        document.getElementById("footer-kolam-dots");

    const linesGroup =
        document.getElementById("footer-kolam-lines");

    const svgNS =
        "http://www.w3.org/2000/svg";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let kolamAnimations = [];


    /* ========================================
       1. AUTOMATIC COPYRIGHT YEAR
    ======================================== */

    if (footerYear) {

        footerYear.textContent =
            new Date().getFullYear();

    }


    /* ========================================
       2. ORIGINAL KOLAM GEOMETRY
    ======================================== */

    function createKolam() {

        if (!dotsGroup || !linesGroup) {
            return;
        }

        dotsGroup.replaceChildren();
        linesGroup.replaceChildren();

        /* Original login-page dots */

        const dots = [
            [200, 200],
            [200, 135],
            [200, 265],
            [135, 200],
            [265, 200],
            [140, 140],
            [260, 140],
            [140, 260],
            [260, 260],
            [200, 23],
            [377, 200],
            [200, 377],
            [23, 200]
        ];

        dots.forEach(([x, y], index) => {

            const circle = document.createElementNS(
                svgNS,
                "circle"
            );

            circle.setAttribute("cx", x);
            circle.setAttribute("cy", y);

            circle.setAttribute(
                "r",
                index < 9 ? 4.5 : 5.5
            );

            dotsGroup.appendChild(circle);

        });


        /* Original central geometry */

        const centralPaths = [

            "M200 103 L297 200 L200 297 L103 200 Z",

            "M135 168 C95 128 128 95 168 135 " +
            "L265 232 C305 272 272 305 232 265 Z",

            "M232 135 C272 95 305 128 265 168 " +
            "L168 265 C128 305 95 272 135 232 Z"

        ];

        centralPaths.forEach(pathData => {

            const path = document.createElementNS(
                svgNS,
                "path"
            );

            path.setAttribute("d", pathData);

            linesGroup.appendChild(path);

        });


        /* Original four lotus motifs */

        const lotusPath =
            "M200 103 " +
            "C170 78 180 54 200 36 " +
            "C220 54 230 78 200 103 " +
            "C168 122 145 95 145 70 " +
            "C173 68 189 83 200 103 " +
            "C211 83 227 68 255 70 " +
            "C255 95 232 122 200 103";

        for (let i = 0; i < 4; i++) {

            const path = document.createElementNS(
                svgNS,
                "path"
            );

            path.setAttribute("d", lotusPath);

            path.setAttribute(
                "transform",
                `rotate(${i * 90} 200 200)`
            );

            linesGroup.appendChild(path);

        }

    }


    /* ========================================
       3. RESET KOLAM ANIMATION
    ======================================== */

    function resetKolam() {

        if (!dotsGroup || !linesGroup) {
            return;
        }

        kolamAnimations.forEach(animation => {

            animation.cancel();

        });

        kolamAnimations = [];

        dotsGroup.style.opacity = "0";

        linesGroup.querySelectorAll("path")
            .forEach(path => {

                const length = path.getTotalLength();

                path.style.strokeDasharray = length;
                path.style.strokeDashoffset = length;

            });

    }


    /* ========================================
       4. REPEATABLE KOLAM DRAWING
    ======================================== */

    function animateKolam() {

        if (!dotsGroup || !linesGroup) {
            return;
        }

        if (
            reducedMotion.matches ||
            typeof dotsGroup.animate !== "function"
        ) {

            dotsGroup.style.opacity = "1";

            linesGroup.querySelectorAll("path")
                .forEach(path => {

                    path.style.strokeDashoffset = "0";

                });

            return;
        }

        resetKolam();

        /* Reveal original dots */

        const dotsAnimation = dotsGroup.animate(

            [
                { opacity: 0 },
                { opacity: 1 }
            ],

            {
                duration: 400,
                fill: "forwards"
            }

        );

        kolamAnimations.push(dotsAnimation);


        /* Sequential path drawing */

        let delay = 400;

        linesGroup.querySelectorAll("path")
            .forEach(path => {

                const length = path.getTotalLength();

                const duration = length * 0.9;

                const animation = path.animate(

                    [
                        { strokeDashoffset: length },
                        { strokeDashoffset: 0 }
                    ],

                    {
                        duration: duration,
                        delay: delay,
                        easing: "linear",
                        fill: "forwards"
                    }

                );

                kolamAnimations.push(animation);

                delay += duration * 0.65;

            });

    }


    /* ========================================
       5. INITIALIZE KOLAM
    ======================================== */

    createKolam();


    /* ========================================
       6. REPEATABLE SCROLL DISSOLVE
    ======================================== */

    if (
        "IntersectionObserver" in window &&
        !reducedMotion.matches
    ) {

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    const element = entry.target;

                    if (entry.isIntersecting) {

                        element.classList.add(
                            "footer-visible"
                        );

                        if (element === closingStatement) {

                            animateKolam();

                        }

                    } else {

                        element.classList.remove(
                            "footer-visible"
                        );

                        if (element === closingStatement) {

                            resetKolam();

                        }

                    }

                });

            },

            {
                threshold: 0.1
            }

        );


        /* Closing statement */

        if (closingStatement) {

            closingStatement.classList.add(
                "footer-ready"
            );

            resetKolam();

            observer.observe(closingStatement);

        }


        /* Staggered footer appearance */

        if (footer) {

            footer.classList.add("footer-ready");

            const footerElements =
                footer.querySelectorAll(
                    ".footer-reveal"
                );

            footerElements.forEach((element, index) => {

                element.style.setProperty(
                    "--footer-delay",
                    `${index * 120}ms`
                );

                observer.observe(element);

            });

        }

    }


    /* ========================================
       7. SMOOTH BACK TO TOP
    ======================================== */

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: reducedMotion.matches
                    ? "instant"
                    : "smooth"

            });

        });

    }


    /* ========================================
       8. INTERNAL NAVIGATION
    ======================================== */

    if (footer) {

        const internalLinks =
            footer.querySelectorAll('a[href^="#"]');

        internalLinks.forEach(link => {

            link.addEventListener("click", event => {

                const targetId =
                    link.getAttribute("href");

                const target =
                    document.getElementById(
                        targetId.slice(1)
                    );

                if (!target) {
                    return;
                }

                event.preventDefault();

                target.scrollIntoView({

                    behavior: reducedMotion.matches
                        ? "instant"
                        : "smooth",

                    block: "start"

                });

            });

        });

    }

    console.log(
        "THUGIL footer initialized successfully."
    );

    console.log(
        "Original miniature kolam loaded."
    );

});
