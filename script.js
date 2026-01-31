document.addEventListener('DOMContentLoaded', () => {
    // Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                }

                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Tab Interface Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const allContent = document.querySelectorAll('.content');
    const line = document.querySelector('.line');

    function updateLine(tab) {
        if (!tab || !line) return;
        line.style.width = tab.offsetWidth + "px";
        line.style.left = tab.offsetLeft + "px";
    }

    // Initialize line position for the active tab (first one)
    const activeTab = document.querySelector('.tab-btn.active');
    if (activeTab) {
        // Slight delay to ensure layout is computed
        setTimeout(() => updateLine(activeTab), 100);
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', (e) => {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add to clicked
            tab.classList.add('active');

            // Move line
            updateLine(tab);

            // Switching Content
            allContent.forEach(content => {
                content.classList.remove('active-content');
            });

            // Show target content
            const targetSelector = tab.getAttribute('data-target');
            const targetContent = document.querySelector(targetSelector);
            if (targetContent) {
                targetContent.classList.add('active-content');
            }
        });
    });

    // Update line on resize
    window.addEventListener('resize', () => {
        const currentActive = document.querySelector('.tab-btn.active');
        updateLine(currentActive);
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));
});

// Popup logic
function showPopup() {
    const popup = document.getElementById('confirmationPopup');
    if (popup) {
        popup.classList.add('active');
        // Reset form
        document.getElementById('contactForm').reset();
        submitted = false;
    }
}

function closePopup() {
    const popup = document.getElementById('confirmationPopup');
    if (popup) {
        popup.classList.remove('active');
    }
}
