/**
 * Gerenciador de DOM e Inversão de Dependências (DIP).
 * Centraliza as consultas de elementos da interface e padroniza atualizações visuais.
 */

/**
 * Coleta e mapeia com segurança todos os elementos necessários da interface.
 * @returns {Record<string, HTMLElement | null>}
 */
export function obterElementosDom() {
  if (typeof document === 'undefined') {
    return {
      abertura: null,
      botaoAbrir: null,
      audioConvite: null,
      controleAudio: null,
      canvasConfetes: null,
      dias: null,
      horas: null,
      minutos: null,
      segundos: null,
      estadoContagem: null,
      botaoGoogleMaps: null,
      botaoWaze: null,
      formularioConfirmacao: null,
      nomeConvidado: null,
      quantidadeAcompanhantes: null,
      containerAcompanhantes: null,
      botaoDiminuirAcompanhantes: null,
      botaoAumentarAcompanhantes: null
    };
  }

  return {
    abertura: document.getElementById('abertura'),
    botaoAbrir: document.getElementById('botao-abrir'),
    audioConvite: document.getElementById('audio-convite'),
    controleAudio: document.getElementById('controle-audio'),
    canvasConfetes: document.getElementById('canvas-confetes'),
    dias: document.getElementById('dias'),
    horas: document.getElementById('horas'),
    minutos: document.getElementById('minutos'),
    segundos: document.getElementById('segundos'),
    estadoContagem: document.getElementById('estado-contagem'),
    botaoGoogleMaps: document.getElementById('botao-google-maps'),
    botaoWaze: document.getElementById('botao-waze'),
    formularioConfirmacao: document.getElementById('formulario-confirmacao'),
    nomeConvidado: document.getElementById('nome-convidado'),
    quantidadeAcompanhantes: document.getElementById('quantidade-acompanhantes'),
    containerAcompanhantes: document.getElementById('container-acompanhantes'),
    botaoDiminuirAcompanhantes: document.getElementById('botao-diminuir-acompanhantes'),
    botaoAumentarAcompanhantes: document.getElementById('botao-aumentar-acompanhantes')
  };
}

/**
 * Atualiza os valores visuais da contagem regressiva no DOM.
 * @param {Object} elementos - Referências aos elementos de texto
 * @param {Object} tempo - Resultado de calcularTempoRestante
 */
export function atualizarInterfaceContagem(elementos, tempo) {
  if (!elementos || !tempo) return;

  const formatar = (valor) => String(Math.max(0, valor || 0)).padStart(2, '0');

  if (elementos.dias) elementos.dias.textContent = formatar(tempo.dias);
  if (elementos.horas) elementos.horas.textContent = formatar(tempo.horas);
  if (elementos.minutos) elementos.minutos.textContent = formatar(tempo.minutos);
  if (elementos.segundos) elementos.segundos.textContent = formatar(tempo.segundos);

  if (elementos.estado) {
    if (tempo.encerrado) {
      elementos.estado.textContent = 'É hoje! A festa começou! 🎉';
      elementos.estado.style.display = 'block';
    } else {
      elementos.estado.style.display = 'none';
    }
  }
}
