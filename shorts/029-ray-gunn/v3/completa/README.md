# Ray Gunn · Metrópia · V3 completa

**10 min 58 s** · 1920 × 1080 · 60 fps · 39.503 quadros · estéreo a 48 kHz

- [Baixar o vídeo pelo GitHub](https://codeload.github.com/Deriby/Shorts/zip/d0bd8d0ff9e87424bec5948bd9d15cf4942f9c37) · ZIP do MP4, aproximadamente 1120 MB de vídeo
- [Baixar o projeto Remotion com as mídias](https://codeload.github.com/Deriby/Shorts/zip/7c0b3b1ccbbb9bf9697c367475a7dc67ef700f26) · ZIP com o código, as artes, os vídeos de base e o WAV
- [Capítulos para o YouTube](Capitulos_Ray_Gunn.txt) · [Dados da conferência e SHA-256](conferencia.json)

## Abrir o vídeo

Extraia o ZIP inteiro em uma pasta local. No Windows, dê dois cliques em **Montar_MP4.cmd**. No Linux ou macOS, abra o terminal na pasta extraída e execute `sh Montar_MP4.sh`. A montagem junta as partes na ordem original e confere a integridade do MP4 sem recodificar. O vídeo fica ao lado do comando. Guarde espaço para o ZIP, a extração e o MP4.

## Abrir o projeto

Extraia o segundo ZIP em outra pasta. Com o Node.js 22 ou 24, execute `npm ci` e depois `npm start` na pasta de `package.json`. A primeira abertura monta os vídeos e o WAV automaticamente. No Studio, **Metropia** mostra a V3 e **Antes** permite comparar o mesmo instante com a base estabilizada. O arquivo README do pacote explica como editar cada cena e gerar outro vídeo.

Quem baixou a primeira versão completa ainda durante a renderização só precisa substituir [src/Motion.ts](https://raw.githubusercontent.com/Deriby/Shorts/7c0b3b1ccbbb9bf9697c367475a7dc67ef700f26/src/Motion.ts) para receber o último ajuste na posição do disco. O ZIP desta página já inclui a correção.

## O que mudou

O enquadramento agora fica estável, inclusive nos dez cortes que usavam vibração. O episódio percorre o cinema, a mesa de investigação, o palco, as ruas de Metrópia e o estúdio do Dery. Luzes, documentos, discos, gráficos, molduras e partículas acompanham as falas. A tela de agradecimento do autor fecha a sessão no letreiro da cidade. O tempo reservado a ela mantém cerca de 14 segundos de silêncio depois da despedida.

A edição manual do Filmora foi reconstruída em quatro arquivos de imagem-base. O brilho e as transições podem diferir da prévia do editor. A arte perto de 09:45 usa a miniatura disponível no projeto. Os novos elementos ficam separados em React. A abertura foi renderizada no Remotion e os demais planos usaram as instruções por quadro do mesmo código com desenho acelerado em Skia e processamento nativo. O render local roda integralmente no Remotion, com possíveis diferenças de suavização e compressão.

## Verificações

A timeline cobre os 39.503 quadros sem lacunas entre as 293 sequências. A conferência incluiu a decodificação dos blocos de vídeo, a comparação dos pacotes com o MP4 montado, os tempos de apresentação e a inspeção visual de quadros selecionados. O WAV da narração e dos efeitos coincide byte por byte com o da edição aprovada sem músicas. A comparação em 644 trechos com som não detectou deslocamento após a conversão para AAC. A medição do áudio exportado indicou −16,8 LUFS e pico de −3,2 dBTP.

Os pacotes estão fixados nas respectivas versões do GitHub. As mídias do projeto e o vídeo remontado foram comparados com os originais. O comando de montagem para Linux foi executado na nuvem. A versão Windows inclui a mesma lista de partes e verificação de SHA-256, com teste no Windows pendente.
