<template>
  <div class="vehicle-form-view">
    <h1>{{ isEditing ? 'Edit Vehicle' : 'Add New Vehicle' }}</h1>
    <form @submit.prevent="submitForm" class="vehicle-form">
      <div class="form-group">
        <label for="type">Vehicle Type:</label>
        <select id="type" v-model="form.type" required>
          <option v-for="type in vehicleTypes" :key="type" :value="type">
            {{ type.charAt(0).toUpperCase() + type.slice(1) }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label for="make">Make:</label>
        <input id="make" v-model="form.make" type="text" required>
      </div>
      <div class="form-group">
        <label for="model">Model:</label>
        <input id="model" v-model="form.model" type="text" required>
      </div>
      <div class="form-group">
        <label for="color">Color:</label>
        <input id="color" v-model="form.color" type="text" required>
      </div>
      <div class="form-group">
        <label for="licensePlate">License Plate:</label>
        <input id="licensePlate" v-model="form.licensePlate" type="text" required>
      </div>
      <div class="form-actions">
        <button type="submit" :disabled="vehicleStore.isLoading" class="submit-button">
          {{ vehicleStore.isLoading ? 'Saving...' : (isEditing ? 'Update' : 'Add') }} Vehicle
        </button>
        <button type="button" @click="cancel" class="cancel-button">Cancel</button>
      </div>
    </form>
    <div v-if="vehicleStore.hasError" class="error">{{ vehicleStore.error }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useVehicleStore } from '@/stores/vehicle';
import type { Vehicle, VehicleType } from '@/types/vehicle';
import { vehicleTypes } from '@/types/vehicle';

const router = useRouter();
const route = useRoute();
const vehicleStore = useVehicleStore();

const isEditing = ref(false);
const vehicleId = ref<string | null>(null);
const form = ref({
  type: 'car' as VehicleType,
  make: '',
  model: '',
  color: '',
  licensePlate: '',
});

const loadVehicle = () => {
  const id = route.params.id as string;
  if (id) {
    isEditing.value = true;
    vehicleId.value = id;
    const vehicle = vehicleStore.vehicles.find(v => v.id === id);
    if (vehicle) {
      Object.assign(form.value, {
        type: vehicle.type,
        make: vehicle.make,
        model: vehicle.model,
        color: vehicle.color,
        licensePlate: vehicle.licensePlate,
      });
    }
  }
};

onMounted(() => {
  loadVehicle();
});

watch(() => route.params.id, () => {
  loadVehicle();
});

function submitForm() {
  if (isEditing.value && vehicleId.value) {
    vehicleStore.updateVehicle(vehicleId.value, form.value);
    router.push('/vehicles');
  } else {
    vehicleStore.addVehicle(form.value);
    router.push('/vehicles');
  }
}

function cancel() {
  router.push('/vehicles');
}
</script>

<style scoped>
.vehicle-form-view {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.vehicle-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 5px;
  font-weight: bold;
}

input, select {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.submit-button, .cancel-button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.submit-button {
  background-color: #4CAF50;
  color: white;
}

.submit-button:hover:not(:disabled) {
  background-color: #45a049;
}

.submit-button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.cancel-button {
  background-color: #f44336;
  color: white;
}

.cancel-button:hover {
  background-color: #d32f2f;
}

.error {
  color: red;
  margin-top: 20px;
}
</style>