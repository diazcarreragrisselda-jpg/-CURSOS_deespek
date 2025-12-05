document.addEventListener('DOMContentLoaded', () => {
    // 1. JavaScript para el header al hacer scroll
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        // Usa una condición más robusta que 100px para iniciar el cambio
        if (window.scrollY > header.offsetHeight) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Smooth scroll para los enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            // Previene el comportamiento predeterminado de anclaje (salto brusco)
            e.preventDefault();

            // Obtiene el ID del elemento objetivo (ej: '#about')
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            // Asegura que el elemento exista antes de hacer scroll
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth' // Desplazamiento suave
                });
            }
        });
    });
});