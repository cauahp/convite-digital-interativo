import test from 'node:test';
import assert from 'node:assert/strict';
import { construirUrlWhatsappConfirmacao } from '../src/js/confirmacao.js';

test('mensagem lista o convidado principal e cada acompanhante em ordem', () => {
  const url = construirUrlWhatsappConfirmacao({
    telefone: '5500999990000',
    nome: ' Maria ',
    nomesAcompanhantes: [' João ', 'Ana & Luís']
  });
  const mensagem = new URL(url).searchParams.get('text');
  assert.ok(mensagem.includes('Convidado: Maria'));
  assert.ok(mensagem.includes('Acompanhantes: 2 pessoa(s)\n1. João\n2. Ana & Luís'));
});

test('limita a mensagem a cinco acompanhantes', () => {
  const mensagem = new URL(
    construirUrlWhatsappConfirmacao({
      telefone: '55',
      nome: 'Maria',
      nomesAcompanhantes: ['A', 'B', 'C', 'D', 'E', 'F']
    })
  ).searchParams.get('text');
  assert.ok(mensagem.includes('Acompanhantes: 5 pessoa(s)'));
  assert.equal(mensagem.includes('6. F'), false);
});

test('não gera confirmação com nome de acompanhante em branco', () => {
  assert.throws(
    () => construirUrlWhatsappConfirmacao({ telefone: '55', nome: 'Maria', nomesAcompanhantes: ['  '] }),
    /nome/i
  );
});

test('lista vazia gera confirmação sem acompanhantes', () => {
  const mensagem = new URL(
    construirUrlWhatsappConfirmacao({ telefone: '55', nome: 'Maria', nomesAcompanhantes: [] })
  ).searchParams.get('text');
  assert.ok(mensagem.includes('Maria (sem acompanhantes)'));
});

test('construirUrlWhatsappConfirmacao deve gerar URL correta codificada com nome e acompanhantes', () => {
  const url = construirUrlWhatsappConfirmacao({
    telefone: '5500999990000',
    nome: 'Maria Clara',
    quantidadeAcompanhantes: 2
  });

  const prefixoEsperado = 'https://wa.me/5500999990000?text=';
  assert.ok(url.startsWith(prefixoEsperado));
  assert.ok(url.includes(encodeURIComponent('Maria Clara')));
  assert.ok(url.includes('2'));
});

test('construirUrlWhatsappConfirmacao deve usar mensagem padrão quando o nome estiver vazio', () => {
  const url = construirUrlWhatsappConfirmacao({
    telefone: '5500999990000',
    nome: '   ',
    quantidadeAcompanhantes: 0
  });

  const prefixoEsperado = 'https://wa.me/5500999990000?text=';
  assert.ok(url.startsWith(prefixoEsperado));
  assert.ok(url.includes(encodeURIComponent('Confirmo minha presença')));
});

test('construirUrlWhatsappConfirmacao deve limpar caracteres não numéricos do telefone', () => {
  const url = construirUrlWhatsappConfirmacao({
    telefone: '+55 (00) 99999-0000',
    nome: 'Lucas',
    quantidadeAcompanhantes: 1
  });

  assert.ok(url.startsWith('https://wa.me/5500999990000?text='));
});
