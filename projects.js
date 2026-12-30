
document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       01 - PROJECT FILTERS
    ========================================= */

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const emptyMessage = document.querySelector(".projects-empty");

    if (filterButtons.length && projectCards.length) {

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                const filter = button.dataset.filter;
                let visibleCount = 0;

                // Update active button
                filterButtons.forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                // Filter projects
                projectCards.forEach(card => {

                    const category = card.dataset.category;

                    const shouldShow =
                        filter === "all" || category === filter;

                    card.hidden = !shouldShow;

                    if (shouldShow) {
                        visibleCount++;
                    }

                });

                // Empty message
                if (emptyMessage) {
                    emptyMessage.hidden = visibleCount !== 0;
                }

            });

        });

    }


    /* =========================================
       02 - PROJECT CARDS REVEAL
    ========================================= */

    const cards = document.querySelectorAll(".project-card");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("project-visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        cards.forEach(card => {
            card.classList.add("project-reveal");
            revealObserver.observe(card);
        });

    } else {

        cards.forEach(card => {
            card.classList.add("project-visible");
        });

    }


    /* =========================================
       03 - PROJECT COUNTER
    ========================================= */

    const projectCount = document.querySelector(
        ".projects-hero-meta strong"
    );

    if (projectCount) {
        projectCount.textContent = String(projectCards.length).padStart(2, "0");
    }


    /* =========================================
       04 - FILTER ACCESSIBILITY
    ========================================= */

    filterButtons.forEach(button => {

        button.setAttribute(
            "aria-pressed",
            button.classList.contains("active") ? "true" : "false"
        );

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.setAttribute("aria-pressed", "false");
            });

            button.setAttribute("aria-pressed", "true");

        });

    });

});
