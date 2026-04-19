// ═══════════════════════════════════════════════════════════════
// BENEFITS PAGE - Benefits tab functionality
// ═══════════════════════════════════════════════════════════════

let benefitsData = [];

function addBenefit() {
  const row = `
    <tr class="benefit-row" id="benefit-${Date.now()}">
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">
        <select class="benefit-type" style="width: 100%; border: 1px solid var(--color-border-light); padding: 6px; border-radius: 4px; font-size: 13px;">
          <option value="">-- Select --</option>
          <option value="health">Health Insurance</option>
          <option value="dental">Dental Insurance</option>
          <option value="vision">Vision Insurance</option>
          <option value="hsa">HSA</option>
          <option value="fsa">FSA</option>
          <option value="k401">401(k)</option>
          <option value="lifeInsurance">Life Insurance</option>
          <option value="childcare">Childcare</option>
        </select>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">
        <select class="benefit-category" style="width: 100%; border: 1px solid var(--color-border-light); padding: 6px; border-radius: 4px; font-size: 13px;">
          <option value="pretax">Pre-tax</option>
          <option value="posttax">Post-tax</option>
        </select>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">
        <input type="number" class="benefit-amount" placeholder="0.00" step="0.01" style="width: 100%; border: 1px solid var(--color-border-light); padding: 6px; border-radius: 4px; font-size: 13px;">
      </td>
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light); text-align: center;">
        <button class="btn btn-sm btn-danger" onclick="removeBenefit(this)" style="padding: 4px 8px;">✕</button>
      </td>
    </tr>
  `;
  
  const tbody = document.getElementById('benefits-list');
  const emptyRow = document.getElementById('empty-benefit-row');
  
  if (emptyRow) {
    emptyRow.remove();
  }
  
  tbody.insertAdjacentHTML('beforeend', row);
}

function removeBenefit(btn) {
  const row = btn.closest('tr');
  row.remove();
  
  const tbody = document.getElementById('benefits-list');
  if (tbody.children.length === 0) {
    tbody.innerHTML = '<tr id="empty-benefit-row"><td colspan="4" style="text-align: center; padding: 20px; color: var(--color-text-tertiary);">No benefits added yet</td></tr>';
  }
}

function saveBenefitsForm() {
  const benefits = [];
  
  document.querySelectorAll('.benefit-row').forEach(row => {
    const type = row.querySelector('.benefit-type').value;
    const category = row.querySelector('.benefit-category').value;
    const amount = parseFloat(row.querySelector('.benefit-amount').value || 0);
    
    if (type && amount > 0) {
      benefits.push({ type, category, amount });
    }
  });

  benefitsData = benefits;
  formState.setForm('benefits', { benefits });
  
  showToast(CONSTANTS.STATUS.saved);
  document.getElementById('ben-saved-status').textContent = CONSTANTS.STATUS.saved;

  setTimeout(() => {
    switchTab('paycheck');
  }, 1000);
}

function resetBenefitsForm() {
  document.getElementById('benefits-list').innerHTML = '<tr id="empty-benefit-row"><td colspan="4" style="text-align: center; padding: 20px; color: var(--color-text-tertiary);">No benefits added yet</td></tr>';
  benefitsData = [];
  formState.clearForm('benefits');
}

function calculateTotalBenefits() {
  return benefitsData.reduce((total, benefit) => total + (benefit.amount || 0), 0);
}

function calculatePreTaxDeductions() {
  return benefitsData
    .filter(b => b.category === 'pretax')
    .reduce((total, b) => total + b.amount, 0);
}

function calculatePostTaxDeductions() {
  return benefitsData
    .filter(b => b.category === 'posttax')
    .reduce((total, b) => total + b.amount, 0);
}

function loadBenefitsForm() {
  const saved = formState.getForm('benefits');
  if (saved && saved.benefits) {
    benefitsData = saved.benefits;
    
    const tbody = document.getElementById('benefits-list');
    tbody.innerHTML = '';
    
    saved.benefits.forEach(benefit => {
      const row = `
        <tr class="benefit-row">
          <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">${benefit.type}</td>
          <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">${benefit.category}</td>
          <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">${Formatters.currency(benefit.amount)}</td>
          <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light); text-align: center;">
            <button class="btn btn-sm btn-danger" onclick="removeBenefit(this)" style="padding: 4px 8px;">✕</button>
          </td>
        </tr>
      `;
      tbody.insertAdjacentHTML('beforeend', row);
    });
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    addBenefit, 
    removeBenefit, 
    saveBenefitsForm, 
    resetBenefitsForm,
    calculateTotalBenefits,
    calculatePreTaxDeductions,
    calculatePostTaxDeductions
  };
}
