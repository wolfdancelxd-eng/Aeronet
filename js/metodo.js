// FUNCIÓN PRINCIPAL MEJORADA (cambia estilo del botón seleccionado)
document.querySelectorAll('[data-metodo]').forEach(boton => {
    boton.addEventListener('click', function() {
        const metodo = this.getAttribute('data-metodo');

        // 1. Quitar clase "active" de TODOS los botones
        document.querySelectorAll('[data-metodo]').forEach(b => {
            b.classList.remove('active');
        });

        // 2. Poner clase "active" solo al botón clicado
        this.classList.add('active');

        // 3. Cambiar formulario (igual que antes)
        document.querySelectorAll('[id^="form-"]').forEach(form => {
            form.style.display = 'none';
        });
        document.getElementById('form-' + metodo).style.display = 'block';
    });
});

// Mostrar el primero por defecto y activar su botón
const primerBoton = document.querySelector('[data-metodo]');
if (primerBoton) {
    primerBoton.classList.add('active');
    primerBoton.click();
}
// Función para cambiar el método de pago


function cambiarMetodo(metodo) {
  const tarjeta = document.getElementById('formulario')
  const boton1= document.querySelector('.boton1')
  const boton2=document.querySelector('.boton2')
  const boton3=document.querySelector('.boton3')
  const name=document.getElementById('titulmetodo')
  
  if (metodo === 'tarjeta') {
    tarjeta.style.background = 'linear-gradient(135deg, #1a1a1a, #333)'
    boton1.style.background="green"
    name.textContent="Tarjeta de credito"
   
  } else if (metodo === 'yape') {
    tarjeta.style.background = 'linear-gradient(135deg, #722C85, #9B4DAF)'
    boton2.style.background='linear-gradient(150deg, #610f78ff, #380d43ff)'
    name.textContent="Pagar con yape"
  } else if (metodo === 'transferencia') {
    tarjeta.style.background = 'linear-gradient(135deg, #0066CC, #0099FF)'
    boton3.style.background="green"
    name.textContent="Transferencia"
  }
}

//Modal de gracias por tu compra
function abrirModal(){
  const modalOverlay = document.getElementById('modalOverlay');
   modalOverlay.style.display = 'flex'; 
 

}
    // Cerrar con el boton aceptar
    const btnCerrar = document.getElementById('cerrarModal');
    btnCerrar.onclick = function() {
      modalOverlay.style.display = 'none';
    }

    // Cerrar clic fuera del modal
    modalOverlay.onclick = function(e) {
      if (e.target === modalOverlay) {
        modalOverlay.style.display = 'none';
      }
    }

    // Opcional: cerrar con tecla ESC
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        modalOverlay.style.display = 'none';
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