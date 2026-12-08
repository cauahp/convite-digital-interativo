import http from 'node:http';
import { readFile, realpath } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg'
};
const porta = Number(process.env.PORT || 4173);

const servidor = http.createServer(async (requisicao, resposta) => {
  if (!['GET', 'HEAD'].includes(requisicao.method)) {
    resposta.writeHead(405).end();
    return;
  }

  try {
    const caminho = decodeURIComponent(new URL(requisicao.url, 'http://localhost').pathname);
    const segmentos = caminho.split(/[\\/]/);
    if (segmentos.some(parte => parte.startsWith('.') || parte === 'tmp')) {
      resposta.writeHead(403).end();
      return;
    }

    const arquivo = await realpath(resolve(raiz, '.' + (caminho === '/' ? '/index.html' : caminho)));
    if (!arquivo.startsWith(raiz + sep)) {
      resposta.writeHead(403).end();
      return;
    }

    const dados = await readFile(arquivo);
    resposta.writeHead(200, {
      'Content-Type': tipos[extname(arquivo)] || 'application/octet-stream',
      'Content-Length': dados.length,
      'Cache-Control': 'no-cache'
    });
    resposta.end(requisicao.method === 'HEAD' ? undefined : dados);
  } catch {
    resposta.writeHead(404).end('Arquivo não encontrado');
  }
});

servidor.on('error', erro => {
  console.error(erro.message);
  process.exitCode = 1;
});

servidor.listen(porta, '127.0.0.1', () => {
  console.log(`Convite Digital Interativo: http://127.0.0.1:${porta}`);
});
