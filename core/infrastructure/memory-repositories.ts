import { DeliveryNotification, DeliveryOrder, User } from "../domain/entities";
import { DeliveryRepository, NotificationRepository, UserRepository } from "../domain/repositories";

export class MemoryUserRepository implements UserRepository {
  private users: User[];

  constructor(initialUsers: User[] = []) {
    this.users = initialUsers;
  }

  save(user: User): User {
    this.users.push(user);
    return user;
  }

  findByEmail(email: string): User | null {
    return this.users.find((user) => user.email === email.toLowerCase()) ?? null;
  }

  findById(id: string): User | null {
    return this.users.find((user) => user.id === id) ?? null;
  }

  list(): User[] {
    return [...this.users];
  }
}

export class MemoryDeliveryRepository implements DeliveryRepository {
  private deliveries: DeliveryOrder[];

  constructor(initialDeliveries: DeliveryOrder[] = []) {
    this.deliveries = initialDeliveries;
  }

  save(order: DeliveryOrder): DeliveryOrder {
    this.deliveries.push(order);
    return order;
  }

  update(order: DeliveryOrder): DeliveryOrder {
    this.deliveries = this.deliveries.map((item) => item.id === order.id ? order : item);
    return order;
  }

  findById(id: string): DeliveryOrder | null {
    return this.deliveries.find((order) => order.id === id) ?? null;
  }

  list(): DeliveryOrder[] {
    return [...this.deliveries].sort((a, b) => b.priorityScore - a.priorityScore);
  }

  listAvailable(): DeliveryOrder[] {
    return this.list().filter((order) => order.status === "CREATED");
  }

  listBySeller(sellerId: string): DeliveryOrder[] {
    return this.list().filter((order) => order.sellerId === sellerId);
  }

  listByDriver(driverId: string): DeliveryOrder[] {
    return this.list().filter((order) => order.driverId === driverId);
  }
}

export class MemoryNotificationRepository implements NotificationRepository {
  private notifications: DeliveryNotification[];

  constructor(initialNotifications: DeliveryNotification[] = []) {
    this.notifications = initialNotifications;
  }

  save(notification: DeliveryNotification): DeliveryNotification {
    this.notifications.push(notification);
    return notification;
  }

  listByUser(userId: string): DeliveryNotification[] {
    return this.notifications.filter((notification) => notification.userId === userId);
  }
}
