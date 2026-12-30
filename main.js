
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const select = (selector, parent = document) =>
        parent.querySelector(selector);

    const selectAll = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* =========================================
       01 - NAVBAR SCROLL
    ========================================= */

    const navbar = select(".navbar");

    function handleNavbarScroll() {
        if (!navbar) return;
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    }

    window.addEventListener("scroll", handleNavbarScroll, {
        passive: true
    });

    handleNavbarScroll();

    /* =========================================
       02 - MOBILE NAVIGATION
    ========================================= */

    const menuToggle = select(
        ".menu-toggle, .nav-toggle, #menu-toggle"
    );

    const navLinks = select(".nav-links");

    function updateMenuIcon(isOpen) {
        if (!menuToggle) return;

        const icon = select("i", menuToggle);
        if (!icon) return;

        icon.classList.toggle("fa-bars", !isOpen);
        icon.classList.toggle("fa-xmark", isOpen);
    }

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");

        updateMenuIcon(false);
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            const isOpen = !navLinks.classList.contains("active");

            navLinks.classList.toggle("active", isOpen);
            menuToggle.classList.toggle("active", isOpen);

            document.body.classList.toggle("menu-open", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            updateMenuIcon(isOpen);
        });

        navLinks.addEventListener("click", (event) => {
            const link = event.target.closest("a");

            if (!link) return;

            closeMenu();
        });

        document.addEventListener("click", (event) => {
            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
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
       03 - ACTIVE NAVIGATION
    ========================================= */

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const currentHash = window.location.hash;

    selectAll(".nav-links a").forEach((link) => {
        const href = link.getAttribute("href");

        if (!href) return;

        let linkURL;

        try {
            linkURL = new URL(href, window.location.href);
        } catch {
            return;
        }

        const linkPage = linkURL.pathname.split("/").pop();

        const samePage = linkPage === currentPage;
        const sameHash =
            linkURL.hash && linkURL.hash === currentHash;

        if ((samePage && !linkURL.hash) || sameHash) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    /* =========================================
       04 - COUNTERS
    ========================================= */

    const counters = selectAll(".counter, [data-counter]");

    function animateCounter(counter) {
        if (counter.dataset.started === "true") return;

        counter.dataset.started = "true";

        const target = Number(
            counter.dataset.target ||
            counter.dataset.counter ||
            counter.textContent.replace(/[^\d.-]/g, "")
        );

        if (!Number.isFinite(target)) return;

        const duration = reduceMotion ? 0 : 1800;
        const startTime = performance.now();

        function updateCounter(time) {
            const progress = duration === 0
                ? 1
                : Math.min((time - startTime) / duration, 1);

            const eased = 1 - Math.pow(1 - progress, 4);

            counter.textContent = Math.floor(target * eased);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if ("IntersectionObserver" in window) {
        const counterObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.35 }
        );

        counters.forEach((counter) => {
            counterObserver.observe(counter);
        });
    } else {
        counters.forEach(animateCounter);
    }

    /* =========================================
       05 - SCROLL REVEAL
    ========================================= */

    const revealElements = selectAll(
        "[data-reveal], .reveal-on-scroll"
    );

    if (reduceMotion || !("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
            element.classList.add("is-visible");
        });
    } else {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    }

    /* =========================================
       06 - CLICKABLE CARDS
    ========================================= */

    selectAll("[data-link]").forEach((card) => {
        const destination = card.dataset.link;

        if (!destination) return;

        card.addEventListener("click", (event) => {
            if (event.target.closest("a, button")) return;

            window.location.href = destination;
        });

        card.addEventListener("keydown", (event) => {
            if (event.target !== card) return;

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {
                event.preventDefault();
                window.location.href = destination;
            }
        });
    });

    /* =========================================
       07 - SKILL PROGRESS
    ========================================= */

    const skillBars = selectAll("[data-skill-progress]");

    function animateSkillBar(bar) {
        if (bar.dataset.animated === "true") return;

        const value = Math.min(
            100,
            Math.max(
                0,
                Number(bar.dataset.skillProgress) || 0
            )
        );

        bar.dataset.animated = "true";
        bar.style.width = value + "%";
        bar.setAttribute("aria-valuenow", value);
    }

    if ("IntersectionObserver" in window) {
        const skillObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateSkillBar(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.3 }
        );

        skillBars.forEach((bar) => {
            skillObserver.observe(bar);
        });
    } else {
        skillBars.forEach(animateSkillBar);
    }

    /* =========================================
       08 - BACK TO TOP
    ========================================= */

    const backToTop = select(
        ".back-to-top, #back-to-top"
    );

    function updateBackToTop() {
        if (!backToTop) return;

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
        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });
        });
    }

    /* =========================================
       09 - SCROLL PROGRESS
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

        scrollProgress.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateScrollProgress, {
        passive: true
    });

    window.addEventListener("resize", updateScrollProgress);

    updateScrollProgress();

    /* =========================================
       10 - SMOOTH INTERNAL LINKS
    ========================================= */

    selectAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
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

            target.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "start"
            });

            history.replaceState(null, "", href);
        });
    });

    /* =========================================
       11 - PROJECT FILTER
    ========================================= */

    const filterButtons = selectAll(".filter-btn");
    const projectCards = selectAll(".project-card");
    const projectsEmpty = select(".projects-empty");

    if (filterButtons.length && projectCards.length) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const filter = button.dataset.filter;

                if (!filter) return;

                filterButtons.forEach((item) => {
                    item.classList.remove("active");
                    item.setAttribute("aria-pressed", "false");
                });

                button.classList.add("active");
                button.setAttribute("aria-pressed", "true");

                let visibleCount = 0;

                projectCards.forEach((card) => {
                    const matches =
                        filter === "all" ||
                        card.dataset.category === filter;

                    card.hidden = !matches;

                    if (matches) visibleCount++;
                });

                if (projectsEmpty) {
                    projectsEmpty.hidden = visibleCount > 0;
                }
            });
        });
    }

    /* =========================================
       12 - FAQ ACCORDION
    ========================================= */

    const faqItems = selectAll("[data-faq-item]");

    faqItems.forEach((item) => {
        const trigger = select("[data-faq-trigger]", item);
        const content = select("[data-faq-content]", item);

        if (!trigger || !content) return;

        trigger.setAttribute("aria-expanded", "false");
        content.hidden = true;

        trigger.addEventListener("click", () => {
            const isOpen =
                trigger.getAttribute("aria-expanded") === "true";

            faqItems.forEach((otherItem) => {
                const otherTrigger = select(
                    "[data-faq-trigger]",
                    otherItem
                );

                const otherContent = select(
                    "[data-faq-content]",
                    otherItem
                );

                if (!otherTrigger || !otherContent) return;

                otherTrigger.setAttribute(
                    "aria-expanded",
                    "false"
                );

                otherContent.hidden = true;
                otherItem.classList.remove("active");
            });

            if (!isOpen) {
                trigger.setAttribute("aria-expanded", "true");
                content.hidden = false;
                item.classList.add("active");
            }
        });
    });

    /* =========================================
       13 - CONTACT FORM VALIDATION
    ========================================= */

    selectAll("form[data-contact-form]").forEach((form) => {
        const status = select("[data-form-status]", form);

        selectAll("input, textarea, select", form).forEach((field) => {
            field.addEventListener("input", () => {
                if (field.checkValidity()) {
                    field.classList.remove("invalid");
                    field.removeAttribute("aria-invalid");
                }
            });
        });

        form.addEventListener("submit", (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();

                form.querySelectorAll(
                    "input, textarea, select"
                ).forEach((field) => {
                    if (!field.checkValidity()) {
                        field.classList.add("invalid");
                        field.setAttribute("aria-invalid", "true");
                    }
                });

                if (status) {
                    status.textContent =
                        "من فضلك راجع البيانات المطلوبة.";

                    status.className = "form-status error";
                }

                const firstInvalid = select(":invalid", form);

                if (firstInvalid) firstInvalid.focus();
            }
        });
    });

    /* =========================================
       14 - CURRENT YEAR
    ========================================= */

    selectAll(".current-year, #current-year").forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    /* =========================================
       15 - IMAGE FALLBACK
    ========================================= */

    selectAll("img").forEach((image) => {
        image.addEventListener("error", () => {
            image.classList.add("image-error");
            image.setAttribute("data-image-error", "true");
        });
    });

    /* =========================================
       16 - EXTERNAL LINKS SECURITY
    ========================================= */

    selectAll('a[target="_blank"]').forEach((link) => {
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
       17 - PREVENT EMPTY LINKS
    ========================================= */

    selectAll('a[href="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
        });
    });

    /* =========================================
       18 - INITIALIZATION
    ========================================= */

    console.log(
        "%c Youssef Shebel Portfolio ",
        "background:#00103B;color:#FFFFFF;padding:8px 14px;border-radius:5px;font-weight:bold;"
    );

    console.log("Website initialized successfully.");

});
