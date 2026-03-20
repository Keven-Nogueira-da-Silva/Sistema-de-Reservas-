// ============================================================
// routes/index.js
// Ponto central de registro de todas as rotas da aplicação.
// Facilita a adição de novos recursos no futuro.
// ============================================================

const { Router } = require('express');
const reservaRoutes = require('./reserva.routes');

const router = Router();

// Prefixo base: /api/v1
router.use('/reservas', reservaRoutes);

module.exports = router;
