// ============================================================
// controllers/reserva.controller.js
// Camada de controle: recebe as requisições HTTP, chama o
// Service adequado e retorna as respostas JSON padronizadas.
// Não contém lógica de negócio — apenas orquestra o fluxo.
// ============================================================

const reservaService = require('../services/reserva.service');

/**
 * GET /reservas
 * Lista todas as reservas com filtros opcionais via query string.
 * Parâmetros aceitos: nomeCliente, data, futuras, historico
 */
async function listar(req, res) {
  try {
    const filtros = {
      nomeCliente: req.query.nomeCliente,
      data: req.query.data,
      futuras: req.query.futuras,
      historico: req.query.historico,
    };

    const reservas = await reservaService.listarReservas(filtros);

    return res.status(200).json({
      sucesso: true,
      total: reservas.length,
      dados: reservas,
    });
  } catch (erro) {
    return res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar reservas.',
      erro: erro.message,
    });
  }
}

/**
 * GET /reservas/hoje
 * Retorna as reservas do dia atual para o Dashboard.
 */
async function listarHoje(req, res) {
  try {
    const reservas = await reservaService.reservasDeHoje();
    const stats = await reservaService.obterEstatisticas();

    return res.status(200).json({
      sucesso: true,
      total: reservas.length,
      estatisticas: stats,
      dados: reservas,
    });
  } catch (erro) {
    return res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar reservas de hoje.',
      erro: erro.message,
    });
  }
}

/**
 * GET /reservas/:id
 * Busca uma reserva específica pelo ID.
 */
async function buscarPorId(req, res) {
  try {
    const { id } = req.params;
    const reserva = await reservaService.buscarPorId(id);

    return res.status(200).json({
      sucesso: true,
      dados: reserva,
    });
  } catch (erro) {
    const status = erro.statusCode || 500;
    return res.status(status).json({
      sucesso: false,
      mensagem: erro.message,
    });
  }
}

/**
 * POST /reservas
 * Cria uma nova reserva.
 * Body: { nomeCliente, telefone, dataReserva, horario, observacao, status }
 */
async function criar(req, res) {
  try {
    const novaReserva = await reservaService.criarReserva(req.body);

    return res.status(201).json({
      sucesso: true,
      mensagem: 'Reserva criada com sucesso!',
      dados: novaReserva,
    });
  } catch (erro) {
    const status = erro.statusCode || 500;
    return res.status(status).json({
      sucesso: false,
      mensagem: erro.message,
      erros: erro.erros || [],
    });
  }
}

/**
 * PUT /reservas/:id
 * Atualiza uma reserva existente.
 * Body: campos a atualizar (parcial ou completo)
 */
async function atualizar(req, res) {
  try {
    const { id } = req.params;
    const reservaAtualizada = await reservaService.atualizarReserva(id, req.body);

    return res.status(200).json({
      sucesso: true,
      mensagem: 'Reserva atualizada com sucesso!',
      dados: reservaAtualizada,
    });
  } catch (erro) {
    const status = erro.statusCode || 500;
    return res.status(status).json({
      sucesso: false,
      mensagem: erro.message,
    });
  }
}

/**
 * DELETE /reservas/:id
 * Remove uma reserva pelo ID.
 */
async function excluir(req, res) {
  try {
    const { id } = req.params;
    await reservaService.excluirReserva(id);

    return res.status(200).json({
      sucesso: true,
      mensagem: 'Reserva excluída com sucesso!',
    });
  } catch (erro) {
    const status = erro.statusCode || 500;
    return res.status(status).json({
      sucesso: false,
      mensagem: erro.message,
    });
  }
}

module.exports = { listar, listarHoje, buscarPorId, criar, atualizar, excluir };
