-- ============================================================
-- init-db.sql
-- Script para criar a tabela 'reservas' no PostgreSQL
-- Execute este script após criar o banco de dados
-- ============================================================

-- Criar a tabela de reservas
CREATE TABLE IF NOT EXISTS reservas (
  id SERIAL PRIMARY KEY,
  nome_cliente VARCHAR(150) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  data_reserva TIMESTAMP NOT NULL,
  horario VARCHAR(5) NOT NULL,
  observacao TEXT,
  status VARCHAR(20) NOT NULL DEFAULT 'CONFIRMADO' CHECK (status IN ('CONFIRMADO', 'PENDENTE', 'CANCELADO')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Criar índices para melhorar a performance das buscas
CREATE INDEX IF NOT EXISTS idx_reservas_data ON reservas(data_reserva);
CREATE INDEX IF NOT EXISTS idx_reservas_nome ON reservas(nome_cliente);
CREATE INDEX IF NOT EXISTS idx_reservas_status ON reservas(status);

-- Criar função para atualizar o campo 'updated_at' automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Criar trigger para atualizar 'updated_at' em cada UPDATE
DROP TRIGGER IF EXISTS update_reservas_updated_at ON reservas;
CREATE TRIGGER update_reservas_updated_at
BEFORE UPDATE ON reservas
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- Inserir alguns dados de exemplo (opcional)
-- INSERT INTO reservas (nome_cliente, telefone, data_reserva, horario, observacao, status)
-- VALUES 
--   ('Maria Silva', '(11) 99999-9999', NOW() + INTERVAL '1 day' AT TIME ZONE 'America/Sao_Paulo', '14:00', 'Primeira reserva', 'CONFIRMADO'),
--   ('João Santos', '(21) 98888-8888', NOW() + INTERVAL '2 days' AT TIME ZONE 'America/Sao_Paulo', '15:30', 'Reserva de teste', 'PENDENTE');
