// ============================================================
// pages/Dashboard.jsx
// Painel principal do sistema. Exibe as reservas do dia atual
// e estatísticas gerais (total, confirmadas, canceladas, futuras).
// ============================================================

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  MdCalendarToday,
  MdCheckCircle,
  MdCancel,
  MdSchedule,
  MdAddCircle,
  MdListAlt,
  MdPerson,
  MdPhone,
  MdAccessTime,
} from 'react-icons/md';
import { getDashboard } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import Loading from '../components/Loading';

export default function Dashboard() {
  const [dados, setDados] = useState({ reservas: [], stats: {} });
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    carregarDashboard();
  }, []);

  async function carregarDashboard() {
    try {
      setCarregando(true);
      setErro(null);
      const res = await getDashboard();
      setDados({
        reservas: res.data.dados || [],
        stats: res.data.estatisticas || {},
      });
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  const hoje = format(new Date(), "EEEE, dd 'de' MMMM 'de' yyyy", { locale: ptBR });

  return (
    <div>
      {/* Cabeçalho */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle" style={{ textTransform: 'capitalize' }}>{hoje}</p>
        </div>
        <Link to="/nova-reserva" className="btn btn-amarelo">
          <MdAddCircle />
          Nova Reserva
        </Link>
      </div>

      {carregando ? (
        <Loading mensagem="Carregando dashboard..." />
      ) : erro ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ color: 'var(--vermelho-erro)', marginBottom: '1rem' }}>
            Erro ao carregar: {erro}
          </p>
          <button className="btn btn-primary" onClick={carregarDashboard}>
            Tentar novamente
          </button>
        </div>
      ) : (
        <>
          {/* Cards de Estatísticas */}
          <div className="stats-grid">
            <div className="stat-card amarelo">
              <div className="stat-icon">
                <MdCalendarToday />
              </div>
              <div className="stat-info">
                <h3>{dados.stats.hoje ?? 0}</h3>
                <p>Reservas Hoje</p>
              </div>
            </div>

            <div className="stat-card azul">
              <div className="stat-icon">
                <MdListAlt />
              </div>
              <div className="stat-info">
                <h3>{dados.stats.total ?? 0}</h3>
                <p>Total de Reservas</p>
              </div>
            </div>

            <div className="stat-card verde">
              <div className="stat-icon">
                <MdCheckCircle />
              </div>
              <div className="stat-info">
                <h3>{dados.stats.confirmadas ?? 0}</h3>
                <p>Confirmadas</p>
              </div>
            </div>

            <div className="stat-card vermelho">
              <div className="stat-icon">
                <MdCancel />
              </div>
              <div className="stat-info">
                <h3>{dados.stats.canceladas ?? 0}</h3>
                <p>Canceladas</p>
              </div>
            </div>
          </div>

          {/* Reservas do Dia */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <MdSchedule style={{ color: 'var(--amarelo-escuro)' }} />
                Reservas de Hoje
              </h2>
              <Link to="/reservas" className="btn btn-outline btn-sm">
                Ver todas
              </Link>
            </div>

            {dados.reservas.length === 0 ? (
              <div className="empty-state">
                <MdCalendarToday />
                <h3>Nenhuma reserva para hoje</h3>
                <p>Clique em "Nova Reserva" para adicionar uma.</p>
              </div>
            ) : (
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Horário</th>
                      <th>Cliente</th>
                      <th>Telefone</th>
                      <th>Observação</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dados.reservas.map((r) => (
                      <tr key={r.id}>
                        <td>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: 'var(--azul-principal)' }}>
                            <MdAccessTime style={{ color: 'var(--amarelo-escuro)' }} />
                            {r.horario}
                          </span>
                        </td>
                        <td>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <MdPerson style={{ color: 'var(--azul-claro)' }} />
                            {r.nome_cliente}
                          </span>
                        </td>
                        <td>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <MdPhone style={{ color: 'var(--cinza-texto)' }} />
                            {r.telefone}
                          </span>
                        </td>
                        <td style={{ color: 'var(--cinza-texto)', fontStyle: r.observacao ? 'normal' : 'italic' }}>
                          {r.observacao || '—'}
                        </td>
                        <td>
                          <StatusBadge status={r.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Atalhos Rápidos */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginTop: '1.25rem' }}>
            <Link to="/nova-reserva" style={{ textDecoration: 'none' }}>
              <div className="card" style={{ textAlign: 'center', cursor: 'pointer', borderTop: '4px solid var(--amarelo-principal)' }}>
                <MdAddCircle style={{ fontSize: '2.5rem', color: 'var(--amarelo-escuro)', marginBottom: '0.5rem' }} />
                <h3 style={{ color: 'var(--azul-principal)', fontWeight: 700 }}>Nova Reserva</h3>
                <p style={{ color: 'var(--cinza-texto)', fontSize: '0.85rem' }}>Cadastrar nova reserva</p>
              </div>
            </Link>
            <Link to="/historico" style={{ textDecoration: 'none' }}>
              <div className="card" style={{ textAlign: 'center', cursor: 'pointer', borderTop: '4px solid var(--azul-medio)' }}>
                <MdListAlt style={{ fontSize: '2.5rem', color: 'var(--azul-medio)', marginBottom: '0.5rem' }} />
                <h3 style={{ color: 'var(--azul-principal)', fontWeight: 700 }}>Histórico</h3>
                <p style={{ color: 'var(--cinza-texto)', fontSize: '0.85rem' }}>Ver reservas passadas</p>
              </div>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
