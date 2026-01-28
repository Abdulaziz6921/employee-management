const STORAGE_KEY = "employees";

/**
 * Employee data structure
 */
export class Employee {
  constructor(id, firstName, lastName, experience, age, address) {
    this.id = id || Date.now();
    this.firstName = firstName || "";
    this.lastName = lastName || "";
    this.experience = experience || 0;
    this.age = age || 0;
    this.address = address || "";
  }
}

/**
 * LocalStorage operations for employee data
 */
export const employeeStorage = {
  /**
   * Loading all employees from LocalStorage
   * @returns {Array} Array of employee objects
   */
  loadEmployees() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error loading employees from LocalStorage:", error);
      return [];
    }
  },

  /**
   * Saving employees to LocalStorage
   * @param {Array} employees - Array of employee objects
   */
  saveEmployees(employees) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    } catch (error) {
      console.error("Error saving employees to LocalStorage:", error);
    }
  },

  /**
   * Clearing all employees from LocalStorage
   */
  clearEmployees() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Error clearing employees from LocalStorage:", error);
    }
  },
};
