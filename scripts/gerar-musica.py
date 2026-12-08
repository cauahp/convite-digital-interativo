"""Gera a melodia instrumental alternativa do convite, sem serviços externos.

Execução: python scripts/gerar-musica.py
Saída: WAV PCM mono 22050 Hz; sinos suaves com harmônicos amortecidos.
"""
import math
import wave
from array import array
from pathlib import Path

TAXA_AMOSTRAGEM = 22050
PASSO = 60 / 84 / 2
MELODIA = [
    76, 79, 81, 79, 76, 74, 72, None,
    74, 76, 79, 76, 74, 72, 71, None,
    72, 76, 79, 84, 81, 79, 76, None,
    77, 76, 74, 71, 72, None, None, None,
    79, 81, 84, 81, 79, 76, 74, None,
    77, 81, 79, 77, 76, 74, 72, None,
    76, 79, 81, 79, 77, 76, 74, 71,
    72, 76, 79, 76, 72, None, None, None,
]
amostras = array('d', [0]) * int((len(MELODIA) * PASSO + 2.4) * TAXA_AMOSTRAGEM)


def sintetizar_sino(nota_midi, inicio, ganho, duracao=2.4):
    frequencia = 440 * 2 ** ((nota_midi - 69) / 12)
    deslocamento = int(inicio * TAXA_AMOSTRAGEM)
    for indice in range(min(int(duracao * TAXA_AMOSTRAGEM), len(amostras) - deslocamento)):
        tempo = indice / TAXA_AMOSTRAGEM
        ataque = min(1, tempo / .009)
        liberacao = min(1, (duracao - tempo) / .14)
        timbre = (
            math.sin(2 * math.pi * frequencia * tempo) * math.exp(-2.2 * tempo)
            + .20 * math.sin(2 * math.pi * frequencia * 2.76 * tempo) * math.exp(-4.8 * tempo)
            + .045 * math.sin(2 * math.pi * frequencia * 5.4 * tempo) * math.exp(-7 * tempo)
        )
        amostras[deslocamento + indice] += ganho * ataque * liberacao * timbre


for etapa, nota in enumerate(MELODIA):
    if nota is not None:
        sintetizar_sino(nota, etapa * PASSO, .65 if etapa % 4 == 0 else .52)

for compasso, tonica in enumerate([48, 55, 53, 48, 57, 53, 55, 48]):
    for tempo_compasso, intervalo in enumerate([0, 7, 12, 7]):
        sintetizar_sino(tonica + intervalo, (compasso * 8 + tempo_compasso * 2) * PASSO, .13)

pico = max(abs(valor) for valor in amostras) or 1
pcm = array('h', (round(valor / pico * 19000) for valor in amostras))
destino = Path(__file__).resolve().parents[1] / 'src/recursos/audio/caixinha-sintetizada.wav'
destino.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(destino), 'wb') as saida:
    saida.setnchannels(1)
    saida.setsampwidth(2)
    saida.setframerate(TAXA_AMOSTRAGEM)
    saida.writeframes(pcm.tobytes())

print(f'{destino.name}: {len(amostras) / TAXA_AMOSTRAGEM:.1f}s, {destino.stat().st_size} bytes')
