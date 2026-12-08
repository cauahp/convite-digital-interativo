import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONFIGURACAO_EVENTO, iniciar } from '../src/js/principal.js';

test('CONFIGURACAO_EVENTO deve possuir a data, endereço e telefone de demonstração configurados', () => {
  assert.equal(CONFIGURACAO_EVENTO.dataAlvo, '2026-12-20T15:00:00-03:00');
  assert.equal(CONFIGURACAO_EVENTO.telefoneWhatsapp, '5500999990000');
  assert.ok(CONFIGURACAO_EVENTO.endereco.includes('Avenida das Flores, 123, Centro'));
  assert.ok(CONFIGURACAO_EVENTO.endereco.includes('Recife - PE'));
});

test('iniciar deve executar sem lançar exceções em ambiente isolado', () => {
  assert.doesNotThrow(() => {
    iniciar();
  });
});

test('index.html deve permitir zoom de acessibilidade (sem user-scalable=no)', () => {
  const html = readFileSync('index.html', 'utf-8');
  assert.equal(html.includes('user-scalable=no'), false, 'Não deve conter user-scalable=no');
  assert.ok(html.includes('name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"'));
});

test('index.html deve conter canvas de confetes fora do container da cortina de abertura', () => {
  const html = readFileSync('index.html', 'utf-8');
  const fimAbertura = html.indexOf('</div>\n\n  <!-- Canvas de Confetes');
  const indiceCanvas = html.indexOf('<canvas id="canvas-confetes"');

  // Canvas deve estar fora da div abertura para não ser cortado prematuramente aos 800ms
  assert.ok(
    indiceCanvas > fimAbertura || !html.slice(html.indexOf('<div id="abertura"'), fimAbertura).includes('canvas-confetes'),
    'Canvas não deve estar dentro da tela de abertura'
  );
});
