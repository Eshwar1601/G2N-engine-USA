// ═══════════════════════════════════════════════════════════════
// DATA CONSTANTS - Global tax jurisdiction constants
// ═══════════════════════════════════════════════════════════════

module.exports = {
  // ═══ TAX YEAR ═══
  TAX_YEAR: 2026,
  
  // ═══ FEDERAL LEVEL ═══
  FEDERAL: 'FEDERAL',
  
  // ═══ STATES WITH NO INCOME TAX ═══
  NO_INCOME_TAX_STATES: [
    'AK', // Alaska
    'FL', // Florida
    'NV', // Nevada
    'SD', // South Dakota
    'TN', // Tennessee
    'TX', // Texas
    'WA', // Washington
    'WY'  // Wyoming
  ],

  // ═══ STATES WITH SPECIAL TAXATION ═══
  SPECIAL_TAX_STATES: {
    NH: { note: 'Interest & dividend tax only' },
    TN: { note: 'Investment income tax only' }
  },

  // ═══ ALL US STATES ═══
  ALL_STATES: [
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

  // ═══ STATES WITH LOCAL INCOME TAX ═══
  LOCAL_TAX_STATES: {
    CA: { cities: ['San Francisco', 'Los Angeles', 'Berkeley'] },
    NY: { cities: ['New York City', 'Yonkers'] },
    PA: { cities: ['Philadelphia', 'Pittsburgh'] },
    OH: { cities: ['Columbus', 'Cleveland', 'Toledo'] },
    MD: { cities: ['Baltimore'] },
    KY: { cities: ['Louisville'] },
    IN: { cities: ['Indianapolis'] },
    MI: { cities: ['Detroit'] }
  },

  // ═══ STATES WITH SCHOOL DISTRICT TAX ═══
  SCHOOL_DISTRICT_TAX_STATES: [
    'OH', 'PA', 'CA', 'MI', 'IN'
  ],

  // ═══ STATES WITH TOWNSHIP TAX ═══
  TOWNSHIP_TAX_STATES: [
    'OH', 'IN', 'PA', 'MI', 'NJ', 'IL', 'MN', 'WI', 'ND', 'SD', 'NE', 'KS'
  ],

  // ═══ FICA RATES (Federal) ═══
  FICA: {
    socialSecurityRate: 0.062,
    socialSecurityWageBase: 168600,
    medicareRate: 0.0145,
    additionalMedicareRate: 0.009,
    medicareThreshold: {
      single: 200000,
      mfj: 250000,
      hoh: 200000,
      mfs: 125000,
      qw: 200000
    }
  },

  // ═══ FUTA (Federal Unemployment) ═══
  FUTA: {
    rate: 0.006,
    wageBase: 7000,
    creditRate: 0.054,
    netRate: 0.006
  },

  // ═══ SUI (State Unemployment Insurance) ═══
  // Each state has different rates
  SUI: {
    default: {
      rate: 0.025,
      wageBase: 7000
    },
    byState: {
      TX: { rate: 0.0175, wageBase: 9000 },
      CA: { rate: 0.025, wageBase: 7000 },
      NY: { rate: 0.032, wageBase: 13000 }
      // ... add more as needed
    }
  },

  // ═══ FILING STATUSES ═══
  FILING_STATUSES: [
    { code: 'S', label: 'Single' },
    { code: 'MFJ', label: 'Married Filing Jointly' },
    { code: 'MFS', label: 'Married Filing Separately' },
    { code: 'HOH', label: 'Head of Household' },
    { code: 'QW', label: 'Qualifying Widow(er)' }
  ],

  // ═══ PAY FREQUENCIES ═══
  PAY_FREQUENCIES: {
    52: { label: 'Weekly', periodsPerYear: 52 },
    26: { label: 'Biweekly', periodsPerYear: 26 },
    24: { label: 'Semi-Monthly', periodsPerYear: 24 },
    12: { label: 'Monthly', periodsPerYear: 12 }
  },

  // ═══ W-4 FORMS ═══
  W4_VERSIONS: {
    2024: 'Current (2024+)',
    2019: 'Previous (2019-2023)',
    2018: 'Old (2018-2018)'
  },

  // ═══ STATE WITHHOLDING FORMS ═══
  STATE_FORMS: {
    CA: 'DE-9 (Employee\'s Withholding Allowance Certificate)',
    NY: 'IT-2104 (Employee Withholding Certificate)',
    TX: 'None (No state income tax)',
    PA: 'PA-W4 (Withholding Allowance Certificate)',
    OH: 'IT-4 (Employee\'s Withholding Certificate)',
    IL: 'IL-W-4 (Withholding Allowance Certificate)',
    MA: 'M-4 (Employee\'s Withholding Certificate)',
    FL: 'None (No state income tax)',
    WA: 'None (No state income tax)',
    NV: 'None (No state income tax)'
  },

  // ═══ CALCULATION METHODS ═══
  WITHHOLDING_METHODS: {
    annualized: 'Annualized Method',
    cumulative: 'Cumulative Method',
    percent: 'Percentage Method'
  },

  // ═══ TAX TYPES ═══
  TAX_TYPES: {
    FIT: { name: 'Federal Income Tax', abbr: 'FIT' },
    FICA_SS: { name: 'Social Security', abbr: 'SS' },
    FICA_MC: { name: 'Medicare', abbr: 'MC' },
    SIT: { name: 'State Income Tax', abbr: 'SIT' },
    LIT: { name: 'Local Income Tax', abbr: 'LIT' },
    SDI: { name: 'State Disability Insurance', abbr: 'SDI' },
    SUI: { name: 'State Unemployment', abbr: 'SUI' },
    FUTA: { name: 'Federal Unemployment', abbr: 'FUTA' }
  },

  // ═══ DEDUCTION TYPES ═══
  DEDUCTION_TYPES: {
    pretax: [
      'Health Insurance',
      'Dental Insurance',
      'Vision Insurance',
      'HSA',
      'FSA',
      '401(k)',
      'Traditional IRA',
      'Dependent Care'
    ],
    posttax: [
      'Life Insurance',
      'Roth IRA',
      'Stock Purchase Plan',
      'Union Dues'
    ]
  },

  // ═══ VERSION & NOTES ═══
  version: '1.0.0',
  lastUpdated: '2026-01-01',
  notes: 'Complete data constants for 2026 payroll tax calculations'
};
