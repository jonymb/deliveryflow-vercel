import Link from "next/link";
import { PackageCheck } from "lucide-react";

export function Header() {
  return (
    <nav className="navbar">
      <Link href="/" className="brand">
        <span className="brand-icon"><PackageCheck size={24} /></span>
        DeliveryFlow
      </Link>
      <div className="nav-links">
        <Link className="btn btn-outline" href="/login">Entrar</Link>
        <Link className="btn btn-primary" href="/cadastro">Começar agora</Link>
      </div>
    </nav>
  );
}
