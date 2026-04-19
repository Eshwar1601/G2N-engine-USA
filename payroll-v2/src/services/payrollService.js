// ═══════════════════════════════════════════════════════════════
// PAYROLL SERVICE - Core payroll calculations
// ═══════════════════════════════════════════════════════════════

class PayrollService {
  constructor() {
    this.year = CONSTANTS.CURRENT_YEAR || 2026;
  }

  // Calculate gross pay from components
  calculateGrossPay(components, supplemental = 0) {
    let gross = 0;
    
    if (components && Array.isArray(components)) {
      components.forEach(comp => {
        const amount = parseFloat(comp.amount) || 0;
        const method = parseFloat(comp.method) || 1;
        gross += amount * method;
      });
    }

    gross += parseFloat(supplemental || 0);
    return this.round(gross);
  }

  // Calculate taxable wages (after pre-tax deductions)
  calculateTaxableWages(gross, pretaxDeductions) {
    return this.round(gross - (pretaxDeductions || 0));
  }

  // Calculate federal income tax (stub - uses calculated value from form)
  calculateFIT(taxableWages, filingStatus, w4Data, payFrequency) {
    // This should call FederalTaxCalculator but for now returns the form value
    return w4Data?.calculatedFIT || 0;
  }

  // Calculate Social Security tax
  calculateSocialSecurityTax(taxableWages, yearToDateWages = 0, ssWageBase = 168600, ssRate = 0.062) {
    if (yearToDateWages >= ssWageBase) {
      return 0;
    }

    const wagableAmount = Math.min(taxableWages, ssWageBase - yearToDateWages);
    return this.round(wagableAmount * ssRate);
  }

  // Calculate Medicare tax
  calculateMedicareTax(taxableWages, medicareRate = 0.0145) {
    return this.round(taxableWages * medicareRate);
  }

  // Calculate Additional Medicare tax (0.9%)
  calculateAdditionalMedicareTax(taxableWages, yearToDateWages = 0, threshold = 200000, rate = 0.009) {
    if (yearToDateWages >= threshold) {
      return this.round(taxableWages * rate);
    }

    const amountOverThreshold = Math.max(0, (yearToDateWages + taxableWages) - threshold);
    return this.round(amountOverThreshold * rate);
  }

  // Calculate FICA taxes (SS + Medicare)
  calculateFICA(taxableWages, yearToDateWages = 0) {
    const ss = this.calculateSocialSecurityTax(taxableWages, yearToDateWages);
    const medicare = this.calculateMedicareTax(taxableWages);
    const additionalMedicare = this.calculateAdditionalMedicareTax(taxableWages, yearToDateWages);

    return {
      socialSecurity: ss,
      medicare: medicare,
      additionalMedicare: additionalMedicare,
      total: ss + medicare + additionalMedicare
    };
  }

  // Calculate state income tax (basic - should be replaced with state-specific logic)
  calculateStateIncomeTax(taxableWages, state, filingStatus) {
    // Placeholder - would be replaced with actual state tax calculations
    if (!state || state.toUpperCase() === 'TX' || state.toUpperCase() === 'FL') {
      return 0; // No state income tax
    }

    // Generic calculation (5% of taxable wages)
    return this.round(taxableWages * 0.05);
  }

  // Calculate total taxes
  calculateTotalTaxes(fitAmount, ficaAmount, stateAmount = 0, localAmount = 0) {
    return this.round(fitAmount + ficaAmount + stateAmount + localAmount);
  }

  // Calculate net pay
  calculateNetPay(gross, totalDeductions) {
    return this.round(gross - totalDeductions);
  }

  // Calculate employer taxes
  calculateEmployerTaxes(grossPay, yearToDateWages = 0) {
    const erSS = this.calculateSocialSecurityTax(grossPay, yearToDateWages);
    const erMedicare = this.round(grossPay * 0.0145);
    
    let futa = 0;
    const futaWageBase = 7000;
    const futaRate = 0.006;
    
    if (yearToDateWages < futaWageBase) {
      const wagableAmount = Math.min(grossPay, futaWageBase - yearToDateWages);
      futa = this.round(wagableAmount * futaRate);
    }

    return {
      socialSecurity: erSS,
      medicare: erMedicare,
      futa: futa,
      total: erSS + erMedicare + futa
    };
  }

  // Complete paycheck calculation
  calculatePaycheck(earningData, federalData, stateData, benefitsData) {
    const gross = this.calculateGrossPay(earningData.components, earningData.supplementalAmount);
    const pretaxBenefits = benefitsData?.pretaxTotal || 0;
    const taxableWages = this.calculateTaxableWages(gross, pretaxBenefits);

    const fit = federalData?.calculatedFIT || 0;
    const fica = this.calculateFICA(taxableWages);
    const stateTax = this.calculateStateIncomeTax(taxableWages, stateData?.workState, federalData?.filingStatus);
    const posttaxBenefits = benefitsData?.posttaxTotal || 0;

    const totalDeductions = fit + fica.total + stateTax + pretaxBenefits + posttaxBenefits;
    const netPay = this.calculateNetPay(gross, totalDeductions);

    return {
      gross: gross,
      pretaxBenefits: pretaxBenefits,
      taxableWages: taxableWages,
      fit: fit,
      fica: fica,
      stateTax: stateTax,
      posttaxBenefits: posttaxBenefits,
      totalDeductions: totalDeductions,
      netPay: netPay,
      employerTaxes: this.calculateEmployerTaxes(gross)
    };
  }

  // Annualize pay
  annualizePay(periodPayment, payFrequency) {
    const frequency = CONSTANTS.PAY_FREQUENCIES[payFrequency];
    if (!frequency) return periodPayment;
    return this.round(periodPayment * frequency.periodsPerYear);
  }

  // De-annualize pay
  deannualizePay(annualAmount, payFrequency) {
    const frequency = CONSTANTS.PAY_FREQUENCIES[payFrequency];
    if (!frequency) return annualAmount;
    return this.round(annualAmount / frequency.periodsPerYear);
  }

  // Round to 2 decimals
  round(value) {
    return Math.round(parseFloat(value) * 100) / 100;
  }

  // Validate payroll data
  validatePayrollData(earningData, federalData, stateData) {
    const errors = [];

    if (!earningData) {
      errors.push('Missing earning data');
    } else {
      if (!earningData.name) errors.push('Employee name required');
      if (!earningData.empId) errors.push('Employee ID required');
      if (!earningData.freq) errors.push('Pay frequency required');
    }

    if (!federalData) {
      errors.push('Missing federal data');
    } else {
      if (!federalData.filingStatus) errors.push('Federal filing status required');
    }

    if (!stateData) {
      errors.push('Missing state data');
    }

    return {
      valid: errors.length === 0,
      errors: errors
    };
  }
}

// Create global instance
const payrollService = new PayrollService();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PayrollService, payrollService };
}
