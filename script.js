// The Penguin Story - GSAP Animations
// =====================================

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    // Get sections for positioning
    const heroSection = document.querySelector('.hero');
    const reunionSection = document.querySelector('.scene-reunion');

    if (heroSection && reunionSection) {
        // Hero Penguin Animation - scrolls along with page and joins reunion
        gsap.fromTo(
            ".hero-penguin",
            {
                bottom: "15%",
                left: "50%",
                xPercent: -50,
                scale: 1,
                opacity: 1
            },
            {
                bottom: "20%", // End position
                left: "80%",   // Move to right side where space is
                xPercent: -50,
                scale: 0.55,   // Match the size of reunion penguins
                opacity: 1,
                ease: "power1.inOut",
                scrollTrigger: {
                    trigger: ".hero",
                    start: "bottom bottom", // Start when leaving hero
                    endTrigger: ".scene-reunion",
                    end: "top top", // End when reunion section hits top of viewport
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                    markers: false
                }
            }
        );
    }

    // Nav link active state on scroll
    const sections = document.querySelectorAll('.scene[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial call
});
