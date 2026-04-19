// ═══════════════════════════════════════════════════════════════
// VALIDATORS - Form validation
// ═══════════════════════════════════════════════════════════════

const Validators = {
  // Check if required
  required(value) {
    if (typeof value === 'string') {
      return value.trim().length > 0;
    }
    return value !== null && value !== undefined;
  },

  // Check if valid email
  email(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  },

  // Check if valid phone
  phone(value) {
    const phoneRegex = /^[\d\-\(\)\s]+$/;
    const cleaned = value.replace(/\D/g, '');
    return phoneRegex.test(value) && cleaned.length === 10;
  },

  // Check if valid SSN
  ssn(value) {
    const ssnRegex = /^\d{3}-\d{2}-\d{4}$/;
    return ssnRegex.test(value);
  },

  // Check if valid ZIP
  zip(value) {
    const zipRegex = /^\d{5}(-\d{4})?$/;
    return zipRegex.test(value);
  },

  // Check if valid currency
  currency(value) {
    const currencyRegex = /^\d+(\.\d{1,2})?$/;
    return currencyRegex.test(value);
  },

  // Check min value
  min(value, min) {
    const num = parseFloat(value);
    return !isNaN(num) && num >= min;
  },

  // Check max value
  max(value, max) {
    const num = parseFloat(value);
    return !isNaN(num) && num <= max;
  },

  // Check string length
  length(value, min, max) {
    const len = value.toString().length;
    if (max !== undefined) {
      return len >= min && len <= max;
    }
    return len >= min;
  },

  // Check if number
  isNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
  },

  // Check if valid date
  date(value) {
    const date = new Date(value);
    return !isNaN(date.getTime());
  },

  // Check if date is in future
  futureDate(value) {
    const date = new Date(value);
    return !isNaN(date.getTime()) && date > new Date();
  },

  // Check if date is in past
  pastDate(value) {
    const date = new Date(value);
    return !isNaN(date.getTime()) && date < new Date();
  },

  // Check if matches pattern
  pattern(value, pattern) {
    const regex = new RegExp(pattern);
    return regex.test(value);
  },

  // Validate field
  validateField(value, rules) {
    if (!rules) return { valid: true };

    for (const rule of rules) {
      if (rule.type === 'required') {
        if (!this.required(value)) {
          return { valid: false, error: CONSTANTS.ERRORS.required };
        }
      }
      if (rule.type === 'email') {
        if (!this.email(value)) {
          return { valid: false, error: CONSTANTS.ERRORS.invalidEmail };
        }
      }
      if (rule.type === 'phone') {
        if (!this.phone(value)) {
          return { valid: false, error: CONSTANTS.ERRORS.invalidPhone };
        }
      }
      if (rule.type === 'ssn') {
        if (!this.ssn(value)) {
          return { valid: false, error: CONSTANTS.ERRORS.invalidSSN };
        }
      }
      if (rule.type === 'zip') {
        if (!this.zip(value)) {
          return { valid: false, error: CONSTANTS.ERRORS.invalidZip };
        }
      }
      if (rule.type === 'number') {
        if (!this.isNumber(value)) {
          return { valid: false, error: CONSTANTS.ERRORS.invalidCurrency };
        }
      }
      if (rule.type === 'min') {
        if (!this.min(value, rule.value)) {
          return { valid: false, error: CONSTANTS.ERRORS.minValue + ' ' + rule.value };
        }
      }
      if (rule.type === 'max') {
        if (!this.max(value, rule.value)) {
          return { valid: false, error: CONSTANTS.ERRORS.maxValue + ' ' + rule.value };
        }
      }
    }

    return { valid: true };
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Validators;
}
