// ═══════════════════════════════════════════════════════════════
// 2026 NEW YORK STATE INCOME TAX RATES
// ═══════════════════════════════════════════════════════════════

module.exports = {
  year: 2026,
  state: 'NY',
  level: 'STATE',
  
  // ═══ INCOME TAX BRACKETS ═══
  brackets: {
    single: [
      { min: 0, max: 11000, rate: 0.04 },
      { min: 11001, max: 13900, rate: 0.045 },
      { min: 13901, max: 20900, rate: 0.0525 },
      { min: 20901, max: 80750, rate: 0.055 },
      { min: 80751, max: 215400, rate: 0.06 },
      { min: 215401, max: 1077550, rate: 0.0685 },
      { min: 1077551, max: Infinity, rate: 0.0965 }
    ],
    
    mfj: [
      { min: 0, max: 22000, rate: 0.04 },
      { min: 22001, max: 27800, rate: 0.045 },
      { min: 27801, max: 41800, rate: 0.0525 },
      { min: 41801, max: 161550, rate: 0.055 },
      { min: 161551, max: 323200, rate: 0.06 },
      { min: 323201, max: 2155350, rate: 0.0685 },
      { min: 2155351, max: Infinity, rate: 0.0965 }
    ],
    
    hoh: [
      { min: 0, max: 16500, rate: 0.04 },
      { min: 16501, max: 20850, rate: 0.045 },
      { min: 20851, max: 31350, rate: 0.0525 },
      { min: 31351, max: 121200, rate: 0.055 },
      { min: 121201, max: 269300, rate: 0.06 },
      { min: 269301, max: 1616650, rate: 0.0685 },
      { min: 1616651, max: Infinity, rate: 0.0965 }
    ]
  },

  // ═══ STANDARD DEDUCTIONS ═══
  standardDeduction: {
    single: 4000,
    mfj: 8000,
    hoh: 6000,
    mfs: 4000
  },

  // ═══ PERSONAL EXEMPTIONS ═══
  personalExemption: {
    single: 1000,
    mfj: 2000,
    hoh: 1000,
    mfs: 1000,
    dependent: 1000
  },

  // ═══ TAX CREDITS ═══
  dependentCredit: 70,

  // ═══ IT-2104 FORM PARAMETERS ═══
  // Used in NY withholding calculation
  allowanceValue: 70,

  // ═══ LOCAL INCOME TAX ═══
  // NYC has local income tax in addition to state
  localTaxJurisdictions: {
    'New York City': {
      brackets: {
        single: [
          { min: 0, max: 15000, rate: 0.03876 },
          { min: 15001, max: 30000, rate: 0.04398 },
          { min: 30001, max: 60000, rate: 0.04998 },
          { min: 60001, max: Infinity, rate: 0.05992 }
        ],
        mfj: [
          { min: 0, max: 30000, rate: 0.03876 },
          { min: 30001, max: 60000, rate: 0.04398 },
          { min: 60001, max: 120000, rate: 0.04998 },
          { min: 120001, max: Infinity, rate: 0.05992 }
        ]
      },
      code: 'NYC'
    }
  },

  // ═══ YONKERS LOCAL TAX ═══
  yonkersLocalTax: {
    rate: 0.01,
    requiresForm: 'Yonkers IT-2104-NY'
  },

  // ═══ PAY FREQUENCY ═══
  payFrequencies: {
    52: 'Weekly',
    26: 'Biweekly',
    24: 'Semi-Monthly',
    12: 'Monthly'
  },

  // ═══ WITHHOLDING POOL ═══
  // NY uses withholding pool method
  withholdingPool: {
    single: 0,
    mfj: 0,
    hoh: 0
  },

  // ═══ APPLICABLE TAXES ═══
  hasSIT: true,
  hasLocalTax: true,
  requiresIT2104: true,
  requiresAnnual: false,

  // ═══ CALCULATION METHOD ═══
  supportedMethods: ['annualized', 'cumulative'],
  defaultMethod: 'annualized',

  // ═══ NOTES ═══
  notes: 'New York state tax rates for 2026. Effective January 1, 2026.',
  lastUpdated: '2026-01-01',
  
  // ═══ CALCULATION NOTES ═══
  calculationNotes: `
    1. NY uses annualized method by default
    2. NYC residents pay additional local income tax
    3. Yonkers residents pay local income tax
    4. IT-2104 form required for NY withholding
    5. Withholding pool method is used
    6. Annual reconciliation may be required
  `
};
