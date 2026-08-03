/* ============================================
   MODE CLAIR / SOMBRE (persistant via localStorage)
   ============================================ */
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function applyTheme(theme){
    root.setAttribute('data-theme', theme);
}

function systemPrefersLight(){
    return window.matchMedia('(prefers-color-scheme: light)').matches;
}

(function initTheme(){
    const saved = localStorage.getItem('portfolio-theme');
    applyTheme(saved || (systemPrefersLight() ? 'light' : 'dark'));
})();

// Tant que l'utilisateur n'a pas cliqué sur le bouton (donc pas de préférence
// enregistrée), le site suit les changements de thème du système en direct.
window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    if(!localStorage.getItem('portfolio-theme')){
        applyTheme(e.matches ? 'light' : 'dark');
    }
});

themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
});

/* ============================================
   MENU MOBILE
   ============================================ */
const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuIcon.classList.toggle('bx-x');
});

navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
    });
});

/* ============================================
   NAV ACTIVE AU SCROLL
   ============================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`nav a[data-section="${entry.target.id}"]`);
            if(activeLink) activeLink.classList.add('active');
        }
    });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

sections.forEach(section => navObserver.observe(section));

/* ============================================
   EFFET DE FRAPPE (TYPING) DANS LE HERO
   ============================================ */
const typedTextEl = document.getElementById('typed-text');
const words = ['Développeur Web', 'Développeur Backend', 'Créateur de Toolé', 'Étudiant en Info & Maths'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop(){
    const currentWord = words[wordIndex];

    if(isDeleting){
        typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 45 : 90;

    if(!isDeleting && charIndex === currentWord.length){
        speed = 1800;
        isDeleting = true;
    } else if(isDeleting && charIndex === 0){
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeLoop, speed);
}

if(typedTextEl){
    if(prefersReducedMotion){
        typedTextEl.textContent = words[0];
    } else {
        typeLoop();
    }
}

/* ============================================
   ANIMATIONS AU SCROLL (fade-in)
   ============================================ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================
   BOUTON RETOUR EN HAUT
   ============================================ */
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if(window.scrollY > 500){
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

/* ============================================
   ANNÉE DANS LE FOOTER
   ============================================ */
document.getElementById('year').textContent = new Date().getFullYear();
