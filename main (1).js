// ==================== SUPABASE CONFIG ====================
// NOTE: supabase CDN must be loaded in HTML BEFORE this script.
//       <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

const SUPABASE_URL = "https://jrzplilptinbcziivnbw.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpyenBsaWxwdGluYmN6aWl2bmJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxMzkwOTAsImV4cCI6MjA5MzcxNTA5MH0.sDOxRArmb2VXOQXKDBbxC1h31_F-GzhpqhaVqAyy-Is";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ==================== DOM LOADED ====================

document.addEventListener('DOMContentLoaded', function () {

    initializeNavigation();
    initializeScrollEvents();
    initializeContactForm();   // ← handles Supabase insert
    initializeScrollToTop();
    initializeAnimations();

});

// ==================== NAVIGATION ====================

function initializeNavigation() {

    const navMenu   = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');
    const navLinks  = document.querySelectorAll('.nav-link');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    window.addEventListener('scroll', updateActiveNav);
}

// ==================== ACTIVE NAVIGATION ====================

function updateActiveNav() {

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
}

// ==================== NAVBAR SCROLL EFFECT ====================

function initializeScrollEvents() {

    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function () {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ==================== SCROLL TO TOP ====================

function initializeScrollToTop() {

    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (!scrollToTopBtn) return;

    window.addEventListener('scroll', function () {
        scrollToTopBtn.classList.toggle('show', window.scrollY > 300);
    });

    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ==================== CONTACT FORM (SUPABASE) ====================
// Form field IDs expected in HTML:
//   <form id="contactForm">
//     <input id="name">
//     <input id="email">
//     <input id="subject">
//     <textarea id="message">
//     <button id="sendBtn">
//   </form>
//   <p id="formMsg"></p>

function initializeContactForm() {

    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function (e) {

        e.preventDefault();

        const name    = document.getElementById('name').value.trim();
        const email   = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        const btn     = document.getElementById('sendBtn');

        // ── Validation ──
        if (!name || !email || !subject || !message) {
            showFormMessage('[ ERROR ] Please fill all required fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showFormMessage('[ ERROR ] Please enter a valid email address.', 'error');
            return;
        }

        // ── Disable button while sending ──
        if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }

        // ── Supabase insert ──
        try {

            const { data, error } = await supabaseClient
                .from('contacts')
                .insert([{ name, email, subject, message }]);

            if (error) {
                console.error('Supabase error:', error);
                showFormMessage(
                    '[ ERROR ] ' + (error.message || 'Failed to send message.'),
                    'error'
                );
                return;
            }

            console.log('Supabase insert success:', data);
            showFormMessage(
                '[ SUCCESS ] Message sent! I\'ll be in touch soon.',
                'success'
            );
            contactForm.reset();

        } catch (err) {

            console.error('Unexpected error:', err);
            showFormMessage('[ ERROR ] Something went wrong. Please try again.', 'error');

        } finally {

            if (btn) { btn.disabled = false; btn.textContent = 'Send Message ↗'; }

        }
    });
}

// ==================== FORM MESSAGE ====================
// CSS required in HTML:
//   #formMsg { display: none; }
//   #formMsg.show    { display: block; }
//   #formMsg.success { color: var(--cyan); ... }
//   #formMsg.error   { color: var(--rose); ... }

function showFormMessage(message, type) {

    const el = document.getElementById('formMsg');
    if (!el) return;

    el.textContent = message;

    // Clear previous state, then apply new one
    el.className = '';
    el.classList.add('show', type);   // type = 'success' | 'error'

    clearTimeout(el._hideTimer);
    el._hideTimer = setTimeout(() => {
        el.classList.remove('show');
    }, 5000);
}

// ==================== EMAIL VALIDATION ====================

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ==================== ANIMATIONS ====================

function initializeAnimations() {
    animateSkillProgress();
    animateStats();
    setupIntersectionObserver();
}

// ==================== SKILL ANIMATION ====================

function animateSkillProgress() {

    const skillItems = document.querySelectorAll('.skill-item');

    skillItems.forEach(item => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBar = entry.target.querySelector('.skill-progress');
                    if (!progressBar) return;

                    const width = progressBar.style.width;
                    progressBar.style.width = '0';
                    setTimeout(() => { progressBar.style.width = width; }, 100);
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(item);
    });
}

// ==================== STATS COUNTER ====================

function animateStats() {

    const stats = document.querySelectorAll('.stat h3');

    stats.forEach(stat => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const finalNumber  = parseInt(entry.target.textContent);
                    let   currentNumber = 0;
                    const increment    = finalNumber / 30;

                    const counter = setInterval(() => {
                        currentNumber += increment;
                        if (currentNumber >= finalNumber) {
                            entry.target.textContent = finalNumber + '+';
                            clearInterval(counter);
                        } else {
                            entry.target.textContent = Math.floor(currentNumber) + '+';
                        }
                    }, 30);

                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(stat);
    });
}

// ==================== INTERSECTION OBSERVER ====================

function setupIntersectionObserver() {

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity   = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity   = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease-out';
        observer.observe(card);
    });
}

// ==================== KEYBOARD SHORTCUTS ====================

document.addEventListener('keydown', function (e) {

    if (e.key === 'h' || e.key === 'H') {
        const home = document.getElementById('home');
        if (home) home.scrollIntoView({ behavior: 'smooth' });
    }

    if (e.key === 'Escape') {
        const hamburger = document.querySelector('.hamburger');
        const navMenu   = document.querySelector('.nav-menu');
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ==================== PARALLAX ====================

window.addEventListener('scroll', function () {
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.backgroundPosition = `0 ${window.scrollY * 0.5}px`;
    }
});

// ==================== DEBOUNCE ====================

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// ==================== OPTIMISED SCROLL ====================

window.addEventListener('scroll', debounce(updateActiveNav, 100));