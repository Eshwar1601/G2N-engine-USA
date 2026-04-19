// ═══════════════════════════════════════════════════════════════
// 2026 TEXAS STATE TAX RATES
// ═══════════════════════════════════════════════════════════════

module.exports = {
  year: 2026,
  state: 'TX',
  level: 'STATE',
  
  // ═══ INCOME TAX ═══
  hasSIT: false,
  stateIncomeTaxRate: 0,
  notes: 'Texas has no state income tax',

  // ═══ PAYROLL TAXES ═══
  
  // FUTA (Federal Unemployment Tax Act)
  futaRate: 0.006,
  futaWageBase: 7000,

  // ═══ SUI (STATE UNEMPLOYMENT INSURANCE) ═══
  suiRate: 0.0175,
  suiWageBase: 9000,
  suiMaxAnnualTax: 157.50,

  // ═══ OTHER TAXES ═══
  hasLocalTax: false,
  hasSDI: false,
  requiresWithholdingForm: false,

  // ═══ PAY FREQUENCY ═══
  payFrequencies: {
    52: 'Weekly',
    26: 'Biweekly',
    24: 'Semi-Monthly',
    12: 'Monthly'
  },

  // ═══ APPLICABLE TAXES ═══
  applicableTaxes: ['federal', 'futa', 'sui', 'fica'],
  
  // ═══ CALCULATION NOTES ═══
  calculationNotes: `
    1. Texas has NO state income tax
    2. Only federal, FICA, FUTA, and SUI apply
    3. No withholding form required
    4. SUI wages max out at $9,000 per year
    5. No local income tax
    6. Simplest state for payroll
  `,

  // ═══ NOTES ═══
  notes: 'Texas 2026 - No state income tax. Simple payroll with federal and unemployment taxes only.',
  lastUpdated: '2026-01-01'
};
