import { describe, expect, it } from "vitest";
import { AssignDeliveryUseCase, CreateDeliveryUseCase, LoginUseCase, RegisterUserUseCase, UpdateDeliveryStatusUseCase } from "@/core/application/use-cases";
import { MemoryDeliveryRepository, MemoryNotificationRepository, MemoryUserRepository } from "@/core/infrastructure/memory-repositories";
import { DeliveryPriorityFactory } from "@/core/domain/priority-strategy";
import { PricingStrategyFactory } from "@/core/domain/pricing-strategy";

describe("DeliveryFlow - TDD", () => {
  it("deve cadastrar e autenticar uma loja", () => {
    const users = new MemoryUserRepository();

    const user = new RegisterUserUseCase(users).execute({
      name: "Loja Central",
      email: "loja@email.com",
      password: "123456",
      role: "seller"
    });

    const logged = new LoginUseCase(users).execute({
      email: "loja@email.com",
      password: "123456"
    });

    expect(user.id).toBeTruthy();
    expect(logged.role).toBe("seller");
  });

  it("deve criar entrega crítica com prioridade máxima e preço maior", () => {
    const deliveries = new MemoryDeliveryRepository();
    const notifications = new MemoryNotificationRepository();

    const order = new CreateDeliveryUseCase(deliveries, notifications).execute({
      sellerId: "seller-1",
      sellerName: "Loja Central",
      customerName: "Ana Cliente",
      customerPhone: "21999999999",
      pickupAddress: "Rua A",
      deliveryAddress: "Rua B",
      packageDescription: "Documento urgente",
      urgency: "critical"
    });

    expect(order.status).toBe("CREATED");
    expect(order.priorityScore).toBe(3);
    expect(order.estimatedPrice).toBeGreaterThan(18);
  });

  it("deve permitir que motorista aceite e finalize entrega", () => {
    const deliveries = new MemoryDeliveryRepository();
    const notifications = new MemoryNotificationRepository();

    const order = new CreateDeliveryUseCase(deliveries, notifications).execute({
      sellerId: "seller-1",
      sellerName: "Loja Central",
      customerName: "Ana Cliente",
      customerPhone: "21999999999",
      pickupAddress: "Rua A",
      deliveryAddress: "Rua B",
      packageDescription: "Pedido pequeno",
      urgency: "express"
    });

    const assigned = new AssignDeliveryUseCase(deliveries, notifications).execute({
      deliveryId: order.id,
      driverId: "driver-1",
      driverName: "Carlos Motorista"
    });

    const delivered = new UpdateDeliveryStatusUseCase(deliveries).execute({
      deliveryId: assigned.id,
      status: "DELIVERED"
    });

    expect(delivered.driverId).toBe("driver-1");
    expect(delivered.status).toBe("DELIVERED");
  });

  it("deve aplicar Strategy e Factory em prioridade e preço", () => {
    expect(DeliveryPriorityFactory.create("standard").calculate()).toBe(1);
    expect(DeliveryPriorityFactory.create("express").calculate()).toBe(2);
    expect(DeliveryPriorityFactory.create("critical").calculate()).toBe(3);
    expect(PricingStrategyFactory.create("express").calculate(100)).toBe(135);
  });
});
