# Ray Gunn V3 · Trilha da edição do autor

A edição aprovada tem **17 MP3 externos** em quatro faixas do Filmora. A nova cópia do projeto conserva os 18 trechos, incluindo a sobreposição no encerramento, com os cortes, os pontos de entrada, os volumes e os fades da edição original.

- [Pacote leve para quem já baixou a V3](Ray_Gunn_V3_Trilha_Filmora.zip)
- [Filmora com todas as partes do vídeo-base](https://codeload.github.com/Deriby/Shorts/zip/bbd22d82f214c4ef358f458c4b82a770a0c1cc2f)
- [Apenas o arquivo WFP](https://raw.githubusercontent.com/Deriby/Shorts/bbd22d82f214c4ef358f458c4b82a770a0c1cc2f/Ray_Gunn_V3_Trilha_Filmora.wfp)
- [Projeto Remotion com as 18 entradas de música](https://codeload.github.com/Deriby/Shorts/zip/27e50d8ba64f90aa4669698785ced2bfb2364809)
- [Conferência](conferencia.json)

## No computador que tem as músicas

Extraia o ZIP. Se você já tem o MP4 da V3, arraste-o sobre **Abrir_no_Filmora.cmd**. No ZIP grande, dê dois cliques no mesmo comando para montar a imagem automaticamente. A cópia local abre a V3 e as quatro faixas de música. Se preferir abrir o WFP diretamente, localize o MP4 da V3 quando o Filmora pedir. A imagem, a narração e os efeitos da V3 estão juntos. A montagem original continua guardada separadamente.

Para gerar outro MP4, use **Gerar_MP4_com_Musicas.cmd** do mesmo jeito. Essa versão copia a imagem e faz a mixagem com FFmpeg. Os fades, a limitação de picos e a decodificação podem soar diferentes da exportação no Filmora. Se for necessário, o comando oferece baixar uma cópia temporária verificada do FFmpeg para Windows x64.

A pasta de músicas que o autor usou no Filmora precisa continuar disponível. Se os arquivos mudaram de lugar, copie os MP3 com seus nomes originais para a pasta `midias` ao lado dos comandos. O projeto-fonte do Remotion também usa esse método, com as músicas em `midias` ao lado de `package.json`. Na pasta do código, use `npm ci` e `npm start`.

## Verificação

A comparação da timeline confirmou igualdade dos 18 clipes nativos de música com os do projeto enviado. A montagem de teste em PowerShell no Linux usou MP3 silenciosos e preservou os 39.503 quadros, com vídeo H.264 idêntico. A cópia local foi verificada com os vínculos preenchidos e foi testado o aviso para arquivos ausentes. O projeto Remotion passou na verificação de tipos e em uma exportação curta de teste. A conferência no Filmora para Windows e a escuta da mixagem com os arquivos originais permanecem pendentes. O MP4-base dos pacotes contém a voz e os efeitos. Os MP3 ficam no computador do autor.
