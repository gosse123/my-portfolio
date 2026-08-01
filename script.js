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
  Le formulaire envoie les données à Web3Forms (https://web3forms.com), qui se
  charge de transformer la soumission en email envoyé à l'adresse liée à la
  clé "access_key" (définie dans le champ caché du formulaire, index.html).
  Le champ caché "botcheck" est un piège à robots fourni par Web3Forms :
  s'il est coché, la soumission est silencieusement ignorée côté serveur.
*/
const FORM_ENDPOINT = 'https://api.web3forms.com/submit';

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
        access_key: form.elements.access_key.value,
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        subject: form.elements.subject.value.trim(),
        message: form.elements.message.value.trim(),
        botcheck: form.elements.botcheck.checked
    };

    try{
        const response = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if(!response.ok || !result.success){
            throw new Error(result.message || 'Erreur d\'envoi');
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