export type UserRole = "seller" | "driver" | "admin";
export type DeliveryStatus = "CREATED" | "ASSIGNED" | "PICKED_UP" | "IN_TRANSIT" | "DELIVERED" | "CANCELED";
export type DeliveryUrgency = "standard" | "express" | "critical";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  vehicle?: string;
  createdAt: string;
}

export interface DeliveryOrder {
  id: string;
  sellerId: string;
  sellerName: string;
  driverId?: string;
  driverName?: string;
  customerName: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  packageDescription: string;
  urgency: DeliveryUrgency;
  priorityScore: number;
  status: DeliveryStatus;
  estimatedPrice: number;
  createdAt: string;
}

export interface DeliveryNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  createdAt: string;
}
