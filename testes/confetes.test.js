import test from 'node:test';
import assert from 'node:assert/strict';
import { iniciarConfetes } from '../src/js/confetes.js';

test('iniciarConfetes deve retornar métodos iniciar e parar sem lançar erros com canvas simulado', () => {
  let limpo = false;
  const canvasSimulado = {
    width: 300,
    height: 600,
    getContext: () => ({
      clearRect: () => { limpo = true; },
      save: () => {},
      restore: () => {},
      translate: () => {},
      rotate: () => {},
      beginPath: () => {},
      rect: () => {},
      fillRect: () => {},
      fill: () => {}
    })
  };

  const confetes = iniciarConfetes(canvasSimulado, { duracaoMs: 100 });
  assert.equal(typeof confetes.iniciar, 'function');
  assert.equal(typeof confetes.parar, 'function');

  confetes.iniciar();
  confetes.parar();
  assert.equal(limpo, true);
});

test('iniciarConfetes deve lidar graciosamente com ausência de canvas sem quebrar', () => {
  const confetes = iniciarConfetes(null);
  assert.equal(typeof confetes.iniciar, 'function');
  assert.equal(typeof confetes.parar, 'function');
  assert.doesNotThrow(() => {
    confetes.iniciar();
    confetes.parar();
  });
});
