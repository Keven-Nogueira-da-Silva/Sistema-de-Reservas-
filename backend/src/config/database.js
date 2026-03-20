// ============================================================
// config/database.js
// Configuração da conexão com PostgreSQL usando o driver 'pg'
// ============================================================

const { Pool } = require('pg');

// Criar um pool de conexões com o PostgreSQL
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'cantinho_da_nega',
});

// Testar a conexão ao iniciar
pool.on('connect', () => {
  console.log('✅ Conectado ao PostgreSQL com sucesso');
});

pool.on('error', (err) => {
  console.error('❌ Erro na conexão com o PostgreSQL:', err);
});

module.exports = pool;
