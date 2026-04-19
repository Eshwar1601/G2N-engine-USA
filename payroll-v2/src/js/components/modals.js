// ═══════════════════════════════════════════════════════════════
// MODALS - Modal and drawer functionality
// ═══════════════════════════════════════════════════════════════

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('open');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('open');
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function openDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (drawer) {
    drawer.classList.add('open');
    drawer.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeDrawer(drawerId) {
  const drawer = document.getElementById(drawerId);
  if (drawer) {
    drawer.classList.remove('open');
    drawer.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function closeAllModals() {
  document.querySelectorAll('.modal.open').forEach(modal => {
    modal.classList.remove('open');
    modal.style.display = 'none';
  });
  document.body.style.overflow = '';
}

// Close modal on backdrop click
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('modal-backdrop')) {
    closeModal(e.target.id);
  }
  if (e.target.classList.contains('drawer-backdrop')) {
    closeDrawer(e.target.id);
  }
});

// Close modal on ESC key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeAllModals();
  }
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    openModal, 
    closeModal, 
    openDrawer, 
    closeDrawer, 
    closeAllModals 
  };
}
