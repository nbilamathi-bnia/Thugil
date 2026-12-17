
"use strict";

document.addEventListener("DOMContentLoaded", async () => {

    const section = document.getElementById("catalogue");
    const stage = document.getElementById("catalogue-stage");
    const orbit = document.getElementById("catalogue-orbit");

    const catalogueContent =
    document.querySelector(".catalogue-content");

/* ========================================
   DYNAMIC CATALOGUE CONFIGURATION
======================================== */

const SIZE_CONFIG = {
    minimumHeight: 340,
    maximumHeight: 700,
    heightMultiplier: 1.05,
    mobileBreakpoint: 900
};

function updateCatalogueHeight() {

    if (!catalogueContent || !stage) {
        return;
    }

    if (window.innerWidth <= SIZE_CONFIG.mobileBreakpoint) {

        stage.style.removeProperty(
            "--catalogue-dynamic-height"
        );

        return;
    }

    const contentHeight =
        catalogueContent.offsetHeight;

    const dynamicHeight = Math.max(

        SIZE_CONFIG.minimumHeight,

        Math.min(
            SIZE_CONFIG.maximumHeight,
            contentHeight * SIZE_CONFIG.heightMultiplier
        )

    );

    stage.style.setProperty(
        "--catalogue-dynamic-height",
        `${dynamicHeight}px`
    );
}

if (catalogueContent) {

    if ("ResizeObserver" in window) {

        const contentObserver = new ResizeObserver(
            updateCatalogueHeight
        );

        contentObserver.observe(catalogueContent);
    }

    window.addEventListener(
        "resize",
        updateCatalogueHeight
    );

    updateCatalogueHeight();
}

    if (!section || !stage || !orbit) {
        console.error("Catalogue elements not found.");
        return;
    }
    /* ========================================
   STAGGERED CATALOGUE TEXT TIMING
======================================== */

const contentElements = section.querySelectorAll(
    ".catalogue-content > *"
);

contentElements.forEach((element, index) => {

    element.style.setProperty(
        "--reveal-delay",
        `${300 + index * 140}ms`
    );

});

    /* ========================================
       1. CONFIGURATION
    ======================================== */

    const CONFIG = {
    holdDuration: 1800,
    transitionDuration: 1400,

    maxCardWidth: 250,
    aspectRatio: 1.5,

    orbitRadius: 1.85,
    foregroundLift: 35,

    minimumScale: 0.58,
    maximumScale: 1,

    maximumBlur: 6,
    minimumOpacity: 0.42,

    sideAngle: 25
};

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const cards = [];

    let cardWidth = 0;
    let rotation = 0;
    let elapsedTime = 0;

    let lastTime = null;
    let animationId = null;
    let isVisible = false;

/* ========================================
   MANUAL CATALOGUE NAVIGATION
======================================== */

const previousButton =
    document.getElementById("catalogue-prev");

const nextButton =
    document.getElementById("catalogue-next");

let isManualAnimating = false;

let manualStartRotation = 0;
let manualTargetRotation = 0;
let manualElapsedTime = 0;

let rotationOffset = 0;

    /* ========================================
       2. LOAD SAREE IMAGES
    ======================================== */

    try {

        const response = await fetch(
            "./data/categories.json"
        );

        if (!response.ok) {
            throw new Error("Unable to load categories.");
        }

        const categories = await response.json();

        orbit.replaceChildren();

        categories.forEach(category => {

            const card = document.createElement("a");

card.className = "catalogue-card";
card.dataset.category = category.id;

/* Purchasing page navigation */

card.href =
    `./purchase.html?collection=${encodeURIComponent(category.id)}`;

card.setAttribute(
    "aria-label",
    `Explore ${category.name} collection`
);

card.style.textDecoration = "none";
card.style.color = "inherit";
card.style.cursor = "pointer";

            const image = document.createElement("img");

            image.src = category.image;
            image.alt = category.name;
            image.draggable = false;
            image.decoding = "async";

            /* Create saree name */

const sareeName = document.createElement("span");

sareeName.className = "catalogue-name";
sareeName.textContent = category.name;

/* Add image and name to the same card */

card.appendChild(image);
card.appendChild(sareeName);

orbit.appendChild(card);

cards.push(card);

        });

    } catch (error) {

        console.error(
            "Catalogue loading error:",
            error
        );

        return;
    }

    if (!cards.length) {
        return;
    }

    /* ========================================
       3. RESPONSIVE IMAGE DIMENSIONS
    ======================================== */

   function calculateDimensions() {

    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;

    cardWidth = Math.min(
        CONFIG.maxCardWidth,
        stageWidth * 0.22,
        stageHeight * 0.45
    );

    const cardHeight =
        cardWidth * CONFIG.aspectRatio;

    orbit.style.setProperty(
        "--card-width",
        `${cardWidth}px`
    );

    orbit.style.setProperty(
        "--card-height",
        `${cardHeight}px`
    );
}

    /* ========================================
       4. SMOOTH EASING
    ======================================== */

    function smoothstep(value) {

        return value * value *
            (3 - 2 * value);
    }

    function smootherstep(value) {

        return value * value * value *
            (value * (value * 6 - 15) + 10);
    }

    /* ========================================
       5. RENDER THE CATALOGUE
    ======================================== */

    
function renderCatalogue() {

    const angleStep =
        (Math.PI * 2) / cards.length;

    /* Compact circular arrangement */

    const radiusX = Math.min(
        stage.clientWidth * 0.37,
        cardWidth * CONFIG.orbitRadius
    );

    const radiusY = cardWidth * 0.46;

    cards.forEach((card, index) => {

        const angle =
            index * angleStep + rotation;

        /* Calculate foreground and background depth */

        const depth =
            (Math.cos(angle) + 1) / 2;

        /* Circular movement */

        const x =
            Math.sin(angle) * radiusX;

        const y =
            (depth - 0.5) * radiusY;

        /* Gradual foreground elevation */

        const lift =
            Math.pow(depth, 12) *
            Math.min(
                CONFIG.foregroundLift,
                cardWidth * 0.17
            );

        /* Progressive image scaling */

        const scale =
            CONFIG.minimumScale +
            depth * (
                CONFIG.maximumScale -
                CONFIG.minimumScale
            );

        /* Inward image orientation */

        const tilt =
            -Math.sin(angle) *
            CONFIG.sideAngle;

        /* Calculate rear image intensity */

        const rearDepth = Math.max(
            0,
            1 - depth * 1.65
        );

        /* Dynamic background blur */

        const blur =
            rearDepth * CONFIG.maximumBlur;

        /* Reduce background image prominence */

        const opacity =
            1 - rearDepth * (
                1 - CONFIG.minimumOpacity
            );

        /* Apply image transformations */

        card.style.transform = `
            translate(-50%, -50%)
            translate(${x}px, ${y - lift}px)
            scale(${scale})
            perspective(1200px)
            rotateY(${tilt}deg)
        `;

        /* Apply dynamic depth effects */

        card.style.filter = `blur(${blur}px)`;

        card.style.opacity = String(opacity);

        card.style.visibility = "visible";

        /* Foreground images remain above rear images */

        card.style.zIndex = String(
            Math.round(depth * 1000)
        );

        /* Prevent interaction with rear images */

const isInteractive = depth > 0.65;

card.style.pointerEvents =
    isInteractive ? "auto" : "none";

card.tabIndex = isInteractive ? 0 : -1;

    });

}

/* ========================================
   MANUAL ROTATION FUNCTION
======================================== */

function rotateCatalogue(direction) {

    if (isManualAnimating || cards.length < 2) {
        return;
    }

    const angleStep =
        (Math.PI * 2) / cards.length;

    const currentIndex =
        Math.round(-rotation / angleStep);

    const targetIndex =
        currentIndex + direction;

    manualStartRotation = rotation;

    manualTargetRotation =
        -targetIndex * angleStep;

    manualElapsedTime = 0;

    /* Support reduced motion preferences */

    if (reducedMotion) {

        rotation = manualTargetRotation;

        rotationOffset = rotation;

        elapsedTime = 0;

        renderCatalogue();

        return;

    }

    isManualAnimating = true;

    startAnimation();

}

    /* ========================================
       6. ANIMATION ENGINE
    ======================================== */

    function animate(currentTime) {

        if (
            !isVisible ||
            reducedMotion ||
            document.hidden
        ) {
            animationId = null;
            lastTime = null;
            return;
        }

        if (lastTime === null) {
            lastTime = currentTime;
        }

        const deltaTime = Math.min(
            currentTime - lastTime,
            50
        );

        lastTime = currentTime;
        elapsedTime += deltaTime;

        const cycleDuration =
            CONFIG.holdDuration +
            CONFIG.transitionDuration;

        const completedCycles = Math.floor(
            elapsedTime / cycleDuration
        );

        const cycleTime =
            elapsedTime % cycleDuration;

        const progress = Math.max(
            0,
            Math.min(
                1,
                (cycleTime - CONFIG.holdDuration) /
                CONFIG.transitionDuration
            )
        );

        const easedProgress =
            smootherstep(progress);

        const angleStep =
            (Math.PI * 2) / cards.length;

        rotation = -(
            completedCycles + easedProgress
        ) * angleStep;

        rotation %= Math.PI * 2;

        renderCatalogue();

        animationId = requestAnimationFrame(
            animate
        );
    }

function animate(currentTime) {

    if (
        !isVisible ||
        reducedMotion ||
        document.hidden
    ) {
        animationId = null;
        lastTime = null;
        return;
    }

    if (lastTime === null) {
        lastTime = currentTime;
    }

    const deltaTime = Math.min(
        currentTime - lastTime,
        50
    );

    lastTime = currentTime;


    /* ====================================
       MANUAL ROTATION
    ==================================== */

    if (isManualAnimating) {

        manualElapsedTime += deltaTime;

        const progress = Math.min(
            manualElapsedTime / 650,
            1
        );

        const easedProgress =
            smootherstep(progress);

        rotation =
            manualStartRotation +
            (
                manualTargetRotation -
                manualStartRotation
            ) * easedProgress;

        if (progress >= 1) {

            rotation =
                manualTargetRotation % (Math.PI * 2);

            rotationOffset = rotation;

            elapsedTime = 0;

            isManualAnimating = false;

        }

        renderCatalogue();

        animationId =
            requestAnimationFrame(animate);

        return;

    }


    /* ====================================
       AUTOMATIC ROTATION
    ==================================== */

    elapsedTime += deltaTime;

    const cycleDuration =
        CONFIG.holdDuration +
        CONFIG.transitionDuration;

    const completedCycles = Math.floor(
        elapsedTime / cycleDuration
    );

    const cycleTime =
        elapsedTime % cycleDuration;

    const progress = Math.max(
        0,
        Math.min(
            1,
            (cycleTime - CONFIG.holdDuration) /
            CONFIG.transitionDuration
        )
    );

    const easedProgress =
        smootherstep(progress);

    const angleStep =
        (Math.PI * 2) / cards.length;

    rotation =
        rotationOffset -
        (completedCycles + easedProgress) *
        angleStep;

    rotation %= Math.PI * 2;

    renderCatalogue();

    animationId =
        requestAnimationFrame(animate);

}

    /* ========================================
       7. START AND STOP ANIMATION
    ======================================== */

    function startAnimation() {

        if (
            animationId !== null ||
            reducedMotion ||
            !isVisible ||
            document.hidden
        ) {
            return;
        }

        lastTime = null;

        animationId = requestAnimationFrame(
            animate
        );
    }

    function stopAnimation() {

        if (animationId !== null) {

            cancelAnimationFrame(animationId);
        }

        animationId = null;
        lastTime = null;
    }

    /* ========================================
   CATALOGUE NAVIGATION EVENTS
======================================== */

if (previousButton) {

    previousButton.addEventListener(
        "click",
        () => {
            rotateCatalogue(-1);
        }
    );

}

if (nextButton) {

    nextButton.addEventListener(
        "click",
        () => {
            rotateCatalogue(1);
        }
    );

}

    /* ========================================
       8. INITIALIZE CATALOGUE
    ======================================== */

    calculateDimensions();
    renderCatalogue();

    window.addEventListener("resize", () => {

        calculateDimensions();
        renderCatalogue();
    });

    /* ========================================
       9. SCROLL TRIGGERED REVEAL
    ======================================== */

    if ("IntersectionObserver" in window) {

        section.classList.add("catalogue-ready");

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    isVisible = entry.isIntersecting;

                    if (isVisible) {

    section.classList.add(
        "catalogue-visible"
    );

    startAnimation();

} else {

    section.classList.remove(
        "catalogue-visible"
    );

    stopAnimation();

}
                });
            },
            {
    threshold: 0,
    rootMargin: "0px"
}
        );

        observer.observe(section);

    } else {

        isVisible = true;

        section.classList.add(
            "catalogue-visible"
        );

        startAnimation();
    }

    /* ========================================
       10. BROWSER TAB VISIBILITY
    ======================================== */

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                stopAnimation();

            } else if (isVisible) {

                startAnimation();
            }
        }
    );

    console.log(
        `THUGIL catalogue loaded: ${cards.length} sarees.`
    );

    console.log(
        "THUGIL catalogue initialized successfully."
    );

});
