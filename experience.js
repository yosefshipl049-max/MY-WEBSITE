/* =========================================
   EXPERIENCE PAGE JAVASCRIPT
   Page-specific interactions only
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       01 - EXPERIENCE CARD TILT
    ========================================= */

    const experienceCard = document.querySelector(
        ".experience-main-card"
    );

    const experienceVisual = document.querySelector(
        ".experience-hero-visual"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        experienceCard &&
        experienceVisual &&
        !prefersReducedMotion
    ) {

        const isDesktop = window.matchMedia(
            "(min-width: 769px)"
        );

        if (isDesktop.matches) {

            experienceVisual.addEventListener("mousemove", (event) => {

                const rect = experienceVisual.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -5;
                const rotateY = ((x - centerX) / centerX) * 5;

                experienceCard.style.transform = `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-3px)
                `;

            });

            experienceVisual.addEventListener("mouseleave", () => {

                experienceCard.style.transform = `
                    perspective(1000px)
                    rotateX(0deg)
                    rotateY(0deg)
                    translateY(0)
                `;

            });

        }

    }


    /* =========================================
       02 - TIMELINE CARD INTERACTION
    ========================================= */

    const timelineCards = document.querySelectorAll(
        ".timeline-card"
    );

    timelineCards.forEach((card) => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("timeline-card-active");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("timeline-card-active");
        });

    });


    /* =========================================
       03 - APPROACH CARD INTERACTION
    ========================================= */

    const approachCards = document.querySelectorAll(
        ".approach-card"
    );

    approachCards.forEach((card) => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("approach-card-active");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("approach-card-active");
        });

    });

});