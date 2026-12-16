
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* ========================================
       1. ACCESSIBILITY CHECK
    ======================================== */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
        return;
    }

    /* ========================================
       2. LIBRARY AVAILABILITY
    ======================================== */

    if (typeof Lenis === "undefined") {

        console.warn(
            "THUGIL — Lenis unavailable. Using native scrolling."
        );

        return;
    }

    /* ========================================
       3. SCROLL CONFIGURATION
    ======================================== */

    const SCROLL_CONFIG = {

        lerp: 0.070,

        wheelMultiplier: 0.20,

        touchMultiplier: 1,

        smoothWheel: true,

        syncTouch: false,

        orientation: "vertical",

        gestureOrientation: "vertical",

        infinite: false,

        autoRaf: true

    };

    /* ========================================
       4. INITIALIZE LENIS
    ======================================== */

    const lenis = new Lenis(SCROLL_CONFIG);

    window.thugilScroll = lenis;

    /* ========================================
       5. INITIALIZATION STATUS
    ======================================== */

    console.log(
        "THUGIL — Cinematic scrolling initialized."
    );

    console.log(
        "THUGIL — Active scroll configuration:",
        SCROLL_CONFIG
    );

});
