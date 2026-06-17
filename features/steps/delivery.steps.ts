import { Given, Then, When } from "@cucumber/cucumber";
import { strict as assert } from "assert";
import { AssignDeliveryUseCase, CreateDeliveryUseCase, RegisterUserUseCase, UpdateDeliveryStatusUseCase } from "../../core/application/use-cases";
import { MemoryDeliveryRepository, MemoryNotificationRepository, MemoryUserRepository } from "../../core/infrastructure/memory-repositories";
import { DeliveryOrder, User } from "../../core/domain/entities";

const users = new MemoryUserRepository();
const deliveries = new MemoryDeliveryRepository();
const notifications = new MemoryNotificationRepository();

let seller: User;
let driver: User;
let order: DeliveryOrder;

Given("existe uma loja cadastrada no DeliveryFlow", function () {
  seller = new RegisterUserUseCase(users).execute({
    name: "Loja Central",
    email: "loja.bdd@email.com",
    password: "123456",
    role: "seller"
  });
});

Given("existe um motorista cadastrado no DeliveryFlow", function () {
  driver = new RegisterUserUseCase(users).execute({
    name: "Carlos Motorista",
    email: "carlos.bdd@email.com",
    password: "123456",
    role: "driver",
    vehicle: "Moto"
  });
});

When("a loja cria uma entrega crítica", function () {
  order = new CreateDeliveryUseCase(deliveries, notifications).execute({
    sellerId: seller.id,
    sellerName: seller.name,
    customerName: "Ana Cliente",
    customerPhone: "21999999999",
    pickupAddress: "Rua da Loja, 100",
    deliveryAddress: "Rua do Cliente, 200",
    packageDescription: "Documento urgente",
    urgency: "critical"
  });
});

When("o motorista aceita a entrega", function () {
  order = new AssignDeliveryUseCase(deliveries, notifications).execute({
    deliveryId: order.id,
    driverId: driver.id,
    driverName: driver.name
  });
});

When("o motorista marca a entrega como entregue", function () {
  order = new UpdateDeliveryStatusUseCase(deliveries).execute({
    deliveryId: order.id,
    status: "DELIVERED"
  });
});

Then("a entrega deve ficar entregue e vinculada ao motorista", function () {
  assert.equal(order.status, "DELIVERED");
  assert.equal(order.driverId, driver.id);
});
