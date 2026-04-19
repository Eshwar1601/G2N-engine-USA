// ═══════════════════════════════════════════════════════════════
// SUMMARY PAGE - Summary tab functionality
// ═══════════════════════════════════════════════════════════════

let summaryData = {};

function generateSummary() {
  const earningData = formState.getForm('earning');
  const federalData = formState.getForm('federal');
  const stateData = formState.getForm('state');
  const benefitsData = formState.getForm('benefits');

  summaryData = {
    earning: earningData,
    federal: federalData,
    state: stateData,
    benefits: benefitsData,
    generatedAt: new Date()
  };

  displaySummary(summaryData);
}

function displaySummary(data) {
  const container = document.getElementById('summary-content');
  
  let html = '';

  // Employee Section
  if (data.earning) {
    html += `
      <div class="card">
        <div class="card-header">
          <span>Employee Information</span>
        </div>
        <div class="card-body">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 13px;">
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Employee Name</div>
              <div style="font-weight: 600;">${data.earning.name || 'N/A'}</div>
            </div>
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Employee ID</div>
              <div style="font-weight: 600;">${data.earning.empId || 'N/A'}</div>
            </div>
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Pay Frequency</div>
              <div style="font-weight: 600;">${CONSTANTS.PAY_FREQUENCIES[data.earning.freq]?.label || 'N/A'}</div>
            </div>
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Pay Date</div>
              <div style="font-weight: 600;">${Formatters.date(data.earning.date) || 'N/A'}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Pay Components Section
  if (data.earning && data.earning.components && data.earning.components.length > 0) {
    html += `
      <div class="card">
        <div class="card-header">
          <span>Pay Components</span>
        </div>
        <div class="card-body">
          <table style="width: 100%; font-size: 12px; border-collapse: collapse;">
            <thead>
              <tr style="background: var(--color-bg-secondary);">
                <th style="padding: 8px; text-align: left; border-bottom: 1px solid var(--color-border-light);">Type</th>
                <th style="padding: 8px; text-align: left; border-bottom: 1px solid var(--color-border-light);">Method</th>
                <th style="padding: 8px; text-align: right; border-bottom: 1px solid var(--color-border-light);">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${data.earning.components.map(c => `
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid var(--color-border-light);">${c.type}</td>
                  <td style="padding: 8px; border-bottom: 1px solid var(--color-border-light);">${c.method}</td>
                  <td style="padding: 8px; text-align: right; border-bottom: 1px solid var(--color-border-light);">${Formatters.currency(c.amount)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Federal Tax Section
  if (data.federal) {
    html += `
      <div class="card">
        <div class="card-header">
          <span>Federal Tax</span>
        </div>
        <div class="card-body">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 13px;">
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Filing Status</div>
              <div style="font-weight: 600;">${CONSTANTS.FILING_STATUSES[data.federal.filingStatus] || 'N/A'}</div>
            </div>
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Withholding Method</div>
              <div style="font-weight: 600;">${CONSTANTS.WITHHOLDING_METHODS[data.federal.method] || 'N/A'}</div>
            </div>
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Tax Credits</div>
              <div style="font-weight: 600;">${data.federal.step3 || 0}</div>
            </div>
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Extra Withholding</div>
              <div style="font-weight: 600;">${Formatters.currency(data.federal.step4c || 0)}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // State Tax Section
  if (data.state) {
    html += `
      <div class="card">
        <div class="card-header">
          <span>State Tax</span>
        </div>
        <div class="card-body">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 13px;">
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Same State</div>
              <div style="font-weight: 600;">${data.state.sameState ? 'Yes' : 'No'}</div>
            </div>
            <div>
              <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Work State</div>
              <div style="font-weight: 600;">${data.state.workState || 'N/A'}</div>
            </div>
            ${!data.state.sameState ? `
              <div>
                <div style="color: var(--color-text-tertiary); margin-bottom: 4px;">Residence State</div>
                <div style="font-weight: 600;">${data.state.residenceState || 'N/A'}</div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // Benefits Section
  if (data.benefits && data.benefits.benefits && data.benefits.benefits.length > 0) {
    html += `
      <div class="card">
        <div class="card-header">
          <span>Benefits & Deductions</span>
        </div>
        <div class="card-body">
          <table style="width: 100%; font-size: 12px; border-collapse: collapse;">
            <thead>
              <tr style="background: var(--color-bg-secondary);">
                <th style="padding: 8px; text-align: left; border-bottom: 1px solid var(--color-border-light);">Type</th>
                <th style="padding: 8px; text-align: left; border-bottom: 1px solid var(--color-border-light);">Method</th>
                <th style="padding: 8px; text-align: right; border-bottom: 1px solid var(--color-border-light);">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${data.benefits.benefits.map(b => `
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid var(--color-border-light);">${b.type}</td>
                  <td style="padding: 8px; border-bottom: 1px solid var(--color-border-light);">${b.method}</td>
                  <td style="padding: 8px; text-align: right; border-bottom: 1px solid var(--color-border-light);">${Formatters.currency(b.amount)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--color-border-light); font-size: 13px;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span>Pre-Tax Total:</span>
              <span style="font-weight: 600;">${Formatters.currency(data.benefits.pretaxTotal || 0)}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Post-Tax Total:</span>
              <span style="font-weight: 600;">${Formatters.currency(data.benefits.posttaxTotal || 0)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  container.innerHTML = html || '<div style="text-align: center; padding: 40px; color: var(--color-text-tertiary);">No data to display. Complete all tabs first.</div>';
}

function exportSummary() {
  generateSummary();

  const csv = `
PAYROLL CALCULATION SUMMARY
Generated: ${new Date().toLocaleString()}

EMPLOYEE INFORMATION
Name,${summaryData.earning?.name || 'N/A'}
Employee ID,${summaryData.earning?.empId || 'N/A'}
Pay Frequency,${CONSTANTS.PAY_FREQUENCIES[summaryData.earning?.freq]?.label || 'N/A'}
Pay Date,${Formatters.date(summaryData.earning?.date) || 'N/A'}

FEDERAL TAX
Filing Status,${CONSTANTS.FILING_STATUSES[summaryData.federal?.filingStatus] || 'N/A'}
Withholding Method,${CONSTANTS.WITHHOLDING_METHODS[summaryData.federal?.method] || 'N/A'}
Tax Credits,${summaryData.federal?.step3 || 0}
Extra Withholding,${summaryData.federal?.step4c || 0}

STATE TAX
Same State,${summaryData.state?.sameState ? 'Yes' : 'No'}
Work State,${summaryData.state?.workState || 'N/A'}
Residence State,${summaryData.state?.residenceState || 'N/A'}

BENEFITS & DEDUCTIONS
Pre-Tax Total,${summaryData.benefits?.pretaxTotal || 0}
Post-Tax Total,${summaryData.benefits?.posttaxTotal || 0}
  `.trim();

  Helpers.downloadFile(csv, 'payroll-summary.csv', 'text/csv');
  showToast('Summary exported');
}

function printSummary() {
  generateSummary();
  window.print();
}

function loadSummaryTab() {
  generateSummary();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
  const observer = new MutationObserver(() => {
    const summaryTab = document.getElementById('tab-summary');
    if (summaryTab && summaryTab.style.display !== 'none') {
      loadSummaryTab();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    generateSummary, 
    exportSummary, 
    printSummary 
  };
}
