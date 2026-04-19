// ═══════════════════════════════════════════════════════════════
// TOPBAR - Topbar functionality
// ═══════════════════════════════════════════════════════════════

function openFinancialManager() {
  showToast('Financial Manager');
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { openFinancialManager };
}
