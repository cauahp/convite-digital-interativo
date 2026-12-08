import test from 'node:test';
import assert from 'node:assert/strict';
import { atualizarInterfaceContagem, obterElementosDom } from '../src/js/gerenciadorDom.js';

test('atualizarInterfaceContagem deve formatar e atualizar valores com dois dígitos', () => {
  const elementos = {
    dias: { textContent: '' },
    horas: { textContent: '' },
    minutos: { textContent: '' },
    segundos: { textContent: '' },
    estado: { textContent: '', style: { display: 'none' } }
  };

  const tempo = {
    dias: 4,
    horas: 9,
    minutos: 5,
    segundos: 1,
    encerrado: false
  };

  atualizarInterfaceContagem(elementos, tempo);

  assert.equal(elementos.dias.textContent, '04');
  assert.equal(elementos.horas.textContent, '09');
  assert.equal(elementos.minutos.textContent, '05');
  assert.equal(elementos.segundos.textContent, '01');
});

test('atualizarInterfaceContagem deve exibir mensagem final quando encerrado for true', () => {
  const elementos = {
    dias: { textContent: '' },
    horas: { textContent: '' },
    minutos: { textContent: '' },
    segundos: { textContent: '' },
    estado: { textContent: '', style: { display: 'none' } }
  };

  const tempo = {
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    encerrado: true
  };

  atualizarInterfaceContagem(elementos, tempo);

  assert.equal(elementos.dias.textContent, '00');
  assert.ok(elementos.estado.textContent.includes('festa começou'));
  assert.equal(elementos.estado.style.display, 'block');
});

test('obterElementosDom deve retornar objeto com campos nulos quando em ambiente sem DOM', () => {
  const dom = obterElementosDom();
  assert.equal(typeof dom, 'object');
  assert.equal(dom.abertura, null);
});
