// Muestra el año actual en el pie de página
document.getElementById('anio').textContent = new Date().getFullYear();

// Muestra el botón "Volver arriba" al desplazarse
const botonArriba = document.querySelector('.volver-arriba');

if (botonArriba) {
  window.addEventListener('scroll', () => {
    botonArriba.classList.toggle('visible', window.scrollY > 300);
  });
}