/**
 * Formata e gera a URL de envio para a API do WhatsApp.
 * Função pura e isolada sem manipulação direta de DOM.
 *
 * @param {Object} opcoes
 * @param {string} opcoes.telefone - Número de telefone (ex: '5500999990000' ou formatado)
 * @param {string} opcoes.nome - Nome do convidado
 * @param {number} [opcoes.quantidadeAcompanhantes=0] - Quantidade de acompanhantes
 * @param {string[]} [opcoes.nomesAcompanhantes] - Nomes preenchidos, limitados a cinco
 * @returns {string} URL completa para wa.me com mensagem codificada
 */
export const MAXIMO_ACOMPANHANTES = 5;

export function construirUrlWhatsappConfirmacao({
  telefone,
  nome,
  quantidadeAcompanhantes = 0,
  nomesAcompanhantes
}) {
  const telefoneLimpo = String(telefone || '').replace(/\D/g, '');
  const nomeLimpo = String(nome || '').trim();
  const nomes = Array.isArray(nomesAcompanhantes)
    ? nomesAcompanhantes.slice(0, MAXIMO_ACOMPANHANTES).map(valor => String(valor || '').trim())
    : null;

  if (nomes?.some(valor => !valor)) {
    throw new Error('Preencha o nome de cada acompanhante.');
  }

  const quantidade = nomes
    ? nomes.length
    : Math.min(MAXIMO_ACOMPANHANTES, Math.max(0, Math.trunc(Number(quantidadeAcompanhantes) || 0)));

  let mensagem = '';
  if (nomeLimpo) {
    if (quantidade > 0) {
      mensagem = `Olá! Quero confirmar presença no 1º aninho do Pedro!\n\nConvidado: ${nomeLimpo}\nAcompanhantes: ${quantidade} pessoa(s)`;
      if (nomes) {
        mensagem += '\n' + nomes.map((valor, indice) => `${indice + 1}. ${valor}`).join('\n');
      }
    } else {
      mensagem = `Olá! Quero confirmar presença no 1º aninho do Pedro!\n\nConvidado: ${nomeLimpo} (sem acompanhantes)`;
    }
  } else {
    mensagem = 'Olá! Confirmo minha presença no 1º aninho do Pedro! 🎉';
  }

  return `https://wa.me/${telefoneLimpo}?text=${encodeURIComponent(mensagem)}`;
}
