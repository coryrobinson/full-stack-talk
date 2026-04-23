<template>
  <div class="vehicles-view">
    <h1>Vehicle Management</h1>
    <button @click="goToAdd" class="add-button">Add New Vehicle</button>
    <div v-if="isLoading" class="loading">Loading...</div>
    <div v-if="hasError" class="error">{{ error }}</div>
    <div v-else-if="vehicles.length === 0" class="no-vehicles">No vehicles registered yet.</div>
    <ul v-else class="vehicle-list">
      <li v-for="vehicle in vehicles" :key="vehicle.id" class="vehicle-item">
        <div class="vehicle-info">
          <strong>{{ vehicle.type }}</strong> - {{ vehicle.make }} {{ vehicle.model }} ({{ vehicle.color }})
          <br>
          License Plate: {{ vehicle.licensePlate }}
        </div>
        <div class="vehicle-actions">
          <button @click="editVehicle(vehicle)" class="edit-button">Edit</button>
          <button @click="confirmDelete(vehicle)" class="delete-button">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useVehicleStore } from '@/stores/vehicle';
import type { Vehicle } from '@/types/vehicle';

const router = useRouter();
const { vehicles, isLoading, hasError, error, fetchVehicles, deleteVehicle } = useVehicleStore();

onMounted(() => {
  fetchVehicles();
});

function goToAdd() {
  router.push('/vehicles/add');
}

function editVehicle(vehicle: Vehicle) {
  router.push(`/vehicles/edit/${vehicle.id}`);
}

function confirmDelete(vehicle: Vehicle) {
  if (confirm(`Are you sure you want to delete the ${vehicle.make} ${vehicle.model}?`)) {
    if (vehicle.id) {
      deleteVehicle(vehicle.id);
    }
  }
}
</script>

<style scoped>
.vehicles-view {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.add-button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
}

.add-button:hover {
  background-color: #45a049;
}

.loading, .error, .no-vehicles {
  text-align: center;
  margin: 20px 0;
}

.error {
  color: red;
}

.vehicle-list {
  list-style: none;
  padding: 0;
}

.vehicle-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  margin-bottom: 10px;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.vehicle-info {
  flex: 1;
  color: #1e293b;
}

.vehicle-info strong {
  font-size: 1.1em;
  color: #0f172a;
  display: block;
  margin-bottom: 4px;
}

.vehicle-actions {
  display: flex;
  gap: 10px;
}

.edit-button {
  background-color: #2196F3;
  color: white;
  padding: 5px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.edit-button:hover {
  background-color: #0b7dda;
}

.delete-button {
  background-color: #f44336;
  color: white;
  padding: 5px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-button:hover {
  background-color: #d32f2f;
}
</style>