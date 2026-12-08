import test from 'node:test';
import assert from 'node:assert/strict';
import { criarControladorAudio } from '../src/js/audio.js';

class AudioSimulado extends EventTarget {
  paused = true;
  ended = false;
  volume = 1;
  loop = false;
  chamadas = 0;

  play() {
    this.chamadas++;
    this.paused = false;
    this.dispatchEvent(new Event('play'));
    return Promise.resolve();
  }

  pause() {
    this.paused = true;
    this.dispatchEvent(new Event('pause'));
  }
}

test('áudio inicia silencioso e reproduzir é chamado no mesmo turno da interação', async () => {
  const elemento = new AudioSimulado();
  const audio = criarControladorAudio(elemento, { volume: .22 });
  assert.equal(elemento.chamadas, 0);
  assert.equal(elemento.volume, .22);
  assert.equal(elemento.loop, true);
  const pendente = audio.reproduzir();
  assert.equal(elemento.chamadas, 1);
  assert.equal(await pendente, true);
  audio.pausar();
  assert.equal(audio.obterEstado().reproduzindo, false);
  await audio.alternar();
  assert.equal(audio.obterEstado().reproduzindo, true);
  audio.destruir();
});

test('bloqueio de reprodução retorna estado recuperável sem rejeição não tratada', async () => {
  const elemento = new AudioSimulado();
  elemento.play = () => Promise.reject(new Error('NotAllowedError'));
  const audio = criarControladorAudio(elemento);
  assert.equal(await audio.reproduzir(), false);
  assert.equal(audio.obterEstado().reproduzindo, false);
  assert.ok(audio.obterEstado().erro);
  elemento.play = AudioSimulado.prototype.play;
  assert.equal(await audio.reproduzir(), true);
  assert.equal(audio.obterEstado().erro, null);
});

test('volume permanece entre zero e um e assinantes acompanham os estados', async () => {
  const audio = criarControladorAudio(new AudioSimulado());
  const estados = [];
  const cancelar = audio.assinar(estado => estados.push(estado.reproduzindo));
  audio.definirVolume(4);
  assert.equal(audio.obterEstado().volume, 1);
  audio.definirVolume(-2);
  assert.equal(audio.obterEstado().volume, 0);
  await audio.reproduzir();
  audio.pausar();
  assert.ok(estados.includes(true));
  assert.equal(estados.at(-1), false);
  cancelar();
  audio.destruir();
});

test('ausência do elemento não interrompe a abertura do convite', async () => {
  const audio = criarControladorAudio(null);
  assert.equal(await audio.reproduzir(), false);
  assert.doesNotThrow(() => audio.pausar());
});
