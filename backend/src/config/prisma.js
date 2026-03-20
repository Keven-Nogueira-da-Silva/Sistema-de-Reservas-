// ============================================================
// config/prisma.js
// Configuração e instância única do Prisma Client.
// Utiliza o padrão Singleton para evitar múltiplas conexões
// com o banco de dados durante o desenvolvimento.
// ============================================================

const { PrismaClient } = require('@prisma/client');

// Cria uma instância global do Prisma Client para evitar
// múltiplas instâncias em ambiente de desenvolvimento (hot reload)
const globalForPrisma = global;

const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

module.exports = prisma;
