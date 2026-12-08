/** Controla o ciclo de vida das animações CSS da capa, sem loop permanente em JS. */
export function iniciarAnimacaoCapa(raiz, {
  referenciaDocumento = globalThis.document,
  referenciaJanela = globalThis.window
} = {}) {
  if (!raiz) return { iniciar() {}, destruir() {} };

  const preferencia = referenciaJanela?.matchMedia?.('(prefers-reduced-motion: reduce)');
  let aberto = false;
  let visivel = true;

  function sincronizar() {
    const movimentoReduzido = Boolean(preferencia?.matches);
    raiz.classList.toggle('capa--movimento-reduzido', movimentoReduzido);
    raiz.classList.toggle('capa--animada', aberto && !movimentoReduzido);
    raiz.classList.toggle('capa--pausada', Boolean(referenciaDocumento?.hidden) || !visivel);
  }

  const observador = referenciaJanela?.IntersectionObserver
    ? new referenciaJanela.IntersectionObserver(entradas => {
      visivel = entradas[0]?.isIntersecting ?? true;
      sincronizar();
    })
    : null;

  observador?.observe(raiz);
  preferencia?.addEventListener?.('change', sincronizar);
  referenciaDocumento?.addEventListener?.('visibilitychange', sincronizar);
  sincronizar();

  return {
    iniciar() {
      aberto = true;
      sincronizar();
    },
    destruir() {
      observador?.disconnect();
      preferencia?.removeEventListener?.('change', sincronizar);
      referenciaDocumento?.removeEventListener?.('visibilitychange', sincronizar);
      raiz.classList.remove('capa--animada', 'capa--pausada', 'capa--movimento-reduzido');
    }
  };
}
