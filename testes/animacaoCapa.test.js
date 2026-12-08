import test from 'node:test';
import assert from 'node:assert/strict';
import { iniciarAnimacaoCapa } from '../src/js/animacaoCapa.js';

function criarCenario(movimentoReduzido = false) {
  const classes = new Set();
  const eventos = new Map();
  const raiz = {
    classList: {
      toggle: (classe, ativo) => ativo ? classes.add(classe) : classes.delete(classe),
      remove: (...lista) => lista.forEach(classe => classes.delete(classe))
    }
  };
  const midia = {
    matches: movimentoReduzido,
    addEventListener: (_evento, callback) => eventos.set('midia', callback),
    removeEventListener: () => eventos.delete('midia')
  };
  const documento = {
    hidden: false,
    addEventListener: (evento, callback) => eventos.set(evento, callback),
    removeEventListener: evento => eventos.delete(evento)
  };
  const janela = { matchMedia: () => midia };
  return { raiz, classes, eventos, midia, documento, janela };
}

test('a entrada começa ao abrir o convite e pausa quando a aba fica oculta', () => {
  const cenario = criarCenario();
  const animacao = iniciarAnimacaoCapa(cenario.raiz, {
    referenciaDocumento: cenario.documento,
    referenciaJanela: cenario.janela
  });

  assert.equal(cenario.classes.has('capa--animada'), false);
  animacao.iniciar();
  assert.equal(cenario.classes.has('capa--animada'), true);

  cenario.documento.hidden = true;
  cenario.eventos.get('visibilitychange')();
  assert.equal(cenario.classes.has('capa--pausada'), true);

  cenario.documento.hidden = false;
  cenario.eventos.get('visibilitychange')();
  assert.equal(cenario.classes.has('capa--pausada'), false);

  animacao.destruir();
  assert.equal(cenario.eventos.size, 0);
});

test('redução de movimento desativa a entrada e responde a alterações da preferência', () => {
  const cenario = criarCenario(true);
  const animacao = iniciarAnimacaoCapa(cenario.raiz, {
    referenciaDocumento: cenario.documento,
    referenciaJanela: cenario.janela
  });

  animacao.iniciar();
  assert.equal(cenario.classes.has('capa--animada'), false);
  assert.equal(cenario.classes.has('capa--movimento-reduzido'), true);

  cenario.midia.matches = false;
  cenario.eventos.get('midia')();
  assert.equal(cenario.classes.has('capa--animada'), true);

  animacao.destruir();
});

test('o módulo permite ausência de capa em ambiente isolado', () => {
  const animacao = iniciarAnimacaoCapa(null);
  assert.doesNotThrow(() => {
    animacao.iniciar();
    animacao.destruir();
  });
});
