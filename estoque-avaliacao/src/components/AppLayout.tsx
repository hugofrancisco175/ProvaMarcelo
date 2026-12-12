import { NavLink, Outlet } from 'react-router-dom'
import { Boxes, LayoutDashboard, PackagePlus } from 'lucide-react'

export function AppLayout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/" className="brand"><span className="brand-mark"><Boxes size={22} /></span><span>stock<span className="brand-accent">wise</span><small>GESTÃO INTELIGENTE</small></span></NavLink>
        <div className="nav-caption">MENU PRINCIPAL</div>
        <nav className="side-nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><LayoutDashboard size={18} /> Visão geral</NavLink>
          <NavLink to="/produtos/novo" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}><PackagePlus size={18} /> Cadastrar produto</NavLink>
        </nav>
        <div className="sidebar-bottom"><span className="status-dot" /> API de estoque<br /><small>JSON Server • ambiente local</small></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><div><span className="topbar-kicker">PAINEL DE CONTROLE</span><strong>Gerenciamento de estoque</strong></div><div className="user-chip"><span className="avatar">A</span><span>Administrador<small>Controle de produtos</small></span></div></header>
        <div className="page-content"><Outlet /></div>
        <footer className="footer">StockWise <span>•</span> Sistema de gerenciamento de produtos e estoque</footer>
      </main>
    </div>
  )
}
