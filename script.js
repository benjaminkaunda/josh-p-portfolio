document.addEventListener('DOMContentLoaded', () => {
    const renderIcons = () => {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    };

    // 1. Initialize Lucide Icons
    renderIcons();

    // 2. Dynamic Year in Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 3. Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = navLinks.classList.contains('active') ? 'x' : 'menu';
        menuBtn.innerHTML = `<i data-lucide="${icon}"></i>`;
        renderIcons();
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.innerHTML = `<i data-lucide="menu"></i>`;
            renderIcons();
        });
    });

    // 4. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    if ('IntersectionObserver' in window) {
        document.documentElement.classList.add('js-enabled');

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });
    }

    // 5. Contact Form Handler (Placeholder for backend integration)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate sending data
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(() => {
            formStatus.textContent = 'Message sent successfully! I will get back to you soon.';
            formStatus.style.color = '#34d399'; // Green
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Clear status message after 5 seconds
            setTimeout(() => {
                formStatus.textContent = '';
            }, 5000);
        }, 1500);
        
        /* 
        NOTE FOR DEVELOPER: 
        To make this form actually send emails, replace the setTimeout above 
        with a fetch() request to a backend endpoint (e.g., Node.js/Express, 
        Formspree, or EmailJS).
        */
    });
});