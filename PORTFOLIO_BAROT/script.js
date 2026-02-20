// Smooth scroll to section
function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
    }
    closeMobileNav();
}

// Hamburger menu
const hamburger = document.getElementById("hamburger");
const navMobile = document.getElementById("navMobile");

function toggleMobileNav() {
    navMobile.classList.toggle("open");
    hamburger.classList.toggle("active");
}

function closeMobileNav() {
    navMobile.classList.remove("open");
    hamburger.classList.remove("active");
}

if (hamburger) {
    hamburger.addEventListener("click", toggleMobileNav);
}

// Close mobile nav when clicking a link (handled in scrollToSection and via anchor)
document.querySelectorAll(".nav-mobile a").forEach(function (link) {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (href && href.startsWith("#")) {
            closeMobileNav();
        }
    });
});

// Update page indicator on scroll
const sections = [
    { id: "home", label: "01" },
    { id: "bio", label: "02" },
    { id: "skills", label: "03" },
    { id: "lab", label: "04" }
];

const pageIndicator = document.getElementById("pageIndicator");

function updatePageIndicator() {
    if (!pageIndicator) return;
    const scrollY = window.scrollY;
    const viewportMid = scrollY + window.innerHeight * 0.4;

    for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= viewportMid) {
            pageIndicator.textContent = "Page | " + sections[i].label;
            break;
        }
    }
}

window.addEventListener("scroll", updatePageIndicator);
window.addEventListener("load", updatePageIndicator);