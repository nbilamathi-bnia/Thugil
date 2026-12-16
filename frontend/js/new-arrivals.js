/* =========================================
   THUGIL — NEW ARRIVALS
========================================= */


/* =========================================
   COLLECTION DATA
========================================= */

const newArrivalsCollections = [

    {
        id: "royal-edit",

        eyebrow: "Regal by Nature",

        title: "The Royal Edit",

        image: "./assets/images/new-arrivals/royal-edit.webp",

        alt: "Burgundy saree with intricate antique gold zari and traditional ornamental motifs",

        intro: "An ode to grandeur and refined craftsmanship.",

        description: "Deep burgundy hues meet intricate antique gold artistry, evoking the magnificence of royal Indian textiles. Rich textures and ornamental detailing create a timeless expression of dignity, heritage and sophistication.",

        quote: "Elegance woven for generations."
    },

    {
        id: "whispers-of-elegance",

        eyebrow: "Beauty in Simplicity",

        title: "Whispers of Elegance",

        image: "./assets/images/new-arrivals/whispers-of-elegance.webp",

        alt: "Ivory champagne saree with delicate pastel floral motifs and a shimmering ornamental border",

        intro: "A quiet expression of beauty, woven with effortless grace.",

        description: "Soft ivory tones, delicate floral artistry and subtle metallic accents come together in perfect harmony. An understated composition that celebrates the beauty of simplicity and the sophistication of finer details.",

        quote: "True elegance speaks softly."
    },

    {
        id: "ode-to-nature",

        eyebrow: "Inspired by Nature",

        title: "An Ode to Nature",

        image: "./assets/images/new-arrivals/ode-to-nature.webp",

        alt: "Cream saree featuring botanical flowers, leafy motifs and an olive gold ornamental border",

        intro: "A celebration of nature's beauty through the art of weaving.",

        description: "Blooming florals, earthy greens and delicate botanical patterns capture the gentle rhythm of the natural world. Every detail brings together organic beauty and traditional artistry in a composition filled with warmth and character.",

        quote: "Where nature becomes poetry."
    },

    {
        id: "contemporary-classic",

        eyebrow: "Tradition Reimagined",

        title: "The Contemporary Classic",

        image: "./assets/images/new-arrivals/contemporary-classic.webp",

        alt: "Slate teal saree with contemporary geometric patterns, gold detailing and decorative tassels",

        intro: "Timeless artistry meets the sophistication of modern expression.",

        description: "Rich slate teal tones and architectural geometric patterns offer a fresh interpretation of traditional elegance. Refined metallic detailing creates a distinctive balance between enduring craftsmanship and contemporary design.",

        quote: "Rooted in tradition. Defined by today."
    },

    {
        id: "festive-muse",

        eyebrow: "Woven for Celebration",

        title: "The Festive Muse",

        image: "./assets/images/new-arrivals/festive-muse.webp",

        alt: "Vibrant magenta saree with elaborate golden floral patterns and a richly decorated border",

        intro: "An expression of joy, magnificence and celebratory elegance.",

        description: "Vibrant magenta hues, luminous golden motifs and expressive floral detailing capture the spirit of celebration. A composition that reflects the warmth of cherished traditions and the splendour of unforgettable occasions.",

        quote: "For moments that become memories."
    }

];


/* =========================================
   DOM ELEMENT REFERENCES
========================================= */

const newArrivalsSection =
    document.getElementById("new-arrivals");

const newArrivalsStage =
    document.getElementById("new-arrivals-stage");

const newArrivalsStack =
    document.getElementById("new-arrivals-stack");

const newArrivalsPrev =
    document.getElementById("new-arrivals-prev");

const newArrivalsNext =
    document.getElementById("new-arrivals-next");

const newArrivalsIndicators =
    document.getElementById("new-arrivals-indicators");

const newArrivalsContent =
    document.getElementById("new-arrivals-content");

const newArrivalsEyebrow =
    document.getElementById("new-arrivals-eyebrow");

const newArrivalsTitle =
    document.getElementById("new-arrivals-collection-title");

const newArrivalsIntro =
    document.getElementById("new-arrivals-intro");

const newArrivalsDescription =
    document.getElementById("new-arrivals-description");

const newArrivalsQuote =
    document.getElementById("new-arrivals-quote");


/* =========================================
   SLIDER STATE
========================================= */

let newArrivalsActiveIndex = 0;


/* =========================================
   STACK CONFIGURATION
========================================= */

const NEW_ARRIVALS_CONFIG = {

    cardSpacing: 42,

    scaleReduction: 0.055,

    blurIncrement: 0.6,

    opacityReduction: 0.07

};


/* =========================================
   DYNAMIC IMAGE CARD GENERATION
========================================= */

function createNewArrivalsCards() {

    // Clear the existing stack
    newArrivalsStack.innerHTML = "";


    // Generate one card for each collection
    newArrivalsCollections.forEach((collection, index) => {

        // Create the card container
        const card = document.createElement("figure");

        card.classList.add("new-arrivals-card");

        card.dataset.index = index;

        card.dataset.collection = collection.id;


       // Create the saree image
const image = document.createElement("img");


// Optimize image loading
image.loading = "lazy";


// Allow asynchronous image decoding
image.decoding = "async";


// Set image properties
image.alt = collection.alt;

image.draggable = false;


// Assign image source
image.src = collection.image;

        // Identify the initial active card
        if (index === 0) {

            card.classList.add("is-active");

        }


        // Insert image into card
        card.appendChild(image);


        // Insert card into stack
        newArrivalsStack.appendChild(card);

    });

}


/* =========================================
   DYNAMIC CARD POSITIONING
========================================= */

function updateNewArrivalsCards() {

    // Retrieve all generated cards
    const cards = Array.from(
        newArrivalsStack.children
    );

    const totalCards = cards.length;

    if (totalCards === 0) return;


    // Calculate available dimensions
    const stageWidth = newArrivalsStage.clientWidth;

    const cardWidth = cards[0].offsetWidth;


    // Calculate responsive card spacing
    const availableSpace = Math.max(
        0,
        stageWidth - cardWidth
    );

    const cardSpacing = Math.min(

        NEW_ARRIVALS_CONFIG.cardSpacing,

        availableSpace / (totalCards - 1 || 1)

    );


    // Center the complete stacked composition
    const foregroundOffset =
        cardSpacing * (totalCards - 1) / 2;


    // Update every card
    cards.forEach((card, index) => {

        // Calculate the card's depth
        const depth = (
            index -
            newArrivalsActiveIndex +
            totalCards
        ) % totalCards;


        // Horizontal position
        const offset =
            foregroundOffset - depth * cardSpacing;


        // Relative card size
        const scale =
            1 - depth * NEW_ARRIVALS_CONFIG.scaleReduction;


        // Background blur
        const blur =
            depth * NEW_ARRIVALS_CONFIG.blurIncrement;


        // Background opacity
        const opacity =
            1 - depth * NEW_ARRIVALS_CONFIG.opacityReduction;


        // Stacking order
        const zIndex = totalCards - depth;


        // Update horizontal position
        card.style.setProperty(
            "--card-offset",
            `${offset}px`
        );


        // Update relative size
        card.style.setProperty(
            "--card-scale",
            scale
        );


        // Update blur
        card.style.setProperty(
            "--card-blur",
            `${blur}px`
        );


        // Update opacity
        card.style.setProperty(
            "--card-opacity",
            opacity
        );


        // Update stacking order
        card.style.setProperty(
            "--card-z-index",
            zIndex
        );


        // Identify the active card
        card.classList.toggle(
            "is-active",
            depth === 0
        );


        // Hide inactive cards from screen readers
        card.setAttribute(
            "aria-hidden",
            String(depth !== 0)
        );

    });

}
/* =========================================
   DYNAMIC COLLECTION INDICATORS
========================================= */

function createNewArrivalsIndicators() {

    // Clear existing indicators
    newArrivalsIndicators.innerHTML = "";


    // Generate one indicator per collection
    newArrivalsCollections.forEach((collection, index) => {

        const indicator = document.createElement("button");

        indicator.type = "button";

        indicator.classList.add(
            "new-arrivals-indicator"
        );

        indicator.dataset.index = index;


        // Accessibility label
        indicator.setAttribute(
            "aria-label",
            `View ${collection.title}`
        );


        // Direct collection selection
        indicator.addEventListener("click", () => {

            navigateNewArrivals(
                index - newArrivalsActiveIndex
            );

        });


        // Insert indicator into container
        newArrivalsIndicators.appendChild(indicator);

    });

}

/* =========================================
   UPDATE ACTIVE INDICATOR
========================================= */

function updateNewArrivalsIndicators() {

    const indicators = Array.from(
        newArrivalsIndicators.children
    );


    indicators.forEach((indicator, index) => {

        const isActive =
            index === newArrivalsActiveIndex;


        // Update visual appearance
        indicator.classList.toggle(
            "is-active",
            isActive
        );


        // Update accessibility state
        indicator.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });

}

/* =========================================
   DYNAMIC EDITORIAL CONTENT
========================================= */

function updateNewArrivalsContent() {

    const collection =
        newArrivalsCollections[newArrivalsActiveIndex];


    // Update collection eyebrow
    newArrivalsEyebrow.textContent =
        collection.eyebrow;


    // Update collection title
    newArrivalsTitle.textContent =
        collection.title;


    // Update introductory statement
    newArrivalsIntro.textContent =
        collection.intro;


    // Update detailed description
    newArrivalsDescription.textContent =
        collection.description;


    // Update signature quote
    newArrivalsQuote.textContent =
        collection.quote;

}

/* =========================================
   EDITORIAL CONTENT TRANSITION
========================================= */

let newArrivalsContentTimer = null;


function animateNewArrivalsContent() {

    // Cancel any pending content update
    clearTimeout(newArrivalsContentTimer);


    // Respect reduced-motion preferences
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (reducedMotion) {

        updateNewArrivalsContent();

        newArrivalsContent.classList.remove(
            "is-changing"
        );

        return;

    }


    // Dissolve the existing content
    newArrivalsContent.classList.add(
        "is-changing"
    );


    // Replace content after the dissolve
    newArrivalsContentTimer = setTimeout(() => {

        updateNewArrivalsContent();


        // Reveal the new content
        newArrivalsContent.classList.remove(
            "is-changing"
        );

        newArrivalsContentTimer = null;

    }, 350);

}

/* =========================================
   COLLECTION NAVIGATION
========================================= */

/* =========================================
   COLLECTION NAVIGATION
========================================= */

function navigateNewArrivals(direction) {

    const totalCollections =
        newArrivalsCollections.length;


    // Ignore selection of the current collection
    if (direction === 0) return;


    // Calculate the next active collection
    newArrivalsActiveIndex = (

        newArrivalsActiveIndex +
        direction +
        totalCollections

    ) % totalCollections;


    // Update stacked image cards
    updateNewArrivalsCards();


    // Update active indicator
    updateNewArrivalsIndicators();


    // Synchronize editorial content
    animateNewArrivalsContent();


    console.log(

        "THUGIL — Active collection:",

        newArrivalsCollections[
            newArrivalsActiveIndex
        ].title

    );

}

/* =========================================
   NAVIGATION EVENT LISTENERS
========================================= */

newArrivalsPrev.addEventListener("click", () => {

    navigateNewArrivals(-1);

});


newArrivalsNext.addEventListener("click", () => {

    navigateNewArrivals(1);

});

/* =========================================
   SCROLL-TRIGGERED DISSOLVE
========================================= */

function initializeNewArrivalsReveal() {

    // Respect reduced-motion preferences
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    if (reducedMotion) return;


    // Ensure browser support
    if (!("IntersectionObserver" in window)) return;


    // Prepare the section for animation
    newArrivalsSection.classList.add(
        "new-arrivals-ready"
    );


    // Observe section visibility
    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // Reveal the section
                    newArrivalsSection.classList.add(
                        "is-visible"
                    );

                } else {

                    // Reset animation for the next entry
                    newArrivalsSection.classList.remove(
                        "is-visible"
                    );

                }

            });

        },

        {
            threshold: 0,
            rootMargin: "0px"
        }

    );


    // Start observing the section
    observer.observe(newArrivalsSection);

}

/* =========================================
   INITIALIZATION
========================================= */

// Generate all five saree cards
createNewArrivalsCards();


// Apply the initial stacked arrangement
updateNewArrivalsCards();

// Generate collection indicators
createNewArrivalsIndicators();


// Highlight the initial active indicator
updateNewArrivalsIndicators();


// Synchronize initial editorial content
updateNewArrivalsContent();

// Initialize scroll-triggered dissolve
initializeNewArrivalsReveal();

// Initialize keyboard navigation
initializeNewArrivalsKeyboard();

/* =========================================
   KEYBOARD NAVIGATION
========================================= */

function initializeNewArrivalsKeyboard() {

    newArrivalsSection.addEventListener("keydown", (event) => {

        // Restrict keyboard navigation to slider controls
        if (!event.target.closest(".new-arrivals-controls")) {
            return;
        }


        switch (event.key) {

            case "ArrowLeft":

                event.preventDefault();

                navigateNewArrivals(-1);

                break;


            case "ArrowRight":

                event.preventDefault();

                navigateNewArrivals(1);

                break;


            case "Home":

                event.preventDefault();

                navigateNewArrivals(
                    -newArrivalsActiveIndex
                );

                break;


            case "End":

                event.preventDefault();

                navigateNewArrivals(
                    newArrivalsCollections.length -
                    1 -
                    newArrivalsActiveIndex
                );

                break;

        }

    });

}

newArrivalsEyebrow.textContent =
    initialNewArrivalsCollection.eyebrow;

newArrivalsTitle.textContent =
    initialNewArrivalsCollection.title;

newArrivalsIntro.textContent =
    initialNewArrivalsCollection.intro;

newArrivalsDescription.textContent =
    initialNewArrivalsCollection.description;

newArrivalsQuote.textContent =
    initialNewArrivalsCollection.quote;


// Recalculate card positions on window resize
window.addEventListener(
    "resize",
    updateNewArrivalsCards
);


/* =========================================
   DEVELOPMENT VERIFICATION
========================================= */

console.log(
    "THUGIL — New Arrivals cards generated:",
    newArrivalsStack.children.length
);

console.log(
    "THUGIL — New Arrivals stack positioned successfully."
);

console.log(
    "THUGIL — New Arrivals active collection:",
    newArrivalsCollections[newArrivalsActiveIndex].title
);