// ============================================================
// pages/Historico.jsx
// Exibe o histórico de reservas passadas (datas anteriores
// ao dia atual). Permite filtrar por cliente e data.
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  MdHistory,
  MdPerson,
  MdPhone,
  MdCalendarToday,
  MdAccessTime,
  MdRefresh,
  MdSearch,
} from 'react-icons/md';
import { getReservas } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import Loading from '../components/Loading';

export default function Historico() {
  const [reservas, setReservas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [filtros, setFiltros] = useState({ nomeCliente: '', data: '' });

  const carregarHistorico = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const params = { historico: 'true', ...filtros };
      const res = await getReservas(params);
      setReservas(res.data.dados || []);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }, [filtros]);

  useEffect(() => {
    carregarHistorico();
  }, [carregarHistorico]);

  function handleFiltroChange(e) {
    const { name, value } = e.target;
    setFiltros((prev) => ({ ...prev, [name]: value }));
  }

  function limparFiltros() {
    setFiltros({ nomeCliente: '', data: '' });
  }

  function formatarData(dataStr) {
    try {
      return format(parseISO(dataStr), "dd/MM/yyyy", { locale: ptBR });
    } catch {
      return dataStr;
    }
  }

  return (
    <div>
      {/* Cabeçalho */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Histórico de Reservas</h1>
          <p className="page-subtitle">
            {carregando ? 'Carregando...' : `${reservas.length} reserva(s) no histórico`}
          </p>
        </div>
      </div>

      {/* Filtros */}
      <div className="filters-bar">
        <div className="form-group">
          <label className="form-label">
            <MdPerson style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
            Buscar por Cliente
          </label>
          <input
            type="text"
            name="nomeCliente"
            className="form-input"
            placeholder="Nome do cliente..."
            value={filtros.nomeCliente}
            onChange={handleFiltroChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label">
            <MdCalendarToday style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
            Filtrar por Data
          </label>
          <input
            type="date"
            name="data"
            className="form-input"
            value={filtros.data}
            onChange={handleFiltroChange}
          />
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
          <button className="btn btn-primary" onClick={carregarHistorico} title="Atualizar">
            <MdRefresh />
          </button>
          <button className="btn btn-outline" onClick={limparFiltros}>
            Limpar
          </button>
        </div>
      </div>

      {/* Tabela */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            <MdHistory style={{ color: 'var(--amarelo-escuro)' }} />
            Reservas Passadas
          </h2>
        </div>

        {carregando ? (
          <Loading mensagem="Carregando histórico..." />
        ) : erro ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ color: 'var(--vermelho-erro)', marginBottom: '1rem' }}>Erro: {erro}</p>
            <button className="btn btn-primary" onClick={carregarHistorico}>
              <MdRefresh /> Tentar novamente
            </button>
          </div>
        ) : reservas.length === 0 ? (
          <div className="empty-state">
            <MdSearch />
            <h3>Nenhum histórico encontrado</h3>
            <p>Ainda não há reservas passadas registradas no sistema.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Cliente</th>
                  <th>Telefone</th>
                  <th>Data</th>
                  <th>Horário</th>
                  <th>Observação</th>
                  <th>Status</th>
                  <th>Cadastrado em</th>
                </tr>
              </thead>
              <tbody>
                {reservas.map((r) => (
                  <tr key={r.id}>
                    <td style={{ color: 'var(--cinza-texto)', fontWeight: 600 }}>#{r.id}</td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600 }}>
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
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <MdCalendarToday style={{ color: 'var(--azul-claro)' }} />
                        {formatarData(r.data_reserva)}
                      </span>
                    </td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: 'var(--azul-principal)' }}>
                        <MdAccessTime style={{ color: 'var(--amarelo-escuro)' }} />
                        {r.horario}
                      </span>
                    </td>
                    <td style={{ color: 'var(--cinza-texto)', fontStyle: r.observacao ? 'normal' : 'italic' }}>
                      {r.observacao || '—'}
                    </td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td style={{ color: 'var(--cinza-texto)', fontSize: '0.8rem' }}>
                      {formatarData(r.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
