import { ref, computed } from "vue";
import { Employee, employeeStorage } from "../models/employeeModel.js";

/**
 * Employee Controller - Managing employee state and operations
 */
export function useEmployeeController() {
  // Reactive state
  const employees = ref([]);
  const selectedEmployee = ref(null);
  const isFormOpen = ref(false);

  /**
   * Initializing Load employees from LocalStorage
   */
  const initializeEmployees = () => {
    employees.value = employeeStorage.loadEmployees();
  };

  /**
   * Saving current employees to LocalStorage
   */
  const persistEmployees = () => {
    employeeStorage.saveEmployees(employees.value);
  };

  /**
   * Adding a new employee
   * @param {Object} employeeData - Employee data object
   */
  const addEmployee = (employeeData) => {
    const newEmployee = new Employee(
      null,
      employeeData.firstName,
      employeeData.lastName,
      employeeData.experience,
      employeeData.age,
      employeeData.address,
    );

    employees.value.push(newEmployee);
    persistEmployees();
  };

  /**
   * Updating an existing employee
   * @param {Object} employeeData - Updated employee data
   */
  const updateEmployee = (employeeData) => {
    const index = employees.value.findIndex(
      (emp) => emp.id === employeeData.id,
    );

    if (index !== -1) {
      employees.value[index] = {
        ...employees.value[index],
        ...employeeData,
      };
      persistEmployees();
    }
  };

  /**
   * Deleting an employee by ID
   * @param {Number} employeeId - ID of employee to delete
   */
  const deleteEmployee = (employeeId) => {
    employees.value = employees.value.filter((emp) => emp.id !== employeeId);
    persistEmployees();
  };

  /**
   * Opening form for adding a new employee
   */
  const openAddForm = () => {
    selectedEmployee.value = null;
    isFormOpen.value = true;
  };

  /**
   * Opening form for editing an existing employee
   * @param {Object} employee - Employee to edit
   */
  const openEditForm = (employee) => {
    selectedEmployee.value = { ...employee };
    isFormOpen.value = true;
  };

  /**
   * Closing the form
   */
  const closeForm = () => {
    isFormOpen.value = false;
    selectedEmployee.value = null;
  };

  /**
   * Handling form submission
   * @param {Object} employeeData - Employee data from form
   */
  const handleFormSubmit = (employeeData) => {
    if (employeeData.id) {
      updateEmployee(employeeData);
    } else {
      addEmployee(employeeData);
    }
    closeForm();
  };

  // Computed properties
  const employeeCount = computed(() => employees.value.length);

  return {
    // State
    employees,
    selectedEmployee,
    isFormOpen,
    employeeCount,

    // Methods
    initializeEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    openAddForm,
    openEditForm,
    closeForm,
    handleFormSubmit,
  };
}
