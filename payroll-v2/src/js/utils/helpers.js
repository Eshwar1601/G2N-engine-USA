// ═══════════════════════════════════════════════════════════════
// HELPERS - General utility functions
// ═══════════════════════════════════════════════════════════════

const Helpers = {
  // Deep clone object
  clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  },

  // Merge objects
  merge(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
  },

  // Get URL parameter
  getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  },

  // Debounce function
  debounce(func, wait) {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  },

  // Throttle function
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Get element by ID
  getEl(id) {
    return document.getElementById(id);
  },

  // Get elements by class
  getEls(className) {
    return document.querySelectorAll('.' + className);
  },

  // Hide element
  hide(el) {
    if (typeof el === 'string') el = this.getEl(el);
    if (el) el.style.display = 'none';
  },

  // Show element
  show(el) {
    if (typeof el === 'string') el = this.getEl(el);
    if (el) el.style.display = 'block';
  },

  // Toggle visibility
  toggle(el) {
    if (typeof el === 'string') el = this.getEl(el);
    if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
  },

  // Add class
  addClass(el, className) {
    if (typeof el === 'string') el = this.getEl(el);
    if (el) el.classList.add(className);
  },

  // Remove class
  removeClass(el, className) {
    if (typeof el === 'string') el = this.getEl(el);
    if (el) el.classList.remove(className);
  },

  // Has class
  hasClass(el, className) {
    if (typeof el === 'string') el = this.getEl(el);
    return el ? el.classList.contains(className) : false;
  },

  // Wait/sleep
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // Check if empty
  isEmpty(obj) {
    if (Array.isArray(obj)) return obj.length === 0;
    if (typeof obj === 'object') return Object.keys(obj).length === 0;
    if (typeof obj === 'string') return obj.trim().length === 0;
    return !obj;
  },

  // Get query string
  getQueryString() {
    return window.location.search.substring(1);
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Helpers;
}
