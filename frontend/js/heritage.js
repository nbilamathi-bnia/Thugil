
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const heritageSection = document.getElementById("heritage");

    const heritageVideo = document.getElementById(
        "heritage-video"
    );

    if (!heritageSection || !heritageVideo) {
        return;
    }

    const contentElements = heritageSection.querySelectorAll(
        ".heritage-content > *"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* ========================================
       1. STAGGERED TEXT TIMING
    ======================================== */

    contentElements.forEach((element, index) => {

        element.style.setProperty(
            "--reveal-delay",
            `${300 + index * 140}ms`
        );

    });

    /* ========================================
       2. VIDEO PLAYBACK
    ======================================== */

    function playHeritageVideo() {

        if (reducedMotion) {
            return;
        }

        heritageVideo.muted = true;

        const playback = heritageVideo.play();

        if (playback !== undefined) {

            playback.catch(error => {

                console.warn(
                    "Heritage video playback unavailable:",
                    error
                );

                heritageVideo.controls = true;

            });

        }

    }

    /* ========================================
       3. SCROLL-TRIGGERED REVEAL
    ======================================== */

    if ("IntersectionObserver" in window) {

        heritageSection.classList.add("heritage-ready");

        
const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                heritageSection.classList.add(
                    "heritage-visible"
                );

            } else {

                heritageSection.classList.remove(
                    "heritage-visible"
                );

            }

        });

    },
    {
        threshold: 0,
        rootMargin: "0px"
    }
);


        revealObserver.observe(heritageSection);

        /* Pause video when outside the viewport */

        const videoObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        playHeritageVideo();

                    } else {

                        heritageVideo.pause();

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        videoObserver.observe(heritageVideo);

    } else {

        heritageSection.classList.add("heritage-visible");

        playHeritageVideo();

    }

    /* Allow manual playback for reduced-motion users */

    if (reducedMotion) {

        heritageVideo.controls = true;

    }

    console.log(
        "THUGIL - Heritage and Legacy loaded successfully."
    );

});
