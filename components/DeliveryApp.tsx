"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { DeliveryOrder, DeliveryStatus, DeliveryUrgency, User } from "@/core/domain/entities";
import { MemoryDeliveryRepository, MemoryNotificationRepository, MemoryUserRepository } from "@/core/infrastructure/memory-repositories";
import { storage } from "@/core/infrastructure/local-storage-database";
import { AssignDeliveryUseCase, CreateDeliveryUseCase, LoginUseCase, RegisterUserUseCase, UpdateDeliveryStatusUseCase } from "@/core/application/use-cases";

const createRepositories = () => ({
  userRepository: new MemoryUserRepository(storage.getUsers()),
  deliveryRepository: new MemoryDeliveryRepository(storage.getDeliveries()),
  notificationRepository: new MemoryNotificationRepository()
});

const saveUsers = (repo: MemoryUserRepository) => storage.setUsers(repo.list());
const saveDeliveries = (repo: MemoryDeliveryRepository) => storage.setDeliveries(repo.list());

function currentUser(): User | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("deliveryflow:currentUser");
  return raw ? JSON.parse(raw) as User : null;
}

export function RegisterForm() {
  const router = useRouter();
  const [role, setRole] = useState<"seller" | "driver">("seller");
  const [error, setError] = useState("");

  function submit(formData: FormData) {
    setError("");

    try {
      const { userRepository } = createRepositories();
      const user = new RegisterUserUseCase(userRepository).execute({
        name: String(formData.get("name")),
        email: String(formData.get("email")),
        password: String(formData.get("password")),
        role,
        vehicle: role === "driver" ? String(formData.get("vehicle")) : undefined
      });

      saveUsers(userRepository);
      localStorage.setItem("deliveryflow:currentUser", JSON.stringify(user));
      router.push(role === "driver" ? "/motorista" : "/loja");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao cadastrar.");
    }
  }

  return (
    <form className="form" action={submit}>
      <label className="label">Nome<input className="input" name="name" required /></label>
      <label className="label">E-mail<input className="input" name="email" type="email" required /></label>
      <label className="label">Senha<input className="input" name="password" type="password" required /></label>
      <label className="label">Tipo de acesso
        <select className="select" value={role} onChange={(event) => setRole(event.target.value as "seller" | "driver")}>
          <option value="seller">Loja / Operador</option>
          <option value="driver">Motorista</option>
        </select>
      </label>
      {role === "driver" && (
        <label className="label">Veículo<input className="input" name="vehicle" placeholder="Ex: Moto, carro, utilitário" required /></label>
      )}
      <button className="btn btn-primary" type="submit">Criar conta</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  function submit(formData: FormData) {
    setError("");

    try {
      const { userRepository } = createRepositories();
      const user = new LoginUseCase(userRepository).execute({
        email: String(formData.get("email")),
        password: String(formData.get("password"))
      });

      localStorage.setItem("deliveryflow:currentUser", JSON.stringify(user));
      router.push(user.role === "driver" ? "/motorista" : "/loja");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao entrar.");
    }
  }

  return (
    <form className="form" action={submit}>
      <label className="label">E-mail<input className="input" name="email" type="email" required /></label>
      <label className="label">Senha<input className="input" name="password" type="password" required /></label>
      <button className="btn btn-primary" type="submit">Acessar painel</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}

export function SellerDashboard() {
  const user = useMemo(() => currentUser(), []);
  const [orders, setOrders] = useState<DeliveryOrder[]>(() => user ? storage.getDeliveries().filter((order) => order.sellerId === user.id) : []);
  const [message, setMessage] = useState("");

  function create(formData: FormData) {
    if (!user) return;

    const { deliveryRepository, notificationRepository } = createRepositories();
    const order = new CreateDeliveryUseCase(deliveryRepository, notificationRepository).execute({
      sellerId: user.id,
      sellerName: user.name,
      customerName: String(formData.get("customerName")),
      customerPhone: String(formData.get("customerPhone")),
      pickupAddress: String(formData.get("pickupAddress")),
      deliveryAddress: String(formData.get("deliveryAddress")),
      packageDescription: String(formData.get("packageDescription")),
      urgency: String(formData.get("urgency")) as DeliveryUrgency
    });

    saveDeliveries(deliveryRepository);
    setOrders((current) => [order, ...current]);
    setMessage("Entrega criada e enviada para motoristas disponíveis.");
  }

  if (!user) return <div className="panel card">Faça login para acessar.</div>;

  return (
    <div className="dashboard-grid">
      <div className="panel card">
        <h2 className="section-title">Nova entrega</h2>
        <form className="form" action={create}>
          <label className="label">Cliente<input className="input" name="customerName" required /></label>
          <label className="label">Telefone<input className="input" name="customerPhone" required /></label>
          <label className="label">Coleta<input className="input" name="pickupAddress" required /></label>
          <label className="label">Entrega<input className="input" name="deliveryAddress" required /></label>
          <label className="label">Urgência
            <select className="select" name="urgency">
              <option value="standard">Padrão</option>
              <option value="express">Expressa</option>
              <option value="critical">Crítica</option>
            </select>
          </label>
          <label className="label">Descrição do pacote<textarea className="textarea" name="packageDescription" required /></label>
          <button className="btn btn-primary">Registrar entrega</button>
        </form>
        {message && <div className="notice">{message}</div>}
      </div>

      <div className="panel card">
        <h2 className="section-title">Minhas entregas</h2>
        <DeliveryList orders={orders} />
      </div>
    </div>
  );
}

export function DriverDashboard() {
  const user = useMemo(() => currentUser(), []);
  const [orders, setOrders] = useState<DeliveryOrder[]>(() => storage.getDeliveries());
  const available = orders.filter((order) => order.status === "CREATED");
  const mine = user ? orders.filter((order) => order.driverId === user.id) : [];

  function accept(id: string) {
    if (!user) return;

    const { deliveryRepository, notificationRepository } = createRepositories();
    new AssignDeliveryUseCase(deliveryRepository, notificationRepository).execute({
      deliveryId: id,
      driverId: user.id,
      driverName: user.name
    });

    saveDeliveries(deliveryRepository);
    setOrders(deliveryRepository.list());
  }

  function status(id: string, deliveryStatus: DeliveryStatus) {
    const { deliveryRepository } = createRepositories();
    new UpdateDeliveryStatusUseCase(deliveryRepository).execute({
      deliveryId: id,
      status: deliveryStatus
    });

    saveDeliveries(deliveryRepository);
    setOrders(deliveryRepository.list());
  }

  if (!user) return <div className="panel card">Faça login para acessar.</div>;

  return (
    <div className="dashboard-grid">
      <div className="panel card">
        <h2 className="section-title">Entregas disponíveis</h2>
        <div className="list">
          {available.length === 0 && <p className="muted">Nenhuma entrega disponível agora.</p>}
          {available.map((order) => (
            <div className="delivery-card" key={order.id}>
              <div className="delivery-top">
                <div>
                  <strong>{order.customerName}</strong>
                  <p className="muted">{order.pickupAddress} → {order.deliveryAddress}</p>
                  <p className="muted">Pacote: {order.packageDescription}</p>
                </div>
                <span className="badge orange">R$ {order.estimatedPrice}</span>
              </div>
              <div className="actions">
                <button className="btn btn-success" onClick={() => accept(order.id)}>Aceitar entrega</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel card">
        <h2 className="section-title">Minhas rotas</h2>
        <div className="list">
          {mine.length === 0 && <p className="muted">Você ainda não aceitou entregas.</p>}
          {mine.map((order) => (
            <div className="delivery-card" key={order.id}>
              <div className="delivery-top">
                <div>
                  <strong>{order.customerName}</strong>
                  <p className="muted">{order.pickupAddress} → {order.deliveryAddress}</p>
                  <p className="muted">Status atual: {order.status}</p>
                </div>
                <span className="badge green">{order.urgency}</span>
              </div>
              <div className="actions">
                <button className="btn btn-outline" onClick={() => status(order.id, "PICKED_UP")}>Coletado</button>
                <button className="btn btn-warning" onClick={() => status(order.id, "IN_TRANSIT")}>Em rota</button>
                <button className="btn btn-success" onClick={() => status(order.id, "DELIVERED")}>Entregue</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DeliveryList({ orders }: { orders: DeliveryOrder[] }) {
  return (
    <div className="list">
      {orders.length === 0 && <p className="muted">Nenhuma entrega criada ainda.</p>}
      {orders.map((order) => (
        <div className="delivery-card" key={order.id}>
          <div className="delivery-top">
            <div>
              <strong>{order.customerName}</strong>
              <p className="muted">{order.pickupAddress} → {order.deliveryAddress}</p>
              <p className="muted">Motorista: {order.driverName ?? "aguardando aceite"}</p>
            </div>
            <span className="badge">{order.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
