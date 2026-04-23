import type { Vehicle } from '@/types/vehicle';

const API_BASE_URL = 'http://localhost:5142/api'; // Adjust to your back-end URL

export class VehicleService {
  static async getVehicles(): Promise<Vehicle[]> {
    const response = await fetch(`${API_BASE_URL}/vehicles`);
    if (!response.ok) {
      throw new Error('Failed to fetch vehicles');
    }
    return response.json();
  }

  static async addVehicle(vehicle: Omit<Vehicle, 'id'>): Promise<Vehicle> {
    const response = await fetch(`${API_BASE_URL}/vehicles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(vehicle),
    });
    if (!response.ok) {
      throw new Error('Failed to add vehicle');
    }
    return response.json();
  }

  static async updateVehicle(id: string, vehicle: Omit<Vehicle, 'id'>): Promise<Vehicle> {
    const response = await fetch(`${API_BASE_URL}/vehicles/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(vehicle),
    });
    if (!response.ok) {
      throw new Error('Failed to update vehicle');
    }
    return response.json();
  }

  static async deleteVehicle(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/vehicles/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete vehicle');
    }
  }
}