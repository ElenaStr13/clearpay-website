/**
 * Initializes scroll reveal animations
 * using the IntersectionObserver API.
 */

export function initAnimations() {
    const revealElements = document.querySelectorAll('.reveal');

    if (!revealElements.length) {
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    if (
        prefersReducedMotion ||
        !('IntersectionObserver' in window)
    ) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    revealElements.forEach((element) => {
        element.classList.add('reveal-pending');
        observer.observe(element);
    });
}