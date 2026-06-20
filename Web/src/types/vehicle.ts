export interface Vehicle {
  id?: string;
  type: VehicleType;
  make: string;
  model: string;
  color: string;
  licensePlate: string;
  ownerName: string;
}

export type VehicleType = 'car' | 'truck' | 'van' | 'motorcycle' | 'other';

export const vehicleTypes: VehicleType[] = ['car', 'truck', 'van', 'motorcycle', 'other'];