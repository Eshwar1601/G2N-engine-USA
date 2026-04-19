// ═══════════════════════════════════════════════════════════════
// REPORT SERVICE - Generate reports and exports
// ═══════════════════════════════════════════════════════════════

class ReportService {
  // Generate paycheck report
  static generatePaycheckReport(paycheckData, employeeData) {
    const date = new Date().toLocaleString();
    
    return {
      title: 'Paycheck Report',
      generatedAt: date,
      employee: employeeData,
      paycheck: paycheckData,
      html: this.generatePaycheckHTML(paycheckData, employeeData),
      csv: this.generatePaycheckCSV(paycheckData, employeeData)
    };
  }

  // Generate paycheck HTML
  static generatePaycheckHTML(paycheckData, employeeData) {
    return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Paycheck Report</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; }
    .header { border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 20px; }
    .section { margin-bottom: 20px; }
    .section-title { font-weight: bold; margin-bottom: 10px; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 8px; border: 1px solid #ddd; }
    .amount { text-align: right; }
    .total { background: #f0f0f0; font-weight: bold; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Paycheck Report</h1>
    <p>Generated: ${new Date().toLocaleString()}</p>
  </div>

  <div class="section">
    <div class="section-title">Employee Information</div>
    <table>
      <tr><td>Name:</td><td>${employeeData.name || 'N/A'}</td></tr>
      <tr><td>Employee ID:</td><td>${employeeData.empId || 'N/A'}</td></tr>
      <tr><td>Pay Date:</td><td>${employeeData.date || 'N/A'}</td></tr>
    </table>
  </div>

  <div class="section">
    <div class="section-title">Paycheck Details</div>
    <table>
      <tr>
        <td>Gross Pay</td>
        <td class="amount">$${paycheckData.gross.toFixed(2)}</td>
      </tr>
      <tr>
        <td>Pre-Tax Deductions</td>
        <td class="amount">-$${paycheckData.pretaxBenefits.toFixed(2)}</td>
      </tr>
      <tr>
        <td>Taxable Wages</td>
        <td class="amount">$${paycheckData.taxableWages.toFixed(2)}</td>
      </tr>
      <tr class="total">
        <td colspan="2"></td>
      </tr>
      <tr>
        <td>Federal Income Tax</td>
        <td class="amount">-$${paycheckData.fit.toFixed(2)}</td>
      </tr>
      <tr>
        <td>Social Security</td>
        <td class="amount">-$${paycheckData.ss.toFixed(2)}</td>
      </tr>
      <tr>
        <td>Medicare</td>
        <td class="amount">-$${paycheckData.medicare.toFixed(2)}</td>
      </tr>
      <tr>
        <td>State Tax</td>
        <td class="amount">-$${paycheckData.stateTax.toFixed(2)}</td>
      </tr>
      <tr>
        <td>Post-Tax Deductions</td>
        <td class="amount">-$${paycheckData.posttaxBenefits.toFixed(2)}</td>
      </tr>
      <tr class="total">
        <td>Total Deductions</td>
        <td class="amount">-$${paycheckData.totalDeductions.toFixed(2)}</td>
      </tr>
      <tr class="total">
        <td>NET PAY</td>
        <td class="amount">$${paycheckData.netPay.toFixed(2)}</td>
      </tr>
    </table>
  </div>
</body>
</html>
    `;
  }

  // Generate paycheck CSV
  static generatePaycheckCSV(paycheckData, employeeData) {
    return `
Paycheck Report
Generated,${new Date().toLocaleString()}

Employee Information
Name,${employeeData.name || 'N/A'}
Employee ID,${employeeData.empId || 'N/A'}
Pay Date,${employeeData.date || 'N/A'}

Paycheck Details
Gross Pay,$${paycheckData.gross.toFixed(2)}
Pre-Tax Deductions,-$${paycheckData.pretaxBenefits.toFixed(2)}
Taxable Wages,$${paycheckData.taxableWages.toFixed(2)}

Taxes
Federal Income Tax,-$${paycheckData.fit.toFixed(2)}
Social Security,-$${paycheckData.ss.toFixed(2)}
Medicare,-$${paycheckData.medicare.toFixed(2)}
State Tax,-$${paycheckData.stateTax.toFixed(2)}
Total Taxes,-$${(paycheckData.fit + paycheckData.ss + paycheckData.medicare + paycheckData.stateTax).toFixed(2)}

Deductions
Post-Tax Deductions,-$${paycheckData.posttaxBenefits.toFixed(2)}
Total Deductions,-$${paycheckData.totalDeductions.toFixed(2)}

Summary
NET PAY,$${paycheckData.netPay.toFixed(2)}
    `.trim();
  }

  // Generate year-end report
  static generateYearEndReport(employees) {
    const date = new Date().toLocaleString();
    
    let totalGross = 0;
    let totalTaxes = 0;
    let totalDeductions = 0;
    let totalNetPay = 0;

    employees.forEach(emp => {
      totalGross += emp.paycheck?.gross || 0;
      totalTaxes += (emp.paycheck?.fit || 0) + (emp.paycheck?.ss || 0) + (emp.paycheck?.medicare || 0) + (emp.paycheck?.stateTax || 0);
      totalDeductions += emp.paycheck?.totalDeductions || 0;
      totalNetPay += emp.paycheck?.netPay || 0;
    });

    return {
      title: 'Year End Report',
      generatedAt: date,
      employeeCount: employees.length,
      totalGross: totalGross,
      totalTaxes: totalTaxes,
      totalDeductions: totalDeductions,
      totalNetPay: totalNetPay,
      csv: this.generateYearEndCSV(employees, totalGross, totalTaxes, totalDeductions, totalNetPay)
    };
  }

  // Generate year-end CSV
  static generateYearEndCSV(employees, totalGross, totalTaxes, totalDeductions, totalNetPay) {
    let csv = `
Year End Payroll Report
Generated,${new Date().toLocaleString()}
Total Employees,${employees.length}

Employee Name,Employee ID,Gross Pay,Total Taxes,Total Deductions,Net Pay
    `.trim();

    employees.forEach(emp => {
      csv += `
${emp.name},${emp.empId},${emp.paycheck?.gross || 0},${(emp.paycheck?.fit || 0) + (emp.paycheck?.ss || 0) + (emp.paycheck?.medicare || 0) + (emp.paycheck?.stateTax || 0)},${emp.paycheck?.totalDeductions || 0},${emp.paycheck?.netPay || 0}
      `.trim();
    });

    csv += `

SUMMARY
Total Gross Pay,${totalGross.toFixed(2)}
Total Taxes,${totalTaxes.toFixed(2)}
Total Deductions,${totalDeductions.toFixed(2)}
Total Net Pay,${totalNetPay.toFixed(2)}
    `;

    return csv.trim();
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ReportService;
}
