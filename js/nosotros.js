
//MENU RESPONSIVO
const menuToggle = document.getElementById('menuToggle');
        const menu = document.getElementById('menu');
        const overlay = document.getElementById('overlay');
        const menuLinks = document.querySelectorAll('.menu a');

        // Abrir/Cerrar menú
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            menu.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        // Cerrar menú al hacer click en el overlay
        overlay.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            menu.classList.remove('active');
            overlay.classList.remove('active');
        });

        // Cerrar menú al hacer click en un link
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                menu.classList.remove('active');
                overlay.classList.remove('active');

                // Cambiar active
                menuLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        // Cerrar con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                menu.classList.remove('active');
                overlay.classList.remove('active');
            }
        });
  