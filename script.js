
/* ==========================================
   KRISHNA JHA — PORTFOLIO ENGINE
   Main interactions
========================================== */

(() => {
    "use strict";

    // DOM helpers
    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    // Accessibility preference
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* ======================================
       FOOTER YEAR
    ====================================== */

    const footerYear = $(".footer-year");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }


    /* ======================================
       NAVIGATION
    ====================================== */

    const navbar = $(".navbar");
    const menuButton = $(".menu-toggle");
    const navLinks = $(".nav-links");

    function updateNavbar() {
        navbar?.classList.toggle(
            "scrolled",
            window.scrollY > 30
        );
    }

    function closeMenu() {
        if (!menuButton || !navLinks) return;

        navLinks.classList.remove("menu-open");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Open navigation"
        );

        document.body.classList.remove("menu-active");
    }

    function toggleMenu() {
        if (!menuButton || !navLinks) return;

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

        document.body.classList.toggle("menu-active", !isOpen);
    }

    if (menuButton && navLinks) {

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
            if (
                navbar &&
                !navbar.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 850) {
                closeMenu();
            }
        });

    }


    /* ======================================
       SCROLL PROGRESS
    ====================================== */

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

    updateScroll();


    /* ======================================
       SCROLL REVEAL
    ====================================== */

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


    /* ======================================
       ACTIVE NAVIGATION
    ====================================== */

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


    /* ======================================
       CARD HOVER ACCESSIBILITY
    ====================================== */

    const projectCards = $$(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("focusin", () => {
            card.classList.add("card-focused");
        });

        card.addEventListener("focusout", event => {

            if (!card.contains(event.relatedTarget)) {
                card.classList.remove("card-focused");
            }

        });

    });


    /* ======================================
       MARQUEE PAUSE ON HOVER
    ====================================== */

    const marquee = $(".marquee-track");

    if (marquee && !reduceMotion) {

        marquee.addEventListener("mouseenter", () => {
            marquee.style.animationPlayState = "paused";
        });

        marquee.addEventListener("mouseleave", () => {
            marquee.style.animationPlayState = "running";
        });

    }


    /* ======================================
       INITIALIZATION
    ====================================== */

    console.log(
        "%c KRISHNA JHA ",
        "background:#f0a36a;color:#090a0c;font-size:18px;font-weight:bold;padding:8px 14px;"
    );

    console.log(
        "%cIdeas are everywhere. Build something.",
        "color:#f0a36a;font-size:12px;"
    );

    console.log("Portfolio successfully initialized.");

})();
