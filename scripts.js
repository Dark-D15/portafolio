import { animateHero, animateOnScroll } from "./src/animations.js";
// ─── CURSOR PERSONALIZADO ───────────────────
const cursor = document.getElementById("cursor");
const ring   = document.getElementById("cursorRing");
let mx=0, my=0, rx=0, ry=0;

document.addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; });
//python3 -m http.server 8000
//http://localhost:8000
function animCursor() {
    cursor.style.left = mx + "px";
    cursor.style.top  = my + "px";
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + "px";
    ring.style.top  = ry + "px";
    requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll("a, button, .project-card, .skill-card").forEach(el => {
    el.addEventListener("mouseenter", () => { cursor.classList.add("hover"); ring.classList.add("hover"); });
    el.addEventListener("mouseleave", () => { cursor.classList.remove("hover"); ring.classList.remove("hover"); });
});

// ─── NAV SCROLL ─────────────────────────────
window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 60);
});

// ─── REVEAL ON SCROLL ───────────────────────
//const reveals = document.querySelectorAll(".reveal");
//const observer = new IntersectionObserver((entries) => {
//    entries.forEach((entry, i) => {
//        if (entry.isIntersecting) {
//            entry.target.style.transitionDelay = (i % 4) * 0.08 + "s";
//            entry.target.classList.add("visible");
//            observer.unobserve(entry.target);
//        }
//    });
//}, { threshold: 0.12 });
//
//reveals.forEach(el => observer.observe(el));

animateHero();
animateOnScroll();