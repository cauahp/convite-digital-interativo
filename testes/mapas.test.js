import test from 'node:test';
import assert from 'node:assert/strict';
import { obterUrlsMapa } from '../src/js/mapas.js';

test('obterUrlsMapa deve retornar URLs válidas para Google Maps e Waze com endereço codificado', () => {
  const endereco = 'Avenida das Flores, 123, Centro, Recife - PE, Brasil';
  const urls = obterUrlsMapa(endereco);

  assert.ok(urls.urlGoogleMaps.includes('google.com/maps/dir/'));
  assert.equal(new URL(urls.urlGoogleMaps).searchParams.get('destination'), endereco);
  assert.ok(urls.urlWaze.includes('waze.com/ul'));
  assert.ok(urls.urlWaze.includes(encodeURIComponent(endereco)));
});

test('obterUrlsMapa deve lançar erro se endereço não for fornecido', () => {
  assert.throws(() => {
    obterUrlsMapa('');
  }, /Endereço é obrigatório/);
});
