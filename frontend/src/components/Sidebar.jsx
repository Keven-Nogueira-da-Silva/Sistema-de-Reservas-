// ============================================================
// components/Sidebar.jsx
// Barra lateral de navegação principal do sistema.
// Exibe o logo, links de navegação e rodapé.
// ============================================================

import { NavLink } from 'react-router-dom';
import {
  MdDashboard,
  MdAddCircle,
  MdListAlt,
  MdHistory,
  MdCalendarToday,
} from 'react-icons/md';

const navLinks = [
  { to: '/', label: 'Dashboard', icon: <MdDashboard /> },
  { to: '/reservas', label: 'Reservas', icon: <MdListAlt /> },
  { to: '/nova-reserva', label: 'Nova Reserva', icon: <MdAddCircle /> },
  { to: '/historico', label: 'Histórico', icon: <MdHistory /> },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <MdCalendarToday style={{ fontSize: '2rem', color: '#F5C518', marginBottom: '0.5rem' }} />
        <h1>Cantinho da Nega</h1>
        <span>Gestão de Reservas</span>
      </div>

      <nav className="sidebar-nav">
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>© 2025 Cantinho da Nega</p>
        <p>v1.0.0</p>
      </div>
    </aside>
  );
}
