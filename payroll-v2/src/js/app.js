// ═══════════════════════════════════════════════════════════════
// APP.JS - Main entry point
// ═══════════════════════════════════════════════════════════════

// Initialize app on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('Payroll App Initializing...');
  
  // Initialize stores
  initializeStores();
  
  // Initialize UI
  initializeUI();
  
  // Load saved state
  loadSavedState();
  
  // Set up event listeners
  setupEventListeners();
  
  console.log('Payroll App Ready');
});

// Initialize data stores
function initializeStores() {
  // Employee store already initialized globally
  // Form state already initialized globally
  // localStorage service already initialized globally
  console.log('Stores initialized');
}

// Initialize UI
function initializeUI() {
  // Initialize dropdowns
  initializeStateDropdowns();
  
  // Set default tab
  const lastTab = sessionStorage.getItem('currentTab') || 'earning';
  switchTab(lastTab);
  
  console.log('UI initialized');
}

// Load saved state from localStorage
function loadSavedState() {
  const savedState = localStorage.getItem('formState');
  if (savedState) {
    console.log('Loaded saved form state');
  }
}

// Set up global event listeners
function setupEventListeners() {
  // Handle tab changes
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
      const tabName = this.dataset.tab;
      switchTab(tabName);
    });
  });

  // Handle window close - save state
  window.addEventListener('beforeunload', function() {
    formState.save();
  });

  // Handle Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeAllModals?.();
    }
  });

  console.log('Event listeners set up');
}

// Global error handler
window.addEventListener('error', function(event) {
  console.error('Global error:', event.error);
  showToast('An error occurred. Please try again.');
});

// Global unhandled promise rejection handler
window.addEventListener('unhandledrejection', function(event) {
  console.error('Unhandled promise rejection:', event.reason);
  showToast('An error occurred. Please try again.');
});

// Check if app is ready
function isAppReady() {
  return !!(
    CONSTANTS &&
    empStore &&
    formState &&
    Formatters &&
    Validators &&
    Helpers &&
    Detectors &&
    JurisdictionBridge
  );
}

// Get app version
function getAppVersion() {
  return CONFIG?.APP_VERSION || '1.0.0';
}

// Get app name
function getAppName() {
  return CONFIG?.APP_NAME || 'Payroll Calculator';
}

// Log app info
function logAppInfo() {
  console.log(`%c${getAppName()} v${getAppVersion()}`, 'color: #2563eb; font-size: 16px; font-weight: bold;');
  console.log(`Ready: ${isAppReady() ? '✓' : '✗'}`);
}

// Print app info on first load
logAppInfo();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    isAppReady,
    getAppVersion,
    getAppName
  };
}
