/** Responsabilidade única: reprodução e estado do elemento de áudio injetado. */
export function criarControladorAudio(elemento, { volume = .22 } = {}) {
  const assinantes = new Set();
  let erro = null;

  const obterEstado = () => ({
    reproduzindo: Boolean(elemento && !elemento.paused && !elemento.ended),
    volume: elemento?.volume ?? 0,
    erro
  });

  const notificar = () => assinantes.forEach(assinante => assinante(obterEstado()));

  const definirVolume = valor => {
    if (!elemento) return;
    const numero = Number(valor);
    elemento.volume = Number.isFinite(numero) ? Math.max(0, Math.min(1, numero)) : .22;
    notificar();
  };

  const aoOcorrerErro = () => {
    erro = 'Não foi possível carregar a música. Toque para tentar novamente.';
    notificar();
  };

  const eventos = ['play', 'pause', 'ended', 'volumechange'];
  if (elemento) {
    elemento.loop = true;
    definirVolume(volume);
    eventos.forEach(evento => elemento.addEventListener(evento, notificar));
    elemento.addEventListener('error', aoOcorrerErro);
  }

  const pausar = () => {
    elemento?.pause();
    notificar();
  };

  const reproduzir = async () => {
    if (!elemento) return false;
    erro = null;
    try {
      // Não adiar: play() deve executar dentro da interação original do usuário.
      await elemento.play();
      notificar();
      return true;
    } catch {
      erro = 'Toque para ativar a música.';
      notificar();
      return false;
    }
  };

  return {
    reproduzir,
    pausar,
    definirVolume,
    obterEstado,
    alternar: () => obterEstado().reproduzindo ? (pausar(), Promise.resolve(false)) : reproduzir(),
    assinar(assinante) {
      assinantes.add(assinante);
      assinante(obterEstado());
      return () => assinantes.delete(assinante);
    },
    destruir() {
      pausar();
      eventos.forEach(evento => elemento?.removeEventListener(evento, notificar));
      elemento?.removeEventListener('error', aoOcorrerErro);
      assinantes.clear();
    }
  };
}
