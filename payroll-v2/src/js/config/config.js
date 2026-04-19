// src/js/config/config.js

const CONFIG = {
  // App Info
  app: {
    name: 'Akrivia HCM',
    title: 'Gross to Net Calculator',
    version: '1.0.0'
  },

  // Storage
  storage: {
    enabled: true,
    prefix: 'payroll_',
    employeeKey: 'payroll_employee',
    formStateKey: 'payroll_formstate'
  },

  // API Endpoints (if needed)
  api: {
    baseUrl: '/api',
    timeout: 30000
  },

  // Notifications
  notifications: {
    toastDuration: 3000,
    showOnSave: true,
    showOnError: true
  },

  // Form Defaults
  form: {
    defaultPayFreq: '26',
    defaultYear: 2026,
    defaultFilingStatus: 'single',
    defaultPayType: 'Salary'
  },

  // Calculation Settings
  calculation: {
    roundingMethod: 'round', // round, ceil, floor
    decimalPlaces: 2,
    showBreakdown: true
  },

  // Feature Flags
  features: {
    supplementalWages: true,
    overtimePay: true,
    benefitDeductions: true,
    stateLocalTaxes: true,
    payslipGeneration: true,
    exportPDF: true
  },

  // Debug Mode
  debug: false
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
