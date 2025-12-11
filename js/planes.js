const modal = document.getElementById("modal-form");
const cerrar = document.getElementById("cerrarModal");

// Abre el modal cuando se presione cualquier botón "Contratar"
document.querySelectorAll('.plan input[type="button"], .recomendado input[type="button"]')
  .forEach(btn => {
      btn.addEventListener("click", () => {
          modal.style.display = "flex";
      });
  });

// Cerrar modal
cerrar.addEventListener("click", () => {
    modal.style.display = "none";
});

// Cerrar si clickea fuera del contenido
window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});



//FORMULARIO DE REQUERIMIENTO
document.querySelector('.btn-enviar').addEventListener('click', function(e) {
  e.preventDefault();
  
  const inputs = document.querySelectorAll('.campo input');
  let completo = true;
  
  inputs.forEach(input => {
    if (!input.value.trim()) {
      completo = false;
     
    }
  });
  
  if (completo) {
  
    window.location.href = 'metododepago.html';
  } else {
    alert('Por favor completa todos los campos');
  }
});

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