// ============================================================
// services/api.js
// Configuração central do Axios para comunicação com a API.
// Define a URL base, interceptors de request/response e
// funções de serviço para cada endpoint da API REST.
// ============================================================

import axios from 'axios';

// Instância configurada do Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de resposta: trata erros globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const mensagem =
      error.response?.data?.mensagem ||
      error.message ||
      'Erro de conexão com o servidor.';
    return Promise.reject(new Error(mensagem));
  }
);

// ── Funções de Serviço para Reservas ────────────────────────

/**
 * Busca as reservas do dia e estatísticas para o Dashboard.
 */
export const getDashboard = () => api.get('/reservas/hoje');

/**
 * Lista todas as reservas com filtros opcionais.
 * @param {Object} filtros - { nomeCliente, data, futuras, historico }
 */
export const getReservas = (filtros = {}) => {
  const params = new URLSearchParams();
  if (filtros.nomeCliente) params.append('nomeCliente', filtros.nomeCliente);
  if (filtros.data) params.append('data', filtros.data);
  if (filtros.futuras) params.append('futuras', filtros.futuras);
  if (filtros.historico) params.append('historico', filtros.historico);
  return api.get(`/reservas?${params.toString()}`);
};

/**
 * Busca uma reserva pelo ID.
 * @param {number} id
 */
export const getReservaById = (id) => api.get(`/reservas/${id}`);

/**
 * Cria uma nova reserva.
 * @param {Object} dados - Dados da reserva.
 */
export const createReserva = (dados) => api.post('/reservas', dados);

/**
 * Atualiza uma reserva existente.
 * @param {number} id
 * @param {Object} dados - Dados a atualizar.
 */
export const updateReserva = (id, dados) => api.put(`/reservas/${id}`, dados);

/**
 * Remove uma reserva pelo ID.
 * @param {number} id
 */
export const deleteReserva = (id) => api.delete(`/reservas/${id}`);

export default api;
