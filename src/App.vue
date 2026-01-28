<script setup>
import { onMounted } from 'vue';
import { useEmployeeController } from './controllers/employeeController.js';
import EmployeeTable from './views/EmployeeTable.vue';
import EmployeeForm from './views/EmployeeForm.vue';

const {
  employees,
  selectedEmployee,
  isFormOpen,
  employeeCount,
  initializeEmployees,
  deleteEmployee,
  openAddForm,
  openEditForm,
  closeForm,
  handleFormSubmit
} = useEmployeeController();

onMounted(() => {
  initializeEmployees();
});
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
    <header class="text-center text-white py-12 px-4 sm:py-16">
      <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-3 drop-shadow-lg">
        Employee Management System
      </h1>
      <p class="text-base sm:text-lg opacity-90 font-normal">
        MVC Architecture with LocalStorage Persistence
      </p>
    </header>

    <main class="max-w-6xl mx-auto px-4 pb-12">
      <div class="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div class="bg-white/20 backdrop-blur-md text-white px-5 py-3 rounded-lg border border-white/30">
          <span>Total Employees: <strong class="text-lg font-bold">{{ employeeCount }}</strong></span>
        </div>
        <button
          @click="openAddForm"
          class="w-full sm:w-auto px-6 py-3 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
        >
          + Add Employee
        </button>
      </div>

      <EmployeeTable
        :employees="employees"
        @edit="openEditForm"
        @delete="deleteEmployee"
      />
    </main>

    <EmployeeForm
      :is-open="isFormOpen"
      :employee="selectedEmployee"
      @close="closeForm"
      @submit="handleFormSubmit"
    />
  </div>
</template>
