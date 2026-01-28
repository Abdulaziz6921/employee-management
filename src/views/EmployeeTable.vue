<script setup>
/**
 * EmployeeTable Component
 * Displays a table of employees with edit and delete actions
 */

defineProps({
  employees: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['edit', 'delete']);

const handleEdit = (employee) => {
  emit('edit', employee);
};

const handleDelete = (employeeId) => {
  if (confirm('Are you sure you want to delete this employee?')) {
    emit('delete', employeeId);
  }
};
</script>

<template>
  <div class="w-full overflow-x-auto bg-white rounded-lg shadow-md">
    <table class="w-full border-collapse">
      <thead>
        <tr class="bg-gray-100 border-b-2 border-gray-300">
          <th class="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">First Name</th>
          <th class="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">Last Name</th>
          <th class="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">Experience (years)</th>
          <th class="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">Age</th>
          <th class="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">Address</th>
          <th class="px-4 py-4 text-left font-semibold text-gray-700 text-xs uppercase tracking-wider">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="employees.length === 0">
          <td colspan="6" class="text-center text-gray-500 italic py-8">
            No employees found. Click "Add Employee" to get started.
          </td>
        </tr>
        <tr v-for="employee in employees" :key="employee.id" class="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150">
          <td class="px-4 py-4 text-gray-900">{{ employee.firstName }}</td>
          <td class="px-4 py-4 text-gray-900">{{ employee.lastName }}</td>
          <td class="px-4 py-4 text-gray-900">{{ employee.experience }}</td>
          <td class="px-4 py-4 text-gray-900">{{ employee.age }}</td>
          <td class="px-4 py-4 text-gray-900 max-w-xs truncate">{{ employee.address }}</td>
          <td class="px-4 py-4">
            <div class="flex gap-2">
              <button
                @click="handleEdit(employee)"
                title="Edit employee"
                class="px-3 py-2 bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-sm font-medium rounded transition-all duration-200 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                Edit
              </button>
              <button
                @click="handleDelete(employee.id)"
                title="Delete employee"
                class="px-3 py-2 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white text-sm font-medium rounded transition-all duration-200 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
