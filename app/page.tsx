import Link from "next/link";
import { BarChart3, MapPinned, PackageCheck, Route, ShieldCheck, Truck } from "lucide-react";
import { Header } from "@/components/Header";

export default function HomePage() {
  return (
    <main className="wrapper">
      <div className="container">
        <Header />

        <section className="hero">
          <div>
            <span className="eyebrow">Sistema de gestão logística</span>
            <h1>Controle entregas, motoristas e status em uma única plataforma.</h1>
            <p>
              O DeliveryFlow organiza pedidos de entrega, conecta lojas a motoristas
              e acompanha cada etapa da operação com uma experiência profissional e vendável.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/cadastro">Começar agora</Link>
              <Link className="btn btn-outline" href="/login">Acessar painel</Link>
            </div>
          </div>

          <div className="panel demo-board">
            <div className="board-header">
              <strong>Central de entregas</strong>
              <p style={{ margin: "6px 0 0", opacity: .85 }}>Operação em tempo real</p>
            </div>
            <div className="board-grid">
              <div className="delivery-card">
                <div className="delivery-top">
                  <div>
                    <strong>Pedido #4821</strong>
                    <p className="muted">Centro → Itaipuaçu</p>
                  </div>
                  <span className="badge green">Em rota</span>
                </div>
              </div>
              <div className="delivery-card">
                <div className="delivery-top">
                  <div>
                    <strong>Pedido #4822</strong>
                    <p className="muted">Loja Norte → Jardim Atlântico</p>
                  </div>
                  <span className="badge orange">Expressa</span>
                </div>
              </div>
              <div className="delivery-card">
                <div className="delivery-top">
                  <div>
                    <strong>Pedido #4823</strong>
                    <p className="muted">Aguardando motorista</p>
                  </div>
                  <span className="badge">Criada</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="stat"><strong>98%</strong><span>rastreamento de status</span></div>
          <div className="stat"><strong>3x</strong><span>mais velocidade operacional</span></div>
          <div className="stat"><strong>24h</strong><span>gestão disponível</span></div>
          <div className="stat"><strong>0</strong><span>planilhas soltas</span></div>
        </section>

        <section className="features">
          <h2 className="section-title">Pronto para operações modernas de entrega.</h2>
          <div className="features-grid">
            <div className="panel feature">
              <Truck />
              <h3>Motoristas conectados</h3>
              <p>Entregadores visualizam entregas disponíveis, aceitam rotas e atualizam o status.</p>
            </div>
            <div className="panel feature">
              <PackageCheck />
              <h3>Pedidos organizados</h3>
              <p>Lojas registram entregas com origem, destino, cliente, urgência e valor estimado.</p>
            </div>
            <div className="panel feature">
              <Route />
              <h3>Status operacional</h3>
              <p>Fluxo de criação, aceite, coleta, rota e entrega finalizada.</p>
            </div>
            <div className="panel feature">
              <MapPinned />
              <h3>Visão de rota</h3>
              <p>Endereços de coleta e entrega aparecem de forma clara no painel.</p>
            </div>
            <div className="panel feature">
              <BarChart3 />
              <h3>Prioridade inteligente</h3>
              <p>Pedidos padrão, expressos e críticos são classificados por prioridade.</p>
            </div>
            <div className="panel feature">
              <ShieldCheck />
              <h3>Base escalável</h3>
              <p>Arquitetura limpa, testes, Docker e estrutura pronta para Vercel.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
