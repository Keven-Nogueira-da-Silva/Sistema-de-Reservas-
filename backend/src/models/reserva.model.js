// ============================================================
// models/reserva.model.js
// Camada de domínio: define as regras de negócio e validações
// relacionadas ao modelo de Reserva. Não acessa o banco
// diretamente — essa responsabilidade é do Repository.
// ============================================================

const STATUS_VALIDOS = ['CONFIRMADO', 'CANCELADO', 'PENDENTE'];

/**
 * Valida os dados de entrada de uma reserva.
 * @param {Object} dados - Dados da reserva a validar.
 * @returns {{ valido: boolean, erros: string[] }}
 */
function validarReserva(dados) {
  const erros = [];

  if (!dados.nomeCliente || dados.nomeCliente.trim().length < 2) {
    erros.push('O nome do cliente deve ter pelo menos 2 caracteres.');
  }

  if (!dados.telefone || dados.telefone.trim().length < 8) {
    erros.push('O telefone deve ter pelo menos 8 caracteres.');
  }

  if (!dados.dataReserva) {
    erros.push('A data da reserva é obrigatória.');
  } else {
    const data = new Date(dados.dataReserva);
    if (isNaN(data.getTime())) {
      erros.push('A data da reserva é inválida.');
    }
  }

  if (!dados.horario || !/^\d{2}:\d{2}$/.test(dados.horario)) {
    erros.push('O horário deve estar no formato HH:MM.');
  }

  if (dados.status && !STATUS_VALIDOS.includes(dados.status)) {
    erros.push(`Status inválido. Use: ${STATUS_VALIDOS.join(', ')}.`);
  }

  return {
    valido: erros.length === 0,
    erros,
  };
}

/**
 * Sanitiza os dados de entrada removendo campos não permitidos.
 * @param {Object} dados - Dados brutos da requisição.
 * @returns {Object} Dados sanitizados.
 */
function sanitizarReserva(dados) {
  return {
    nomeCliente: dados.nomeCliente?.trim(),
    telefone: dados.telefone?.trim(),
    dataReserva: dados.dataReserva,
    horario: dados.horario?.trim(),
    observacao: dados.observacao?.trim() || null,
    status: dados.status || 'CONFIRMADO',
  };
}

module.exports = { validarReserva, sanitizarReserva, STATUS_VALIDOS };
