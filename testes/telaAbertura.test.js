import test from 'node:test';
import assert from 'node:assert/strict';
import { configurarTelaAbertura } from '../src/js/telaAbertura.js';

test('configurarTelaAbertura deve disparar aoAbrir e adicionar classe de abertura no clique', () => {
  let manipuladorClique = null;
  const classes = new Set();
  let aoAbrirChamado = false;

  const aberturaSimulada = {
    classList: {
      add: (classe) => classes.add(classe),
      contains: (classe) => classes.has(classe)
    },
    style: { display: 'flex' }
  };

  const botaoSimulado = {
    addEventListener: (evento, manipulador) => {
      if (evento === 'click') manipuladorClique = manipulador;
    }
  };

  configurarTelaAbertura({
    elementoAbertura: aberturaSimulada,
    botaoAbrir: botaoSimulado,
    aoAbrir: () => { aoAbrirChamado = true; },
    duracaoTransicaoMs: 50
  });

  assert.equal(typeof manipuladorClique, 'function');
  manipuladorClique();

  assert.equal(classes.has('abertura--aberta'), true);
  assert.equal(aoAbrirChamado, true);
});

test('configurarTelaAbertura deve lidar graciosamente com elementos ausentes', () => {
  assert.doesNotThrow(() => {
    configurarTelaAbertura({ elementoAbertura: null, botaoAbrir: null });
  });
});
