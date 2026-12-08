/**
 * Constrói links de navegação para Google Maps e Waze a partir de um endereço.
 * Função pura e isolada sem manipulação direta de DOM.
 *
 * @param {string} consultaEndereco - Endereço completo para geolocalização/busca
 * @returns {{ urlGoogleMaps: string, urlWaze: string }}
 */
export function obterUrlsMapa(consultaEndereco) {
  const enderecoLimpo = String(consultaEndereco || '').trim();
  if (!enderecoLimpo) {
    throw new Error('Endereço é obrigatório para gerar rotas');
  }

  const codificado = encodeURIComponent(enderecoLimpo);

  return {
    urlGoogleMaps: `https://www.google.com/maps/dir/?api=1&destination=${codificado}`,
    urlWaze: `https://waze.com/ul?q=${codificado}&navigate=yes`
  };
}
