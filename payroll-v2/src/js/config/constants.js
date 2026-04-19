// src/js/config/constants.js

const CONSTANTS = {
  // Pay Frequencies
  PAY_FREQUENCIES: {
    52: { label: 'Weekly', periodsPerYear: 52 },
    26: { label: 'Biweekly', periodsPerYear: 26 },
    24: { label: 'Semi-Monthly', periodsPerYear: 24 },
    12: { label: 'Monthly', periodsPerYear: 12 }
  },

  // Filing Statuses
  FILING_STATUSES: {
    single: { label: 'Single', code: 'S' },
    mfj: { label: 'Married Filing Jointly', code: 'MFJ' },
    mfs: { label: 'Married Filing Separately', code: 'MFS' },
    hoh: { label: 'Head of Household', code: 'HOH' },
    qw: { label: 'Qualifying Widow(er)', code: 'QW' }
  },

  // Pay Types
  PAY_TYPES: {
    Salary: { label: 'Salary', grossType: 'annual' },
    Hourly: { label: 'Hourly', grossType: 'hourly' },
    Contract: { label: 'Contract', grossType: 'total' }
  },

  // Component Types
  COMPONENT_TYPES: {
    base: { label: 'Base Pay', type: 'salary' },
    regularPay: { label: 'Regular Pay', type: 'hourly' },
    overtimePay: { label: 'Overtime Pay', type: 'hourly' },
    bonus: { label: 'Bonus', type: 'fixed' },
    commission: { label: 'Commission', type: 'fixed' },
    backpay: { label: 'Back Pay', type: 'fixed' }
  },

  // Deduction Types
  DEDUCTION_TYPES: {
    health: { label: 'Health Insurance', category: 'pretax' },
    dental: { label: 'Dental Insurance', category: 'pretax' },
    vision: { label: 'Vision Insurance', category: 'pretax' },
    hsa: { label: 'HSA', category: 'pretax' },
    fsa: { label: 'FSA', category: 'pretax' },
    k401: { label: '401(k)', category: 'pretax' },
    lifeInsurance: { label: 'Life Insurance', category: 'posttax' },
    childcare: { label: 'Childcare', category: 'posttax' }
  },

  // Tax Types
  TAX_TYPES: {
    FIT: { label: 'Federal Income Tax', abbr: 'FIT' },
    FICA: { label: 'FICA', abbr: 'FICA' },
    SS: { label: 'Social Security', abbr: 'SS', rate: 0.062 },
    Medicare: { label: 'Medicare', abbr: 'Med', rate: 0.0145 },
    SIT: { label: 'State Income Tax', abbr: 'SIT' },
    LIT: { label: 'Local Income Tax', abbr: 'LIT' },
    SDI: { label: 'State Disability Insurance', abbr: 'SDI' },
    SUI: { label: 'State Unemployment', abbr: 'SUI' }
  },

  // States
  STATES: [
    { code: 'AL', name: 'Alabama', hasSIT: true },
    { code: 'AK', name: 'Alaska', hasSIT: false },
    { code: 'AZ', name: 'Arizona', hasSIT: true },
    { code: 'AR', name: 'Arkansas', hasSIT: true },
    { code: 'CA', name: 'California', hasSIT: true },
    { code: 'CO', name: 'Colorado', hasSIT: true },
    { code: 'CT', name: 'Connecticut', hasSIT: true },
    { code: 'DE', name: 'Delaware', hasSIT: true },
    { code: 'FL', name: 'Florida', hasSIT: false },
    { code: 'GA', name: 'Georgia', hasSIT: true },
    { code: 'HI', name: 'Hawaii', hasSIT: true },
    { code: 'ID', name: 'Idaho', hasSIT: true },
    { code: 'IL', name: 'Illinois', hasSIT: true },
    { code: 'IN', name: 'Indiana', hasSIT: true },
    { code: 'IA', name: 'Iowa', hasSIT: true },
    { code: 'KS', name: 'Kansas', hasSIT: true },
    { code: 'KY', name: 'Kentucky', hasSIT: true },
    { code: 'LA', name: 'Louisiana', hasSIT: true },
    { code: 'ME', name: 'Maine', hasSIT: true },
    { code: 'MD', name: 'Maryland', hasSIT: true },
    { code: 'MA', name: 'Massachusetts', hasSIT: true },
    { code: 'MI', name: 'Michigan', hasSIT: true },
    { code: 'MN', name: 'Minnesota', hasSIT: true },
    { code: 'MS', name: 'Mississippi', hasSIT: true },
    { code: 'MO', name: 'Missouri', hasSIT: true },
    { code: 'MT', name: 'Montana', hasSIT: true },
    { code: 'NE', name: 'Nebraska', hasSIT: true },
    { code: 'NV', name: 'Nevada', hasSIT: false },
    { code: 'NH', name: 'New Hampshire', hasSIT: false },
    { code: 'NJ', name: 'New Jersey', hasSIT: true },
    { code: 'NM', name: 'New Mexico', hasSIT: true },
    { code: 'NY', name: 'New York', hasSIT: true },
    { code: 'NC', name: 'North Carolina', hasSIT: true },
    { code: 'ND', name: 'North Dakota', hasSIT: true },
    { code: 'OH', name: 'Ohio', hasSIT: true },
    { code: 'OK', name: 'Oklahoma', hasSIT: true },
    { code: 'OR', name: 'Oregon', hasSIT: true },
    { code: 'PA', name: 'Pennsylvania', hasSIT: true },
    { code: 'RI', name: 'Rhode Island', hasSIT: true },
    { code: 'SC', name: 'South Carolina', hasSIT: true },
    { code: 'SD', name: 'South Dakota', hasSIT: false },
    { code: 'TN', name: 'Tennessee', hasSIT: false },
    { code: 'TX', name: 'Texas', hasSIT: false },
    { code: 'UT', name: 'Utah', hasSIT: true },
    { code: 'VT', name: 'Vermont', hasSIT: true },
    { code: 'VA', name: 'Virginia', hasSIT: true },
    { code: 'WA', name: 'Washington', hasSIT: false },
    { code: 'WV', name: 'West Virginia', hasSIT: true },
    { code: 'WI', name: 'Wisconsin', hasSIT: true },
    { code: 'WY', name: 'Wyoming', hasSIT: false }
  ],

  // Years
  AVAILABLE_YEARS: [2024, 2025, 2026],
  CURRENT_YEAR: 2026,

  // Regular expressions
  REGEX: {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^[\d\-\(\)\s]+$/,
    ssn: /^\d{3}-\d{2}-\d{4}$/,
    zip: /^\d{5}(-\d{4})?$/,
    currency: /^\d+(\.\d{1,2})?$/
  },

  // Error Messages
  ERRORS: {
    required: 'This field is required',
    invalidEmail: 'Invalid email address',
    invalidPhone: 'Invalid phone number',
    invalidSSN: 'Invalid SSN format (XXX-XX-XXXX)',
    invalidZip: 'Invalid ZIP code',
    invalidCurrency: 'Enter a valid amount',
    minValue: 'Value must be greater than',
    maxValue: 'Value must be less than',
    dateRange: 'End date must be after start date'
  },

  // Status Messages
  STATUS: {
    saved: '✓ Saved',
    saving: 'Saving...',
    error: 'Error saving',
    unsaved: 'Unsaved changes'
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONSTANTS;
}
