// ============================================================
// components/Loading.jsx
// Indicador de carregamento reutilizável.
// ============================================================

export default function Loading({ mensagem = 'Carregando...' }) {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <span style={{ color: 'var(--cinza-texto)', fontSize: '0.9rem' }}>{mensagem}</span>
    </div>
  );
}
