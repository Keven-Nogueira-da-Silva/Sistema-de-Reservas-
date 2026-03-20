// ============================================================
// middlewares/errorHandler.js
// Middleware global de tratamento de erros.
// Captura todos os erros não tratados e retorna resposta JSON
// padronizada com o código de status adequado.
// ============================================================

function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  const mensagem = err.message || 'Erro interno do servidor.';

  console.error(`[ERRO ${statusCode}] ${req.method} ${req.path} — ${mensagem}`);

  return res.status(statusCode).json({
    sucesso: false,
    mensagem,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}

module.exports = errorHandler;
