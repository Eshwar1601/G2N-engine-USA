// ═══════════════════════════════════════════════════════════════
// 2026 FEDERAL RATES - Update this yearly
// ═══════════════════════════════════════════════════════════════

module.exports = {
  year: 2026,
  level: 'FEDERAL',
  
  // ═══ TAX BRACKETS ═══
  brackets: {
    single: [
      { min: 0, max: 11600, rate: 0.10 },
      { min: 11601, max: 47150, rate: 0.12 },
      { min: 47151, max: 100525, rate: 0.22 },
      { min: 100526, max: 191950, rate: 0.24 },
      { min: 191951, max: 243725, rate: 0.32 },
      { min: 243726, max: 609350, rate: 0.35 },
      { min: 609351, max: Infinity, rate: 0.37 }
    ],
    mfj: [
      { min: 0, max: 23200, rate: 0.10 },
      { min: 23201, max: 94300, rate: 0.12 },
      { min: 94301, max: 201050, rate: 0.22 },
      { min: 201051, max: 383900, rate: 0.24 },
      { min: 383901, max: 487450, rate: 0.32 },
      { min: 487451, max: 731200, rate: 0.35 },
      { min: 731201, max: Infinity, rate: 0.37 }
    ],
    hoh: [
      { min: 0, max: 17400, rate: 0.10 },
      { min: 17401, max: 66550, rate: 0.12 },
      { min: 66551, max: 100525, rate: 0.22 },
      { min: 100526, max: 191950, rate: 0.24 },
      { min: 191951, max: 243700, rate: 0.32 },
      { min: 243701, max: 609350, rate: 0.35 },
      { min: 609351, max: Infinity, rate: 0.37 }
    ],
    mfs: [
      { min: 0, max: 11600, rate: 0.10 },
      { min: 11601, max: 47150, rate: 0.12 },
      { min: 47151, max: 100525, rate: 0.22 },
      { min: 100526, max: 191950, rate: 0.24 },
      { min: 191951, max: 243725, rate: 0.32 },
      { min: 243726, max: 365600, rate: 0.35 },
      { min: 365601, max: Infinity, rate: 0.37 }
    ]
  },

  // ═══ STANDARD DEDUCTIONS ═══
  standardDeduction: {
    single: 14600,
    mfj: 29200,
    hoh: 21900,
    mfs: 14600,
    qw: 29200
  },

  // ═══ PAYROLL TAX RATES ═══
  ssRate: 0.062,
  medicareRate: 0.0145,
  additionalMedicareRate: 0.009,
  ssWageBase: 168600,

  // ═══ MEDICARE THRESHOLD ═══
  medicareThreshold: {
    single: 200000,
    mfj: 250000,
    hoh: 200000,
    mfs: 125000,
    qw: 200000
  },

  // ═══ EMPLOYER TAXES ═══
  erSsRate: 0.062,
  erMedicareRate: 0.0145,
  futaRate: 0.006,
  futaWageBase: 7000,

  // ═══ WITHHOLDING METHODS ═══
  methods: ['annualized', 'cumulative'],
  defaultMethod: 'annualized',

  // ═══ FORM INFO ═══
  formType: 'W-4',
  w4Version: 2024
};
