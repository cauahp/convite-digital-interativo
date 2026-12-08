import { CONFIGURACAO_EVENTO } from './configuracaoEvento.js';
import { obterElementosDom } from './gerenciadorDom.js';
import { configurarFormularioConfirmacao } from './formularioConfirmacao.js';
import { construirUrlWhatsappConfirmacao } from './confirmacao.js';

// O formulário inicializa independentemente da capa, Canvas e contagem regressiva.
function iniciarConfirmacao() {
  configurarFormularioConfirmacao(obterElementosDom(), valores => {
    const url = construirUrlWhatsappConfirmacao({
      telefone: CONFIGURACAO_EVENTO.telefoneWhatsapp,
      ...valores
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', iniciarConfirmacao, { once: true });
} else {
  iniciarConfirmacao();
}
