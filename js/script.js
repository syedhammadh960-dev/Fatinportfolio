// ===== PORTFOLIO MAIN JAVASCRIPT =====
document.addEventListener('DOMContentLoaded', function () {
    // Fetch all data from APIs
    fetchAllData();
    initMobileMenu();
    initProjectFiltering();
    initBackToTop();
    initFormSubmission();
    initSmoothScrolling();
    initAnimations();
    setCurrentYear();
    initCVGenerator();
    initThemeSwitcher();
    initFloatingContactBtn();
});
// ===== API DATA FETCHING =====
async function fetchAllData() {
    try {
        // Check API health first
        const healthResponse = await fetch(API_ENDPOINTS.HEALTH);
        if (!healthResponse.ok) {
            console.warn('API is not available, using static data');
            return;
        }

        // Fetch all data in parallel
        const [
            personalInfo,
            aboutData,
            skillsData,
            projectsData,
            experienceData,
            contactData
        ] = await Promise.all([
            fetch(API_ENDPOINTS.PERSONAL_INFO).then(res => res.json()),
            fetch(API_ENDPOINTS.ABOUT).then(res => res.json()),
            fetch(API_ENDPOINTS.SKILLS).then(res => res.json()),
            fetch(API_ENDPOINTS.PROJECTS).then(res => res.json()),
            fetch(API_ENDPOINTS.EXPERIENCE).then(res => res.json()),
            fetch(API_ENDPOINTS.CONTACT).then(res => res.json())
        ]);

        // Update UI with fetched data
        updateHeroSection(personalInfo);
        updateAboutSection(aboutData);
        updateSkillsSection(skillsData);
        updateProjectsSection(projectsData);
        updateExperienceSection(experienceData);
        updateContactSection(contactData);

        console.log('All data loaded successfully from API');
    } catch (error) {
        console.error('Error fetching data from API:', error);
        // Continue with static data if API fails
    }
}

function updateHeroSection(data) {
    // Update hero title and subtitle
    const heroTitle = document.querySelector('.hero-title');
    const heroRole = document.querySelector('.hero-role');
    const heroDescription = document.querySelector('.hero-description');

    if (data.name && heroTitle) heroTitle.textContent = data.name;
    if (data.title && heroRole) heroRole.textContent = data.title;
    if (data.summary && heroDescription) heroDescription.textContent = data.summary;

    // Update hero stats
    if (data.hero_stats) {
        const statsContainer = document.querySelector('.hero-stats');
        if (statsContainer) {
            statsContainer.innerHTML = data.hero_stats.map(stat => `
                <div class="stat">
                    <h3>${stat.value}</h3>
                    <p>${stat.label}</p>
                </div>
            `).join('');
        }
    }
}

function updateAboutSection(data) {
    if (!data) return;

    // Update about text
    const aboutText = document.querySelector('.about-text');
    if (aboutText && data.paragraphs) {
        const paragraphs = data.paragraphs.map(p => `<p>${p}</p>`).join('');
        aboutText.querySelector('h3').innerHTML = `<i class="fas fa-rocket"></i> ${data.intro || 'Driven by Innovation, Powered by Precision'}`;
        aboutText.querySelectorAll('p')[0].innerHTML = data.paragraphs[0] || '';
        aboutText.querySelectorAll('p')[1].innerHTML = data.paragraphs[1] || '';
    }

    // Update education section
    if (data.education) {
        const educationContainer = document.querySelector('.education');
        if (educationContainer) {
            educationContainer.innerHTML = `
                <h4><i class="fas fa-graduation-cap"></i> Education & Academic Journey</h4>
                ${data.education.map(edu => `
                    <div class="education-item">
                        <div class="edu-icon">
                            <i class="${edu.icon || 'fas fa-graduation-cap'}"></i>
                        </div>
                        <div class="edu-content">
                            <h5>${edu.degree}</h5>
                            <p class="institution">${edu.institution}</p>
                            <p class="duration">${edu.duration}</p>
                            <p class="edu-details">${edu.details}</p>
                        </div>
                    </div>
                `).join('')}
            `;
        }
    }

    // Update info cards
    if (data.experience_card) {
        const expCard = document.querySelector('.info-card:nth-child(1)');
        if (expCard) {
            expCard.innerHTML = `
                <i class="${data.experience_card.icon || 'fas fa-briefcase'}"></i>
                <h4>${data.experience_card.title}</h4>
                <p><strong>${data.experience_card.position}</strong></p>
                <p>${data.experience_card.role}</p>
                <p class="exp-duration">${data.experience_card.duration}</p>
                <ul class="exp-list">
                    ${data.experience_card.points.map(point => `<li>${point}</li>`).join('')}
                </ul>
            `;
        }
    }

    if (data.achievements_card) {
        const achievementsCard = document.querySelector('.info-card:nth-child(2)');
        if (achievementsCard) {
            achievementsCard.innerHTML = `
                <i class="${data.achievements_card.icon || 'fas fa-trophy'}"></i>
                <h4>${data.achievements_card.title}</h4>
                <p><strong>${data.achievements_card.subtitle}</strong></p>
                <ul class="achievement-list">
                    ${data.achievements_card.points.map(point => `<li>${point}</li>`).join('')}
                </ul>
            `;
        }
    }
}

function updateSkillsSection(data) {
    if (!data || !data.categories) return;

    const skillsContainer = document.querySelector('.skills-categories');
    if (skillsContainer) {
        skillsContainer.innerHTML = data.categories.map(category => `
            <div class="skill-category">
                <h3><i class="${category.icon}"></i> ${category.title}</h3>
                <div class="skill-tags">
                    ${category.skills.map(skill => `
                        <span class="skill-tag">
                            ${skill.icon ? `<i class="${skill.icon}"></i>` : ''}
                            ${skill.name}
                        </span>
                    `).join('')}
                </div>
            </div>
        `).join('');

        // Re-initialize animations for newly loaded skills
        initAnimations();
    }
}

function updateProjectsSection(data) {
    if (!data || !data.projects) return;

    // Update filters
    const filterButtons = document.querySelector('.project-filters');
    if (filterButtons && data.filters) {
        filterButtons.innerHTML = data.filters.map(filter => `
            <button class="filter-btn ${filter === 'all' ? 'active' : ''}" data-filter="${filter}">
                ${filter.charAt(0).toUpperCase() + filter.slice(1)} Projects
            </button>
        `).join('');

        // Re-attach filter event listeners
        setTimeout(() => initProjectFiltering(), 100);
    }

    // Update projects grid
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
        projectsGrid.innerHTML = data.projects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <div class="project-image" style="background: ${project.image_bg}">
                    <i class="${project.icon}"></i>
                </div>
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <span class="project-type">
                            <i class="${project.type_icon}"></i> ${project.project_type}
                        </span>
                    </div>
                </div>
            </div>
        `).join('');

        // Re-initialize animations for newly loaded projects
        initAnimations();
    }
}

function updateExperienceSection(data) {
    if (!data || !data.timeline) return;

    const timelineContainer = document.querySelector('.timeline');
    if (timelineContainer) {
        timelineContainer.innerHTML = data.timeline.map(item => `
            <div class="timeline-item">
                <div class="timeline-content">
                    <div class="timeline-header">
                        <h3><i class="${item.icon}"></i> ${item.title}</h3>
                        <span class="timeline-badge">${item.badge}</span>
                    </div>
                    <p class="timeline-company">${item.company}</p>
                    <p class="timeline-date"><i class="far fa-calendar"></i> ${item.date}</p>
                    <p>${item.description}</p>
                    <ul class="timeline-list">
                        ${item.points.map(point => `<li><i class="fas fa-check-circle"></i> ${point}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `).join('');

        // Re-initialize animations for newly loaded timeline
        initAnimations();
    }
}

function updateContactSection(data) {
    if (!data) return;

    // Update contact info
    const contactInfo = document.querySelector('.contact-info');
    if (contactInfo) {
        // Update intro
        const introText = contactInfo.querySelector('p');
        if (introText && data.intro) introText.textContent = data.intro;

        // Update contact items
        if (data.contact_items) {
            const contactDetails = contactInfo.querySelector('.contact-details');
            if (contactDetails) {
                contactDetails.innerHTML = data.contact_items.map(item => `
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="${item.icon}"></i>
                        </div>
                        <div class="contact-text">
                            <h4>${item.title}</h4>
                            <p>${item.value}</p>
                            <small>${item.description}</small>
                        </div>
                    </div>
                `).join('');
            }
        }

        // Update availability
        if (data.availability) {
            const availability = contactInfo.querySelector('.availability-tags');
            if (availability) {
                availability.innerHTML = data.availability.map(item => `
                    <span><i class="fas fa-check"></i> ${item}</span>
                `).join('');
            }
        }

        // Update social links
        if (data.social_links) {
            const socialIcons = contactInfo.querySelector('.social-icons');
            if (socialIcons) {
                socialIcons.innerHTML = data.social_links.map(link => `
                    <a href="${link.url}" class="social-link" title="${link.platform}">
                        <i class="${link.icon}"></i>
                    </a>
                `).join('');
            }
        }
    }

    // Update form action
    if (data.form_action) {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.action = data.form_action;
        }
    }
}
// ===== MOBILE MENU =====
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active')
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
}

// ===== PROJECT FILTERING =====
function initProjectFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length === 0 || projectCards.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.opacity = '1';
            });

            button.classList.add('active');
            button.style.opacity = '1';

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                card.style.display = 'flex';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
                card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            });

            if (filterValue === 'all') {
                removeNoProjectsMessage();
                return;
            }

            let hasVisibleProjects = false;

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');

                if (categories.includes(filterValue)) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                    hasVisibleProjects = true;
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });

            if (!hasVisibleProjects) {
                showNoProjectsMessage(filterValue);
            } else {
                removeNoProjectsMessage();
            }
        });
    });

    function showNoProjectsMessage(filter) {
        removeNoProjectsMessage();

        const message = document.createElement('div');
        message.className = 'no-projects-message';
        message.innerHTML = `
            <div class="no-projects-content">
                <i class="fas fa-search"></i>
                <h3>No ${filter} projects found</h3>
                <p>Try selecting a different filter or check back later for more projects.</p>
                <button class="btn btn-primary" id="showAllProjects">
                    <i class="fas fa-eye"></i> Show All Projects
                </button>
            </div>
        `;

        const projectsGrid = document.querySelector('.projects-grid');
        if (projectsGrid) {
            projectsGrid.parentNode.insertBefore(message, projectsGrid.nextSibling);

            const showAllBtn = document.getElementById('showAllProjects');
            if (showAllBtn) {
                showAllBtn.addEventListener('click', () => {
                    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
                    if (allBtn) {
                        allBtn.click();
                    }
                });
            }
        }
    }

    function removeNoProjectsMessage() {
        const existingMessage = document.querySelector('.no-projects-message');
        if (existingMessage) {
            existingMessage.remove();
        }
    }
}

// ===== BACK TO TOP =====
function initBackToTop() {
    const backToTopButton = document.getElementById('backToTop');

    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== FORM SUBMISSION =====
function initFormSubmission() {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const sendAnotherBtn = document.getElementById('sendAnother');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitButton = contactForm.querySelector('.submit-btn');
            const originalText = submitButton.innerHTML;

            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitButton.disabled = true;

            try {
                if (!validateForm(contactForm)) {
                    submitButton.innerHTML = originalText;
                    submitButton.disabled = false;
                    return;
                }

                const formData = new FormData(contactForm);

                formData.append('_subject', 'New Message from Portfolio: ' + formData.get('subject'));
                formData.append('_replyto', formData.get('email'));
                formData.append('_format', 'plain');

                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    contactForm.style.display = 'none';
                    formSuccess.style.display = 'block';
                    contactForm.reset();
                    logFormSubmission('success');
                } else {
                    const errorData = await response.json();
                    throw new Error(errorData.error || 'Form submission failed');
                }
            } catch (error) {
                console.error('Form submission error:', error);
                showFormError('Sorry, there was an error sending your message. Please try again or email me directly at hadiafatima471@gmail.com');
                logFormSubmission('error', error.message);
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
            }
        });
    }

    if (sendAnotherBtn && formSuccess) {
        sendAnotherBtn.addEventListener('click', () => {
            formSuccess.style.display = 'none';
            contactForm.style.display = 'block';

            const submitButton = contactForm.querySelector('.submit-btn');
            submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            submitButton.disabled = false;
        });
    }

    const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateInput(input);
        });

        input.addEventListener('input', () => {
            clearValidation(input);
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');

    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateInput(input) {
    const value = input.value.trim();
    let isValid = true;
    let message = '';

    if (input.hasAttribute('required') && !value) {
        isValid = false;
        message = 'This field is required';
    } else if (input.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    } else if (input.id === 'message' && value.length < 10) {
        isValid = false;
        message = 'Message should be at least 10 characters';
    }

    if (!isValid) {
        showValidationError(input, message);
    } else {
        clearValidation(input);
    }

    return isValid;
}

function showValidationError(input, message) {
    clearValidation(input);

    const errorDiv = document.createElement('div');
    errorDiv.className = 'validation-error';
    errorDiv.textContent = message;

    input.parentNode.appendChild(errorDiv);
    input.style.borderColor = 'var(--danger)';
}

function clearValidation(input) {
    const errorDiv = input.parentNode.querySelector('.validation-error');
    if (errorDiv) {
        errorDiv.remove();
    }
    input.style.borderColor = '';
}

function showFormError(message) {
    const existingErrors = document.querySelectorAll('.form-error-message');
    existingErrors.forEach(error => error.remove());

    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error-message';
    errorDiv.innerHTML = `
        <div class="form-error-content">
            <i class="fas fa-exclamation-circle"></i>
            <strong>Error:</strong> ${message}
        </div>
    `;

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.parentNode.insertBefore(errorDiv, contactForm);

        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 10000);
    }
}

function logFormSubmission(status, error = '') {
    const analyticsData = {
        event: 'contact_form_submission',
        status: status,
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        theme: document.documentElement.getAttribute('data-theme'),
        error: error
    };

    console.log('Form submission logged:', analyticsData);
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== ANIMATIONS =====
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card, .skill-category, .info-card, .timeline-item, .contact-item').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    const style = document.createElement('style');
    style.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-on-scroll.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .theme-transition-ready * {
            transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// ===== SET CURRENT YEAR =====
function setCurrentYear() {
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
}

// ===== ENHANCED CV GENERATOR WITH PROFILE PHOTO =====
function initCVGenerator() {
    const generateCVBtn = document.getElementById('generateCVBtn');
    const footerCVBtn = document.getElementById('footerCVBtn');

    if (generateCVBtn) {
        generateCVBtn.addEventListener('click', generateProfessionalCV);
        generateCVBtn.title = "Generate Professional CV with Photo";
    }

    if (footerCVBtn) {
        footerCVBtn.addEventListener('click', generateProfessionalCV);
        footerCVBtn.title = "Download Professional CV";
    }

    updateCVGenerationStats();
}

function updateCVGenerationStats() {
    const stats = JSON.parse(localStorage.getItem('cvStats') || '{"downloads": 0, "lastDownload": null}');

    if (stats.downloads > 0) {
        const cvBtn = document.getElementById('generateCVBtn');
        if (cvBtn) {
            const originalText = cvBtn.innerHTML;
            cvBtn.innerHTML = originalText.replace('Download CV', `Download CV (${stats.downloads})`);
        }
    }
}

async function generateProfessionalCV() {
    try {
        showCVLoading();
        const cvData = extractCompleteCVData();
        const profileImage = await loadProfileImage();
        await generateModernTwoColumnCV(cvData, profileImage);
        showDownloadSuccess();
        updateCVDownloadStats();
    } catch (error) {
        console.error('Error generating CV:', error);
        showCVError('Failed to generate CV. Please try again.');
    } finally {
        hideCVLoading();
    }
}

// Load profile image for CV
async function loadProfileImage() {
    return new Promise((resolve) => {
        // Try to load profile image from the website
        const imageElement = document.querySelector('.profile-image');

        if (imageElement && imageElement.src) {
            // If profile image exists on the page
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = function () {
                resolve(img);
            };
            img.onerror = function () {
                console.log('Profile image not found, using default');
                resolve(null);
            };
            img.src = imageElement.src;
        } else {
            // Try to load from assets folder
            const img = new Image();
            img.crossOrigin = 'Anonymous';
            img.onload = function () {
                resolve(img);
            };
            img.onerror = function () {
                console.log('Profile image not found in assets, using default');
                resolve(null);
            };
            // Try common image paths
            img.src = 'assets/profile.jpg';

            // If that fails, try other common locations
            setTimeout(() => {
                if (!img.complete) {
                    img.src = 'assets/profile.png';
                }
            }, 100);
        }
    });
}

function extractCompleteCVData() {
    return {
        personalInfo: {
            name: 'Hadia Fatima',
            title: 'Full Stack Developer & Software Engineer',
            email: 'hadiafatima471@gmail.com',
            phone: '+92 300 0000000',
            location: 'Lahore, Pakistan',
            linkedin: 'linkedin.com/in/hadiafatima',
            github: 'github.com/hadiafatima',
            portfolio: 'hadiafatima.com',
            summary: 'Innovative and results-driven Computer Science student with 2+ years of professional experience in full-stack development. Proven expertise in building scalable web and mobile applications using modern technologies including MERN stack, Flutter, React Native, and .NET MAUI. Strong foundation in data structures, algorithms, and software engineering principles. Successfully delivered 15+ projects ranging from commercial Android applications to enterprise web solutions. Passionate about creating efficient, user-centric solutions that solve real-world problems.'
        },

        experience: [
            {
                role: 'Software House Developer',
                company: 'Professional Software House',
                location: 'Lahore, Pakistan',
                period: 'June 2023 - Present',
                description: 'Full-stack web developer specializing in client project delivery and production-level code implementation.',
                responsibilities: [
                    'Develop and maintain responsive web applications using MERN stack (MongoDB, Express.js, React.js, Node.js)',
                    'Design and implement RESTful APIs with Express.js and integrate third-party services',
                    'Collaborate with cross-functional teams including designers, project managers, and QA testers',
                    'Conduct comprehensive code reviews and maintain high coding standards',
                    'Optimize application performance achieving 40% improvement in load times',
                    'Implement automated testing reducing production bugs by 30%',
                    'Mentor junior developers on best practices and coding standards',
                    'Participate in agile ceremonies including daily standups, sprint planning, and retrospectives'
                ],
                technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Git', 'REST APIs', 'Bootstrap', 'jQuery', 'JavaScript ES6+'],
                achievements: [
                    'Successfully delivered 10+ client projects on time with 100% client satisfaction',
                    'Improved application performance by 40% through code optimization and caching strategies',
                    'Implemented automated testing reducing production bugs by 30%',
                    'Led development of gift delivery platform serving 500+ daily users'
                ]
            },
            {
                role: 'Freelance Mobile Developer',
                company: 'Self-Employed',
                location: 'Remote',
                period: 'January 2023 - June 2023',
                description: 'Developed custom mobile applications for clients using Flutter and React Native.',
                responsibilities: [
                    'Built cross-platform mobile applications from requirements gathering to deployment',
                    'Implemented complex UI/UX designs with smooth animations and transitions',
                    'Integrated Firebase for backend services including authentication, database, and cloud storage',
                    'Published applications on Google Play Store with proper optimization and ASO',
                    'Provided ongoing maintenance and feature updates based on user feedback',
                    'Managed client relationships and project timelines effectively'
                ],
                technologies: ['Flutter', 'React Native', 'Firebase', 'Dart', 'JavaScript', 'REST APIs', 'Android Studio'],
                achievements: [
                    'Developed 5+ mobile apps with cumulative 10,000+ downloads',
                    'Achieved 4.5+ star average rating across all published applications',
                    'Completed Ruhaniyat commercial app with advanced Firebase integration'
                ]
            }
        ],

        education: [
            {
                degree: 'Bachelor of Science in Computer Science (BSCS)',
                institution: 'Qarshi University',
                location: 'Lahore, Pakistan',
                period: '2022 - Present',
                status: 'Currently in 5th Semester',
                gpa: '3.8/4.0',
                courses: [
                    'Data Structures and Algorithms',
                    'Software Engineering',
                    'Database Management Systems',
                    'Web Technologies',
                    'Object-Oriented Programming',
                    'Operating Systems',
                    'Computer Networks',
                    'Software Project Management'
                ],
                achievements: [
                    'Dean\'s List - All semesters',
                    'Consistently maintained 3.8+ GPA',
                    'Active participation in coding competitions and hackathons'
                ]
            },
            {
                degree: 'FSc Engineering (Pre-Engineering)',
                institution: 'Punjab College',
                location: 'Lahore, Pakistan',
                period: '2020 - 2022',
                percentage: '95%',
                subjects: ['Mathematics', 'Physics', 'Chemistry']
            },
            {
                degree: 'Matriculation (Science)',
                institution: 'Khayaban Public School',
                location: 'Lahore, Pakistan',
                period: '2018 - 2020',
                percentage: '98%',
                subjects: ['Computer Science', 'Mathematics', 'Physics', 'Chemistry']
            }
        ],

        skills: {
            languages: {
                title: 'Programming Languages',
                items: ['Java', 'JavaScript (ES6+)', 'C#', 'Python', 'C++', 'PHP', 'Dart', 'Kotlin', 'SQL'],
                proficiency: [95, 90, 85, 80, 80, 75, 85, 80, 90]
            },
            web: {
                title: 'Web Development',
                items: ['HTML5', 'CSS3', 'React.js', 'Node.js', 'Express.js', 'Bootstrap', 'jQuery', 'AJAX'],
                proficiency: [95, 95, 90, 85, 85, 90, 85, 80]
            },
            mobile: {
                title: 'Mobile Development',
                items: ['Flutter', 'React Native', '.NET MAUI', 'Android SDK', 'Kotlin'],
                proficiency: [90, 85, 80, 85, 80]
            },
            databases: {
                title: 'Databases',
                items: ['MySQL', 'MongoDB', 'SQLite', 'Firebase', 'Oracle SQL'],
                proficiency: [90, 85, 85, 90, 75]
            },
            tools: {
                title: 'Tools & Technologies',
                items: ['Git/GitHub', 'VS Code', 'Postman', 'npm/yarn', 'Maven', 'Android Studio', 'Figma']
            },
            other: {
                title: 'Additional Skills',
                items: ['REST API Development', 'UI/UX Design', 'Software Testing', 'Agile/Scrum', 'Technical Writing', 'Socket Programming']
            }
        },

        projects: [
            {
                name: 'Ruhaniyat App',
                type: 'Commercial Android Application',
                description: 'Commercial Islamic application featuring comprehensive religious content including naats, historical Islamic moments, complete Quran with translation, and authenticated Hadith collections. Integrated Firebase for real-time data synchronization and cloud storage.',
                technologies: ['Kotlin', 'Firebase Realtime Database', 'Firebase Authentication', 'Firebase Cloud Storage', 'Android SDK', 'XML Layouts', 'Material Design'],
                responsibilities: [
                    'Designed and developed complete Android application architecture',
                    'Implemented Firebase backend with real-time data synchronization',
                    'Created intuitive UI following Material Design guidelines',
                    'Integrated audio player for naats with playback controls',
                    'Implemented search functionality across all content types',
                    'Published and maintained app on Google Play Store'
                ],
                achievements: [
                    '10,000+ downloads on Google Play Store',
                    '4.5+ star rating with positive user reviews',
                    'Featured in "Islamic Apps" category',
                    'Zero critical bugs since launch'
                ]
            },
            {
                name: 'FoodieO Recipe App',
                type: 'Cross-Platform Mobile Application',
                description: '.NET MAUI mobile application with comprehensive recipe database, meal planning features, and culinary exploration tools. Integrated multiple food APIs for trending recipes and nutritional information.',
                technologies: ['.NET MAUI', 'C#', 'XAML', 'REST APIs', 'SQLite', 'MVVM Pattern'],
                responsibilities: [
                    'Developed cross-platform app for iOS and Android',
                    'Integrated third-party recipe APIs',
                    'Implemented local database for favorite recipes',
                    'Created meal planning and shopping list features',
                    'Designed responsive UI for multiple screen sizes'
                ],
                achievements: [
                    'Successfully deployed on both iOS and Android',
                    'Implemented offline functionality with local caching',
                    'Positive feedback from beta testing users'
                ]
            },
            {
                name: 'IT Manager System',
                type: 'Enterprise Web Application',
                description: 'Maven-based Java web application enabling real-time file transfer, editing, and collaboration among connected clients in a networked environment. Features include version control, user management, and secure file operations.',
                technologies: ['Java', 'Maven', 'WebSocket', 'MySQL', 'Servlet/JSP', 'Apache Tomcat', 'Bootstrap'],
                responsibilities: [
                    'Designed system architecture and database schema',
                    'Implemented WebSocket for real-time communication',
                    'Developed secure file upload/download functionality',
                    'Created user authentication and authorization system',
                    'Implemented version control for shared documents'
                ],
                achievements: [
                    'Supported concurrent users without performance degradation',
                    'Implemented secure file transfer with encryption',
                    'Successfully deployed on production server'
                ]
            },
            {
                name: 'Gift Delivery Platform',
                type: 'Client Web Application',
                description: 'Full-featured e-commerce platform for gift delivery services using jQuery, JavaScript, and MongoDB Atlas. Features include product catalog, shopping cart, order management, and payment gateway integration.',
                technologies: ['JavaScript', 'jQuery', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Bootstrap', 'Payment Gateway API'],
                responsibilities: [
                    'Developed complete e-commerce functionality',
                    'Integrated payment gateway for secure transactions',
                    'Implemented order tracking system',
                    'Created admin dashboard for order management',
                    'Optimized database queries for better performance'
                ],
                achievements: [
                    'Processing 500+ orders monthly',
                    'Achieved 99.9% uptime',
                    'Successfully integrated payment gateway'
                ]
            },
            {
                name: 'Library Management System',
                type: 'Desktop Application',
                description: 'Comprehensive C# desktop application leveraging Object-Oriented Programming concepts for complete library operations including book cataloging, member management, and circulation tracking.',
                technologies: ['C#', '.NET Framework', 'WinForms', 'SQL Server', 'OOP', 'LINQ'],
                responsibilities: [
                    'Implemented OOP design patterns',
                    'Created database schema and relationships',
                    'Developed intuitive Windows Forms UI',
                    'Implemented book search and filtering',
                    'Created reporting system for library statistics'
                ]
            },
            {
                name: 'Additional Projects',
                description: 'Macro Assistant App (Kotlin, Firebase), Plant Assistant App (Kotlin, SQLite), University Management System (Java, DSA), Socket-Based Calculator (Java), Animals App (.NET MAUI), .NET Food Website (C#, ASP.NET)'
            }
        ],

        certifications: [
            {
                title: 'Full Stack Web Development',
                issuer: 'Self-Learning & Projects',
                year: '2023',
                description: 'Comprehensive mastery of MERN stack through multiple real-world projects'
            },
            {
                title: 'Mobile App Development',
                issuer: 'Practical Experience',
                year: '2023',
                description: 'Flutter, React Native, and Android development expertise demonstrated through commercial applications'
            }
        ],

        languages: [
            { name: 'English', level: 'Fluent', proficiency: 95 },
            { name: 'Urdu', level: 'Native', proficiency: 100 },
            { name: 'Punjabi', level: 'Native', proficiency: 100 }
        ],

        interests: [
            'Software Architecture',
            'Mobile App Development',
            'UI/UX Design',
            'Open Source Contributing',
            'Tech Blogging',
            'Problem Solving'
        ]
    };
}

async function generateModernTwoColumnCV(data, profileImage) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;

    // Color scheme matching website
    const primaryBlue = [41, 128, 185];      // #2980b9
    const accentPurple = [155, 89, 182];     // #9b59b6
    const darkGray = [44, 62, 80];           // #2c3e50
    const lightGray = [236, 240, 241];       // #ecf0f1
    const white = [255, 255, 255];

    // Left column width (sidebar)
    const leftColWidth = 70;
    const rightColStart = leftColWidth + 5;
    const rightColWidth = pageWidth - rightColStart - 10;

    // === LEFT SIDEBAR (DARK BACKGROUND) ===
    doc.setFillColor(...primaryBlue);
    doc.rect(0, 0, leftColWidth, pageHeight, 'F');

    let leftY = 20;

    // Profile Photo Section
    if (profileImage) {
        try {
            // Create circular clipping for photo
            const photoSize = 24;
            const photoX = leftColWidth / 2;
            const photoY = leftY + 12;

            // Add the profile image with circular clipping
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = photoSize * 10;
            canvas.height = photoSize * 10;

            // Fill canvas with transparent background
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw circular clipped image
            ctx.beginPath();
            ctx.arc(canvas.width / 2, canvas.height / 2, canvas.width / 2, 0, Math.PI * 2);
            ctx.closePath();
            ctx.clip();

            // Calculate dimensions to fit image in circle
            const scale = Math.max(canvas.width / profileImage.width, canvas.height / profileImage.height);
            const x = (canvas.width / 2) - (profileImage.width / 2) * scale;
            const y = (canvas.height / 2) - (profileImage.height / 2) * scale;

            ctx.drawImage(profileImage, x, y, profileImage.width * scale, profileImage.height * scale);

            const imgData = canvas.toDataURL('image/png');
            doc.addImage(imgData, 'PNG', photoX - photoSize / 2, photoY - photoSize / 2, photoSize, photoSize);

        } catch (error) {
            console.error('Error adding profile image:', error);
            // Fallback to initials if image fails
            drawInitialsBadge(doc, leftColWidth, leftY, white);
        }
    } else {
        // Fallback to initials if no image
        drawInitialsBadge(doc, leftColWidth, leftY, white);
    }

    leftY += 40;

    // Contact Section
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...white);
    doc.text('CONTACT', 10, leftY);

    leftY += 2;
    doc.setLineWidth(0.5);
    doc.setDrawColor(...white);
    doc.line(10, leftY, 35, leftY);
    leftY += 8;

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');

    // Email
    doc.text('Email:', 10, leftY);
    leftY += 4;
    const emailLines = doc.splitTextToSize(data.personalInfo.email, leftColWidth - 20);
    doc.text(emailLines, 10, leftY);
    leftY += emailLines.length * 4 + 5;

    // Phone
    doc.text('Phone:', 10, leftY);
    leftY += 4;
    doc.text(data.personalInfo.phone, 10, leftY);
    leftY += 8;

    // Location
    doc.text('Location:', 10, leftY);
    leftY += 4;
    const locationLines = doc.splitTextToSize(data.personalInfo.location, leftColWidth - 20);
    doc.text(locationLines, 10, leftY);
    leftY += locationLines.length * 4 + 8;

    // LinkedIn
    doc.text('LinkedIn:', 10, leftY);
    leftY += 4;
    const linkedinLines = doc.splitTextToSize(data.personalInfo.linkedin, leftColWidth - 20);
    doc.text(linkedinLines, 10, leftY);
    leftY += linkedinLines.length * 4 + 5;

    // GitHub
    doc.text('GitHub:', 10, leftY);
    leftY += 4;
    const githubLines = doc.splitTextToSize(data.personalInfo.github, leftColWidth - 20);
    doc.text(githubLines, 10, leftY);
    leftY += githubLines.length * 4 + 10;

    // Skills Section with proficiency bars
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('SKILLS', 10, leftY);

    leftY += 2;
    doc.line(10, leftY, 30, leftY);
    leftY += 6;

    // Key Skills with bars
    const topSkills = [
        { name: 'JavaScript', level: 90 },
        { name: 'React.js', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Java', level: 95 },
        { name: 'C#', level: 85 },
        { name: 'Flutter', level: 90 },
        { name: 'MySQL', level: 90 },
        { name: 'MongoDB', level: 85 }
    ];

    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');

    topSkills.forEach(skill => {
        doc.text(skill.name, 10, leftY);
        leftY += 3;

        // Progress bar background
        doc.setFillColor(200, 200, 200);
        doc.rect(10, leftY, 50, 2, 'F');

        // Progress bar fill
        doc.setFillColor(...accentPurple);
        doc.rect(10, leftY, (skill.level / 100) * 50, 2, 'F');

        leftY += 5;
    });

    leftY += 5;

    // Languages
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('LANGUAGES', 10, leftY);

    leftY += 2;
    doc.line(10, leftY, 40, leftY);
    leftY += 6;

    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');

    data.languages.forEach(lang => {
        doc.text(lang.name, 10, leftY);
        leftY += 3;
        doc.setFont('helvetica', 'italic');
        doc.text(lang.level, 10, leftY);
        doc.setFont('helvetica', 'normal');
        leftY += 6;
    });

    leftY += 5;

    // Interests
    if (leftY < pageHeight - 40) {
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.text('INTERESTS', 10, leftY);

        leftY += 2;
        doc.line(10, leftY, 35, leftY);
        leftY += 6;

        doc.setFontSize(7);
        doc.setFont('helvetica', 'normal');

        data.interests.forEach(interest => {
            const interestLines = doc.splitTextToSize('• ' + interest, leftColWidth - 20);
            doc.text(interestLines, 10, leftY);
            leftY += interestLines.length * 4;
        });
    }

    // === RIGHT COLUMN (MAIN CONTENT) ===
    let rightY = 20;

    // Header
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...darkGray);
    doc.text(data.personalInfo.name.toUpperCase(), rightColStart, rightY);

    rightY += 8;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...primaryBlue);
    doc.text(data.personalInfo.title, rightColStart, rightY);

    rightY += 10;
    doc.setLineWidth(1);
    doc.setDrawColor(...accentPurple);
    doc.line(rightColStart, rightY, pageWidth - 10, rightY);

    rightY += 8;

    // Professional Summary
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...darkGray);
    doc.text('PROFESSIONAL SUMMARY', rightColStart, rightY);

    rightY += 6;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(100, 100, 100);
    const summaryLines = doc.splitTextToSize(data.personalInfo.summary, rightColWidth);
    doc.text(summaryLines, rightColStart, rightY);
    rightY += summaryLines.length * 4 + 8;

    // Professional Experience
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...darkGray);
    doc.text('PROFESSIONAL EXPERIENCE', rightColStart, rightY);
    rightY += 6;

    data.experience.forEach((exp, index) => {
        if (rightY > pageHeight - 40) {
            doc.addPage();

            // Recreate sidebar on new page
            doc.setFillColor(...primaryBlue);
            doc.rect(0, 0, leftColWidth, pageHeight, 'F');

            rightY = 20;
        }

        // Company and Role
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...primaryBlue);
        doc.text(exp.role, rightColStart, rightY);

        rightY += 5;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(...darkGray);
        doc.text(`${exp.company} | ${exp.location}`, rightColStart, rightY);

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(120, 120, 120);
        doc.text(exp.period, pageWidth - 60, rightY);

        rightY += 6;

        // Description
        doc.setFontSize(8);
        doc.setTextColor(100, 100, 100);
        const descLines = doc.splitTextToSize(exp.description, rightColWidth);
        doc.text(descLines, rightColStart, rightY);
        rightY += descLines.length * 4 + 4;

        // Key Responsibilities (limit to 4)
        doc.setFont('helvetica', 'bold');
        doc.text('Key Responsibilities:', rightColStart, rightY);
        rightY += 4;

        doc.setFont('helvetica', 'normal');
        exp.responsibilities.slice(0, 4).forEach(resp => {
            if (rightY > pageHeight - 30) {
                doc.addPage();
                doc.setFillColor(...primaryBlue);
                doc.rect(0, 0, leftColWidth, pageHeight, 'F');
                rightY = 20;
            }

            const respLines = doc.splitTextToSize('• ' + resp, rightColWidth - 5);
            doc.text(respLines, rightColStart + 2, rightY);
            rightY += respLines.length * 4;
        });

        rightY += 3;

        // Technologies
        doc.setFont('helvetica', 'bold');
        doc.text('Technologies: ', rightColStart, rightY);
        doc.setFont('helvetica', 'normal');
        const techText = exp.technologies.join(', ');
        const techLines = doc.splitTextToSize(techText, rightColWidth - 25);
        doc.text(techLines, rightColStart + 25, rightY);
        rightY += techLines.length * 4;

        rightY += 8;

        // Add separator line between experiences
        if (index < data.experience.length - 1) {
            doc.setDrawColor(...lightGray);
            doc.setLineWidth(0.3);
            doc.line(rightColStart, rightY, pageWidth - 10, rightY);
            rightY += 6;
        }
    });

    // Education
    if (rightY > pageHeight - 60) {
        doc.addPage();
        doc.setFillColor(...primaryBlue);
        doc.rect(0, 0, leftColWidth, pageHeight, 'F');
        rightY = 20;
    }

    rightY += 5;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...darkGray);
    doc.text('EDUCATION', rightColStart, rightY);
    rightY += 6;

    data.education.forEach((edu, index) => {
        if (rightY > pageHeight - 30) {
            doc.addPage();
            doc.setFillColor(...primaryBlue);
            doc.rect(0, 0, leftColWidth, pageHeight, 'F');
            rightY = 20;
        }

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...primaryBlue);
        doc.text(edu.degree, rightColStart, rightY);

        rightY += 5;
        doc.setFontSize(9);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(...darkGray);
        doc.text(edu.institution + ', ' + edu.location, rightColStart, rightY);

        doc.setTextColor(120, 120, 120);
        doc.text(edu.period, pageWidth - 60, rightY);

        rightY += 5;

        if (edu.gpa) {
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...accentPurple);
            doc.text(`GPA: ${edu.gpa}`, rightColStart, rightY);
            rightY += 5;
        }

        if (edu.percentage) {
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(...accentPurple);
            doc.text(`Percentage: ${edu.percentage}`, rightColStart, rightY);
            rightY += 5;
        }

        if (index < data.education.length - 1) {
            rightY += 3;
        } else {
            rightY += 5;
        }
    });

    // Key Projects
    if (rightY > pageHeight - 60) {
        doc.addPage();
        doc.setFillColor(...primaryBlue);
        doc.rect(0, 0, leftColWidth, pageHeight, 'F');
        rightY = 20;
    }

    rightY += 3;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...darkGray);
    doc.text('KEY PROJECTS', rightColStart, rightY);
    rightY += 6;

    // Show top 3 detailed projects
    data.projects.slice(0, 3).forEach((proj, index) => {
        if (rightY > pageHeight - 40) {
            doc.addPage();
            doc.setFillColor(...primaryBlue);
            doc.rect(0, 0, leftColWidth, pageHeight, 'F');
            rightY = 20;
        }

        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...primaryBlue);
        doc.text(proj.name, rightColStart, rightY);

        rightY += 5;
        doc.setFontSize(8);
        doc.setFont('helvetica', 'italic');
        doc.setTextColor(120, 120, 120);
        doc.text(proj.type, rightColStart, rightY);

        rightY += 5;
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(100, 100, 100);
        const projDescLines = doc.splitTextToSize(proj.description, rightColWidth);
        doc.text(projDescLines, rightColStart, rightY);
        rightY += projDescLines.length * 4 + 3;

        doc.setFont('helvetica', 'bold');
        doc.text('Technologies: ', rightColStart, rightY);
        doc.setFont('helvetica', 'normal');
        const techText = proj.technologies.join(', ');
        const techLines = doc.splitTextToSize(techText, rightColWidth - 25);
        doc.text(techLines, rightColStart + 25, rightY);
        rightY += techLines.length * 4 + 6;

        if (index < 2) {
            doc.setDrawColor(...lightGray);
            doc.setLineWidth(0.3);
            doc.line(rightColStart, rightY, pageWidth - 10, rightY);
            rightY += 5;
        }
    });

    // Footer on last page
    const footerY = pageHeight - 15;
    doc.setFontSize(7);
    doc.setTextColor(150, 150, 150);
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, rightColStart, footerY);
    doc.text('© Hadia Fatima - Professional Portfolio', pageWidth - 70, footerY);

    // Save the PDF
    doc.save(`${data.personalInfo.name.replace(/\s+/g, '_')}_Professional_CV_${new Date().getFullYear()}.pdf`);
}

// Helper function to draw initials badge (fallback) - Clean design without background
function drawInitialsBadge(doc, leftColWidth, leftY, white) {
    // Just draw the initials directly on the blue sidebar - no background circle
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...white);
    doc.text('HF', leftColWidth / 2, leftY + 18, { align: 'center' });
}

function showCVLoading() {
    hideCVLoading();

    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'cv-loading';
    loadingDiv.id = 'cvLoading';
    loadingDiv.innerHTML = `
        <div class="cv-loading-spinner"></div>
        <h3>Creating Professional CV</h3>
        <p>Generating your unique CV with profile photo...</p>
        <div class="cv-progress-steps">
            <span><i class="fas fa-check"></i> Loading Photo</span>
            <span><i class="fas fa-sync fa-spin"></i> Formatting</span>
            <span><i class="far fa-file-pdf"></i> Creating PDF</span>
        </div>
    `;

    document.body.appendChild(loadingDiv);
}

function hideCVLoading() {
    const loadingDiv = document.getElementById('cvLoading');
    if (loadingDiv) {
        loadingDiv.remove();
    }
}

function showDownloadSuccess() {
    const existingToast = document.querySelector('.cv-download-toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'cv-download-toast';
    toast.innerHTML = `
        <i class="fas fa-file-pdf"></i>
        <div>
            <strong>Professional CV Downloaded!</strong>
            <span>Your CV with profile photo has been generated successfully.</span>
        </div>
        <i class="fas fa-check-circle"></i>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        if (toast.parentNode) {
            toast.remove();
        }
    }, 5000);
}

function updateCVDownloadStats() {
    const stats = JSON.parse(localStorage.getItem('cvStats') || '{"downloads": 0, "lastDownload": null}');
    stats.downloads = (stats.downloads || 0) + 1;
    stats.lastDownload = new Date().toISOString();
    localStorage.setItem('cvStats', JSON.stringify(stats));

    const cvBtn = document.getElementById('generateCVBtn');
    if (cvBtn) {
        cvBtn.innerHTML = cvBtn.innerHTML.replace(/Download CV( \(\d+\))?/, `Download CV (${stats.downloads})`);
    }
}

function showCVError(message) {
    const existingError = document.querySelector('.cv-error-message');
    if (existingError) {
        existingError.remove();
    }

    const errorDiv = document.createElement('div');
    errorDiv.className = 'cv-error-message';
    errorDiv.innerHTML = `
        <div class="cv-error-overlay"></div>
        <div class="cv-error-content">
            <i class="fas fa-exclamation-triangle"></i>
            <h3>CV Generation Failed</h3>
            <p>${message}</p>
            <div class="cv-error-buttons">
                <button class="btn btn-primary" id="retryCVBtn">
                    <i class="fas fa-redo"></i> Try Again
                </button>
                <button class="btn btn-secondary" id="closeErrorBtn">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
            <p class="cv-error-info">
                <i class="fas fa-info-circle"></i> You can also email: hadiafatima471@gmail.com
            </p>
        </div>
    `;

    document.body.appendChild(errorDiv);

    const retryBtn = document.getElementById('retryCVBtn');
    const closeBtn = document.getElementById('closeErrorBtn');

    if (retryBtn) {
        retryBtn.addEventListener('click', () => {
            errorDiv.remove();
            generateProfessionalCV();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            errorDiv.remove();
        });
    }
}

// ===== THEME SWITCHER =====
function initThemeSwitcher() {
    const themeToggle = document.getElementById('themeToggle');
    const footerThemeToggle = document.getElementById('footerThemeToggle');
    const html = document.documentElement;

    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    if (footerThemeToggle) {
        footerThemeToggle.addEventListener('click', toggleTheme);
    }

    function toggleTheme() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeButton(newTheme);
    }

    function updateThemeButton(theme) {
        const icon = themeToggle?.querySelector('i');
        const text = themeToggle?.querySelector('.theme-text');
        const footerIcon = footerThemeToggle?.querySelector('i');

        if (theme === 'dark') {
            if (icon) icon.className = 'fas fa-sun';
            if (text) text.textContent = 'Light Mode';
            if (footerIcon) footerIcon.className = 'fas fa-sun';
            if (footerThemeToggle) footerThemeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
        } else {
            if (icon) icon.className = 'fas fa-moon';
            if (text) text.textContent = 'Dark Mode';
            if (footerIcon) footerIcon.className = 'fas fa-moon';
            if (footerThemeToggle) footerThemeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
        }
    }
}

// ===== FLOATING CONTACT BUTTON =====
function initFloatingContactBtn() {
    const floatingBtn = document.createElement('button');
    floatingBtn.id = 'floatingContactBtn';
    floatingBtn.innerHTML = '<i class="fas fa-comment-dots"></i>';
    floatingBtn.title = 'Quick Contact';
    floatingBtn.setAttribute('aria-label', 'Quick Contact');

    document.body.appendChild(floatingBtn);

    floatingBtn.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
    });

    floatingBtn.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    });

    floatingBtn.addEventListener('click', function () {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            const headerHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = contactSection.offsetTop - headerHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });

    let lastScrollTop = 0;
    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop && scrollTop > 500) {
            floatingBtn.style.transform = 'translateY(100px)';
            floatingBtn.style.opacity = '0';
        } else {
            floatingBtn.style.transform = 'translateY(0)';
            floatingBtn.style.opacity = '1';
        }

        lastScrollTop = scrollTop;
    });
}

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        fetchAllData,
        initMobileMenu,
        initProjectFiltering,
        initBackToTop,
        initFormSubmission,
        initSmoothScrolling,
        initAnimations,
        setCurrentYear,
        initCVGenerator,
        initThemeSwitcher,
        initFloatingContactBtn
    };
}