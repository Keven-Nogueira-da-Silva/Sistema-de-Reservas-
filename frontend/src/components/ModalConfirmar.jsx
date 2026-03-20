// ============================================================
// components/ModalConfirmar.jsx
// Modal de confirmação para ações destrutivas (exclusão).
// ============================================================

import { MdWarning } from 'react-icons/md';

export default function ModalConfirmar({ aberto, titulo, mensagem, onConfirmar, onCancelar, carregando }) {
  if (!aberto) return null;

  return (
    <div className="modal-overlay" onClick={onCancelar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">
          <MdWarning />
        </div>
        <h3>{titulo || 'Confirmar ação'}</h3>
        <p>{mensagem || 'Tem certeza que deseja continuar?'}</p>
        <div className="modal-actions">
          <button
            className="btn btn-outline"
            onClick={onCancelar}
            disabled={carregando}
          >
            Cancelar
          </button>
          <button
            className="btn btn-danger"
            onClick={onConfirmar}
            disabled={carregando}
          >
            {carregando ? 'Excluindo...' : 'Sim, excluir'}
          </button>
        </div>
      </div>
    </div>
  );
}
