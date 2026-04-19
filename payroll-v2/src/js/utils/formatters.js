// ═══════════════════════════════════════════════════════════════
// FORMATTERS - Currency and number formatting
// ═══════════════════════════════════════════════════════════════

const Formatters = {
  // Format currency
  currency(value, symbol = '$', decimals = 2) {
    if (value === null || value === undefined) return symbol + '0.00';
    const num = parseFloat(value);
    if (isNaN(num)) return symbol + '0.00';
    return symbol + num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  // Format number with commas
  number(value, decimals = 0) {
    if (value === null || value === undefined) return '0';
    const num = parseFloat(value);
    if (isNaN(num)) return '0';
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  // Format percentage
  percent(value, decimals = 2) {
    if (value === null || value === undefined) return '0%';
    const num = parseFloat(value) * 100;
    if (isNaN(num)) return '0%';
    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }) + '%';
  },

  // Format date
  date(dateStr, format = 'MM/DD/YYYY') {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return '';
    
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    if (format === 'MM/DD/YYYY') return `${month}/${day}/${year}`;
    if (format === 'DD/MM/YYYY') return `${day}/${month}/${year}`;
    if (format === 'YYYY-MM-DD') return `${year}-${month}-${day}`;
    
    return `${month}/${day}/${year}`;
  },

  // Format SSN
  ssn(value) {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length !== 9) return value;
    return cleaned.substring(0, 3) + '-' + cleaned.substring(3, 5) + '-' + cleaned.substring(5);
  },

  // Format phone
  phone(value) {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length !== 10) return value;
    return '(' + cleaned.substring(0, 3) + ') ' + cleaned.substring(3, 6) + '-' + cleaned.substring(6);
  },

  // Format ZIP code
  zip(value) {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length === 5) return cleaned;
    if (cleaned.length === 9) return cleaned.substring(0, 5) + '-' + cleaned.substring(5);
    return value;
  },

  // Round number
  round(value, decimals = 2) {
    const num = parseFloat(value);
    if (isNaN(num)) return 0;
    return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
  },

  // Abbreviate number (1000 -> 1K)
  abbreviate(value) {
    const num = parseFloat(value);
    if (isNaN(num)) return '0';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return this.number(num);
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Formatters;
}
