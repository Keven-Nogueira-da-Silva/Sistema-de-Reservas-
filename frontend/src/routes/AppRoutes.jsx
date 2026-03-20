// ============================================================
// routes/AppRoutes.jsx
// Define todas as rotas da aplicação usando React Router v6.
// Cada rota é mapeada para uma página específica.
// ============================================================

import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import ListaReservas from '../pages/ListaReservas';
import NovaReserva from '../pages/NovaReserva';
import EditarReserva from '../pages/EditarReserva';
import Historico from '../pages/Historico';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Dashboard — Página inicial */}
      <Route path="/" element={<Dashboard />} />

      {/* Reservas */}
      <Route path="/reservas" element={<ListaReservas />} />
      <Route path="/nova-reserva" element={<NovaReserva />} />
      <Route path="/editar-reserva/:id" element={<EditarReserva />} />

      {/* Histórico */}
      <Route path="/historico" element={<Historico />} />

      {/* Rota padrão: redireciona para o Dashboard */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
