document.addEventListener('DOMContentLoaded', () => {

    // 1. Animación de revelado suave al hacer scroll
    const windows = document.querySelectorAll('.window');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    windows.forEach(window => observer.observe(window));

    // 2. Resaltado activo del menú según la posición de la página
    window.addEventListener('scroll', () => {
        let currentSection = "";
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                currentSection = section.getAttribute('id');
            }
        });

        document.querySelectorAll('nav a').forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(currentSection)) {
                a.classList.add('active');
            }
        });
    });
});