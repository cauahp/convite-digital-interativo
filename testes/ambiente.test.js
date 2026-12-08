import test from 'node:test';
import assert from 'node:assert/strict';

test('ambiente de testes nativo deve estar funcionando', () => {
  assert.equal(1 + 1, 2);
});
