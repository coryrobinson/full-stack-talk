import { defineStore } from 'pinia';
import type { Vehicle } from '@/types/vehicle';
import { VehicleService } from '@/services/vehicleApi';

const STORAGE_KEY = 'vehicles';

export const useVehicleStore = defineStore('vehicle', {
  state: () => ({
    vehicles: [] as Vehicle[],
    loading: false,
    error: null as string | null,
  }),
  getters: {
    isLoading: (state) => state.loading,
    hasError: (state) => state.error !== null,
  },
  actions: {
    loadFromStorage() {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          this.vehicles = JSON.parse(stored);
        }
      } catch (err) {
        console.error('Failed to load vehicles from storage', err);
      }
    },
    saveToStorage() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.vehicles));
      } catch (err) {
        console.error('Failed to save vehicles to storage', err);
      }
    },
    async fetchVehicles() {
      this.loading = true;
      this.error = null;
      try {
        this.vehicles = await VehicleService.getVehicles();
        this.saveToStorage();
      } catch (err) {
        // Fall back to localStorage if API fails
        this.loadFromStorage();
        if (this.vehicles.length === 0) {
          this.error = err instanceof Error ? err.message : 'An error occurred';
        }
      } finally {
        this.loading = false;
      }
    },
    async addVehicle(vehicle: Omit<Vehicle, 'id'>) {
      this.loading = true;
      this.error = null;
      try {
        const newVehicle = await VehicleService.addVehicle(vehicle);
        this.vehicles.push(newVehicle);
        this.saveToStorage();
      } catch (err) {
        // Fall back to local storage
        const id = `local-${Date.now()}`;
        const localVehicle = { ...vehicle, id };
        this.vehicles.push(localVehicle);
        this.saveToStorage();
      } finally {
        this.loading = false;
      }
    },
    async updateVehicle(id: string, vehicle: Omit<Vehicle, 'id'>) {
      this.loading = true;
      this.error = null;
      try {
        const updatedVehicle = await VehicleService.updateVehicle(id, vehicle);
        const index = this.vehicles.findIndex(v => v.id === id);
        if (index !== -1) {
          this.vehicles[index] = updatedVehicle;
        }
        this.saveToStorage();
      } catch (err) {
        // Fall back to local storage
        const index = this.vehicles.findIndex(v => v.id === id);
        if (index !== -1) {
          this.vehicles[index] = { ...vehicle, id };
          this.saveToStorage();
        } else {
          this.error = err instanceof Error ? err.message : 'An error occurred';
        }
      } finally {
        this.loading = false;
      }
    },
    async deleteVehicle(id: string) {
      this.loading = true;
      this.error = null;
      try {
        await VehicleService.deleteVehicle(id);
        this.vehicles = this.vehicles.filter(v => v.id !== id);
        this.saveToStorage();
      } catch (err) {
        // Fall back to local storage
        this.vehicles = this.vehicles.filter(v => v.id !== id);
        this.saveToStorage();
      } finally {
        this.loading = false;
      }
    },
  },
});