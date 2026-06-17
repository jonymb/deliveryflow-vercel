import { DeliveryNotification, DeliveryOrder, User } from "../domain/entities";
import { DeliveryRepository, NotificationRepository, UserRepository } from "../domain/repositories";
import { DeliveryPriorityFactory } from "../domain/priority-strategy";
import { PricingStrategyFactory } from "../domain/pricing-strategy";
import { AssignDeliveryDTO, CreateDeliveryDTO, LoginDTO, RegisterUserDTO, UpdateDeliveryStatusDTO } from "./dtos";

const createId = () => crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);

export class RegisterUserUseCase {
  constructor(private readonly users: UserRepository) {}

  execute(dto: RegisterUserDTO): User {
    const existing = this.users.findByEmail(dto.email.toLowerCase());

    if (existing) {
      throw new Error("E-mail já cadastrado.");
    }

    const user: User = {
      id: createId(),
      name: dto.name,
      email: dto.email.toLowerCase(),
      password: dto.password,
      role: dto.role,
      vehicle: dto.vehicle,
      createdAt: new Date().toISOString()
    };

    return this.users.save(user);
  }
}

export class LoginUseCase {
  constructor(private readonly users: UserRepository) {}

  execute(dto: LoginDTO): User {
    const user = this.users.findByEmail(dto.email.toLowerCase());

    if (!user || user.password !== dto.password) {
      throw new Error("Credenciais inválidas.");
    }

    return user;
  }
}

export class CreateDeliveryUseCase {
  constructor(
    private readonly deliveries: DeliveryRepository,
    private readonly notifications: NotificationRepository
  ) {}

  execute(dto: CreateDeliveryDTO): DeliveryOrder {
    const priorityScore = DeliveryPriorityFactory.create(dto.urgency).calculate();
    const estimatedPrice = Number(PricingStrategyFactory.create(dto.urgency).calculate(18).toFixed(2));

    const order: DeliveryOrder = {
      id: createId(),
      sellerId: dto.sellerId,
      sellerName: dto.sellerName,
      customerName: dto.customerName,
      customerPhone: dto.customerPhone,
      pickupAddress: dto.pickupAddress,
      deliveryAddress: dto.deliveryAddress,
      packageDescription: dto.packageDescription,
      urgency: dto.urgency,
      priorityScore,
      estimatedPrice,
      status: "CREATED",
      createdAt: new Date().toISOString()
    };

    const saved = this.deliveries.save(order);

    this.notifications.save({
      id: createId(),
      userId: dto.sellerId,
      title: "Entrega registrada",
      message: `A entrega para ${dto.customerName} foi criada e está disponível para motoristas.`,
      createdAt: new Date().toISOString()
    });

    return saved;
  }
}

export class AssignDeliveryUseCase {
  constructor(
    private readonly deliveries: DeliveryRepository,
    private readonly notifications: NotificationRepository
  ) {}

  execute(dto: AssignDeliveryDTO): DeliveryOrder {
    const order = this.deliveries.findById(dto.deliveryId);

    if (!order) {
      throw new Error("Entrega não encontrada.");
    }

    if (order.status !== "CREATED") {
      throw new Error("Entrega indisponível para aceite.");
    }

    const updated: DeliveryOrder = {
      ...order,
      driverId: dto.driverId,
      driverName: dto.driverName,
      status: "ASSIGNED"
    };

    const saved = this.deliveries.update(updated);

    this.notifications.save({
      id: createId(),
      userId: order.sellerId,
      title: "Motorista atribuído",
      message: `${dto.driverName} aceitou a entrega para ${order.customerName}.`,
      createdAt: new Date().toISOString()
    });

    return saved;
  }
}

export class UpdateDeliveryStatusUseCase {
  constructor(private readonly deliveries: DeliveryRepository) {}

  execute(dto: UpdateDeliveryStatusDTO): DeliveryOrder {
    const order = this.deliveries.findById(dto.deliveryId);

    if (!order) {
      throw new Error("Entrega não encontrada.");
    }

    const updated: DeliveryOrder = {
      ...order,
      status: dto.status
    };

    return this.deliveries.update(updated);
  }
}
