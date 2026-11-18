/* =========================================
   KRISHNA JHA — PORTFOLIO INTERACTIONS
========================================= */

(() => {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ---------- Footer year ---------- */

    const footerYear = $(".footer-year");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }


    /* ---------- Navbar ---------- */

    const navbar = $(".navbar");

    function updateNavbar() {
        navbar?.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );
    }

    updateNavbar();


    /* ---------- Scroll progress ---------- */

    const progress = $(".scroll-progress");

    let scrollScheduled = false;

    function updateScroll() {
        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = documentHeight > 0
            ? (window.scrollY / documentHeight) * 100
            : 0;

        if (progress) {
            progress.style.width =
                `${Math.min(100, Math.max(0, percentage))}%`;
        }

        updateNavbar();

        scrollScheduled = false;
    }

    window.addEventListener("scroll", () => {
        if (scrollScheduled) return;

        scrollScheduled = true;

        requestAnimationFrame(updateScroll);

    }, { passive: true });


    /* ---------- Mobile navigation ---------- */

    const menuButton = $(".menu-toggle");
    const navLinks = $(".nav-links");

    if (menuButton && navLinks && navbar) {

        function closeMenu() {
            navLinks.classList.remove("menu-open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open navigation"
            );
        }

        function toggleMenu() {
            const isOpen =
                menuButton.getAttribute("aria-expanded") === "true";

            menuButton.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Open navigation" : "Close navigation"
            );

            navLinks.classList.toggle("menu-open", !isOpen);
        }

        menuButton.addEventListener("click", toggleMenu);

        $$(".nav-links a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        document.addEventListener("click", event => {
            if (!navbar.contains(event.target)) {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) {
                closeMenu();
            }
        });

    }


    /* ---------- Scroll reveal ---------- */

    const revealElements = $$(".reveal");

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

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    }


    /* ---------- Active navigation ---------- */

    const navigationLinks = $$(".nav-links a[href^='#']");

    const sections = navigationLinks
        .map(link => $(link.getAttribute("href")))
        .filter(Boolean);

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    navigationLinks.forEach(link => {

                        const active =
                            link.getAttribute("href") ===
                            `#${entry.target.id}`;

                        link.classList.toggle("active", active);

                        if (active) {
                            link.setAttribute(
                                "aria-current",
                                "location"
                            );
                        } else {
                            link.removeAttribute("aria-current");
                        }

                    });

                });

            },
            {
                rootMargin: "-25% 0px -60% 0px",
                threshold: 0
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    /* ---------- Initialize ---------- */

    console.log("Krishna Jha portfolio initialized.");

})();