<template>
  <div class="vehicles-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-content">
        <h1>🚗 Vehicle Registration</h1>
        <p>Register and manage your vehicles for parking access</p>
      </div>
    </div>

    <!-- Main Content -->
    <div class="page-container">
      <!-- Add Vehicle Form -->
      <div class="form-card">
        <h2>{{ isEditing ? 'Update Vehicle' : 'Add Vehicle' }}</h2>
        <form @submit.prevent="submitForm" class="vehicle-form">
          <div class="form-row">
            <div class="form-group">
              <label for="type">Vehicle Type <span class="required">*</span></label>
              <select id="type" v-model="form.type" required>
                <option value="">Select type</option>
                <option v-for="type in vehicleTypes" :key="type" :value="type">
                  {{ type.charAt(0).toUpperCase() + type.slice(1) }}
                </option>
              </select>
            </div>
            <div class="form-group">
              <label for="make">Make <span class="required">*</span></label>
              <input id="make" v-model="form.make" type="text" placeholder="e.g., Toyota" required>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="model">Model <span class="required">*</span></label>
              <input id="model" v-model="form.model" type="text" placeholder="e.g., Camry" required>
            </div>
            <div class="form-group">
              <label for="color">Color <span class="required">*</span></label>
              <input id="color" v-model="form.color" type="text" placeholder="e.g., Blue" required>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="ownerName">Owner Name <span class="required">*</span></label>
              <input id="ownerName" v-model="form.ownerName" type="text" placeholder="e.g., Jane Smith" required>
            </div>
            <div class="form-group">
              <label for="licensePlate">License Plate Number <span class="required">*</span></label>
              <input id="licensePlate" v-model="form.licensePlate" type="text" placeholder="E.G., ABC1234" required>
            </div>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn-primary">
              {{ isEditing ? 'Update Vehicle' : 'Add Vehicle' }}
            </button>
            <button v-if="isEditing" type="button" @click="cancelEdit" class="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>

      <!-- Vehicle List -->
      <div class="vehicles-section">
        <div v-if="isLoading" class="loading">Loading...</div>
        <div v-else-if="hasError" class="error-message">{{ error }}</div>
        <div v-else-if="vehicles.length === 0" class="no-vehicles">
          <div class="no-vehicles-icon">🚗</div>
          <p>No vehicles registered yet. Add your first vehicle above.</p>
        </div>
        <ul v-else class="vehicle-list">
          <li class="vehicle-header-row">
            <div class="col col-type">Type</div>
            <div class="col col-make">Make</div>
            <div class="col col-model">Model</div>
            <div class="col col-color">Color</div>
            <div class="col col-owner">Owner</div>
            <div class="col col-plate">License Plate</div>
            <div class="col col-actions">Actions</div>
          </li>
          <li v-for="vehicle in vehicles" :key="vehicle.id" class="vehicle-item">
            <div class="col col-type">{{ vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1) }}</div>
            <div class="col col-make">{{ vehicle.make }}</div>
            <div class="col col-model">{{ vehicle.model }}</div>
            <div class="col col-color">{{ vehicle.color }}</div>
            <div class="col col-owner">{{ vehicle.ownerName }}</div>
            <div class="col col-plate">{{ vehicle.licensePlate }}</div>
            <div class="col col-actions">
              <button @click="editVehicle(vehicle)" class="btn-edit" title="Edit">✏️</button>
              <button @click="confirmDelete(vehicle)" class="btn-delete" title="Delete">🗑️</button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useVehicleStore } from '@/stores/vehicle';
import type { Vehicle, VehicleType } from '@/types/vehicle';
import { vehicleTypes } from '@/types/vehicle';
import { storeToRefs } from 'pinia';

const store = useVehicleStore();

const { vehicles, isLoading, hasError, error } = storeToRefs(store);

const { fetchVehicles, deleteVehicle, addVehicle, updateVehicle } = store;

const isEditing = ref(false);
const editingId = ref<string | null>(null);
const form = ref({
  type: 'car' as VehicleType,
  make: '',
  model: '',
  color: '',
  licensePlate: '',
  ownerName: '',
});

onMounted(() => {
  fetchVehicles();
});

function editVehicle(vehicle: Vehicle) {
  isEditing.value = true;
  editingId.value = vehicle.id || null;
  form.value = { ...vehicle };
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function confirmDelete(vehicle: Vehicle) {
  if (confirm(`Are you sure you want to delete the ${vehicle.make} ${vehicle.model}?`)) {
    if (vehicle.id) {
      deleteVehicle(vehicle.id);
    }
  }
}

function cancelEdit() {
  isEditing.value = false;
  editingId.value = null;
  form.value = {
    type: 'car',
    make: '',
    model: '',
    color: '',
    licensePlate: '',
    ownerName: '',
  };
}

function submitForm() {
  if (isEditing.value && editingId.value) {
    updateVehicle(editingId.value, form.value);
    cancelEdit();
  } else {
    addVehicle(form.value);
    form.value = {
      type: 'car',
      make: '',
      model: '',
      color: '',
      licensePlate: '',
      ownerName: '',
    };
  }
}
</script>

<style scoped>
.vehicles-page {
  background: #e5e7eb;
  min-height: 100vh;
}

.page-header {
  background: linear-gradient(135deg, #f3f4f6 0%, #f0f9ff 100%);
  padding: 1rem;
  border-bottom: 1px solid #bae6fd;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
}

.header-content h1 {
  margin: 0 0 0.5rem 0;
  color: #0f172a;
  font-size: 2rem;
}

.header-content p {
  margin: 0;
  color: #475569;
  font-size: 1rem;
}

.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.form-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.form-card h2 {
  margin: 0 0 1.5rem 0;
  color: #0f172a;
  font-size: 1.5rem;
}

.vehicle-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 640px) {
  .form-row {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1024px) {
  .form-row {
    grid-template-columns: 1fr 1fr;
  }
  
  .form-row.full-width {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  font-weight: 600;
  color: #1e293b;
  font-size: 0.95rem;
}

.required {
  color: #dc2626;
}

.form-group input,
.form-group select {
  padding: 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input::placeholder,
.form-group select::placeholder {
  color: #94a3b8;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #0ea5e9;
  box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.1);
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
}

.btn-primary {
  background-color: #2563eb;
  color: white;
  padding: 0.875rem 1.75rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-primary:hover {
  background-color: #1d4ed8;
}

.btn-secondary {
  background-color: #e2e8f0;
  color: #1e293b;
  padding: 0.875rem 1.75rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-secondary:hover {
  background-color: #cbd5e1;
}

.vehicles-section {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #475569;
}

.error-message {
  background-color: #fee2e2;
  color: #991b1b;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #fecaca;
}

.no-vehicles {
  text-align: center;
  padding: 3rem 2rem;
}

.no-vehicles-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.no-vehicles p {
  color: #64748b;
  font-size: 1rem;
  margin: 0;
}

.vehicle-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.vehicle-header-row {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1.2fr 1fr;
  gap: 1rem;
  padding: 1rem;
  background: #f3f4f6;
  border-bottom: 2px solid #e5e7eb;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  font-size: 0.85rem;
  letter-spacing: 0.5px;
}

.vehicle-item {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1.2fr 1fr;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #f3f4f6;
  align-items: center;
  font-size: 0.95rem;
  transition: background-color 0.2s;
}

.vehicle-item .col {
  font-weight: normal;
}

.vehicle-item:hover {
  background-color: #f9fafb;
}

.vehicle-item:last-child {
  border-bottom: none;
}

.col {
  word-break: break-word;
  font-weight: 600;
  color: #0f172a;
}

.col-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-start;
}

.btn-edit,
.btn-delete {
  padding: 0.375rem 0.5rem;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 1.1rem;
  transition: transform 0.2s;
}

.btn-edit:hover,
.btn-delete:hover {
  transform: scale(1.2);
}

@media (max-width: 768px) {
  .vehicles-section {
    border-radius: 0;
  }

  .vehicle-header-row {
    display: none;
  }

  .vehicle-item {
    grid-template-columns: 1fr;
    gap: 0.75rem;
    padding: 1.5rem;
    border-bottom: 1px solid #e5e7eb;
  }

  .col {
    display: flex;
    align-items: center;
  }

  .col::before {
    content: attr(data-label);
    font-weight: 600;
    color: #6b7280;
    min-width: 100px;
    margin-right: 0.5rem;
  }

  .col-type::before {
    content: 'Type: ';
  }

  .col-make::before {
    content: 'Make: ';
  }

  .col-model::before {
    content: 'Model: ';
  }

  .col-color::before {
    content: 'Color: ';
  }

  .col-owner::before {
    content: 'Owner: ';
  }

  .col-plate::before {
    content: 'License: ';
  }

  .col-actions {
    grid-column: 1 / -1;
    margin-top: 0.5rem;
  }

  .col-actions::before {
    content: none;
  }
}
</style>
