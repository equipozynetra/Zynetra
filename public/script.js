/**
 * Este script se ejecuta una vez que el contenido del DOM (la estructura HTML)
 * está completamente cargado, para evitar errores al intentar manipular elementos
 * que aún no existen.
 */
document.addEventListener('DOMContentLoaded', () => {

  // --- Lógica para el Menú Móvil ---
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      mainNav.classList.toggle('show');
      menuToggle.setAttribute('aria-expanded', !isExpanded);
    });
  }

  // --- Lógica para el Cursor Personalizado ---
  const cursor = document.getElementById('custom-cursor');
  // Se añaden todos los elementos con los que el cursor debe interactuar.
  const interactiveElements = document.querySelectorAll('a, button, .menu-toggle, .logo, .btn-modal, .modal-close');
  
  if (cursor) {
    // Mueve el cursor a la posición del puntero del ratón.
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    // Añade/quita la clase 'grow' para la animación al pasar sobre elementos interactivos.
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
    });
  }

  // --- Lógica para las Ventanas Emergentes (Modales) ---

  // Seleccionamos todos los botones que abren un modal.
  const modalTriggers = document.querySelectorAll('.btn-modal');
  
  /**
   * Función reutilizable para ABRIR un modal.
   * @param {HTMLElement} modal - El elemento del modal a abrir.
   */
  const openModal = (modal) => {
    if (modal == null) return;
    modal.classList.add('active');
    document.body.classList.add('modal-open'); // Bloquea el scroll del fondo.
  };

  /**
   * Función reutilizable para CERRAR un modal.
   * @param {HTMLElement} modal - El elemento del modal a cerrar.
   */
  const closeModal = (modal) => {
    if (modal == null) return;
    modal.classList.remove('active');
    document.body.classList.remove('modal-open'); // Desbloquea el scroll.
  };

  // 1. Abrir modal al hacer clic en un botón "Ver Detalles".
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      // Usamos dataset para obtener el valor de 'data-modal-target'.
      const modal = document.querySelector(trigger.dataset.modalTarget);
      openModal(modal);
    });
  });

  // 2. Cerrar modales de diferentes maneras.
  // Seleccionamos todos los overlays y botones de cierre.
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  const modalCloses = document.querySelectorAll('.modal-close');

  // Cerrar al hacer clic en el botón 'X'.
  modalCloses.forEach(button => {
    button.addEventListener('click', () => {
      const modal = button.closest('.modal-overlay');
      closeModal(modal);
    });
  });

  // Cerrar al hacer clic en el fondo oscuro (overlay).
  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (event) => {
      // Se asegura de que el clic fue en el fondo y no en el contenido del modal.
      if (event.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // 3. (OPTIMIZACIÓN Y ACCESIBILIDAD) Cerrar modal con la tecla 'Escape'.
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      // Busca si hay algún modal activo en la página.
      const activeModal = document.querySelector('.modal-overlay.active');
      closeModal(activeModal);
    }
  });

});