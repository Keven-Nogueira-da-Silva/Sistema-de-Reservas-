// ============================================================
// server.js
// Ponto de entrada da aplicação back-end.
// Configura o Express, middlewares globais, rotas e inicia
// o servidor na porta definida nas variáveis de ambiente.
// ============================================================

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const routes = require('./routes/index');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middlewares de Segurança e Utilitários ───────────────────

// Helmet: adiciona headers de segurança HTTP
app.use(helmet());

// CORS: permite requisições do front-end
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Morgan: log de requisições HTTP no console
app.use(morgan('dev'));

// Parse de JSON no corpo das requisições
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Rota de Health Check ─────────────────────────────────────
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    sistema: 'Cantinho da Nega — API',
    versao: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ── Rotas da API ─────────────────────────────────────────────
app.use('/api/v1', routes);

// ── Rota 404 ─────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    sucesso: false,
    mensagem: `Rota não encontrada: ${req.method} ${req.path}`,
  });
});

// ── Middleware de Erros Global ───────────────────────────────
app.use(errorHandler);

// ── Inicialização do Servidor ────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════╗');
  console.log('║   🌟 Cantinho da Nega — API REST         ║');
  console.log(`║   🚀 Servidor rodando na porta ${PORT}       ║`);
  console.log(`║   📦 Ambiente: ${process.env.NODE_ENV || 'development'}               ║`);
  console.log('╚══════════════════════════════════════════╝');
  console.log('');
});

module.exports = app;
