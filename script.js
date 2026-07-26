document.addEventListener("DOMContentLoaded", function () {
    // Intersection Observer avanzado para activar las animaciones al scrollear
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.animate-on-scroll');
    elementsToAnimate.forEach(el => observer.observe(el));
});
// Función para expandir/contraer las tarjetas de info esencial
function toggleCard(card) {
    card.classList.toggle('active');
}