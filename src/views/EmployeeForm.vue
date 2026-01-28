<script setup>
/**
 * EmployeeForm Component
 * Modal form for adding and editing employees
 */

import { ref, watch } from 'vue';

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  },
  employee: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'submit']);

const formData = ref({
  id: null,
  firstName: '',
  lastName: '',
  experience: 0,
  age: 0,
  address: ''
});

  const resetForm = () => {
  formData.value = {
    id: null,
    firstName: '',
    lastName: '',
    experience: 0,
    age: 0,
    address: ''
  };
};

const errors = ref({});

watch(() => props.employee, (newEmployee) => {
  if (newEmployee) {
    formData.value = { ...newEmployee };
  } else {
    resetForm();
  }
}, { immediate: true });

watch(() => props.isOpen, (isOpen) => {
  if (!isOpen) {
    errors.value = {};
  }
});



const validateForm = () => {
  errors.value = {};

  if (!formData.value.firstName.trim()) {
    errors.value.firstName = 'First name is required';
  }

  if (!formData.value.lastName.trim()) {
    errors.value.lastName = 'Last name is required';
  }

  if (formData.value.experience < 0) {
    errors.value.experience = 'Experience cannot be negative';
  }

  if (formData.value.age < 18 || formData.value.age > 100) {
    errors.value.age = 'Age must be between 18 and 100';
  }

  if (!formData.value.address.trim()) {
    errors.value.address = 'Address is required';
  }

  return Object.keys(errors.value).length === 0;
};

const handleSubmit = () => {
  if (validateForm()) {
    emit('submit', { ...formData.value });
    resetForm();
  }
};

const handleClose = () => {
  resetForm();
  emit('close');
};

const handleBackdropClick = (event) => {
  if (event.target.classList.contains('modal-overlay')) {
    handleClose();
  }
};
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        @click="handleBackdropClick"
      >
        <div class="w-full max-w-2xl max-h-screen overflow-y-auto bg-white rounded-lg shadow-2xl">
          <div class="flex justify-between items-center px-6 py-6 border-b border-gray-200">
            <h2 class="text-2xl font-bold text-gray-900">
              {{ employee ? 'Edit Employee' : 'Add Employee' }}
            </h2>
            <button
              @click="handleClose"
              title="Close"
              class="flex items-center justify-center w-8 h-8 text-gray-500 hover:bg-gray-100 rounded transition-colors duration-150"
            >
              <span class="text-2xl">&times;</span>
            </button>
          </div>

          <form @submit.prevent="handleSubmit" class="px-6 py-6">
            <div class="mb-6">
              <label for="firstName" class="block mb-2 font-medium text-gray-700 text-sm">
                First Name *
              </label>
              <input
                id="firstName"
                v-model="formData.firstName"
                type="text"
                placeholder="Enter first name"
                :class="[
                  'w-full px-3 py-2 border rounded-lg text-sm transition-all duration-200 focus:outline-none',
                  errors.firstName
                    ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                ]"
              />
              <span v-if="errors.firstName" class="block text-red-600 text-xs mt-1">
                {{ errors.firstName }}
              </span>
            </div>

            <div class="mb-6">
              <label for="lastName" class="block mb-2 font-medium text-gray-700 text-sm">
                Last Name *
              </label>
              <input
                id="lastName"
                v-model="formData.lastName"
                type="text"
                placeholder="Enter last name"
                :class="[
                  'w-full px-3 py-2 border rounded-lg text-sm transition-all duration-200 focus:outline-none',
                  errors.lastName
                    ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                ]"
              />
              <span v-if="errors.lastName" class="block text-red-600 text-xs mt-1">
                {{ errors.lastName }}
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label for="experience" class="block mb-2 font-medium text-gray-700 text-sm">
                  Work Experience (years) *
                </label>
                <input
                  id="experience"
                  v-model.number="formData.experience"
                  type="number"
                  min="0"
                  placeholder="0"
                  :class="[
                    'w-full px-3 py-2 border rounded-lg text-sm transition-all duration-200 focus:outline-none',
                    errors.experience
                      ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                  ]"
                />
                <span v-if="errors.experience" class="block text-red-600 text-xs mt-1">
                  {{ errors.experience }}
                </span>
              </div>

              <div>
                <label for="age" class="block mb-2 font-medium text-gray-700 text-sm">
                  Age *
                </label>
                <input
                  id="age"
                  v-model.number="formData.age"
                  type="number"
                  min="18"
                  max="100"
                  placeholder="0"
                  :class="[
                    'w-full px-3 py-2 border rounded-lg text-sm transition-all duration-200 focus:outline-none',
                    errors.age
                      ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                  ]"
                />
                <span v-if="errors.age" class="block text-red-600 text-xs mt-1">
                  {{ errors.age }}
                </span>
              </div>
            </div>

            <div class="mb-6">
              <label for="address" class="block mb-2 font-medium text-gray-700 text-sm">
                Address *
              </label>
              <textarea
                id="address"
                v-model="formData.address"
                rows="3"
                placeholder="Enter address"
                :class="[
                  'w-full px-3 py-2 border rounded-lg text-sm transition-all duration-200 focus:outline-none resize-none',
                  errors.address
                    ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                    : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                ]"
              ></textarea>
              <span v-if="errors.address" class="block text-red-600 text-xs mt-1">
                {{ errors.address }}
              </span>
            </div>

            <div class="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                @click="handleClose"
                class="px-4 py-2 text-gray-700 bg-gray-300 hover:bg-gray-400 active:bg-gray-500 font-medium rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 text-white bg-green-500 hover:bg-green-600 active:bg-green-700 font-medium rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
              >
                {{ employee ? 'Update' : 'Add' }} Employee
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active > div,
.modal-leave-active > div {
  transition: transform 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from > div,
.modal-leave-to > div {
  transform: scale(0.9);
}
</style>
