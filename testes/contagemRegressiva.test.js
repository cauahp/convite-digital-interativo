import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularTempoRestante } from '../src/js/contagemRegressiva.js';

test('calcularTempoRestante deve calcular dias, horas, minutos e segundos restantes corretamente', () => {
  const atual = new Date('2026-12-19T14:00:00-03:00');
  const alvo = new Date('2026-12-20T15:00:00-03:00'); // 1 dia e 1 hora de diferença

  const resultado = calcularTempoRestante(alvo, atual);

  assert.deepEqual(resultado, {
    dias: 1,
    horas: 1,
    minutos: 0,
    segundos: 0,
    encerrado: false
  });
});

test('calcularTempoRestante deve calcular tempos quebrados com precisão', () => {
  const atual = new Date('2026-12-20T14:30:15-03:00');
  const alvo = new Date('2026-12-20T15:00:00-03:00'); // 29 minutos e 45 segundos

  const resultado = calcularTempoRestante(alvo, atual);

  assert.deepEqual(resultado, {
    dias: 0,
    horas: 0,
    minutos: 29,
    segundos: 45,
    encerrado: false
  });
});

test('calcularTempoRestante deve retornar encerrado: true e zeros quando a data já passou', () => {
  const atual = new Date('2026-12-20T16:00:00-03:00');
  const alvo = new Date('2026-12-20T15:00:00-03:00');

  const resultado = calcularTempoRestante(alvo, atual);

  assert.deepEqual(resultado, {
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    encerrado: true
  });
});
