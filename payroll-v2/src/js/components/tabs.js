// ═══════════════════════════════════════════════════════════════
// TABS - Tab navigation logic
// ═══════════════════════════════════════════════════════════════

function switchTab(tabName) {
  // Hide all tabs
  const tabPanes = document.querySelectorAll('.tab-pane');
  tabPanes.forEach(pane => {
    pane.style.display = 'none';
    pane.classList.remove('active');
  });

  // Remove active class from all tabs
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.classList.remove('active');
  });

  // Show selected tab
  const selectedPane = document.getElementById('tab-' + tabName);
  if (selectedPane) {
    selectedPane.style.display = 'block';
    selectedPane.classList.add('active');
  }

  // Add active class to clicked tab
  const selectedTab = document.querySelector(`[data-tab="${tabName}"]`);
  if (selectedTab) {
    selectedTab.classList.add('active');
  }

  // Save current tab
  sessionStorage.setItem('currentTab', tabName);
}

function goBack() {
  window.history.back();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { switchTab, goBack };
}
