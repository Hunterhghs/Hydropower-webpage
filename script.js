// ========================================
// Navbar Scroll Detection
// ========================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// Active Navigation Link Highlighting
// ========================================
const sections = document.querySelectorAll('.section, .hero');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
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

window.addEventListener('scroll', updateActiveNav);

// ========================================
// Mobile Navigation Toggle
// ========================================
const navToggle = document.getElementById('navToggle');
const navLinksContainer = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
});

// Close mobile nav when a link is clicked
navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
    });
});

// ========================================
// Hero Water Particles
// ========================================
function createWaterParticles() {
    const container = document.getElementById('waterAnimation');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: rgba(6, 182, 212, ${Math.random() * 0.4 + 0.1});
            border-radius: 50%;
            bottom: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: floatParticle ${Math.random() * 6 + 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 4}s;
        `;
        container.appendChild(particle);
    }

    // Add CSS animation
    if (!document.getElementById('particleStyles')) {
        const style = document.createElement('style');
        style.id = 'particleStyles';
        style.textContent = `
            @keyframes floatParticle {
                0%, 100% {
                    transform: translate(0, 0) scale(1);
                    opacity: 0.3;
                }
                25% {
                    transform: translate(${Math.random() > 0.5 ? '' : '-'}20px, -40px) scale(1.2);
                    opacity: 0.7;
                }
                50% {
                    transform: translate(${Math.random() > 0.5 ? '' : '-'}10px, -80px) scale(0.8);
                    opacity: 0.5;
                }
                75% {
                    transform: translate(${Math.random() > 0.5 ? '' : '-'}30px, -40px) scale(1.1);
                    opacity: 0.6;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

createWaterParticles();

// ========================================
// Count-Up Animation
// ========================================
function animateCountUp(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        element.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ========================================
// Scroll Reveal & Animation Triggers
// ========================================
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
};

// Fade-in observer
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger siblings
            const parent = entry.target.parentElement;
            const siblings = parent ? Array.from(parent.querySelectorAll('.fade-in')) : [];
            const siblingIndex = siblings.indexOf(entry.target);
            const delay = siblingIndex >= 0 ? siblingIndex * 60 : 0;

            setTimeout(() => {
                entry.target.classList.add('visible');
            }, delay);

            fadeObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    fadeObserver.observe(el);
});

// Count-up observer
const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('[data-target]');
            counters.forEach(counter => {
                if (!counter.classList.contains('counted')) {
                    counter.classList.add('counted');
                    animateCountUp(counter);
                }
            });
            countObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

// Observe hero stats
const heroStats = document.querySelector('.hero-stats');
if (heroStats) countObserver.observe(heroStats);

// Observe featured stats
const featuredStats = document.querySelector('.benefit-featured-stats');
if (featuredStats) countObserver.observe(featuredStats);

// Observe impact stats
document.querySelectorAll('.impact-stat-card').forEach(card => {
    countObserver.observe(card);
});

// ========================================
// Bar Chart Animations
// ========================================
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('[data-width]');
            bars.forEach((bar, index) => {
                setTimeout(() => {
                    const width = bar.getAttribute('data-width');
                    bar.style.setProperty('--bar-width', `${width}%`);
                    bar.classList.add('animated');
                }, index * 150);
            });
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

// Observe leader bars
const leadersList = document.querySelector('.leaders-list');
if (leadersList) barObserver.observe(leadersList);

// Observe cost bars
const costBars = document.querySelector('.cost-bars');
if (costBars) barObserver.observe(costBars);

// ========================================
// Smooth Scroll for CTA
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
