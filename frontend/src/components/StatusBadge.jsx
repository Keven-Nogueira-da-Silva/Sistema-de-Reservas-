// ============================================================
// components/StatusBadge.jsx
// Exibe o status da reserva com cores e ícones distintos.
// ============================================================

import { MdCheckCircle, MdCancel, MdAccessTime } from 'react-icons/md';

const statusConfig = {
  CONFIRMADO: {
    label: 'Confirmado',
    icon: <MdCheckCircle />,
    className: 'badge-confirmado',
  },
  CANCELADO: {
    label: 'Cancelado',
    icon: <MdCancel />,
    className: 'badge-cancelado',
  },
  PENDENTE: {
    label: 'Pendente',
    icon: <MdAccessTime />,
    className: 'badge-pendente',
  },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig.PENDENTE;

  return (
    <span className={`badge ${config.className}`}>
      {config.icon}
      {config.label}
    </span>
  );
}
