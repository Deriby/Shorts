import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, existsSync } from 'node:fs';
import { open, readFile, stat, rm, mkdir, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
const names = ['Edicao.mp4', 'Ato1.mp4', 'Ato2.mp4', 'Ato3.mp4', 'Voz_e_efeitos.wav'];
const pack = existsSync('partes.json') ? JSON.parse(await readFile('partes.json', 'utf8')) : {};
await mkdir('public', { recursive: true });
for (const name of names) {
  const dest = 'public/' + name;
  const meta = pack[dest];
  if (existsSync(dest)) {
    if (meta && (await stat(dest)).size !== meta.bytes)
      console.warn(
        'Mantida a sua versão local de ' +
          dest +
          '. Para restaurar a original, mova a atual e execute npm run prepare:media.',
      );
    continue;
  }
  if (!meta) throw new Error('Mídia ausente no projeto. Confira a extração de ' + dest);
  const tmp = dest + '.' + randomUUID() + '.tmp';
  console.log('Montando ' + dest);
  const hash = createHash('sha256');
  const fd = await open(tmp, 'wx');
  try {
    try {
      for (const piece of meta.arquivos) {
        if (!/^[A-Za-z0-9_]+\.bin$/.test(piece)) throw new Error('Nome de parte inválido');
        for await (const block of createReadStream(piece, { highWaterMark: 1024 * 1024 })) {
          hash.update(block);
          await fd.writeFile(block);
        }
      }
      if (hash.digest('hex') !== meta.sha256 || (await fd.stat()).size !== meta.bytes)
        throw new Error('Falha na verificação de ' + name + '. Confira se todas as partes foram extraídas.');
    } finally {
      await fd.close();
    }
    if (!existsSync(dest)) await rename(tmp, dest);
  } finally {
    await rm(tmp, { force: true });
  }
}

import { copyFile, constants } from 'node:fs/promises';
import { basename } from 'node:path';
const musicas = JSON.parse(await readFile('musicas.json', 'utf8'));
const faltam = [];
await mkdir('public/trilha', { recursive: true });
for (const [nome, caminho] of Object.entries(musicas)) {
  if (
    !/^m[0-9]{2}\.mp3$/.test(nome) ||
    !caminho.startsWith('C:/MASSACOTE/') ||
    caminho.includes('..') ||
    !caminho.endsWith('.mp3')
  )
    throw new Error('Referência inesperada');
  const destino = 'public/trilha/' + nome;
  if (existsSync(destino)) continue;
  const opcoes = ['midias/' + basename(caminho), caminho];
  const origem = opcoes.find((p) => existsSync(p));
  if (origem) await copyFile(origem, destino, constants.COPYFILE_EXCL);
  else faltam.push(basename(caminho));
}
if (faltam.length)
  throw new Error(
    'Faltam músicas do projeto. Coloque estes MP3 em midias/ e repita o comando.\n' + faltam.join('\n'),
  );
