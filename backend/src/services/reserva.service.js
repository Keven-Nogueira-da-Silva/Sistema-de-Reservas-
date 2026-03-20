// ============================================================
// services/reserva.service.js
// Camada de serviço: contém as regras de negócio do sistema.
// Faz a ponte entre o Controller (HTTP) e o Repository (DB).
// Toda lógica de validação e transformação de dados fica aqui.
// ============================================================

const reservaRepository = require('../repositories/reserva.repository');
const { validarReserva, sanitizarReserva } = require('../models/reserva.model');

/**
 * Lista todas as reservas com filtros opcionais.
 * @param {Object} filtros - Filtros da query string.
 * @returns {Promise<Reserva[]>}
 */
async function listarReservas(filtros) {
  return reservaRepository.findAll(filtros);
}

/**
 * Retorna as reservas do dia atual para o Dashboard.
 * @returns {Promise<Reserva[]>}
 */
async function reservasDeHoje() {
  return reservaRepository.findToday();
}

/**
 * Busca uma reserva pelo ID.
 * @param {number} id - ID da reserva.
 * @returns {Promise<Reserva>}
 * @throws {Error} Se a reserva não for encontrada.
 */
async function buscarPorId(id) {
  const reserva = await reservaRepository.findById(id);
  if (!reserva) {
    const erro = new Error('Reserva não encontrada.');
    erro.statusCode = 404;
    throw erro;
  }
  return reserva;
}

/**
 * Cria uma nova reserva após validação e sanitização.
 * @param {Object} dados - Dados brutos da requisição.
 * @returns {Promise<Reserva>}
 * @throws {Error} Se os dados forem inválidos.
 */
async function criarReserva(dados) {
  const dadosSanitizados = sanitizarReserva(dados);
  const { valido, erros } = validarReserva(dadosSanitizados);

  if (!valido) {
    const erro = new Error(erros.join(' | '));
    erro.statusCode = 400;
    erro.erros = erros;
    throw erro;
  }

  return reservaRepository.create(dadosSanitizados);
}

/**
 * Atualiza uma reserva existente.
 * @param {number} id - ID da reserva.
 * @param {Object} dados - Dados a atualizar.
 * @returns {Promise<Reserva>}
 * @throws {Error} Se a reserva não for encontrada ou dados inválidos.
 */
async function atualizarReserva(id, dados) {
  // Verifica se a reserva existe
  await buscarPorId(id);

  // Sanitiza apenas os campos enviados
  const dadosSanitizados = {};
  if (dados.nomeCliente !== undefined) dadosSanitizados.nomeCliente = dados.nomeCliente.trim();
  if (dados.telefone !== undefined) dadosSanitizados.telefone = dados.telefone.trim();
  if (dados.dataReserva !== undefined) dadosSanitizados.dataReserva = dados.dataReserva;
  if (dados.horario !== undefined) dadosSanitizados.horario = dados.horario.trim();
  if (dados.observacao !== undefined) dadosSanitizados.observacao = dados.observacao?.trim() || null;
  if (dados.status !== undefined) dadosSanitizados.status = dados.status;

  return reservaRepository.update(id, dadosSanitizados);
}

/**
 * Remove uma reserva pelo ID.
 * @param {number} id - ID da reserva.
 * @returns {Promise<void>}
 * @throws {Error} Se a reserva não for encontrada.
 */
async function excluirReserva(id) {
  await buscarPorId(id);
  return reservaRepository.delete(id);
}

/**
 * Retorna estatísticas gerais do sistema.
 * @returns {Promise<Object>}
 */
async function obterEstatisticas() {
  return reservaRepository.countByStatus();
}

module.exports = {
  listarReservas,
  reservasDeHoje,
  buscarPorId,
  criarReserva,
  atualizarReserva,
  excluirReserva,
  obterEstatisticas,
};
