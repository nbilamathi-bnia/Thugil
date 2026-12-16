
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const svgNS = "http://www.w3.org/2000/svg";

    const dotsGroup = document.getElementById("kolam-dots");
    const linesGroup = document.getElementById("kolam-lines");

    const brand = document.querySelector(".brand-identity");
    const authPanel = document.querySelector(".auth-panel");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ========================================
       1. CREATE KOLAM DOTS
    ======================================== */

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

    /* ========================================
       2. CENTRAL KOLAM GEOMETRY
    ======================================== */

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

    /* ========================================
       3. CREATE FOUR LOTUS MOTIFS
    ======================================== */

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

    
/* ========================================
   4. KOLAM DRAWING ANIMATION
======================================== */

async function animateKolam() {

    // Animation configuration
    const KOLAM_DURATION = 3800;
    const DOT_DURATION = 200;
    const PATH_OVERLAP = 0.65;

    // Make authentication immediately accessible
    authPanel.style.opacity = "1";
    authPanel.inert = false;
    brand.style.opacity = "1";

    if (reducedMotion) {
        return;
    }

    // Reveal login/register immediately
    authPanel.classList.add("fade-in");

    // Reveal brand simultaneously
    brand.classList.add("brand-dissolve");

    const paths = [
        ...linesGroup.querySelectorAll("path")
    ];

    const lengths = paths.map(path =>
        path.getTotalLength()
    );

    // Prepare kolam strokes
    paths.forEach((path, index) => {

        path.style.strokeDasharray = lengths[index];
        path.style.strokeDashoffset = lengths[index];

    });

    // Quickly reveal kolam dots
    await dotsGroup.animate(
        [
            { opacity: 0 },
            { opacity: 1 }
        ],
        {
            duration: DOT_DURATION,
            easing: "ease-out",
            fill: "forwards"
        }
    ).finished;

    // Normalize drawing speed to a fixed duration
    let totalWeight = 0;
    let offsetWeight = 0;

    lengths.forEach(length => {

        totalWeight = Math.max(
            totalWeight,
            offsetWeight + length
        );

        offsetWeight += length * PATH_OVERLAP;

    });

    const speed = KOLAM_DURATION / (totalWeight || 1);

    let delay = 0;

    const animations = paths.map((path, index) => {

        const length = lengths[index];
        const duration = length * speed;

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

        delay += duration * PATH_OVERLAP;

        return animation.finished;

    });

    await Promise.all(animations);

    // Preserve completed kolam
    paths.forEach(path => {
        path.style.strokeDashoffset = "0";
    });

}

animateKolam().catch(error => {

    console.error("Kolam animation error:", error);

    linesGroup.querySelectorAll("path").forEach(path => {
        path.style.strokeDashoffset = "0";
    });

    dotsGroup.style.opacity = "1";
    brand.style.opacity = "1";
    authPanel.style.opacity = "1";
    authPanel.inert = false;

});


    /* ========================================
       5. LOGIN / REGISTRATION SWITCH
    ======================================== */

    const loginForm = document.getElementById("login-form");

    const registerForm = document.getElementById(
        "register-form"
    );

    const message = document.getElementById("auth-message");

    function switchForm(showRegistration) {

        loginForm.hidden = showRegistration;
        registerForm.hidden = !showRegistration;

        const activeForm = showRegistration
            ? registerForm
            : loginForm;

        activeForm.classList.remove("fade-in");

        void activeForm.offsetWidth;

        activeForm.classList.add("fade-in");

        message.textContent = "";

    }

    document.getElementById("show-register")
        .addEventListener("click", () => {
            switchForm(true);
        });

    document.getElementById("show-login")
        .addEventListener("click", () => {
            switchForm(false);
        });

    const params = new URLSearchParams(
        window.location.search
    );

    if (params.get("mode") === "register") {
        switchForm(true);
    }

    /* ========================================
       6. PASSWORD VISIBILITY
    ======================================== */

    document.querySelectorAll(".password-toggle")
        .forEach(button => {

            button.addEventListener("click", () => {

                const input = document.getElementById(
                    button.dataset.target
                );

                const isHidden = input.type === "password";

                input.type = isHidden ? "text" : "password";

                button.textContent = isHidden
                    ? "Hide"
                    : "Show";

            });

        });

    /* ========================================
       7. TEMPORARY FORM VALIDATION
    ======================================== */

    loginForm.addEventListener("submit", event => {

        event.preventDefault();
        
        navigateWithTransition("./index.html");
    });

    registerForm.addEventListener("submit", event => {

        event.preventDefault();

        const password = document.getElementById(
            "register-password"
        ).value;

        const confirmation = document.getElementById(
            "confirm-password"
        ).value;

        if (password !== confirmation) {

            message.textContent =
                "Passwords do not match.";

            return;

        }

        navigateWithTransition("./index.html");
    });

    console.log("THUGIL - Authentication interface loaded.");

});
