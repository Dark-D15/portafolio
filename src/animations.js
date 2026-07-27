import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

// ════════════════════════════════════════════════════
// UTILIDAD — split texto en spans por letra
// ════════════════════════════════════════════════════
function splitLetters(el) {
    const text = el.innerText;
    el.innerHTML = text.split("").map(ch =>
        ch === " "
            ? `<span style="display:inline-block;width:0.3em"> </span>`
            : `<span style="display:inline-block">${ch}</span>`
    ).join("");
    return el.querySelectorAll("span");
}

// ════════════════════════════════════════════════════
// GLITCH — efecto en un elemento
// ════════════════════════════════════════════════════
function glitchEffect(el, delay = 0) {
    const tl = gsap.timeline({ delay });

    tl.to(el, {
        skewX: 8,
        duration: 0.08,
        ease: "power4.inOut"
    })
    .to(el, { skewX: -6, duration: 0.06 })
    .to(el, { skewX: 4,  duration: 0.05 })
    .to(el, { skewX: 0,  duration: 0.04 });

    return tl;
}

// ════════════════════════════════════════════════════
// HERO
// ════════════════════════════════════════════════════
export function animateHero() {
    const tl = gsap.timeline({ delay: 0.1 });

    // ── Letra grande (D) ──
    const bigLetter = document.querySelector(".hero-name-letreP");
    if (bigLetter) {
        tl.from(bigLetter, {
            opacity: 0,
            x: -80,
            skewX: 15,
            duration: 0.9,
            ease: "power4.out"
        });
        // glitch sobre la D después de entrar
        tl.add(glitchEffect(bigLetter), "-=0.1");
    }

    // ── Resto del nombre — letra por letra por línea ──
const namePart = document.querySelector(".hero-leter2");
if (namePart) {
    // Separa en dos contenedores sin tocar el br
    namePart.innerHTML = `
        <div class="anim-line-1">arwin</div>
        <div class="anim-line-2"><span style="color:var(--accent)">ionicio</span></div>
    `;

    const line1 = splitLetters(document.querySelector(".anim-line-1"));
    const line2 = splitLetters(document.querySelector(".anim-line-2"));

    tl.from(line1, {
        opacity: 0,
        y: 40,
        rotationX: -90,
        skewX: 10,
        duration: 0.05,
        stagger: 0.04,
        ease: "power3.out",
        transformOrigin: "0% 50%"
    }, "-=0.5")
    .from(line2, {
        opacity: 0,
        y: 40,
        rotationX: -90,
        skewX: 10,
        duration: 0.05,
        stagger: 0.04,
        ease: "power3.out",
        transformOrigin: "0% 50%"
    }, "-=0.3");
}

    // ── Tagline — efecto typewriter ──
    const tagline = document.querySelector(".hero-tagline");
    if (tagline) {
        const originalText = tagline.innerText;
        tagline.innerText = "";
        tl.to(tagline, {
            opacity: 1,
            duration: 0.01
        })
        .to(tagline, {
            text: {
                value: originalText,
                delimiter: ""
            },
            duration: originalText.length * 0.01,
            ease: "none"
        }, "-=0.2");
    }

    // ── Botones ──
    tl.from(".hero-actions a", {
        opacity: 0,
        y: 20,
        skewX: 8,
        duration: 0.5,
        stagger: 0.15,
        ease: "power3.out"
    }, "-=0.3");

    // ── Scroll hint ──
    tl.from(".hero-scroll", {
        opacity: 0,
        x: -20,
        duration: 0.5,
        ease: "power2.out"
    }, "-=0.2");

    // ── Grid SVG ──


    // ── Glitch recurrente en el nombre cada 6s ──
    if (bigLetter) {
        gsap.delayedCall(3, function repeat() {
            glitchEffect(bigLetter);
            gsap.delayedCall(6, repeat);
        });
    }
}

// ════════════════════════════════════════════════════
// SCROLL — secciones
// ════════════════════════════════════════════════════
export function animateOnScroll() {

    // ── Títulos — entran desde la izquierda ──
    gsap.utils.toArray(".section-title").forEach(el => {
        gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 85%" },
            opacity: 0,
            x: -60,
            skewX: 6,
            duration: 0.9,
            ease: "power4.out"
        });
    });

    // ── Divisor — crece desde la izquierda ──
    gsap.utils.toArray(".section-divider").forEach(el => {
        gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 88%" },
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.7,
            ease: "power3.out"
        });
    });

    // Ejecuta la función después de 3 segundos
gsap.delayedCall(2, () => {
    // ── Tarjetas de proyectos — rotación 3D ──
    gsap.utils.toArray(".project-card").forEach((card, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: "top 92%" },
            opacity: 0,
            y: 60,
            x: dir * 30,
            rotationY: dir * 12,
            skewX: dir * 4,
            duration: 0.8,
            delay: i * 0.07,
            ease: "power3.out",
            transformOrigin: "center center"
        });
    });
});


    

    // Ejecuta la función después de 3 segundos
gsap.delayedCall(2, () => {
        //Skill cards — rotación 3D y entrada desde izquierda/derecha
        gsap.utils.toArray(".skill-card").forEach((card, i) => {
        const fromLeft = i % 2 === 0;
        gsap.from(card, {
            scrollTrigger: { trigger: card, start: "top 92%" },
            opacity: 0,
            x: fromLeft ? -50 : 50,
            rotationY: fromLeft ? -8 : 8,
            duration: 0.7,
            delay: i * 0.06,
            ease: "power3.out"
        });
    });
});



    // ── Links de contacto — entran desde la izquierda ──
    gsap.utils.toArray(".contact-link-item").forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: { trigger: item, start: "top 90%" },
            opacity: 0,
            x: -40,
            skewX: 5,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power3.out"
        });
    });

    // ── Formulario — entra desde la derecha ──
    const form = document.querySelector(".contact-form");
    if (form) {
        gsap.from(form, {
            scrollTrigger: { trigger: form, start: "top 88%" },
            opacity: 0,
            x: 50,
            duration: 0.8,
            ease: "power3.out"
        });
    }

    // ── Nav — aparece desde arriba ──
    gsap.from("#navbar", {
        y: -60,
        opacity: 0,
        duration: 0.8,
        delay: 0.1,
        ease: "power3.out"
    });
}