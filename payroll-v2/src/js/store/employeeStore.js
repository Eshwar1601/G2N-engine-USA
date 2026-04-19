// src/js/store/employeeStore.js

class EmployeeStore {
  constructor() {
    this.employees = [];
    this.currentEmployee = null;
    this.load();
  }

  // Add new employee
  addEmployee(employee) {
    const newEmployee = {
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      ...employee
    };
    this.employees.push(newEmployee);
    this.save();
    return newEmployee;
  }

  // Get employee by ID
  getEmployee(id) {
    return this.employees.find(emp => emp.id === id);
  }

  // Get all employees
  getAll() {
    return this.employees;
  }

  // Update employee
  updateEmployee(id, updates) {
    const employee = this.getEmployee(id);
    if (employee) {
      Object.assign(employee, updates, {
        updatedAt: new Date().toISOString()
      });
      this.save();
      return employee;
    }
    return null;
  }

  // Delete employee
  deleteEmployee(id) {
    this.employees = this.employees.filter(emp => emp.id !== id);
    if (this.currentEmployee?.id === id) {
      this.currentEmployee = null;
    }
    this.save();
  }

  // Set current employee
  setCurrentEmployee(id) {
    this.currentEmployee = this.getEmployee(id);
    return this.currentEmployee;
  }

  // Get current employee
  getCurrentEmployee() {
    return this.currentEmployee;
  }

  // Clear all
  clear() {
    this.employees = [];
    this.currentEmployee = null;
    this.save();
  }

  // Generate ID
  generateId() {
    return 'emp_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Save to localStorage
  save() {
    try {
      const data = JSON.stringify({
        employees: this.employees,
        currentEmployeeId: this.currentEmployee?.id || null
      });
      localStorage.setItem('employeeStore', data);
    } catch (error) {
      console.error('Error saving employee store:', error);
    }
  }

  // Load from localStorage
  load() {
    try {
      const data = localStorage.getItem('employeeStore');
      if (data) {
        const parsed = JSON.parse(data);
        this.employees = parsed.employees || [];
        if (parsed.currentEmployeeId) {
          this.currentEmployee = this.getEmployee(parsed.currentEmployeeId);
        }
      }
    } catch (error) {
      console.error('Error loading employee store:', error);
    }
  }
}

const employeeStore = new EmployeeStore();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = employeeStore;
}
