document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =========================================
       01 - SELECTORS
    ========================================= */

    const select = (selector, parent = document) =>
        parent.querySelector(selector);

    const selectAll = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =========================================
       02 - NAVBAR SCROLL
    ========================================= */

    const navbar = select(".navbar");

    function handleNavbarScroll() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    handleNavbarScroll();


    /* =========================================
       03 - MOBILE NAVIGATION
    ========================================= */

    const menuToggle = select(".menu-toggle");
    const navLinks = select(".nav-links");

    function updateMenuIcon(isOpen) {

        if (!menuToggle) return;

        const icon = select("i", menuToggle);

        if (!icon) return;

        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);

    }

    function openMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.add("active");
        menuToggle.classList.add("active");

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "إغلاق القائمة");

        updateMenuIcon(true);

    }

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "فتح القائمة");

        updateMenuIcon(false);

    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", event => {

            event.stopPropagation();

            const isOpen =
                navLinks.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        selectAll("a", navLinks).forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 767) {
                closeMenu();
            }

        });

    }


    /* =========================================
       04 - ACTIVE NAVIGATION
    ========================================= */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    selectAll(".nav-links a").forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        let linkURL;

        try {

            linkURL = new URL(
                href,
                window.location.href
            );

        } catch {

            return;

        }

        const linkPage =
            linkURL.pathname.split("/").pop();

        const isAboutPage =
            linkPage === currentPage &&
            !linkURL.hash;

        link.classList.toggle("active", isAboutPage);

    });


    /* =========================================
       05 - SCROLL PROGRESS
    ========================================= */

    const scrollProgress = select("#scroll-progress");

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = totalHeight > 0
            ? (window.scrollY / totalHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;

    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();


    /* =========================================
       06 - SCROLL REVEAL
    ========================================= */

    const revealElements = selectAll(`
        .about-hero-content,
        .about-hero-image,
        .about-section-heading,
        .about-intro-text,
        .about-intro-highlights,
        .about-info-card,
        .intro-highlight-card,
        .about-tech-stack,
        .approach-card,
        .goal-content,
        .footer-brand,
        .footer-links,
        .footer-contact
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal-element");
    });

    if (
        reduceMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    } else {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    /* =========================================
       07 - STAGGERED CARDS
    ========================================= */

    const cardGroups = [
        ".about-intro-highlights",
        ".approach-grid",
        ".about-info-card",
        ".tech-stack-list"
    ];

    cardGroups.forEach(groupSelector => {

        const group = select(groupSelector);

        if (!group) return;

        const cards = selectAll(
            ".intro-highlight-card, .approach-card, .about-info-item, span",
            group
        );

        cards.forEach((card, index) => {

            card.style.transitionDelay =
                `${Math.min(index * 80, 400)}ms`;

        });

    });


    /* =========================================
       08 - BACK TO TOP
    ========================================= */

    const backToTop = select(
        ".back-to-top, #back-to-top, .footer-top"
    );

    function updateBackToTop() {

        if (!backToTop) return;

        if (backToTop.classList.contains("footer-top")) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });

        });

    }


    /* =========================================
       09 - SMOOTH INTERNAL LINKS
    ========================================= */

    selectAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            let target;

            try {

                target = select(href);

            } catch {

                return;

            }

            if (!target) return;

            event.preventDefault();

            const navbarHeight =
                navbar?.offsetHeight || 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight -
                15;

            window.scrollTo({
                top: targetPosition,
                behavior: reduceMotion ? "auto" : "smooth"
            });

            history.replaceState(null, "", href);

            closeMenu();

        });

    });


    /* =========================================
       10 - TECHNOLOGY HOVER EFFECT
    ========================================= */

    const techItems = selectAll(".tech-stack-list span");

    techItems.forEach(item => {

        item.addEventListener("mouseenter", () => {
            item.classList.add("tech-active");
        });

        item.addEventListener("mouseleave", () => {
            item.classList.remove("tech-active");
        });

    });


    /* =========================================
       11 - BUTTON INTERACTIONS
    ========================================= */

    const buttons = selectAll(`
        .about-btn-primary,
        .about-btn-outline,
        .goal-button,
        .nav-contact
    `);

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {
            button.classList.add("button-hover");
        });

        button.addEventListener("mouseleave", () => {
            button.classList.remove("button-hover");
        });

    });


    /* =========================================
       12 - IMAGE ERROR HANDLING
    ========================================= */

    selectAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

            console.warn(
                "Image could not be loaded:",
                image.getAttribute("src")
            );

        });

    });


    /* =========================================
       13 - FOOTER YEAR
    ========================================= */

    const currentYear = new Date().getFullYear();

    selectAll(".current-year, #current-year").forEach(element => {

        element.textContent = currentYear;

    });


    /* =========================================
       14 - EXTERNAL LINKS SECURITY
    ========================================= */

    selectAll('a[target="_blank"]').forEach(link => {

        const rel = new Set(
            (link.getAttribute("rel") || "")
                .split(/\s+/)
                .filter(Boolean)
        );

        rel.add("noopener");
        rel.add("noreferrer");

        link.setAttribute("rel", [...rel].join(" "));

    });


    /* =========================================
       15 - PAGE LOADED
    ========================================= */

    document.body.classList.add("page-loaded");

    console.log(
        "%c ABOUT PAGE ",
        "background:#00103B;color:#FFFFFF;padding:8px 14px;border-radius:5px;font-weight:bold;"
    );

    console.log("About page initialized successfully.");

});document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =========================================
       01 - SELECTORS
    ========================================= */

    const select = (selector, parent = document) =>
        parent.querySelector(selector);

    const selectAll = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =========================================
       02 - NAVBAR SCROLL
    ========================================= */

    const navbar = select(".navbar");

    function handleNavbarScroll() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    handleNavbarScroll();


    /* =========================================
       03 - MOBILE NAVIGATION
    ========================================= */

    const menuToggle = select(".menu-toggle");
    const navLinks = select(".nav-links");

    function updateMenuIcon(isOpen) {

        if (!menuToggle) return;

        const icon = select("i", menuToggle);

        if (!icon) return;

        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);

    }

    function openMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.add("active");
        menuToggle.classList.add("active");

        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "إغلاق القائمة");

        updateMenuIcon(true);

    }

    function closeMenu() {

        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "فتح القائمة");

        updateMenuIcon(false);

    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", event => {

            event.stopPropagation();

            const isOpen =
                navLinks.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });

        selectAll("a", navLinks).forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 767) {
                closeMenu();
            }

        });

    }


    /* =========================================
       04 - ACTIVE NAVIGATION
    ========================================= */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    selectAll(".nav-links a").forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        let linkURL;

        try {

            linkURL = new URL(
                href,
                window.location.href
            );

        } catch {

            return;

        }

        const linkPage =
            linkURL.pathname.split("/").pop();

        const isAboutPage =
            linkPage === currentPage &&
            !linkURL.hash;

        link.classList.toggle("active", isAboutPage);

    });


    /* =========================================
       05 - SCROLL PROGRESS
    ========================================= */

    const scrollProgress = select("#scroll-progress");

    function updateScrollProgress() {

        if (!scrollProgress) return;

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = totalHeight > 0
            ? (window.scrollY / totalHeight) * 100
            : 0;

        scrollProgress.style.width = `${progress}%`;

    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();


    /* =========================================
       06 - SCROLL REVEAL
    ========================================= */

    const revealElements = selectAll(`
        .about-hero-content,
        .about-hero-image,
        .about-section-heading,
        .about-intro-text,
        .about-intro-highlights,
        .about-info-card,
        .intro-highlight-card,
        .about-tech-stack,
        .approach-card,
        .goal-content,
        .footer-brand,
        .footer-links,
        .footer-contact
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal-element");
    });

    if (
        reduceMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

    } else {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    /* =========================================
       07 - STAGGERED CARDS
    ========================================= */

    const cardGroups = [
        ".about-intro-highlights",
        ".approach-grid",
        ".about-info-card",
        ".tech-stack-list"
    ];

    cardGroups.forEach(groupSelector => {

        const group = select(groupSelector);

        if (!group) return;

        const cards = selectAll(
            ".intro-highlight-card, .approach-card, .about-info-item, span",
            group
        );

        cards.forEach((card, index) => {

            card.style.transitionDelay =
                `${Math.min(index * 80, 400)}ms`;

        });

    });


    /* =========================================
       08 - BACK TO TOP
    ========================================= */

    const backToTop = select(
        ".back-to-top, #back-to-top, .footer-top"
    );

    function updateBackToTop() {

        if (!backToTop) return;

        if (backToTop.classList.contains("footer-top")) return;

        backToTop.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    if (backToTop) {

        backToTop.addEventListener("click", event => {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });

        });

    }


    /* =========================================
       09 - SMOOTH INTERNAL LINKS
    ========================================= */

    selectAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            let target;

            try {

                target = select(href);

            } catch {

                return;

            }

            if (!target) return;

            event.preventDefault();

            const navbarHeight =
                navbar?.offsetHeight || 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight -
                15;

            window.scrollTo({
                top: targetPosition,
                behavior: reduceMotion ? "auto" : "smooth"
            });

            history.replaceState(null, "", href);

            closeMenu();

        });

    });


    /* =========================================
       10 - TECHNOLOGY HOVER EFFECT
    ========================================= */

    const techItems = selectAll(".tech-stack-list span");

    techItems.forEach(item => {

        item.addEventListener("mouseenter", () => {
            item.classList.add("tech-active");
        });

        item.addEventListener("mouseleave", () => {
            item.classList.remove("tech-active");
        });

    });


    /* =========================================
       11 - BUTTON INTERACTIONS
    ========================================= */

    const buttons = selectAll(`
        .about-btn-primary,
        .about-btn-outline,
        .goal-button,
        .nav-contact
    `);

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {
            button.classList.add("button-hover");
        });

        button.addEventListener("mouseleave", () => {
            button.classList.remove("button-hover");
        });

    });


    /* =========================================
       12 - IMAGE ERROR HANDLING
    ========================================= */

    selectAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

            console.warn(
                "Image could not be loaded:",
                image.getAttribute("src")
            );

        });

    });


    /* =========================================
       13 - FOOTER YEAR
    ========================================= */

    const currentYear = new Date().getFullYear();

    selectAll(".current-year, #current-year").forEach(element => {

        element.textContent = currentYear;

    });


    /* =========================================
       14 - EXTERNAL LINKS SECURITY
    ========================================= */

    selectAll('a[target="_blank"]').forEach(link => {

        const rel = new Set(
            (link.getAttribute("rel") || "")
                .split(/\s+/)
                .filter(Boolean)
        );

        rel.add("noopener");
        rel.add("noreferrer");

        link.setAttribute("rel", [...rel].join(" "));

    });


    /* =========================================
       15 - PAGE LOADED
    ========================================= */

    document.body.classList.add("page-loaded");

    console.log(
        "%c ABOUT PAGE ",
        "background:#00103B;color:#FFFFFF;padding:8px 14px;border-radius:5px;font-weight:bold;"
    );

    console.log("About page initialized successfully.");

});