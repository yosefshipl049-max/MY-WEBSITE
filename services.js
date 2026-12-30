/* =========================================
   SERVICES PAGE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       01 - SCROLL REVEAL
    ========================================= */

    const revealElements = document.querySelectorAll(`
        .services-section-heading,
        .service-card,
        .process-item,
        .services-cta-content,
        .services-intro-bottom
    `);

    revealElements.forEach((element, index) => {
        element.classList.add("service-reveal");

        if (element.classList.contains("service-card")) {
            element.style.transitionDelay = `${(index % 3) * 100}ms`;
        }
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("service-visible");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("service-visible");
        });

    }


    /* =========================================
       02 - HERO CODE ANIMATION
    ========================================= */

    const codeLines = document.querySelectorAll(
        ".services-code-card .code-line"
    );

    if ("IntersectionObserver" in window && codeLines.length) {

        const codeObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    codeLines.forEach((line, index) => {
                        line.style.animationDelay = `${index * 130}ms`;
                        line.classList.add("code-line-visible");
                    });

                    observer.disconnect();
                }

            });

        }, {
            threshold: 0.3
        });

        const codeCard = document.querySelector(".services-code-card");

        if (codeCard) {
            codeObserver.observe(codeCard);
        }

    } else {

        codeLines.forEach(line => {
            line.classList.add("code-line-visible");
        });

    }


    /* =========================================
       03 - SERVICE CARD INTERACTION
    ========================================= */

    const serviceCards = document.querySelectorAll(".service-card");

    serviceCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("service-card-hovered");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("service-card-hovered");
        });

    });


    /* =========================================
       04 - PROCESS ITEMS
    ========================================= */

    const processItems = document.querySelectorAll(".process-item");

    processItems.forEach((item, index) => {
        item.style.setProperty("--process-delay", `${index * 120}ms`);
    });


    /* =========================================
       05 - REDUCED MOTION SUPPORT
    ========================================= */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (prefersReducedMotion.matches) {

        revealElements.forEach(element => {
            element.classList.add("service-visible");
            element.style.transitionDelay = "0ms";
        });

        codeLines.forEach(line => {
            line.classList.add("code-line-visible");
            line.style.animation = "none";
        });

    }

});