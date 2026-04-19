// ═══════════════════════════════════════════════════════════════
// STATE PAGE - State tax functionality
// ═══════════════════════════════════════════════════════════════

function saveStateForm() {
  showToast('State form saved');
}

function resetStateForm() {
  showToast('State form reset');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { saveStateForm, resetStateForm };
}
