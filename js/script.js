// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('back-to-top');
const typingText = document.getElementById('typing-text');
const skillBars = document.querySelectorAll('.skill-progress');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

// ===== Typing Animation =====
const texts = ['Computer Science Student', 'Data Analyst', 'Web Developer', 'Tech Enthusiast'];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    if (!typingText) return;
    
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeText, typingSpeed);
}

// Start typing animation
typeText();

// ===== Navbar Scroll Effect =====
window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    if (backToTopBtn) {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
    
    updateActiveNavLink();
    animateSkillBars();
});

// ===== Mobile Navigation =====
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        if (navMenu) navMenu.classList.toggle('active');
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger) hamburger.classList.remove('active');
        if (navMenu) navMenu.classList.remove('active');
    });
});

// ===== Update Active Nav Link =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===== Back to Top =====
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== Animate Skill Bars =====
let skillsAnimated = false;

function animateSkillBars() {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;
    
    const sectionTop = skillsSection.offsetTop;
    const scrollY = window.pageYOffset + window.innerHeight;
    
    if (scrollY > sectionTop + 100 && !skillsAnimated) {
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            setTimeout(() => {
                bar.style.width = `${progress}%`;
            }, 100);
        });
        skillsAnimated = true;
    }
}

// ===== Project Filtering =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filterValue === 'all' || filterValue === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    });
});

// ===== Intersection Observer for Fade-in Animation =====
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

document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    animateSkillBars();
    document.body.classList.add('loaded');
});

// ===== Parallax Effect on Hero Section =====
window.addEventListener('mousemove', (e) => {
    const imageWrapper = document.querySelector('.image-wrapper');
    
    if (imageWrapper && window.innerWidth > 768) {
        const x = (e.clientX - window.innerWidth / 2) / 50;
        const y = (e.clientY - window.innerHeight / 2) / 50;
        imageWrapper.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// ===== Console Easter Egg =====
console.log('%c Welcome to my Portfolio! ', 
    'background: linear-gradient(135deg, #6c63ff 0%, #4a45b5 100%); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');

// ===== Project Modal =====
const projectData = {
    recipe: {
        title: 'Recipe Mobile App',
        image: 'images/projects/recipe-app.jpg',
        description: 'A Flutter-based mobile application designed as a course assignment to design and implement a food recipe user interface. The app focuses on aesthetic design, intuitive navigation, and comprehensive recipe exploration features.',
        features: [
            'Home page displaying popular recipes and recommendations',
            'Search and sort features by category',
            'Upload/edit personal recipes',
            'Community features and user reviews',
            'Clean and modern UI/UX design'
        ],
        technologies: ['Flutter', 'Dart', 'UI/UX Prototyping', 'Material Design']
    },
    stock: {
        title: 'Stock Analytics Dashboard',
        image: 'images/projects/stock-dashboard.jpg',
        description: 'A comprehensive stock analytics dashboard designed using modern technology to enable investors and analysts to monitor real-time stock market data, gain visual insights, and make better investment decisions.',
        features: [
            'Real-time stock price monitoring',
            'Financial overview with interactive charts',
            'Financial summary with key metrics',
            'Stock performance indicators',
            'Visual data representation for easy analysis'
        ],
        technologies: ['JavaScript', 'API Integration', 'Data Visualization', 'CSS']
    },
    medukasi: {
        title: 'Medukasi Web Platform',
        image: 'images/projects/medukasi.jpg',
        description: 'Website development project for PT Mandiri Edukasi Indonesia (Medukasi) aimed at creating an interactive and functional digital learning platform. The project focuses on integrated data management, operational efficiency, and enhanced student learning experience.',
        features: [
            'Integrated digital learning platform',
            'Student registration and account management',
            'Class management system',
            'Interactive learning materials',
            'Responsive design for all devices'
        ],
        technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
    },
    game: {
        title: 'Collect The Skill Balls',
        image: 'images/projects/skill-balls.jpg',
        description: 'A simple 2D Java-based game designed to test player agility in catching falling balls to achieve the highest score. Players control a character that moves left and right to catch balls, with a scoring system and game timer.',
        features: [
            'Character movement controls (left/right)',
            'Falling balls with varying speeds',
            'Score tracking system',
            'Game timer functionality',
            'Game over screen with final score'
        ],
        technologies: ['Java', 'Java Swing', 'GUI Development', 'Event Handling']
    }
};

// Show Modal Function
function showProjectModal(projectId) {
    const project = projectData[projectId];
    const projectModal = document.getElementById('project-modal');
    
    if (!project || !projectModal) {
        console.log('Modal or project not found:', projectId);
        return;
    }
    
    console.log('Opening modal for:', projectId);
    
    // Update modal content
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalImage = document.getElementById('modal-image');
    const modalFeatures = document.getElementById('modal-features');
    const modalTags = document.getElementById('modal-tags');
    
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDescription) modalDescription.textContent = project.description;
    
    if (modalImage) {
        modalImage.src = project.image;
        modalImage.alt = project.title;
    }
    
    if (modalFeatures) {
        const featuresHtml = project.features.map(feature => `<li>${feature}</li>`).join('');
        modalFeatures.innerHTML = featuresHtml;
    }
    
    if (modalTags) {
        const tagsHtml = project.technologies.map(tech => `<span>${tech}</span>`).join('');
        modalTags.innerHTML = tagsHtml;
    }
    
    // Show modal
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal Function
function closeProjectModal() {
    const projectModal = document.getElementById('project-modal');
    if (projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Event Listener for Show Detail Buttons
document.addEventListener('click', function(e) {
    // Check if clicked on show-detail-btn or its children
    const btn = e.target.closest('.show-detail-btn');
    if (btn) {
        e.preventDefault();
        e.stopPropagation();
        const projectId = btn.getAttribute('data-project');
        console.log('Button clicked, project:', projectId);
        showProjectModal(projectId);
        return;
    }
    
    // Check if clicked on modal close button
    const closeBtn = e.target.closest('#modal-close');
    if (closeBtn) {
        closeProjectModal();
        return;
    }
    
    // Check if clicked on modal overlay (outside content)
    const projectModal = document.getElementById('project-modal');
    if (e.target === projectModal) {
        closeProjectModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});
