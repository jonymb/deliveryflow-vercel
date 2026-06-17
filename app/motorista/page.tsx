import { Header } from "@/components/Header";
import { DriverDashboard } from "@/components/DeliveryApp";

export default function DriverPage() {
  return (
    <main className="wrapper">
      <div className="container dashboard-page">
        <Header />
        <h1 className="section-title">Painel do motorista</h1>
        <p className="muted">Aceite entregas disponíveis e atualize cada etapa da rota.</p>
        <DriverDashboard />
      </div>
    </main>
  );
}
