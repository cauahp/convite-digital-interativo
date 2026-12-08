/**
 * Ponto de Entrada da Aplicação (Orquestrador)
 * Aplica o Princípio da Inversão de Dependência (DIP):
 * injeta elementos do DOM e callbacks nos módulos de serviço e lógica de negócio.
 */

import { obterElementosDom, atualizarInterfaceContagem } from './gerenciadorDom.js';
import { configurarTelaAbertura } from './telaAbertura.js';
import { iniciarConfetes } from './confetes.js';
import { calcularTempoRestante } from './contagemRegressiva.js';
import { obterUrlsMapa } from './mapas.js';
import { iniciarAnimacaoCapa } from './animacaoCapa.js';
import { criarControladorAudio } from './audio.js';
import { configurarControleAudio } from './controleAudio.js';
import { CONFIGURACAO_EVENTO } from './configuracaoEvento.js';

function iniciar() {
  const dom = obterElementosDom();
  const audio = criarControladorAudio(dom.audioConvite, { volume: .22 });
  const controleAudio = configurarControleAudio(dom.controleAudio, audio);
  const animacaoCapa = iniciarAnimacaoCapa(
    typeof document !== 'undefined' ? document.querySelector('.capa') : null
  );

  if (!dom.abertura || !dom.botaoAbrir) {
    animacaoCapa.iniciar();
  }

  // 1. Inicializar Motor de Confetes em Canvas HTML5
  const confetes = iniciarConfetes(dom.canvasConfetes, {
    duracaoMs: 3500
  });

  // 2. Configurar Tela de Abertura e Cortinas
  configurarTelaAbertura({
    elementoAbertura: dom.abertura,
    botaoAbrir: dom.botaoAbrir,
    aoAbrir: () => {
      controleAudio.revelar();
      void audio.reproduzir();
      animacaoCapa.iniciar();

      // Dispara confetes apenas se o usuário não solicitou redução de movimento
      const prefereMovimentoReduzido =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!prefereMovimentoReduzido) {
        confetes.iniciar();
      }
    }
  });

  // 3. Inicializar e Atualizar Contagem Regressiva
  const elementosContagem = {
    dias: dom.dias,
    horas: dom.horas,
    minutos: dom.minutos,
    segundos: dom.segundos,
    estado: dom.estadoContagem
  };

  let idIntervalo = null;

  function atualizarRelogio() {
    const restante = calcularTempoRestante(CONFIGURACAO_EVENTO.dataAlvo);
    atualizarInterfaceContagem(elementosContagem, restante);

    if (restante.encerrado && idIntervalo) {
      clearInterval(idIntervalo);
      idIntervalo = null;
    }
  }

  // Primeira execução imediata e intervalo a cada segundo
  atualizarRelogio();
  idIntervalo = setInterval(atualizarRelogio, 1000);
  if (idIntervalo && typeof idIntervalo.unref === 'function') {
    idIntervalo.unref();
  }

  // 4. Configurar Rotas dos Mapas (Google Maps e Waze)
  try {
    const urlsMapa = obterUrlsMapa(CONFIGURACAO_EVENTO.endereco);
    if (dom.botaoGoogleMaps) {
      dom.botaoGoogleMaps.href = urlsMapa.urlGoogleMaps;
    }
    if (dom.botaoWaze) {
      dom.botaoWaze.href = urlsMapa.urlWaze;
    }
  } catch (erro) {
    console.error('Erro ao gerar rotas do mapa:', erro);
  }
}

// Inicializa quando o DOM estiver pronto
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
}

export { iniciar, CONFIGURACAO_EVENTO };
