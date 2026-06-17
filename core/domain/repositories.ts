import { DeliveryNotification, DeliveryOrder, User } from "./entities";

export interface UserRepository {
  save(user: User): User;
  findByEmail(email: string): User | null;
  findById(id: string): User | null;
  list(): User[];
}

export interface DeliveryRepository {
  save(order: DeliveryOrder): DeliveryOrder;
  update(order: DeliveryOrder): DeliveryOrder;
  findById(id: string): DeliveryOrder | null;
  list(): DeliveryOrder[];
  listAvailable(): DeliveryOrder[];
  listBySeller(sellerId: string): DeliveryOrder[];
  listByDriver(driverId: string): DeliveryOrder[];
}

export interface NotificationRepository {
  save(notification: DeliveryNotification): DeliveryNotification;
  listByUser(userId: string): DeliveryNotification[];
}
