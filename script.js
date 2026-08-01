/* ============================================
   MODE CLAIR / SOMBRE (persistant via localStorage)
   ============================================ */
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function applyTheme(theme){
    root.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
}

(function initTheme(){
    const saved = localStorage.getItem('portfolio-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(saved || (prefersLight ? 'light' : 'dark'));
})();

themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'light' ? 'dark' : 'light');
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

/* ============================================
   FORMULAIRE DE CONTACT (validation + envoi)
   ============================================ */
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const formStatus = document.getElementById('form-status');

/*
  IMPORTANT — Ce formulaire est prêt à fonctionner mais nécessite un point de chute
  pour recevoir réellement les emails, car un site statique ne peut pas envoyer
  d'emails par lui-même. Deux options simples et gratuites :

  1) Formspree (https://formspree.io) : crée un compte, récupère ton endpoint
     du type "https://formspree.io/f/xxxxxxx" et remplace FORM_ENDPOINT ci-dessous.

  2) Web3Forms (https://web3forms.com) : gratuit, sans backend, fonctionne aussi
     avec un simple fetch() comme ci-dessous.

  Tant que FORM_ENDPOINT n'est pas renseigné, le formulaire simule un envoi
  réussi côté front (utile pour tester le design et l'UX).
*/
const FORM_ENDPOINT = ''; // <-- colle ici ton endpoint Formspree ou Web3Forms

const validators = {
    name: (value) => value.trim().length >= 2 ? '' : 'Merci d\'indiquer votre nom complet.',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Adresse email invalide.',
    subject: (value) => value.trim().length >= 3 ? '' : 'Le sujet doit contenir au moins 3 caractères.',
    message: (value) => value.trim().length >= 10 ? '' : 'Votre message doit contenir au moins 10 caractères.'
};

function validateField(field){
    const formGroup = field.closest('.form-group');
    const errorEl = formGroup.querySelector('.error-msg');
    const errorMessage = validators[field.name](field.value);

    if(errorMessage){
        formGroup.classList.add('invalid');
        errorEl.textContent = errorMessage;
        return false;
    } else {
        formGroup.classList.remove('invalid');
        errorEl.textContent = '';
        return true;
    }
}

['name', 'email', 'subject', 'message'].forEach(fieldName => {
    const field = form.elements[fieldName];
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
        if(field.closest('.form-group').classList.contains('invalid')){
            validateField(field);
        }
    });
});

function showStatus(message, type){
    formStatus.textContent = message;
    formStatus.className = `form-status ${type}`;
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fields = ['name', 'email', 'subject', 'message'].map(name => form.elements[name]);
    const allValid = fields.map(validateField).every(Boolean);

    if(!allValid){
        showStatus('Merci de corriger les champs indiqués avant d\'envoyer.', 'error');
        return;
    }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    formStatus.className = 'form-status';

    const payload = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        subject: form.elements.subject.value.trim(),
        message: form.elements.message.value.trim()
    };

    try{
        if(FORM_ENDPOINT){
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(payload)
            });

            if(!response.ok) throw new Error('Erreur d\'envoi');
        } else {
            // Simulation d'un envoi (aucun endpoint configuré pour le moment)
            await new Promise(resolve => setTimeout(resolve, 1200));
        }

        showStatus('Message envoyé avec succès ! Je vous répondrai rapidement.', 'success');
        form.reset();
    } catch(error){
        showStatus('Une erreur est survenue. Réessayez ou écrivez-moi directement par email.', 'error');
    } finally{
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
    }
});
