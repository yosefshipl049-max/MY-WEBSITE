document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const select = (selector, parent = document) =>
    parent.querySelector(selector);

  const selectAll = (selector, parent = document) => [
    ...parent.querySelectorAll(selector),
  ];

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const navbar = select(".navbar");
  const menuToggle = select(".menu-toggle");
  const navLinks = select(".nav-links");
  const progressBar = select("#scroll-progress");

  /* =========================================
       NAVBAR SCROLL
    ========================================= */

  const handleNavbarScroll = () => {
    if (!navbar) return;

    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };

  /* =========================================
       MOBILE MENU
    ========================================= */

  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");

    const icon = select("i", menuToggle);

    if (icon) {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  };

  const openMenu = () => {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.add("active");
    navLinks.classList.add("active");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");

    const icon = select("i", menuToggle);

    if (icon) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    }
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

      isOpen ? closeMenu() : openMenu();
    });

    selectAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        !menuToggle.contains(event.target) &&
        !navLinks.contains(event.target)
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
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }

  /* =========================================
       SCROLL PROGRESS
    ========================================= */

  const updateProgress = () => {
    if (!progressBar) return;

    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

    progressBar.style.width = `${progress}%`;
  };

  /* =========================================
       ACTIVE NAVIGATION
    ========================================= */

  const currentPage =
    window.location.pathname.split("/").pop().toLowerCase() || "index.html";

  selectAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");

    if (!href) return;

    const linkPage = href.split("#")[0].split("/").pop().toLowerCase();

    link.classList.toggle("active", linkPage === currentPage);
  });
  /* =========================================
       SCROLL REVEAL
    ========================================= */

  const revealElements = selectAll(`
        .skills-hero-content,
        .skills-code-window,
        .skills-overview,
        .skill-category-card,
        .workflow-card,
        .skills-cta,
        .skills-footer .footer-main
    `);

  if (!reduceMotion && "IntersectionObserver" in window) {
    revealElements.forEach((element) => {
      element.classList.add("reveal-element");
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  }

  /* =========================================
       STAGGERED CARDS
    ========================================= */

  const cardGroups = [".skill-categories-grid", ".skills-workflow-grid"];

  cardGroups.forEach((groupSelector) => {
    const group = select(groupSelector);

    if (!group) return;

    selectAll(".skill-category-card, .workflow-card", group).forEach(
      (card, index) => {
        card.style.setProperty("--card-index", index);
      },
    );
  });

  /* =========================================
       SKILL CARD INTERACTIONS
    ========================================= */

  selectAll(".skill-category-card, .workflow-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("card-hover");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("card-hover");
    });
  });

  /* =========================================
       TECHNOLOGY ITEMS
    ========================================= */

  selectAll(".tech-item, .technology-item").forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("tech-active");
    });
  });

  /* =========================================
       SMOOTH SCROLL
    ========================================= */

  selectAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = select(targetId);

      if (!target) return;

      event.preventDefault();

      const navbarHeight = navbar ? navbar.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - navbarHeight - 15;

      window.scrollTo({
        top: targetPosition,
        behavior: reduceMotion ? "auto" : "smooth",
      });

      history.replaceState(null, "", targetId);

      closeMenu();
    });
  });

  /* =========================================
       BACK TO TOP
    ========================================= */

  const backToTop = select(".back-to-top, #back-to-top");

  if (backToTop) {
    backToTop.addEventListener("click", (event) => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    });
  }

  /* =========================================
       FOOTER YEAR
    ========================================= */

  selectAll(".current-year, #current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  /* =========================================
       IMAGE FALLBACK
    ========================================= */

  selectAll("img").forEach((image) => {
    image.addEventListener("error", () => {
      image.classList.add("image-error");
    });
  });

  /* =========================================
       EXTERNAL LINKS SECURITY
    ========================================= */

  selectAll('a[target="_blank"]').forEach((link) => {
    link.setAttribute("rel", "noopener noreferrer");
  });

  /* =========================================
       PAGE LOADED
    ========================================= */

  document.body.classList.add("page-loaded");

  /* =========================================
       SCROLL EVENTS
    ========================================= */

  handleNavbarScroll();
  updateProgress();

  window.addEventListener(
    "scroll",
    () => {
      handleNavbarScroll();
      updateProgress();
    },
    { passive: true },
  );

  console.log("Skills Page Initialized Successfully");
});
