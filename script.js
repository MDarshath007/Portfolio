// =========================
// DARK / LIGHT MODE
// Dark navy is the default. The choice is saved in localStorage ("theme").
// =========================

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function updateThemeButton() {
    const isLight = root.classList.contains("light");
    themeToggle.textContent = isLight ? "🌙" : "☀️";
    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

themeToggle.addEventListener("click", () => {
    root.classList.toggle("light");

    try {
        localStorage.setItem(
            "theme",
            root.classList.contains("light") ? "light" : "dark"
        );
    } catch (e) {
        // Storage can be unavailable (private mode); the toggle still works.
    }

    updateThemeButton();
});

// The saved theme is applied by a small inline script in <head>;
// here we only sync the button icon.
updateThemeButton();


// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-links");

function setMenu(open) {
    navMenu.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", () => {
    setMenu(!navMenu.classList.contains("open"));
});

navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        setMenu(false);
    }
});

document.addEventListener("click", (e) => {
    if (
        navMenu.classList.contains("open") &&
        !navMenu.contains(e.target) &&
        !menuToggle.contains(e.target)
    ) {
        setMenu(false);
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 1080) {
        setMenu(false);
    }
});


// =========================
// TYPING EFFECT
// =========================

const typingText = document.getElementById("typing");

const roles = [
    "B.Tech CSBS Student",
    "Frontend Developer (React)",
    "Linux & Docker Learner",
    "Cloud Fundamentals Learner"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {
    typingText.textContent = roles[0];
} else {
    typeEffect();
}


// =========================
// BACK TO TOP BUTTON
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(
    ".section, .project-card, .skill-card, .certificate-card, .learn-card"
);

revealElements.forEach((el) => {
    el.classList.add("hidden");
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                entry.target.classList.remove("hidden");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.1
    }
);

revealElements.forEach((el) => {
    observer.observe(el);
});


// =========================
// ACTIVE NAV LINK
// =========================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    // At the very bottom of the page, highlight the last section
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = sections[sections.length - 1].getAttribute("id");
    }

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${current}`
        ) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


// =========================
// SMOOTH NAVIGATION
// =========================

document.querySelectorAll('a[href^="#"]')
    .forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth"
                });
            }

        });

    });


// =========================
// YEAR AUTO UPDATE
// =========================

const footerYear = document.getElementById("year");

if (footerYear) {
    footerYear.textContent =
        new Date().getFullYear();
}


// =========================
// CONSOLE MESSAGE
// =========================

console.log(
    "Portfolio developed by Mohammed Arshath A 🚀"
);
