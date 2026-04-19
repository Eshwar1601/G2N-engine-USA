// src/js/store/formState.js

class FormState {
  constructor() {
    this.state = {
      earning: {},
      federal: {},
      state: {},
      benefits: {},
      paycheck: {},
      summary: {}
    };
    this.load();
  }

  // Get state for tab
  getTabState(tabName) {
    return this.state[tabName] || {};
  }

  // Set state for tab
  setTabState(tabName, data) {
    this.state[tabName] = {
      ...this.state[tabName],
      ...data
    };
    this.save();
  }

  // Update single field
  setField(tabName, fieldName, value) {
    if (!this.state[tabName]) {
      this.state[tabName] = {};
    }
    this.state[tabName][fieldName] = value;
    this.save();
  }

  // Get single field
  getField(tabName, fieldName) {
    return this.state[tabName]?.[fieldName];
  }

  // Clear tab state
  clearTab(tabName) {
    this.state[tabName] = {};
    this.save();
  }

  // Clear all
  clear() {
    this.state = {
      earning: {},
      federal: {},
      state: {},
      benefits: {},
      paycheck: {},
      summary: {}
    };
    this.save();
  }

  // Get all state
  getAll() {
    return this.state;
  }

  // Save to localStorage
  save() {
    try {
      localStorage.setItem('formState', JSON.stringify(this.state));
    } catch (error) {
      console.error('Error saving form state:', error);
    }
  }

  // Load from localStorage
  load() {
    try {
      const data = localStorage.getItem('formState');
      if (data) {
        this.state = JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading form state:', error);
    }
  }
}

const formState = new FormState();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = formState;
}
