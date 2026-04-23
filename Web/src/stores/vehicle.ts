import { defineStore } from 'pinia';
import type { Vehicle } from '@/types/vehicle';
import { VehicleService } from '@/services/vehicleApi';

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
    async fetchVehicles() {
      this.loading = true;
      this.error = null;
      try {
        this.vehicles = await VehicleService.getVehicles();
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'An error occurred';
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
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'An error occurred';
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
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'An error occurred';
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
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'An error occurred';
      } finally {
        this.loading = false;
      }
    },
  },
});