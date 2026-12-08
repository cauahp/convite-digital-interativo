/**
 * Motor de física leve para partículas de confete em HTML5 Canvas.
 * Desenhado para dispositivos móveis: ciclo de vida efêmero e liberação de memória.
 *
 * @param {HTMLCanvasElement | null} canvas
 * @param {Object} [opcoes]
 * @param {number} [opcoes.duracaoMs=3500] - Tempo até encerramento e liberação de memória
 * @param {string[]} [opcoes.cores] - Cores das partículas
 * @returns {{ iniciar(): void, parar(): void }}
 */
export function iniciarConfetes(canvas, opcoes = {}) {
  const duracaoMs = opcoes.duracaoMs || 3500;
  const cores = opcoes.cores || [
    '#E14949', // Vermelho coral
    '#1F61B8', // Azul royal
    '#F7D046', // Amarelo sol
    '#E8722C', // Laranja cenoura
    '#98A7E8'  // Lilás suave
  ];

  if (!canvas || typeof canvas.getContext !== 'function') {
    return {
      iniciar: () => {},
      parar: () => {}
    };
  }

  const contexto = canvas.getContext('2d');
  let idQuadroAnimacao = null;
  let idTemporizador = null;
  let particulas = [];
  let emExecucao = false;

  function redimensionar() {
    if (typeof window !== 'undefined') {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  }

  function criarParticulas(quantidade = 80) {
    const largura = canvas.width || 360;
    const altura = canvas.height || 640;
    const lista = [];

    for (let indice = 0; indice < quantidade; indice++) {
      lista.push({
        x: Math.random() * largura,
        y: Math.random() * (altura * 0.5) - altura * 0.2,
        largura: Math.random() * 8 + 6,
        altura: Math.random() * 6 + 4,
        cor: cores[Math.floor(Math.random() * cores.length)],
        velocidadeX: (Math.random() - 0.5) * 4,
        velocidadeY: Math.random() * 3 + 2,
        rotacao: Math.random() * 360,
        velocidadeRotacao: (Math.random() - 0.5) * 8,
        velocidadeOscilacao: Math.random() * 0.05 + 0.02,
        distanciaOscilacao: Math.random() * 1.5 + 0.5
      });
    }

    return lista;
  }

  function animar() {
    if (!emExecucao) return;

    contexto.clearRect(0, 0, canvas.width, canvas.height);

    for (let indice = 0; indice < particulas.length; indice++) {
      const particula = particulas[indice];
      particula.y += particula.velocidadeY;
      particula.x += Math.sin(particula.y * particula.velocidadeOscilacao) * particula.distanciaOscilacao + particula.velocidadeX;
      particula.rotacao += particula.velocidadeRotacao;

      contexto.save();
      contexto.translate(particula.x, particula.y);
      contexto.rotate((particula.rotacao * Math.PI) / 180);
      contexto.fillStyle = particula.cor;
      contexto.fillRect(-particula.largura / 2, -particula.altura / 2, particula.largura, particula.altura);
      contexto.restore();
    }

    if (typeof requestAnimationFrame === 'function') {
      idQuadroAnimacao = requestAnimationFrame(animar);
    }
  }

  function iniciar() {
    if (emExecucao) return;
    emExecucao = true;
    redimensionar();
    particulas = criarParticulas();

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', redimensionar);
    }

    animar();

    idTemporizador = setTimeout(() => {
      parar();
    }, duracaoMs);
  }

  function parar() {
    emExecucao = false;

    if (idQuadroAnimacao && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(idQuadroAnimacao);
      idQuadroAnimacao = null;
    }

    if (idTemporizador) {
      clearTimeout(idTemporizador);
      idTemporizador = null;
    }

    if (contexto && canvas.width && canvas.height) {
      contexto.clearRect(0, 0, canvas.width, canvas.height);
    }

    // Libera a memória do array de partículas
    particulas = [];

    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', redimensionar);
    }
  }

  return { iniciar, parar };
}
