document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('nav ul li a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    const translations = {
        fr: {
            "nav-home": "Accueil",
            "nav-about": "À propos",
            "nav-skills": "Compétences",
            "nav-projects": "Projets",
            "nav-contact": "Contact",
            "hero-tag": "Data Analyst • Économie • Développement International",
            "hero-title": "Économie, Analyse de Données & Relations Internationales",
            "hero-subtitle": "Je transforme l'information en solutions concrètes pour le développement local.",
            "hero-description": "Je combine recherche de terrain, analyse économique et compétences techniques pour appuyer des projets d'impact, des ONG et des initiatives agro-industrielles.",
            "hero-btn-projects": "Explorer les projets",
            "hero-btn-cv": "Télécharger le CV",
            "hero-card-title": "Axes de travail",
            "hero-card-item-1": "Analyse de données et visualisation",
            "hero-card-item-2": "Études de faisabilité et planification",
            "hero-card-item-3": "Recherche terrain et coordination de projets",
            "about-title": "À Propos de Moi",
            "about-text": "Je suis actuellement en formation pour le Google Data Analytics Professional Certificate et je développe des compétences solides en économie, en recherche et en analyse de données. Mon objectif est d'appliquer ces compétences à des projets de développement local et à des organisations à impact, avec un focus particulier sur le Nord du pays.",
            "about-subtitle": "Expérience & Formation",
            "about-item-1": "Formation continue en analyse de données et outils de business intelligence",
            "about-item-2": "Expérience en études de faisabilité et coordination de projets",
            "about-item-3": "Approche orientée impact, recherche terrain et développement local",
            "skills-title": "Compétences Clés",
            "skill-category-1-title": "Analyse de Données & IT",
            "skill-1-1": "Nettoyage, analyse et visualisation de données",
            "skill-1-2": "Outils Google Data Analytics (SQL, Tableurs, Reporting)",
            "skill-1-3": "OSINT & Audit Réseau (Kali Linux, Nmap)",
            "skill-category-2-title": "Économie & Gestion de Projet",
            "skill-2-1": "Élaboration de plans d'affaires pour des initiatives agro-industrielles",
            "skill-2-2": "Études de faisabilité financière et stratégique",
            "skill-2-3": "Méthodologie et coordination d'enquêtes de terrain",
            "skill-2-4": "Analyse de marché et appui au développement local",
            "projects-title": "Projets Récents",
            "project-title-1": "Unité de Transformation Agro-industrielle (Milot)",
            "project-desc-1": "Élaboration d'un plan d'affaires complet et d'une étude de faisabilité financière pour la transformation du manioc et de la banane en produits à valeur ajoutée.",
            "project-tag-1": "Analyse Financière",
            "project-tag-2": "Entrepreneuriat",
            "project-title-2": "Étude de Terrain & Enquête Démographique",
            "project-desc-2": "Conception et réalisation d'une enquête ciblant 10 % de la population locale avec une équipe de 10 enquêteurs pour analyser les défis économiques et sociaux.",
            "project-tag-3": "Recherche de Terrain",
            "project-tag-4": "Gestion d'Équipe",
            "project-title-3": "Projet Data Analytics",
            "project-desc-3": "Mise en place d'un workflow de nettoyage, d'analyse et de visualisation de données pour illustrer des insights clairs et actionnables.",
            "project-tag-5": "Data Analytics",
            "project-tag-6": "SQL / Tableau",
            "contact-title": "Travaillons Ensemble",
            "contact-subtitle": "Ouvert aux opportunités au sein d'ONG, d'entreprises sociales ou de projets de développement local. N'hésitez pas à me contacter.",
            "contact-cv": "Voir le CV",
            "contact-message": "Envoyer un message",
            "contact-name-placeholder": "Votre Nom complet",
            "contact-email-placeholder": "Votre adresse Email",
            "contact-message-placeholder": "Votre message ou proposition...",
            "contact-submit": "Envoyer le message",
            "footer-text": "© 2026 Dinsky. Tous droits réservés.",
            "contact-success": "Votre message a été envoyé. Merci !"
        },
        en: {
            "nav-home": "Home",
            "nav-about": "About",
            "nav-skills": "Skills",
            "nav-projects": "Projects",
            "nav-contact": "Contact",
            "hero-tag": "Data Analyst • Economics • International Development",
            "hero-title": "Economics, Data Analysis & International Relations",
            "hero-subtitle": "I turn information into practical solutions for local development.",
            "hero-description": "I combine field research, economic analysis, and technical skills to support impact projects, NGOs, and agro-industrial initiatives.",
            "hero-btn-projects": "Explore projects",
            "hero-btn-cv": "Download CV",
            "hero-card-title": "Focus areas",
            "hero-card-item-1": "Data analysis and visualization",
            "hero-card-item-2": "Feasibility studies and planning",
            "hero-card-item-3": "Field research and project coordination",
            "about-title": "About Me",
            "about-text": "I am currently training for the Google Data Analytics Professional Certificate and building strong skills in economics, research, and data analysis. My goal is to apply these skills to local development projects and impact-driven organizations, with a special focus on the North of the country.",
            "about-subtitle": "Experience & Training",
            "about-item-1": "Ongoing training in data analysis and business intelligence tools",
            "about-item-2": "Experience in feasibility studies and project coordination",
            "about-item-3": "Impact-oriented approach, field research, and local development",
            "skills-title": "Key Skills",
            "skill-category-1-title": "Data Analysis & IT",
            "skill-1-1": "Data cleaning, analysis, and visualization",
            "skill-1-2": "Google Data Analytics Tools (SQL, Spreadsheets, Reporting)",
            "skill-1-3": "OSINT & Network Auditing (Kali Linux, Nmap)",
            "skill-category-2-title": "Economics & Project Management",
            "skill-2-1": "Business plan development for agro-industrial initiatives",
            "skill-2-2": "Financial and strategic feasibility studies",
            "skill-2-3": "Field survey methodology and coordination",
            "skill-2-4": "Market analysis and support for local development",
            "projects-title": "Recent Projects",
            "project-title-1": "Agro-Industrial Transformation Unit (Milot)",
            "project-desc-1": "Development of a complete business plan and financial feasibility study for transforming cassava and bananas into value-added products.",
            "project-tag-1": "Financial Analysis",
            "project-tag-2": "Entrepreneurship",
            "project-title-2": "Field Study & Demographic Survey",
            "project-desc-2": "Design and execution of a survey targeting 10% of the local population with a team of 10 investigators to analyze economic and social challenges.",
            "project-tag-3": "Field Research",
            "project-tag-4": "Team Management",
            "project-title-3": "Data Analytics Project",
            "project-desc-3": "Setup of a workflow for cleaning, analyzing, and visualizing data to surface clear and actionable insights.",
            "project-tag-5": "Data Analytics",
            "project-tag-6": "SQL / Tableau",
            "contact-title": "Let's Work Together",
            "contact-subtitle": "Open to opportunities within NGOs, social enterprises, or local development projects. Feel free to reach out.",
            "contact-cv": "View CV",
            "contact-message": "Send a message",
            "contact-name-placeholder": "Your full name",
            "contact-email-placeholder": "Your email address",
            "contact-message-placeholder": "Your message or proposal...",
            "contact-submit": "Send message",
            "footer-text": "© 2026 Dinsky. All rights reserved.",
            "contact-success": "Your message has been sent. Thank you!"
        },
        es: {
            "nav-home": "Inicio",
            "nav-about": "Sobre mí",
            "nav-skills": "Habilidades",
            "nav-projects": "Proyectos",
            "nav-contact": "Contacto",
            "hero-tag": "Analista de Datos • Economía • Desarrollo Internacional",
            "hero-title": "Economía, Análisis de Datos y Relaciones Internacionales",
            "hero-subtitle": "Transformo la información en soluciones prácticas para el desarrollo local.",
            "hero-description": "Combino investigación de campo, análisis económico y habilidades técnicas para apoyar proyectos de impacto, ONG e iniciativas agroindustriales.",
            "hero-btn-projects": "Explorar proyectos",
            "hero-btn-cv": "Descargar CV",
            "hero-card-title": "Áreas de enfoque",
            "hero-card-item-1": "Análisis de datos y visualización",
            "hero-card-item-2": "Estudios de viabilidad y planificación",
            "hero-card-item-3": "Investigación de campo y coordinación de proyectos",
            "about-title": "Sobre mí",
            "about-text": "Actualmente me estoy formando para el Google Data Analytics Professional Certificate y estoy desarrollando habilidades sólidas en economía, investigación y análisis de datos. Mi objetivo es aplicar estas competencias a proyectos de desarrollo local y organizaciones con impacto, con especial atención al norte del país.",
            "about-subtitle": "Experiencia y formación",
            "about-item-1": "Formación continua en análisis de datos y herramientas de inteligencia empresarial",
            "about-item-2": "Experiencia en estudios de viabilidad y coordinación de proyectos",
            "about-item-3": "Enfoque orientado al impacto, investigación de campo y desarrollo local",
            "skills-title": "Habilidades Clave",
            "skill-category-1-title": "Análisis de Datos y TI",
            "skill-1-1": "Limpieza, análisis y visualización de datos",
            "skill-1-2": "Herramientas de Google Data Analytics (SQL, hojas de cálculo, reporting)",
            "skill-1-3": "OSINT y auditoría de red (Kali Linux, Nmap)",
            "skill-category-2-title": "Economía y Gestión de Proyectos",
            "skill-2-1": "Elaboración de planes de negocio para iniciativas agroindustriales",
            "skill-2-2": "Estudios de viabilidad financiera y estratégica",
            "skill-2-3": "Metodología y coordinación de encuestas de campo",
            "skill-2-4": "Análisis de mercado y apoyo al desarrollo local",
            "projects-title": "Proyectos Recientes",
            "project-title-1": "Unidad de Transformación Agroindustrial (Milot)",
            "project-desc-1": "Elaboración de un plan de negocio completo y un estudio de viabilidad financiera para transformar yuca y banano en productos de valor agregado.",
            "project-tag-1": "Análisis Financiero",
            "project-tag-2": "Emprendimiento",
            "project-title-2": "Estudio de Campo y Encuesta Demográfica",
            "project-desc-2": "Diseño y ejecución de una encuesta dirigida al 10 % de la población local con un equipo de 10 investigadores para analizar desafíos económicos y sociales.",
            "project-tag-3": "Investigación de Campo",
            "project-tag-4": "Gestión de Equipo",
            "project-title-3": "Proyecto de Análisis de Datos",
            "project-desc-3": "Implementación de un flujo de trabajo para limpiar, analizar y visualizar datos con el fin de extraer insights claros y accionables.",
            "project-tag-5": "Análisis de Datos",
            "project-tag-6": "SQL / Tableau",
            "contact-title": "Trabajemos Juntos",
            "contact-subtitle": "Abierto a oportunidades dentro de ONG, empresas sociales o proyectos de desarrollo local. No dude en ponerse en contacto.",
            "contact-cv": "Ver CV",
            "contact-message": "Enviar un mensaje",
            "contact-name-placeholder": "Su nombre completo",
            "contact-email-placeholder": "Su dirección de correo electrónico",
            "contact-message-placeholder": "Su mensaje o propuesta...",
            "contact-submit": "Enviar mensaje",
            "footer-text": "© 2026 Dinsky. Todos los derechos reservados.",
            "contact-success": "Su mensaje ha sido enviado. ¡Gracias!"
        },
        ht: {
            "nav-home": "Akèy",
            "nav-about": "Sou mwen",
            "nav-skills": "Konpetans",
            "nav-projects": "Pwojè yo",
            "nav-contact": "Kontak",
            "hero-tag": "Analiz Done • Ekonomi • Devlopman Entènasyonal",
            "hero-title": "Ekonomi, Analiz Done ak Relasyon Entènasyonal",
            "hero-subtitle": "Mwen transfòme enfòmasyon an solisyon pratik pou devlopman lokal.",
            "hero-description": "Mwen melanje rechèch sou teren, analiz ekonomik ak konpetans teknik pou sipòte pwojè enfliyans, ONG ak inisyativ agro-endistriyèl.",
            "hero-btn-projects": "Eksplore pwojè yo",
            "hero-btn-cv": "Telechaje CV",
            "hero-card-title": "Zòn konsantre",
            "hero-card-item-1": "Analiz done ak vizyalizasyon",
            "hero-card-item-2": "Etid fabrikabilite ak planifikasyon",
            "hero-card-item-3": "Rechèch sou teren ak kowòdinasyon pwojè",
            "about-title": "Sou mwen",
            "about-text": "Koulye a, mwen ap fòme m pou sètifika Google Data Analytics Professional Certificate epi mwen ap konstwi solid konpetans nan ekonomi, rechèch ak analiz done. Objektif mwen se aplike konpetans sa yo nan pwojè devlopman lokal ak òganizasyon ki gen enpak, ak yon atansyon espesyal sou nò peyi a.",
            "about-subtitle": "Ekspérience & Fòmasyon",
            "about-item-1": "Fòmasyon kontinyèl nan analiz done ak zouti entèlijans biznis",
            "about-item-2": "Ekspérience nan etid fabrikabilite ak kowòdinasyon pwojè",
            "about-item-3": "Apwòch oryante enpak, rechèch sou teren ak devlopman lokal",
            "skills-title": "Konpetans kle",
            "skill-category-1-title": "Analiz Done & IT",
            "skill-1-1": "Netwayaj, analiz ak vizyalizasyon done",
            "skill-1-2": "Zouti Google Data Analytics (SQL, tablo, rapò)",
            "skill-1-3": "OSINT ak tès rezo (Kali Linux, Nmap)",
            "skill-category-2-title": "Ekonomi & Jesyon Pwojè",
            "skill-2-1": "Elabore plan biznis pou inisyativ agro-endistriyèl",
            "skill-2-2": "Etid fabrikabilite finansye ak estratejik",
            "skill-2-3": "Metodoloji ak kowòdinasyon sondaj sou teren",
            "skill-2-4": "Analiz mache ak sipò pou devlopman lokal",
            "projects-title": "Pwojè resan yo",
            "project-title-1": "Inite Transfòmasyon Agro-endistriyèl (Milot)",
            "project-desc-1": "Elabore yon plan biznis konplè ak yon etid fabrikabilite finansye pou transfòme manyòk ak bannann an pwodwi ki gen plis valè.",
            "project-tag-1": "Analiz Finansye",
            "project-tag-2": "Antreprenarya",
            "project-title-2": "Etid sou Teren & Sondaj Démografik",
            "project-desc-2": "Konsepsyon ak egzekisyon yon sondaj ki vize 10 % popilasyon lokal la ak yon ekip 10 envestigatè pou analize defi ekonomik ak sosyal.",
            "project-tag-3": "Rechèch sou Teren",
            "project-tag-4": "Jesyon Ekip",
            "project-title-3": "Pwojè Analiz Done",
            "project-desc-3": "Mete nan plas yon workflow pou netwaye, analize ak vizyalize done pou jwenn insights klè ak aksyonab.",
            "project-tag-5": "Analiz Done",
            "project-tag-6": "SQL / Tableau",
            "contact-title": "Ann travay ansanm",
            "contact-subtitle": "Louvri pou opòtinite nan ONG, antrepriz sosyal oswa pwojè devlopman lokal. Pa ezite kontakte m.",
            "contact-cv": "Gade CV",
            "contact-message": "Voye yon mesaj",
            "contact-name-placeholder": "Non konplè ou",
            "contact-email-placeholder": "Adrès imèl ou",
            "contact-message-placeholder": "Mesaj ou oswa pwopozisyon...",
            "contact-submit": "Voye mesaj",
            "footer-text": "© 2026 Dinsky. Tout dwa rezève.",
            "contact-success": "Mesaj ou te voye. Mèsi !"
        }
    };

    let currentLanguage = 'fr';

    function setLanguage(lang) {
        currentLanguage = lang;
        const elements = document.querySelectorAll('[data-i18n]');

        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = translations[lang]?.[key];

            if (!translation) {
                return;
            }

            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });

        document.documentElement.lang = lang;

        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });

        localStorage.setItem('selectedLanguage', lang);
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);

            if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh();
            }
        });
    });

    const savedLang = localStorage.getItem('selectedLanguage') || 'fr';
    setLanguage(savedLang);

    const contactRecipient = 'kikielmejor03@gmail.com'; // Replace with your real email address
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const nom = document.getElementById('nom').value.trim();
            const email = document.getElementById('email').value.trim();
            const body = document.getElementById('message').value.trim();
            const subject = encodeURIComponent('Demande de contact depuis le portfolio');
            const mailBody = encodeURIComponent(`Nom: ${nom}\nEmail: ${email}\n\nMessage:\n${body}`);
            const mailto = `mailto:${contactRecipient}?subject=${subject}&body=${mailBody}`;

            const confirmation = translations[currentLanguage]?.['contact-success'];
            if (confirmation) {
                alert(confirmation);
            }

            window.location.href = mailto;
            this.reset();
        });
    }

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const heroTimeline = gsap.timeline();

        heroTimeline.from('.hero-content h1', {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        })
        .from('.hero-content h2', {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-content p, .hero-content .btn', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out'
        }, '-=0.4');

        gsap.utils.toArray('section h2').forEach(titre => {
            gsap.from(titre, {
                scrollTrigger: {
                    trigger: titre,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out'
            });
        });

        gsap.from('.project-card', {
            scrollTrigger: {
                trigger: '.project-grid',
                start: 'top 80%'
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'back.out(1.2)'
        });

        gsap.from('.skill-category', {
            scrollTrigger: {
                trigger: '.skills-container',
                start: 'top 80%'
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out'
        });
    }
});
