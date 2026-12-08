/**
 * Calcula o tempo restante entre a data atual e a data alvo.
 * Função pura sem efeitos colaterais e sem dependência de DOM.
 *
 * @param {Date | string} dataAlvo
 * @param {Date | string} [dataAtual=new Date()]
 * @returns {{ dias: number, horas: number, minutos: number, segundos: number, encerrado: boolean }}
 */
export function calcularTempoRestante(dataAlvo, dataAtual = new Date()) {
  const alvo = new Date(dataAlvo).getTime();
  const atual = new Date(dataAtual).getTime();
  const total = alvo - atual;

  if (total <= 0 || Number.isNaN(total)) {
    return {
      dias: 0,
      horas: 0,
      minutos: 0,
      segundos: 0,
      encerrado: true
    };
  }

  const segundos = Math.floor((total / 1000) % 60);
  const minutos = Math.floor((total / 1000 / 60) % 60);
  const horas = Math.floor((total / (1000 * 60 * 60)) % 24);
  const dias = Math.floor(total / (1000 * 60 * 60 * 24));

  return {
    dias,
    horas,
    minutos,
    segundos,
    encerrado: false
  };
}
