document.addEventListener('DOMContentLoaded', () => {

    // Navbar Scroll Effect (Apple-style blur reveal)
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for Scroll Animations (Smooth, slow fade ups)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Stop observing once animated for performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with the 'reveal-on-scroll' class
    const scrollRevealElements = document.querySelectorAll('.reveal-on-scroll');
    scrollRevealElements.forEach(el => observer.observe(el));

    // Simple interaction for the customizer preview color swatches
    const swatches = document.querySelectorAll('.swatch');
    const phoneSkeleton = document.querySelector('.phone-skeleton');

    swatches.forEach(swatch => {
        swatch.addEventListener('click', function () {
            // Extract the background color of the clicked swatch
            const color = window.getComputedStyle(this).backgroundColor;
            // Apply it to the phone skeleton
            phoneSkeleton.style.backgroundColor = color;
        });
    });
});
