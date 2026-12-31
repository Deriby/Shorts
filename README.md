# Massacote Tube · Ray Gunn V3 completa

**10 min 58,383 s · Trilha do Filmora** · 1920 × 1080 · 60 fps · 39.503 quadros · voz e efeitos em estéreo a 48 kHz

Esta edição tem uma pasta própria. A abertura ganhou câmera estável e o restante do vídeo usa o mesmo universo visual, da mesa do detetive ao letreiro de despedida de Metrópia. A comparação fica dentro do Studio. Os arquivos do Filmora e do piloto continuam independentes.

## Músicas da edição original

A trilha exige os 17 MP3 do computador do autor. O comando de preparação lê as músicas nas pastas da edição do Filmora ou na subpasta `midias` junto a `package.json` e copia os arquivos para `public/trilha` localmente. O ZIP não contém os MP3. O mapa de arquivos está em `musicas.json`. Para atualizar uma música após a primeira preparação, troque sua cópia local em `public/trilha`.

Os 18 trechos da faixa **Músicas do Filmora** ficam em `src/Trilha.tsx`, com ganho em dB, ponto de entrada e fades em quadros a 60 fps. O Studio mostra os blocos individualmente. O áudio do Filmora pode soar um pouco diferente devido à decodificação, às curvas de fade e à soma das faixas. Para ouvir a mixagem nativa, use a cópia do projeto Filmora.

## Abrir

Extraia o ZIP inteiro em uma pasta local curta, por exemplo `C:\RayGunn`. Instale o Node.js 22 ou 24 e abra o terminal na pasta que contém `package.json`. Execute estes comandos em sequência.

```sh
npm ci
npm start
```

O primeiro comando instala as dependências do projeto. O segundo une as partes de mídia, confere o SHA-256 de cada arquivo montado e abre o Remotion Studio. Mantenha os arquivos .bin ao lado de `partes.json`. A montagem consome mais 0,9 GB além do ZIP extraído e das dependências. Os próximos usos reaproveitam os arquivos montados. Para restaurar uma mídia, mova a sua cópia local para outra pasta e rode `npm run prepare:media`.

**Metropia** mostra a montagem completa. **Antes** mostra a base com o tremor já removido. As duas composições têm exatamente a mesma duração e uma faixa contínua de voz e efeitos e a trilha do Filmora. Os vídeos de imagem estão mudos.

## Editar

A timeline visual tem 293 sequências nomeadas. A abertura ocupa os quadros 0 a 2747. O letreiro do cinema continua por mais 48 quadros após o fim do piloto para chegar ao próximo corte da fala. A partir do quadro 2748, procure um trecho da fala em `src/Cuts.tsx`. O número antes da frase é o identificador da tomada. Os nomes servem para navegação e podem abreviar a fala.

| Arquivo | O que controlar |
| --- | --- |
| `src/index.tsx` | Composições, tamanho, duração, vídeo de comparação |
| `src/RayGunn.tsx` | Faixa de áudio contínua, 23 planos iniciais e ligação com o restante da edição |
| `src/World.tsx` | Cidade em camadas, monitor, personagens, reflexos, partículas e molduras |
| `src/Holiday.tsx`, `Case.tsx`, `Records.tsx`, `Profit.tsx` | Estúdio do Dery, calendário, notícias, comparações, manchetes, álbum, quadro de investigação e letreiro |
| `src/Cuts.tsx` | Início global em `from`, duração em `durationInFrames`, vídeo-base em `act`, ponto de leitura local em `trim` |
| `src/Motion.ts` | Função `shoot`, com uma composição por tomada ou grupo de tomadas. Cada `case` recebe o tempo local em quadros. Ajuste aqui o momento em que cada objeto entra em cena. |
| `src/Viewport.ts` | Recorte das janelas e posição da imagem para preservar o Dery e as legendas |
| `src/Scene.tsx` | Montagem dos planos, perspectiva, máscaras e transparência |
| `art/` | Desenhos vetoriais e geração das peças. As fontes e licenças acompanham o projeto. |
| `public/art/` | Peças prontas, já renderizadas com transparência |

Para mudar quando um objeto aparece sem deslocar a fala, edite o atraso desse objeto no respectivo `case` de `Motion.ts`. Um segundo equivale a 60 quadros. Os campos `shift` e `length` mantêm a animação contínua quando uma tomada cruza a divisão entre dois arquivos de vídeo. Os atos começam nos quadros 2700, 14100 e 26600.

## Conferir e exportar

```sh
npm run typecheck
npm run check -- 3302 4529 16923 21670 29805 33598 39120
npm run render
```

A conferência gera imagens em `output/`. O vídeo sai em `output/Ray_Gunn_V3_Com_Musicas_1080p60.mp4`. Guarde uma cópia de qualquer exportação que quiser manter antes de repetir o comando. O primeiro render pode baixar um navegador. Se preferir apontar para o Chromium instalado, use a variável `CHROME_PATH`. A variável `JOBS` controla quantas páginas são renderizadas em paralelo e vale 1 por padrão.

O pacote usa React 19 e Remotion 4.0.553. O comando opcional `npm run art` regenera as peças a partir de `art/` e substitui os PNGs correspondentes. A skill oficial `remotion-best-practices` foi instalada na nuvem e registrada em `skills-lock.json`. Para instalá-la no Codex de outra máquina, use `npm run setup:skills`. O Studio e o render funcionam sem essa instalação opcional.

## O que foi preservado

O vídeo-base em quatro arquivos vem da montagem de `Sem Título.wfp`. A voz e os efeitos usam o WAV integral da edição sem música, com 31.602.400 amostras por canal. Os cortes, o PC, as janelas, o Dery e as intervenções manuais estão incorporados à base. O brilho, as transições manuais e a tela final foram reconstruídos fora do Filmora e podem apresentar diferenças em relação ao programa. O efeito de câmera trêmula e dez transições de vibração foram removidos. A imagem por volta de 09:45 usa a miniatura incorporada ao projeto, de resolução inferior à arte original. O tempo reservado à tela final foi preservado, com a música do encerramento depois da despedida.

As camadas novas são editáveis em React. Na cópia de entrega, a abertura foi renderizada no Remotion e os demais planos usaram as mesmas instruções de composição por quadro com desenho acelerado em Skia e processamento nativo. O comando local renderiza toda a composição no Remotion, sem precisar do acelerador. Suavização de bordas, cores e compressão podem variar um pouco. A profundidade vem da perspectiva e das camadas, sem necessidade de um novo modelo no Blender.
