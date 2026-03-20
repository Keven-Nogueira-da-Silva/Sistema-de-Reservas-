// ============================================================
// pages/ListaReservas.jsx
// Lista todas as reservas com filtros por data e cliente.
// Permite editar e excluir reservas diretamente da tabela.
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  MdAddCircle,
  MdEdit,
  MdDelete,
  MdSearch,
  MdFilterList,
  MdRefresh,
  MdListAlt,
  MdPerson,
  MdPhone,
  MdCalendarToday,
  MdAccessTime,
} from 'react-icons/md';
import toast from 'react-hot-toast';
import { getReservas, deleteReserva } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import ModalConfirmar from '../components/ModalConfirmar';
import Loading from '../components/Loading';

export default function ListaReservas() {
  const navigate = useNavigate();
  const [reservas, setReservas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [filtros, setFiltros] = useState({ nomeCliente: '', data: '', futuras: '' });
  const [modal, setModal] = useState({ aberto: false, id: null, nome: '' });
  const [excluindo, setExcluindo] = useState(false);

  const carregarReservas = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const res = await getReservas(filtros);
      setReservas(res.data.dados || []);
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }, [filtros]);

  useEffect(() => {
    carregarReservas();
  }, [carregarReservas]);

  function handleFiltroChange(e) {
    const { name, value } = e.target;
    setFiltros((prev) => ({ ...prev, [name]: value }));
  }

  function limparFiltros() {
    setFiltros({ nomeCliente: '', data: '', futuras: '' });
  }

  function abrirModal(id, nome) {
    setModal({ aberto: true, id, nome });
  }

  function fecharModal() {
    setModal({ aberto: false, id: null, nome: '' });
  }

  async function confirmarExclusao() {
    try {
      setExcluindo(true);
      await deleteReserva(modal.id);
      toast.success('Reserva excluída com sucesso!');
      fecharModal();
      carregarReservas();
    } catch (err) {
      toast.error(err.message || 'Erro ao excluir reserva.');
    } finally {
      setExcluindo(false);
    }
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
          <h1 className="page-title">Reservas</h1>
          <p className="page-subtitle">
            {carregando ? 'Carregando...' : `${reservas.length} reserva(s) encontrada(s)`}
          </p>
        </div>
        <Link to="/nova-reserva" className="btn btn-amarelo">
          <MdAddCircle />
          Nova Reserva
        </Link>
      </div>

      {/* Barra de Filtros */}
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

        <div className="form-group">
          <label className="form-label">
            <MdFilterList style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
            Período
          </label>
          <select
            name="futuras"
            className="form-select"
            value={filtros.futuras}
            onChange={handleFiltroChange}
          >
            <option value="">Todas as reservas</option>
            <option value="true">Somente futuras</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end', paddingBottom: '0' }}>
          <button className="btn btn-primary" onClick={carregarReservas} title="Atualizar">
            <MdRefresh />
          </button>
          <button className="btn btn-outline" onClick={limparFiltros}>
            Limpar
          </button>
        </div>
      </div>

      {/* Tabela de Reservas */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            <MdListAlt style={{ color: 'var(--amarelo-escuro)' }} />
            Lista de Reservas
          </h2>
        </div>

        {carregando ? (
          <Loading mensagem="Carregando reservas..." />
        ) : erro ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p style={{ color: 'var(--vermelho-erro)', marginBottom: '1rem' }}>Erro: {erro}</p>
            <button className="btn btn-primary" onClick={carregarReservas}>
              <MdRefresh /> Tentar novamente
            </button>
          </div>
        ) : reservas.length === 0 ? (
          <div className="empty-state">
            <MdSearch />
            <h3>Nenhuma reserva encontrada</h3>
            <p>Tente ajustar os filtros ou crie uma nova reserva.</p>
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
                  <th>Ações</th>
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
                    <td style={{ color: 'var(--cinza-texto)', fontStyle: r.observacao ? 'normal' : 'italic', maxWidth: '200px' }}>
                      <span title={r.observacao || ''} style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {r.observacao || '—'}
                      </span>
                    </td>
                    <td>
                      <StatusBadge status={r.status} />
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.25rem' }}>
                        <button
                          className="btn-icon edit"
                          title="Editar reserva"
                          onClick={() => navigate(`/editar-reserva/${r.id}`)}
                        >
                          <MdEdit size={18} />
                        </button>
                        <button
                          className="btn-icon delete"
                          title="Excluir reserva"
                          onClick={() => abrirModal(r.id, r.nomeCliente)}
                        >
                          <MdDelete size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal de Confirmação */}
      <ModalConfirmar
        aberto={modal.aberto}
        titulo="Excluir Reserva"
        mensagem={`Deseja realmente excluir a reserva de "${modal.nome}"? Esta ação não pode ser desfeita.`}
        onConfirmar={confirmarExclusao}
        onCancelar={fecharModal}
        carregando={excluindo}
      />
    </div>
  );
}
