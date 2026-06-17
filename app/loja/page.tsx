import { Header } from "@/components/Header";
import { SellerDashboard } from "@/components/DeliveryApp";

export default function SellerPage() {
  return (
    <main className="wrapper">
      <div className="container dashboard-page">
        <Header />
        <h1 className="section-title">Painel da loja</h1>
        <p className="muted">Crie entregas, acompanhe motoristas e veja o andamento da operação.</p>
        <SellerDashboard />
      </div>
    </main>
  );
}
