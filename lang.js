/* ===================================================================
   Multi-Language Support — ES / EN / IT
   =================================================================== */

const translations = {

    /* -------------------- Español -------------------- */
    es: {
        // Navigation
        nav_home: "Inicio",
        nav_about: "Sobre mí",
        nav_skills: "Habilidades",
        nav_personal: "Proyectos Personales",
        nav_professional: "Desarrollo Profesional",
        nav_experience: "Experiencia",
        nav_contact: "Contacto",

        // Home
        home_hello: "¡Hola, soy",
        home_name: "Andrea Martin",
        home_role: "Desarrolladora Web ",
        home_desc: "Me apasiona crear experiencias visuales modernas, limpias e intuitivas. Transforma tu visión en una realidad digital conmigo.",
        btn_projects: "Ver Proyectos",
        btn_contact: "Contactar",

        // About
        about_title: 'Sobre <span>mí</span>',
        about_subtitle: "Más que código, diseño y pasión.",
        about_text_1: "Soy una profesional enfocada en el detalle. Disfruto construyendo interfaces elegantes y resolviendo problemas complejos de manera eficiente. Mi objetivo siempre es unir la estética visual con la solidez funcional.",
        about_studies: "Estudios",
        about_studies_desc: "Ingeniería / Desarrollo de Software",
        about_exp: "Experiencia",
        about_exp_desc: "+3 Años en Desarrollo Web",
        btn_cv: 'Descargar CV <i class="bx bx-download"></i>',

        // Skills
        skills_title: 'Mis <span>Habilidades</span>',

        // Projects
        personal_title: 'Proyectos <span>Personales</span>',
        pro_title: 'Trabajo <span>Profesional</span>',

        // Timeline
        timeline_title: 'Trayectoria y <span>Experiencia</span>',

        // Contact
        contact_title: 'Ponte en <span>Contacto</span>',
        contact_btn: 'Enviar Mensaje <i class="bx bx-send"></i>',

        // Typed.js words
        typed_words: ["Creativa", "Frontend", "UI/UX Enthusiast"],

        // Placeholders
        ph_name: "Nombre completo",
        ph_email: "Email",
        ph_phone: "Teléfono (Opcional)",
        ph_subject: "Asunto",
        ph_message: "Tu mensaje...",
    },

    /* -------------------- English -------------------- */
    en: {
        nav_home: "Home",
        nav_about: "About",
        nav_skills: "Skills",
        nav_personal: "Personal Projects",
        nav_professional: "Professional Work",
        nav_experience: "Experience",
        nav_contact: "Contact",

        home_hello: "Hello, I'm",
        home_name: "Andrea Martin",
        home_role: "Web Developer ",
        home_desc: "I'm passionate about creating modern, clean, and intuitive visual experiences. Transform your vision into a digital reality with me.",
        btn_projects: "View Projects",
        btn_contact: "Get in Touch",

        about_title: 'About <span>Me</span>',
        about_subtitle: "More than code — design and passion.",
        about_text_1: "I'm a detail-oriented professional. I enjoy crafting elegant interfaces and solving complex problems efficiently. My goal is always to combine visual aesthetics with functional solidity.",
        about_studies: "Education",
        about_studies_desc: "Software Engineering / Development",
        about_exp: "Experience",
        about_exp_desc: "+3 Years in Web Development",
        btn_cv: 'Download CV <i class="bx bx-download"></i>',

        skills_title: 'My <span>Skills</span>',

        personal_title: 'Personal <span>Projects</span>',
        pro_title: 'Professional <span>Work</span>',

        timeline_title: 'Career & <span>Experience</span>',

        contact_title: 'Get in <span>Touch</span>',
        contact_btn: 'Send Message <i class="bx bx-send"></i>',

        typed_words: ["Creative", "Frontend", "UI/UX Enthusiast"],

        ph_name: "Full name",
        ph_email: "Email",
        ph_phone: "Phone (Optional)",
        ph_subject: "Subject",
        ph_message: "Your message...",
    },

    /* -------------------- Italiano -------------------- */
    it: {
        nav_home: "Home",
        nav_about: "Chi sono",
        nav_skills: "Competenze",
        nav_personal: "Progetti Personali",
        nav_professional: "Lavoro Professionale",
        nav_experience: "Esperienza",
        nav_contact: "Contatti",

        home_hello: "Ciao, sono",
        home_name: "Andrea Martin",
        home_role: "Sviluppatrice Web ",
        home_desc: "Sono appassionata di creare esperienze visive moderne, pulite e intuitive. Trasforma la tua visione in realtà digitale con me.",
        btn_projects: "Vedi Progetti",
        btn_contact: "Contattami",

        about_title: 'Chi <span>sono</span>',
        about_subtitle: "Più che codice, design e passione.",
        about_text_1: "Sono una professionista attenta ai dettagli. Mi piace costruire interfacce eleganti e risolvere problemi complessi in modo efficiente. Il mio obiettivo è sempre unire estetica visiva e solidità funzionale.",
        about_studies: "Studi",
        about_studies_desc: "Ingegneria / Sviluppo Software",
        about_exp: "Esperienza",
        about_exp_desc: "+3 Anni nello Sviluppo Web",
        btn_cv: 'Scarica CV <i class="bx bx-download"></i>',

        skills_title: 'Le mie <span>Competenze</span>',

        personal_title: 'Progetti <span>Personali</span>',
        pro_title: 'Lavoro <span>Professionale</span>',

        timeline_title: 'Percorso ed <span>Esperienza</span>',

        contact_title: 'Mettiti in <span>Contatto</span>',
        contact_btn: 'Invia Messaggio <i class="bx bx-send"></i>',

        typed_words: ["Creativa", "Frontend", "UI/UX Enthusiast"],

        ph_name: "Nome completo",
        ph_email: "Email",
        ph_phone: "Telefono (Opzionale)",
        ph_subject: "Oggetto",
        ph_message: "Il tuo messaggio...",
    }
};

/* ---- Current Language State ---- */
let currentLang = 'es';

/**
 * Switches the page language and updates all translatable elements.
 * @param {string} lang - Language code (es, en, it)
 */
function changeLang(lang) {
    currentLang = lang;
    const t = translations[lang];
    if (!t) return;

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.innerHTML = t[key];
        }
    });

    // Update active lang button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.trim().toLowerCase() === lang) {
            btn.classList.add('active');
        }
    });

    // Update placeholders
    const inputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    const phKeys = ['ph_name', 'ph_email', 'ph_phone', 'ph_subject', 'ph_message'];
    inputs.forEach((input, idx) => {
        if (t[phKeys[idx]]) {
            input.setAttribute('placeholder', t[phKeys[idx]]);
        }
    });

    // Update html lang attribute
    document.documentElement.setAttribute('lang', lang);

    // Restart typed.js with new words
    if (window.typedInstance) {
        window.typedInstance.destroy();
    }
    initTyped(t.typed_words);
}

/**
 * Initializes or re-initializes Typed.js
 * @param {string[]} words - Array of words to type
 */
function initTyped(words) {
    const el = document.querySelector('.multiple-text');
    if (!el || typeof Typed === 'undefined') return;

    window.typedInstance = new Typed('.multiple-text', {
        strings: words,
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1800,
        loop: true,
        showCursor: true,
        cursorChar: '|',
    });
}
