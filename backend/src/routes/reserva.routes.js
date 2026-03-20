// ============================================================
// routes/reserva.routes.js
// Define todas as rotas da API REST para o recurso Reserva.
// Cada rota é mapeada para um método do Controller.
// ============================================================

const { Router } = require('express');
const reservaController = require('../controllers/reserva.controller');

const router = Router();

// ── Rotas de Reservas ────────────────────────────────────────

/**
 * GET /reservas/hoje
 * Retorna reservas do dia + estatísticas (para o Dashboard).
 * DEVE vir antes de /reservas/:id para não conflitar.
 */
router.get('/hoje', reservaController.listarHoje);

/**
 * GET /reservas
 * Lista todas as reservas.
 * Query params: nomeCliente, data, futuras, historico
 */
router.get('/', reservaController.listar);

/**
 * GET /reservas/:id
 * Busca uma reserva pelo ID.
 */
router.get('/:id', reservaController.buscarPorId);

/**
 * POST /reservas
 * Cria uma nova reserva.
 */
router.post('/', reservaController.criar);

/**
 * PUT /reservas/:id
 * Atualiza uma reserva existente.
 */
router.put('/:id', reservaController.atualizar);

/**
 * DELETE /reservas/:id
 * Remove uma reserva.
 */
router.delete('/:id', reservaController.excluir);

module.exports = router;
