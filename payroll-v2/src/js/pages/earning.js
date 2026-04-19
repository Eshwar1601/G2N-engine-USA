// ═══════════════════════════════════════════════════════════════
// EARNING PAGE - Earning tab functionality
// ═══════════════════════════════════════════════════════════════

let payComponents = [];

function addPayComponent() {
  const row = `
    <tr class="pay-component-row" id="component-${Date.now()}">
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">
        <select class="component-type" onchange="updateComponent(this)" style="width: 100%; border: 1px solid var(--color-border-light); padding: 6px; border-radius: 4px; font-size: 13px;">
          <option value="">-- Select --</option>
          <option value="base">Base Pay</option>
          <option value="bonus">Bonus</option>
          <option value="commission">Commission</option>
          <option value="overtime">Overtime</option>
        </select>
      </td>
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">
        <input type="number" class="component-method" placeholder="Hours/Amount" step="0.01" style="width: 100%; border: 1px solid var(--color-border-light); padding: 6px; border-radius: 4px; font-size: 13px;">
      </td>
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light);">
        <input type="number" class="component-amount" placeholder="Rate/Amount" step="0.01" style="width: 100%; border: 1px solid var(--color-border-light); padding: 6px; border-radius: 4px; font-size: 13px;">
      </td>
      <td style="padding: 12px; border-bottom: 1px solid var(--color-border-light); text-align: center;">
        <button class="btn btn-sm btn-danger" onclick="removePayComponent(this)" style="padding: 4px 8px;">✕</button>
      </td>
    </tr>
  `;
  
  const tbody = document.getElementById('pay-components-list');
  const emptyRow = document.getElementById('empty-component-row');
  
  if (emptyRow) {
    emptyRow.remove();
  }
  
  tbody.insertAdjacentHTML('beforeend', row);
}

function removePayComponent(btn) {
  const row = btn.closest('tr');
  row.remove();
  
  const tbody = document.getElementById('pay-components-list');
  if (tbody.children.length === 0) {
    tbody.innerHTML = '<tr id="empty-component-row"><td colspan="4" style="text-align: center; padding: 20px; color: var(--color-text-tertiary);">No components added yet</td></tr>';
  }
}

function updateComponent(select) {
  // Can add logic here to validate component types
}

function handleFrequencyChange() {
  const freq = document.getElementById('f-freq').value;
  if (!freq) {
    showToast('Please select pay frequency');
  }
}

function toggleSupplemental() {
  const toggle = document.getElementById('tgl-supplemental');
  const section = document.getElementById('supplemental-section');
  
  if (toggle.dataset.state === 'off') {
    toggle.classList.add('on');
    toggle.dataset.state = 'on';
    section.style.display = 'block';
  } else {
    toggle.classList.remove('on');
    toggle.dataset.state = 'off';
    section.style.display = 'none';
  }
}

function toggleOvertime() {
  const toggle = document.getElementById('tgl-overtime');
  const section = document.getElementById('overtime-section');
  
  if (toggle.dataset.state === 'off') {
    toggle.classList.add('on');
    toggle.dataset.state = 'on';
    section.style.display = 'block';
  } else {
    toggle.classList.remove('on');
    toggle.dataset.state = 'off';
    section.style.display = 'none';
  }
}

function saveEarningForm() {
  // Validate required fields
  const name = document.getElementById('f-emp-name').value.trim();
  const empId = document.getElementById('f-emp-id').value.trim();
  const freq = document.getElementById('f-freq').value;
  const date = document.getElementById('f-date').value;

  let errors = [];

  if (!name) {
    errors.push('emp-name');
    showFieldError('err-emp-name', 'Employee name is required');
  }
  if (!empId) {
    errors.push('emp-id');
    showFieldError('err-emp-id', 'Employee ID is required');
  }
  if (!freq) {
    errors.push('freq');
    showFieldError('err-freq', 'Pay frequency is required');
  }
  if (!date) {
    errors.push('date');
    showFieldError('err-date', 'Pay date is required');
  }

  if (errors.length > 0) {
    showToast('Please fix errors above');
    return;
  }

  // Collect pay components
  const components = [];
  document.querySelectorAll('.pay-component-row').forEach(row => {
    const type = row.querySelector('.component-type').value;
    const method = row.querySelector('.component-method').value;
    const amount = row.querySelector('.component-amount').value;
    
    if (type && method && amount) {
      components.push({ type, method, amount });
    }
  });

  // Create employee object
  const employee = {
    name,
    empId,
    freq,
    date,
    components,
    supplemental: document.getElementById('tgl-supplemental').dataset.state === 'on',
    supplementalAmount: document.getElementById('f-supp-amount').value || 0,
    overtime: document.getElementById('tgl-overtime').dataset.state === 'on',
    regularHours: document.getElementById('f-regular-hours').value || 0,
    overtimeHours: document.getElementById('f-overtime-hours').value || 0,
    otMultiplier: document.getElementById('f-ot-multiplier').value || 1.5
  };

  // Save to store
  empStore.add(employee);

  // Show success
  showToast(CONSTANTS.STATUS.saved);
  document.getElementById('saved-status').textContent = CONSTANTS.STATUS.saved;

  // Move to next tab
  setTimeout(() => {
    switchTab('federal');
  }, 1000);
}

function resetEarningForm() {
  document.getElementById('f-emp-name').value = '';
  document.getElementById('f-emp-id').value = '';
  document.getElementById('f-freq').value = '';
  document.getElementById('f-date').value = '';
  document.getElementById('f-supp-amount').value = '';
  document.getElementById('f-regular-hours').value = '';
  document.getElementById('f-overtime-hours').value = '';
  document.getElementById('f-ot-multiplier').value = '1.5';
  
  // Reset toggles
  document.getElementById('tgl-supplemental').dataset.state = 'off';
  document.getElementById('tgl-supplemental').classList.remove('on');
  document.getElementById('supplemental-section').style.display = 'none';
  
  document.getElementById('tgl-overtime').dataset.state = 'off';
  document.getElementById('tgl-overtime').classList.remove('on');
  document.getElementById('overtime-section').style.display = 'none';

  // Clear components
  document.getElementById('pay-components-list').innerHTML = '<tr id="empty-component-row"><td colspan="4" style="text-align: center; padding: 20px; color: var(--color-text-tertiary);">No components added yet</td></tr>';
  
  payComponents = [];
  clearAllErrors();
}

function showFieldError(errorId, message) {
  const errorEl = document.getElementById(errorId);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('show');
  }
}

function clearAllErrors() {
  document.querySelectorAll('.field-error').forEach(err => {
    err.textContent = '';
    err.classList.remove('show');
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  
  toastMsg.textContent = message;
  toast.style.display = 'flex';
  
  setTimeout(() => {
    toast.style.display = 'none';
  }, 3000);
}

function openFinancialManager() {
  showToast('Financial Manager opening...');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Restore last tab
  const lastTab = sessionStorage.getItem('currentTab') || 'earning';
  switchTab(lastTab);
});

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { 
    addPayComponent, 
    removePayComponent, 
    saveEarningForm, 
    resetEarningForm 
  };
}
