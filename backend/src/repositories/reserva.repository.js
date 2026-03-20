// ============================================================
// repositories/reserva.repository.js
// Camada de acesso a dados — SQL puro com driver 'pg'
// ============================================================

const pool = require('../config/database');

class ReservaRepository {
  /**
   * Busca todas as reservas com filtros opcionais
   */
  async findAll(filtros = {}) {
    let query = 'SELECT * FROM reservas WHERE 1=1';
    const params = [];
    let paramIndex = 1;

    if (filtros.nomeCliente) {
      query += ` AND nome_cliente ILIKE $${paramIndex}`;
      params.push(`%${filtros.nomeCliente}%`);
      paramIndex++;
    }

    if (filtros.dataReserva) {
      query += ` AND DATE(data_reserva) = $${paramIndex}`;
      params.push(filtros.dataReserva);
      paramIndex++;
    }

    if (filtros.futuras === 'true') {
      query += ` AND data_reserva >= NOW()`;
    }

    if (filtros.historico === 'true') {
      query += ` AND data_reserva < NOW()`;
    }

    query += ' ORDER BY data_reserva ASC';

    const result = await pool.query(query, params);
    return result.rows;
  }

  /**
   * Busca as reservas do dia (para o Dashboard)
   */
  async findToday() {
    const query = `
      SELECT * FROM reservas
      WHERE DATE(data_reserva) = CURRENT_DATE
      ORDER BY horario ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  /**
   * Busca uma reserva por ID
   */
  async findById(id) {
    const query = 'SELECT * FROM reservas WHERE id = $1';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  /**
   * Cria uma nova reserva
   */
  async create(data) {
    const query = `
      INSERT INTO reservas (nome_cliente, telefone, data_reserva, horario, observacao, status, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW())
      RETURNING *
    `;
    const params = [
      data.nomeCliente,
      data.telefone,
      data.dataReserva,
      data.horario,
      data.observacao || null,
      data.status || 'CONFIRMADO',
    ];
    const result = await pool.query(query, params);
    return result.rows[0];
  }

  /**
   * Atualiza uma reserva existente
   */
  async update(id, data) {
    const updates = [];
    const params = [];
    let paramIndex = 1;

    if (data.nomeCliente !== undefined) {
      updates.push(`nome_cliente = $${paramIndex}`);
      params.push(data.nomeCliente);
      paramIndex++;
    }

    if (data.telefone !== undefined) {
      updates.push(`telefone = $${paramIndex}`);
      params.push(data.telefone);
      paramIndex++;
    }

    if (data.dataReserva !== undefined) {
      updates.push(`data_reserva = $${paramIndex}`);
      params.push(data.dataReserva);
      paramIndex++;
    }

    if (data.horario !== undefined) {
      updates.push(`horario = $${paramIndex}`);
      params.push(data.horario);
      paramIndex++;
    }

    if (data.observacao !== undefined) {
      updates.push(`observacao = $${paramIndex}`);
      params.push(data.observacao || null);
      paramIndex++;
    }

    if (data.status !== undefined) {
      updates.push(`status = $${paramIndex}`);
      params.push(data.status);
      paramIndex++;
    }

    if (updates.length === 0) {
      return null;
    }

    params.push(id);
    const query = `
      UPDATE reservas
      SET ${updates.join(', ')}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await pool.query(query, params);
    return result.rows[0] || null;
  }

  /**
   * Deleta uma reserva
   */
  async delete(id) {
    const query = 'DELETE FROM reservas WHERE id = $1 RETURNING *';
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
  }

  /**
   * Conta as reservas por status (para o Dashboard)
   */
  async countByStatus() {
    const query = `
      SELECT status, COUNT(*) as total
      FROM reservas
      WHERE DATE(data_reserva) = CURRENT_DATE
      GROUP BY status
    `;
    const result = await pool.query(query);
    const counts = {
      confirmadas: 0,
      pendentes: 0,
      canceladas: 0,
    };

    result.rows.forEach((row) => {
      if (row.status === 'CONFIRMADO') counts.confirmadas = parseInt(row.total);
      if (row.status === 'PENDENTE') counts.pendentes = parseInt(row.total);
      if (row.status === 'CANCELADO') counts.canceladas = parseInt(row.total);
    });

    return counts;
  }
}

module.exports = new ReservaRepository();
