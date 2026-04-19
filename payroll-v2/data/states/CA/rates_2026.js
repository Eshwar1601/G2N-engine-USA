// ═══════════════════════════════════════════════════════════════
// 2026 CALIFORNIA STATE INCOME TAX RATES
// ═══════════════════════════════════════════════════════════════

module.exports = {
  year: 2026,
  state: 'CA',
  level: 'STATE',
  
  // ═══ INCOME TAX BRACKETS ═══
  brackets: {
    single: [
      { min: 0, max: 10500, rate: 0.010 },
      { min: 10501, max: 24840, rate: 0.020 },
      { min: 24841, max: 38942, rate: 0.040 },
      { min: 38943, max: 54885, rate: 0.060 },
      { min: 54886, max: 69000, rate: 0.080 },
      { min: 69001, max: 341468, rate: 0.093 },
      { min: 341469, max: 410000, rate: 0.103 },
      { min: 410001, max: 682000, rate: 0.113 },
      { min: 682001, max: Infinity, rate: 0.123 }
    ],
    
    mfj: [
      { min: 0, max: 21000, rate: 0.010 },
      { min: 21001, max: 49680, rate: 0.020 },
      { min: 49681, max: 77884, rate: 0.040 },
      { min: 77885, max: 109770, rate: 0.060 },
      { min: 109771, max: 138000, rate: 0.080 },
      { min: 138001, max: 682936, rate: 0.093 },
      { min: 682937, max: 820000, rate: 0.103 },
      { min: 820001, max: 1364000, rate: 0.113 },
      { min: 1364001, max: Infinity, rate: 0.123 }
    ],
    
    hoh: [
      { min: 0, max: 17850, rate: 0.010 },
      { min: 17851, max: 42390, rate: 0.020 },
      { min: 42391, max: 54768, rate: 0.040 },
      { min: 54769, max: 73548, rate: 0.060 },
      { min: 73549, max: 88350, rate: 0.080 },
      { min: 88351, max: 456390, rate: 0.093 },
      { min: 456391, max: 548000, rate: 0.103 },
      { min: 548001, max: 912000, rate: 0.113 },
      { min: 912001, max: Infinity, rate: 0.123 }
    ]
  },

  // ═══ STANDARD DEDUCTIONS ═══
  standardDeduction: {
    single: 4803,
    mfj: 9606,
    hoh: 7203,
    mfs: 4803
  },

  // ═══ PERSONAL EXEMPTIONS ═══
  personalExemption: {
    single: 137,
    mfj: 274,
    hoh: 137,
    mfs: 137,
    dependent: 137
  },

  // ═══ TAX CREDITS ═══
  dependentCredit: 109,
  withholdingAllowanceValue: 209,

  // ═══ DE-9 FORM PARAMETERS ═══
  // Used in CA withholding calculation
  filingStatusMultiplier: {
    single: 1,
    mfj: 2,
    hoh: 1.5,
    mfs: 1
  },

  // ═══ PAY FREQUENCY ═══
  payFrequencies: {
    52: 'Weekly',
    26: 'Biweekly',
    24: 'Semi-Monthly',
    12: 'Monthly'
  },

  // ═══ SDI (STATE DISABILITY INSURANCE) ═══
  sdiRate: 0.010,
  sdiWageBase: 153164,
  sdiMaxTax: 1531.64,

  // ═══ EMPLOYMENT TRAINING TAX ═══
  ettRate: 0.001,
  ettWageBase: 153164,

  // ═══ SUI (STATE UNEMPLOYMENT INSURANCE) ═══
  suiRate: 0.025,
  suiWageBase: 7000,

  // ═══ APPLICABLE TAXES ═══
  hasSIT: true,
  requiresDE9: true,
  requiresAnnual: false,

  // ═══ CALCULATION METHOD ═══
  supportedMethods: ['annualized', 'cumulative'],
  defaultMethod: 'annualized',

  // ═══ LOCAL TAX JURISDICTIONS ═══
  // CA has city income tax in some areas
  cityTaxJurisdictions: {
    'San Francisco': { rate: 0.0135, code: 'SF' },
    'Los Angeles': { rate: 0.015, code: 'LA' },
    'Berkeley': { rate: 0.0175, code: 'BK' }
  },

  // ═══ NOTES ═══
  notes: 'California state tax rates for 2026. Effective January 1, 2026.',
  lastUpdated: '2026-01-01',
  
  // ═══ CALCULATION NOTES ═══
  calculationNotes: `
    1. CA uses annualized method by default
    2. SDI and ETT are employee taxes
    3. SUI is employer tax
    4. Some cities (SF, LA, Berkeley) have local income tax
    5. DE-9 form required for CA withholding
    6. Annual reconciliation required on final paycheck
  `
};
