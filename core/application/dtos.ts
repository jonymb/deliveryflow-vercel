import { DeliveryStatus, DeliveryUrgency, UserRole } from "../domain/entities";

export interface RegisterUserDTO {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  vehicle?: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface CreateDeliveryDTO {
  sellerId: string;
  sellerName: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  packageDescription: string;
  urgency: DeliveryUrgency;
}

export interface AssignDeliveryDTO {
  deliveryId: string;
  driverId: string;
  driverName: string;
}

export interface UpdateDeliveryStatusDTO {
  deliveryId: string;
  status: DeliveryStatus;
}
