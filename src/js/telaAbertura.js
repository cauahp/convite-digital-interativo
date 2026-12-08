/**
 * Configura o controle da tela de abertura (cortina) com injeção de dependências.
 * Isolado e testável sem dependência de seletores globais.
 *
 * @param {Object} opcoes
 * @param {HTMLElement | null} opcoes.elementoAbertura - Elemento contêiner da cortina
 * @param {HTMLElement | null} opcoes.botaoAbrir - Botão de clique para abrir
 * @param {Function} [opcoes.aoAbrir] - Callback acionado imediatamente ao abrir
 * @param {number} [opcoes.duracaoTransicaoMs=800] - Tempo em ms da animação CSS
 */
export function configurarTelaAbertura({
  elementoAbertura,
  botaoAbrir,
  aoAbrir = () => {},
  duracaoTransicaoMs = 800
}) {
  if (!elementoAbertura || !botaoAbrir) {
    return;
  }

  function lidarComAbertura() {
    elementoAbertura.classList.add('abertura--aberta');

    if (typeof aoAbrir === 'function') {
      aoAbrir();
    }

    if (typeof document !== 'undefined' && document.body) {
      document.body.style.overflow = 'auto';
    }

    // Verifica se o usuário tem preferência por redução de movimento
    const prefereMovimentoReduzido =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const duracao = prefereMovimentoReduzido ? 0 : duracaoTransicaoMs;

    setTimeout(() => {
      elementoAbertura.style.display = 'none';
    }, duracao);
  }

  botaoAbrir.addEventListener('click', lidarComAbertura);
}
