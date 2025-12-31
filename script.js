document.addEventListener('DOMContentLoaded', function() {
    initTypingEffect();
    
    initSkillAnimations();
    
    initCounters();
    
    initNavigation();
    
    initProjectModal();
    
    initContactForm();
    
    initMobileMenu();
    
    initBackToTop();
    
    initScrollAnimations();
});

function initTypingEffect() {
    const texts = [
        "Intelligence Artificielle",
        "Data Science",
        "Développement Web",
        "Systèmes Intelligents"
    ];
    
    let speed = 100;
    let eraseSpeed = 50;
    let delayBetween = 2000;
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isEnd = false;
    
    const typingElement = document.querySelector('.typing-text');
    
    function type() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            speed = eraseSpeed;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            speed = 100;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            isEnd = true;
            speed = delayBetween;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex++;
            if (textIndex >= texts.length) textIndex = 0;
        }
        
        setTimeout(type, speed);
    }
    
    setTimeout(type, 1000);
}

function initSkillAnimations() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
}

function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-count');
                const count = +entry.target.innerText;
                const increment = target / 100;
                
                if (count < target) {
                    entry.target.innerText = Math.ceil(count + increment);
                    setTimeout(() => updateCounter(entry.target, target), 20);
                } else {
                    entry.target.innerText = target;
                }
            }
        });
    }, { threshold: 1 });
    
    counters.forEach(counter => observer.observe(counter));
    
    function updateCounter(element, target) {
        const count = +element.innerText;
        const increment = target / 100;
        
        if (count < target) {
            element.innerText = Math.ceil(count + increment);
            setTimeout(() => updateCounter(element, target), 20);
        } else {
            element.innerText = target;
        }
    }
}

function initNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

function initProjectModal() {
    const projectCards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('projectModal');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTechnologies = document.getElementById('modalTechnologies');
    const modalDemo = document.getElementById('modalDemo');
    const modalGithub = document.getElementById('modalGithub');
    
    const projectDetails = {
        coreassets: {
            title: "CoreAssets",
            description: "Application web complète de gestion des actifs informatiques avec système de QR code pour le suivi en temps réel, authentification JWT sécurisée, et tableau de bord administratif.",
            technologies: ["React", "Node.js", "Express", "MySQL", "JWT", "QR Code API"],
            demo: "#",
            github: "#"
        },
        smartpfe: {
            title: "SmartPFE",
            description: "Plateforme intelligente de gestion des Projets de Fin d'Études intégrant un système de recommandation basé sur l'IA pour suggérer des sujets adaptés aux compétences des étudiants.",
            technologies: ["Next.js", "Python", "Flask", "MySQL", "Scikit-learn", "Tailwind CSS"],
            demo: "#",
            github: "#"
        },
        tourisme: {
            title: "Tourisme Souiria",
            description: "Site web touristique complet pour la promotion de Souiria Lkdima avec système de réservation en ligne, galerie multimédia, et carte interactive des sites touristiques.",
            technologies: ["JavaScript", "Express.js", "Mysql", "Mapbox API", "Stripe API", "Bootstrap"],
            demo: "#",
            github: "#"
        }
    };
    
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            const project = projectDetails[projectId];
            
            modalTitle.textContent = project.title;
            
            modalDescription.innerHTML = `
                <p>${project.description}</p>
                <h3>Fonctionnalités principales:</h3>
                <ul>
                    <li>Interface utilisateur intuitive et responsive</li>
                    <li>Sécurité des données avancée</li>
                    <li>Rapports et statistiques en temps réel</li>
                    <li>Notifications par email</li>
                    <li>Support multi-utilisateurs</li>
                </ul>
            `;
            
            modalTechnologies.innerHTML = `
                <h3>Technologies utilisées:</h3>
                <div class="project-tags">
                    ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
                </div>
            `;
            
            modalDemo.href = project.demo;
            modalGithub.href = project.github;
            
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    const confirmation = document.getElementById('confirmation');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nom = document.getElementById('nom').value.trim();
        const email = document.getElementById('email').value.trim();
        const sujet = document.getElementById('sujet').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        let errorMessage = '';
        
        form.querySelectorAll('input, textarea').forEach(input => {
            input.style.borderColor = '';
        });
        
        if (nom === '') {
            document.getElementById('nom').style.borderColor = 'var(--error-color)';
            isValid = false;
            errorMessage += 'Le nom est requis.<br>';
        }
        
        if (email === '') {
            document.getElementById('email').style.borderColor = 'var(--error-color)';
            isValid = false;
            errorMessage += 'L\'email est requis.<br>';
        } else if (!isValidEmail(email)) {
            document.getElementById('email').style.borderColor = 'var(--error-color)';
            isValid = false;
            errorMessage += 'L\'email n\'est pas valide.<br>';
        }
        
        if (sujet === '') {
            document.getElementById('sujet').style.borderColor = 'var(--error-color)';
            isValid = false;
            errorMessage += 'Le sujet est requis.<br>';
        }
        
        if (message === '') {
            document.getElementById('message').style.borderColor = 'var(--error-color)';
            isValid = false;
            errorMessage += 'Le message est requis.<br>';
        }
        
        if (!isValid) {
            confirmation.innerHTML = errorMessage;
            confirmation.style.backgroundColor = '#fee';
            confirmation.style.color = 'var(--error-color)';
            confirmation.style.display = 'block';
            return;
        }
        
        confirmation.innerHTML = `
            <i class="fas fa-check-circle"></i>
            Message envoyé avec succès !<br>
            Je vous répondrai dans les plus brefs délais.
        `;
        confirmation.style.backgroundColor = '#e7f7ef';
        confirmation.style.color = 'var(--success-color)';
        confirmation.style.display = 'block';
        
        form.reset();
        
        setTimeout(() => {
            confirmation.style.display = 'none';
        }, 5000);
    });
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
}

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Fermer le menu en cliquant sur un lien
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.about-container, .skills-container, .projects-container, .contact-container, .stat-card, .skill-category, .project-card, .contact-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}