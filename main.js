// ===== MAIN JAVASCRIPT FUNCTIONALITY =====

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

// Initialize all portfolio functionality
function initializePortfolio() {
    // Hide loader after content loads
    setTimeout(() => {
        hideLoader();
    }, 1500);

    // Initialize all dynamic content
    renderProjects();
    renderExperience();
    renderSkills();
    renderContactInfo();
    
    // Initialize interactive features
    initializeNavigation();
    initializeTypingAnimation();
    initializeScrollEffects();
    initializeContactForm();
    initializeScrollAnimations();
}

// ===== LOADER FUNCTIONALITY =====
function hideLoader() {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }
}

// ===== PROJECTS RENDERING =====
function renderProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    if (!projectsGrid) return;

    projectsGrid.innerHTML = '';

    PROJECTS.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-aos', 'fade-up');

    const techTags = project.technologies.map(tech => 
        `<span class="tech-tag">${tech}</span>`
    ).join('');

    card.innerHTML = `
        <div class="project-image">
            <img src="${project.image}" alt="${project.title}" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMmEyYTJhIi8+Cjx0ZXh0IHg9IjIwMCIgeT0iMTAwIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM2NjY2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIwLjNlbSI+UHJvamVjdCBJbWFnZTwvdGV4dD4KPC9zdmc+'">
            <div class="project-overlay">
                <div class="project-links">
                    <a href="${project.liveLink}" target="_blank" class="project-link" title="View Live Demo">
                        <i class="fas fa-external-link-alt"></i>
                    </a>
                    <a href="${project.githubLink}" target="_blank" class="project-link" title="View Source Code">
                        <i class="fab fa-github"></i>
                    </a>
                </div>
            </div>
        </div>
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
                ${techTags}
            </div>
        </div>
    `;

    return card;
}

// ===== EXPERIENCE RENDERING =====
function renderExperience() {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;

    timeline.innerHTML = '';

    EXPERIENCE.forEach(item => {
        const timelineItem = createTimelineItem(item);
        timeline.appendChild(timelineItem);
    });
}

function createTimelineItem(item) {
    const timelineItem = document.createElement('div');
    timelineItem.className = 'timeline-item';
    timelineItem.setAttribute('data-aos', 'fade-up');

    const dateRange = item.endDate === 'Present' ? 
        `${item.startDate} - ${item.endDate}` : 
        `${item.startDate} - ${item.endDate}`;

    const techList = item.technologies ? 
        item.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('') : '';

    timelineItem.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-content">
            <div class="timeline-date">${dateRange}</div>
            <h3 class="timeline-title">${item.title}</h3>
            <h4 class="timeline-company">${item.company} • ${item.location}</h4>
            <p class="timeline-description">${item.description}</p>
            ${techList ? `<div class="project-tech" style="margin-top: 15px;">${techList}</div>` : ''}
        </div>
    `;

    return timelineItem;
}

// ===== SKILLS RENDERING =====
function renderSkills() {
    const skillsGrid = document.querySelector('.skills-grid');
    if (!skillsGrid) return;

    skillsGrid.innerHTML = '';

    Object.keys(SKILLS).forEach(category => {
        const skillCategory = createSkillCategory(category, SKILLS[category]);
        skillsGrid.appendChild(skillCategory);
    });
}

function createSkillCategory(categoryName, skills) {
    const category = document.createElement('div');
    category.className = 'skill-category';
    category.setAttribute('data-aos', 'fade-up');

    const categoryTitle = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
    
    const skillItems = skills.map(skill => `
        <div class="skill-item" title="${skill.name} - ${skill.level}%">
            <i class="${skill.icon}"></i>
            <span>${skill.name}</span>
        </div>
    `).join('');

    category.innerHTML = `
        <h3 class="category-title">${categoryTitle}</h3>
        <div class="skills-list">
            ${skillItems}
        </div>
    `;

    return category;
}

// ===== CONTACT INFO RENDERING =====
function renderContactInfo() {
    renderContactDetails();
    renderSocialLinks();
}

function renderContactDetails() {
    const contactInfo = document.querySelector('.contact-info');
    if (!contactInfo) return;

    const { personal } = CONTACT_INFO;

    contactInfo.innerHTML = `
        <div class="contact-item" data-aos="fade-right">
            <div class="contact-icon">
                <i class="fas fa-envelope"></i>
            </div>
            <div class="contact-details">
                <h3>Email</h3>
                <p>${personal.email}</p>
            </div>
        </div>
        <div class="contact-item" data-aos="fade-right" data-aos-delay="100">
            <div class="contact-icon">
                <i class="fas fa-phone"></i>
            </div>
            <div class="contact-details">
                <h3>Phone</h3>
                <p>${personal.phone}</p>
            </div>
        </div>
        <div class="contact-item" data-aos="fade-right" data-aos-delay="200">
            <div class="contact-icon">
                <i class="fas fa-map-marker-alt"></i>
            </div>
            <div class="contact-details">
                <h3>Location</h3>
                <p>${personal.location}</p>
            </div>
        </div>
    `;
}

function renderSocialLinks() {
    const socialLinks = document.querySelector('.social-links');
    if (!socialLinks) return;

    const socialItems = CONTACT_INFO.social.map(social => `
        <a href="${social.url}" target="_blank" class="social-link" title="${social.name}">
            <i class="${social.icon}"></i>
        </a>
    `).join('');

    socialLinks.innerHTML = socialItems;
}

// ===== NAVIGATION FUNCTIONALITY =====
function initializeNavigation() {
    const navToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Active link highlighting
    window.addEventListener('scroll', () => {
        highlightActiveNavLink();
    });
}

function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===== TYPING ANIMATION =====
function initializeTypingAnimation() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeText() {
        const currentText = TYPING_TEXTS[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : ANIMATION_CONFIG.typingSpeed;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = ANIMATION_CONFIG.typingDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % TYPING_TEXTS.length;
        }

        setTimeout(typeText, typeSpeed);
    }

    typeText();
}

// ===== SCROLL EFFECTS =====
function initializeScrollEffects() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Scroll indicator functionality
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('#projects').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
}

// ===== CONTACT FORM FUNCTIONALITY =====
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const formObject = Object.fromEntries(formData);
        
        // Here you would typically send the form data to a server
        // For now, we'll just show a success message
        showFormMessage('Thank you for your message! I\'ll get back to you soon.', 'success');
        
        // Reset form
        this.reset();
    });
}

function showFormMessage(message, type) {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    
    // Style the message
    messageDiv.style.cssText = `
        padding: 15px;
        margin: 20px 0;
        border-radius: 8px;
        font-weight: 500;
        background: ${type === 'success' ? 'var(--accent-primary)' : 'var(--accent-secondary)'};
        color: var(--text-primary);
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    // Insert message
    const form = document.getElementById('contact-form');
    form.appendChild(messageDiv);
    
    // Animate in
    setTimeout(() => {
        messageDiv.style.opacity = '1';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 5000);
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    // Create intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    addScrollAnimations();

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    animatedElements.forEach(el => observer.observe(el));

    // Enhanced navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function addScrollAnimations() {
    // Add fade-in animation to section headers
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(header => {
        header.classList.add('fade-in');
    });

    // Add slide animations to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        if (index % 2 === 0) {
            card.classList.add('slide-in-left');
        } else {
            card.classList.add('slide-in-right');
        }
    });

    // Add fade-in to timeline items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.classList.add('fade-in');
    });

    // Add scale-in to skill categories
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
        category.classList.add('scale-in');
    });

    // Add slide animations to contact items
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        item.classList.add('slide-in-left');
    });

    // Add fade-in to contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.classList.add('slide-in-right');
    }
}

// Performance optimization for scroll events
const debouncedScrollHandler = debounce(highlightActiveNavLink, 100);
window.addEventListener('scroll', debouncedScrollHandler);