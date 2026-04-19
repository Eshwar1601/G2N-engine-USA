// ═══════════════════════════════════════════════════════════════
// PAYCHECK PAGE - Paycheck display and calculations
// ═══════════════════════════════════════════════════════════════

function displayPaycheck() {
  const employee = empStore.getCurrent();
  if (!employee) {
    showToast('No employee data');
    return;
  }

  // Get all data
  const earningData = formState.getForm('earning');
  const federalData = formState.getForm('federal');
  const stateData = formState.getForm('state');
  const benefitsData = formState.getForm('benefits');

  // Calculate gross
  const grossPay = calculateGrossPay(employee);

  // Get taxes from forms
  const fit = formState.getField('federal', 'calculatedFIT') || 0;
  const ss = grossPay * 0.062;
  const medicare = grossPay * 0.0145;
  const sitTax = formState.getField('state', 'calculatedSIT') || 0;

  // Get benefits
  const preTaxDeductions = calculatePreTaxDeductions();
  const postTaxDeductions = calculatePostTaxDeductions();
  const totalDeductions = preTaxDeductions + postTaxDeductions;

  // Calculate net
  const totalTaxes = fit + ss + medicare + sitTax;
  const netPay = grossPay - totalTaxes - totalDeductions;

  // Employer taxes
  const erSS = grossPay * 0.062;
  const erMedicare = grossPay * 0.0145;
  const futa = grossPay * 0.006;
  const totalErTaxes = erSS + erMedicare + futa;

  // Build paycheck display
  const paycheckHtml = `
    <div style="max-width: 600px; margin: 0 auto;">
      <!-- Header -->
      <div style="background: var(--color-bg-secondary); padding: 16px; border-radius: 8px; margin-bottom: 16px; text-align: center;">
        <h3 style="margin: 0 0 8px; font-size: 16px; font-weight: 600;">Paycheck Summary</h3>
        <p style="margin: 0; font-size: 12px; color: var(--color-text-secondary);">Pay Period: ${Formatters.date(earningData.date)}</p>
      </div>

      <!-- Gross Pay -->
      <div style="background: #f0fdf4; padding: 12px 16px; border-radius: 8px; margin-bottom: 12px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 13px; font-weight: 600; color: #15803d;">Gross Pay</span>
          <span style="font-size: 15px; font-weight: 700; color: #15803d;">${Formatters.currency(grossPay)}</span>
        </div>
      </div>

      <!-- Deductions -->
      <div style="margin-bottom: 16px;">
        <h4 style="font-size: 12px; font-weight: 600; color: var(--color-text-secondary); text-transform: uppercase; margin-bottom: 8px;">Deductions</h4>
        
        <!-- Federal -->
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-light); font-size: 13px;">
          <span>Federal Income Tax</span>
          <span style="color: var(--color-danger);">-${Formatters.currency(fit)}</span>
        </div>

        <!-- Social Security -->
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-light); font-size: 13px;">
          <span>Social Security (6.2%)</span>
          <span style="color: var(--color-danger);">-${Formatters.currency(ss)}</span>
        </div>

        <!-- Medicare -->
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-light); font-size: 13px;">
          <span>Medicare (1.45%)</span>
          <span style="color: var(--color-danger);">-${Formatters.currency(medicare)}</span>
        </div>

        <!-- State Tax -->
        ${sitTax > 0 ? `
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-light); font-size: 13px;">
          <span>State Income Tax</span>
          <span style="color: var(--color-danger);">-${Formatters.currency(sitTax)}</span>
        </div>
        ` : ''}

        <!-- Pre-tax Benefits -->
        ${preTaxDeductions > 0 ? `
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-light); font-size: 13px;">
          <span>Pre-tax Deductions</span>
          <span style="color: var(--color-danger);">-${Formatters.currency(preTaxDeductions)}</span>
        </div>
        ` : ''}

        <!-- Post-tax Benefits -->
        ${postTaxDeductions > 0 ? `
        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-light); font-size: 13px;">
          <span>Post-tax Deductions</span>
          <span style="color: var(--color-danger);">-${Formatters.currency(postTaxDeductions)}</span>
        </div>
        ` : ''}
      </div>

      <!-- Net Pay -->
      <div style="background: #eff6ff; padding: 12px 16px; border-radius: 8px; margin-bottom: 16px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 14px; font-weight: 700; color: #1d4ed8;">Net Pay</span>
          <span style="font-size: 18px; font-weight: 800; color: #1d4ed8;">${Formatters.currency(netPay)}</span>
        </div>
      </div>

      <!-- Employer Taxes -->
      <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--color-border-light);">
        <h4 style="font-size: 12px; font-weight: 600; color: var(--color-text-secondary); text-transform: uppercase; margin-bottom: 8px;">Employer Taxes</h4>
        
        <div style="display: flex; justify-content: space-between; padding: 8px 0; font-size: 13px;">
          <span>ER Social Security (6.2%)</span>
          <span style="color: var(--color-purple);">${Formatters.currency(erSS)}</span>
        </div>

        <div style="display: flex; justify-content: space-between; padding: 8px 0; font-size: 13px;">
          <span>ER Medicare (1.45%)</span>
          <span style="color: var(--color-purple);">${Formatters.currency(erMedicare)}</span>
        </div>

        <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-light); font-size: 13px;">
          <span>FUTA (0.6%)</span>
          <span style="color: var(--color-purple);">${Formatters.currency(futa)}</span>
        </div>

        <div style="display: flex; justify-content: space-between; padding: 8px 0; margin-top: 8px; font-size: 13px; font-weight: 600;">
          <span>Total ER Taxes</span>
          <span style="color: var(--color-purple);">${Formatters.currency(totalErTaxes)}</span>
        </div>
      </div>
    </div>
  `;

  const paycheckContainer = document.getElementById('paycheck-display');
  if (paycheckContainer) {
    paycheckContainer.innerHTML = paycheckHtml;
  }

  // Store for later
  formState.setForm('paycheck', {
    grossPay,
    fit,
    ss,
    medicare,
    sitTax,
    totalTaxes,
    preTaxDeductions,
    postTaxDeductions,
    totalDeductions,
    netPay,
    erSS,
    erMedicare,
    futa,
    totalErTaxes
  });
}

function exportPaycheck() {
  const data = formState.getForm('paycheck');
  const employee = empStore.getCurrent();
  
  if (!data || !employee) {
    showToast('No paycheck data to export');
    return;
  }

  const csv = `
Employee Name,${employee.name}
Employee ID,${employee.empId}
Pay Date,${formState.getField('earning', 'date')}

EARNINGS
Gross Pay,${data.grossPay}

DEDUCTIONS
Federal Income Tax,-${data.fit}
Social Security,-${data.ss}
Medicare,-${data.medicare}
State Income Tax,-${data.sitTax}
Pre-tax Deductions,-${data.preTaxDeductions}
Post-tax Deductions,-${data.postTaxDeductions}
Total Deductions,-${data.totalDeductions}

NET PAY,${data.netPay}

EMPLOYER TAXES
ER Social Security,${data.erSS}
ER Medicare,${data.erMedicare}
FUTA,${data.futa}
Total ER Taxes,${data.totalErTaxes}
  `.trim();

  Helpers.downloadFile(csv, `paycheck-${employee.empId}-${formState.getField('earning', 'date')}.csv`, 'text/csv');
  showToast('Paycheck exported');
}

function printPaycheck() {
  window.print();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    displayPaycheck, 
    exportPaycheck, 
    printPaycheck 
  };
}
