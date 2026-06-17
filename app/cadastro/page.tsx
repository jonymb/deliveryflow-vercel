import Link from "next/link";
import { Header } from "@/components/Header";
import { RegisterForm } from "@/components/DeliveryApp";

export default function RegisterPage() {
  return (
    <main className="wrapper">
      <div className="container auth-page">
        <Header />
        <div className="panel form-card">
          <h1 className="section-title">Crie sua conta</h1>
          <p className="muted">Escolha entre loja/operador ou motorista e comece a gerenciar entregas.</p>
          <RegisterForm />
          <p className="muted">Já tem conta? <Link href="/login">Entrar</Link></p>
        </div>
      </div>
    </main>
  );
}
