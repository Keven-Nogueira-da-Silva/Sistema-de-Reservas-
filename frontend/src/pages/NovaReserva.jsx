// ============================================================
// pages/NovaReserva.jsx
// Formulário para cadastro de uma nova reserva.
// Realiza validação no front-end antes de enviar para a API.
// ============================================================

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { MdArrowBack, MdSave, MdPerson, MdPhone, MdCalendarToday, MdAccessTime, MdNotes } from 'react-icons/md';
import toast from 'react-hot-toast';
import { createReserva } from '../services/api';

const estadoInicial = {
  nomeCliente: '',
  telefone: '',
  dataReserva: format(new Date(), 'yyyy-MM-dd'),
  horario: '',
  observacao: '',
  status: 'CONFIRMADO',
};

export default function NovaReserva() {
  const navigate = useNavigate();
  const [form, setForm] = useState(estadoInicial);
  const [erros, setErros] = useState({});
  const [salvando, setSalvando] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (erros[name]) {
      setErros((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validar() {
    const novosErros = {};

    if (!form.nomeCliente.trim() || form.nomeCliente.trim().length < 2) {
      novosErros.nomeCliente = 'Nome deve ter pelo menos 2 caracteres.';
    }
    if (!form.telefone.trim() || form.telefone.trim().length < 8) {
      novosErros.telefone = 'Telefone deve ter pelo menos 8 caracteres.';
    }
    if (!form.dataReserva) {
      novosErros.dataReserva = 'Data da reserva é obrigatória.';
    }
    if (!form.horario || !/^\d{2}:\d{2}$/.test(form.horario)) {
      novosErros.horario = 'Horário deve estar no formato HH:MM.';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validar()) return;

    try {
      setSalvando(true);
      await createReserva(form);
      toast.success('Reserva criada com sucesso!');
      navigate('/reservas');
    } catch (err) {
      toast.error(err.message || 'Erro ao criar reserva.');
    } finally {
      setSalvando(false);
    }
  }

  function handleLimpar() {
    setForm(estadoInicial);
    setErros({});
  }

  return (
    <div>
      {/* Cabeçalho */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Nova Reserva</h1>
          <p className="page-subtitle">Preencha os dados para cadastrar uma nova reserva</p>
        </div>
        <Link to="/reservas" className="btn btn-outline">
          <MdArrowBack />
          Voltar
        </Link>
      </div>

      {/* Formulário */}
      <div className="card" style={{ maxWidth: '700px' }}>
        <div className="card-header">
          <h2 className="card-title">
            <MdCalendarToday style={{ color: 'var(--amarelo-escuro)' }} />
            Dados da Reserva
          </h2>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* Nome e Telefone */}
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label required" htmlFor="nomeCliente">
                <MdPerson style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                Nome do Cliente
              </label>
              <input
                type="text"
                id="nomeCliente"
                name="nomeCliente"
                className={`form-input ${erros.nomeCliente ? 'error' : ''}`}
                placeholder="Ex: Maria da Silva"
                value={form.nomeCliente}
                onChange={handleChange}
                maxLength={150}
              />
              {erros.nomeCliente && <p className="form-error">{erros.nomeCliente}</p>}
            </div>

            <div className="form-group">
              <label className="form-label required" htmlFor="telefone">
                <MdPhone style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                Telefone
              </label>
              <input
                type="tel"
                id="telefone"
                name="telefone"
                className={`form-input ${erros.telefone ? 'error' : ''}`}
                placeholder="Ex: (11) 99999-9999"
                value={form.telefone}
                onChange={handleChange}
                maxLength={20}
              />
              {erros.telefone && <p className="form-error">{erros.telefone}</p>}
            </div>
          </div>

          {/* Data e Horário */}
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label required" htmlFor="dataReserva">
                <MdCalendarToday style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                Data da Reserva
              </label>
              <input
                type="date"
                id="dataReserva"
                name="dataReserva"
                className={`form-input ${erros.dataReserva ? 'error' : ''}`}
                value={form.dataReserva}
                onChange={handleChange}
              />
              {erros.dataReserva && <p className="form-error">{erros.dataReserva}</p>}
            </div>

            <div className="form-group">
              <label className="form-label required" htmlFor="horario">
                <MdAccessTime style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                Horário
              </label>
              <input
                type="time"
                id="horario"
                name="horario"
                className={`form-input ${erros.horario ? 'error' : ''}`}
                value={form.horario}
                onChange={handleChange}
              />
              {erros.horario && <p className="form-error">{erros.horario}</p>}
            </div>
          </div>

          {/* Status */}
          <div className="form-group">
            <label className="form-label" htmlFor="status">
              Status da Reserva
            </label>
            <select
              id="status"
              name="status"
              className="form-select"
              value={form.status}
              onChange={handleChange}
            >
              <option value="CONFIRMADO">Confirmado</option>
              <option value="PENDENTE">Pendente</option>
              <option value="CANCELADO">Cancelado</option>
            </select>
          </div>

          {/* Observação */}
          <div className="form-group">
            <label className="form-label" htmlFor="observacao">
              <MdNotes style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
              Observação
            </label>
            <textarea
              id="observacao"
              name="observacao"
              className="form-textarea"
              placeholder="Informações adicionais sobre a reserva..."
              value={form.observacao}
              onChange={handleChange}
              rows={3}
            />
          </div>

          {/* Ações */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleLimpar}
              disabled={salvando}
            >
              Limpar
            </button>
            <button
              type="submit"
              className="btn btn-amarelo"
              disabled={salvando}
            >
              <MdSave />
              {salvando ? 'Salvando...' : 'Salvar Reserva'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
