import Link from "next/link";
import { Header } from "@/components/Header";
import { LoginForm } from "@/components/DeliveryApp";

export default function LoginPage() {
  return (
    <main className="wrapper">
      <div className="container auth-page">
        <Header />
        <div className="panel form-card">
          <h1 className="section-title">Acesse sua operação</h1>
          <p className="muted">Entre para acompanhar entregas, aceitar rotas ou controlar pedidos.</p>
          <LoginForm />
          <p className="muted">Ainda não tem conta? <Link href="/cadastro">Cadastrar</Link></p>
        </div>
      </div>
    </main>
  );
}
