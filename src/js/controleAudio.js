/** Apresenta o estado do áudio sem conhecer a implementação da reprodução. */
export function configurarControleAudio(botao, audio) {
  if (!botao) return { revelar() {}, destruir() {} };

  const icone = botao.querySelector('.controle-audio__icone');
  const cancelarAssinatura = audio.assinar(({ reproduzindo, erro }) => {
    botao.setAttribute('aria-pressed', String(reproduzindo));
    const rotulo = reproduzindo ? 'Pausar música' : 'Ativar música';
    botao.setAttribute('aria-label', rotulo);
    botao.title = erro || rotulo;
    if (icone) icone.textContent = reproduzindo ? '🔊' : '🔇';
  });

  const aoClicar = async () => {
    botao.disabled = true;
    try {
      await audio.alternar();
    } finally {
      botao.disabled = false;
    }
  };

  botao.addEventListener('click', aoClicar);
  return {
    revelar() { botao.hidden = false; },
    destruir() {
      cancelarAssinatura();
      botao.removeEventListener('click', aoClicar);
    }
  };
}
