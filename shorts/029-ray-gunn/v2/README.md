# Ray Gunn · Revisão 2

**Massacote Tube · Vídeo longo 029 · 10min44s · 16:9 · 60 e 30 fps**

## Full HD a 60 fps sem música

**[Baixar o vídeo em ZIP](https://codeload.github.com/Deriby/Shorts/zip/082c341ae548a81bd0c0afea16b52ca30bc64989)** · [Conferir os testes](relatorios/validacao_60fps_sem_musica.json)

No Windows, extraia o ZIP inteiro e execute `Montar_MP4.cmd`. O arquivo `Ray_Gunn_Full_HD_60fps_Sem_Musica.mp4` aparece na mesma pasta. No macOS e no Linux, use o comando em `LEIA_PRIMEIRO.txt`.

O MP4 tem 38.648 quadros em 1920 × 1080 a 60 fps constantes. Os movimentos de câmera, as janelas, os letreiros e as transições foram recalculados a 60 fps. Os clipes de origem preservam o movimento da montagem a 30 fps. A narração e os 238 efeitos do Mario usam o mesmo áudio da versão sem trilha a 48 kHz. Os cortes e os tempos de legenda permanecem iguais.

## Versões a 30 fps

[Assistir aos três trechos revisados, com spoilers](https://raw.githubusercontent.com/Deriby/Shorts/7629bfb3848a6dbf50e0f8e7d988f28f45f6feab/shorts/029-ray-gunn/v2/output/Ray_Gunn_V2_Trechos.mp4) · [MP4 em 720p](https://raw.githubusercontent.com/Deriby/Shorts/7629bfb3848a6dbf50e0f8e7d988f28f45f6feab/shorts/029-ray-gunn/v2/output/Ray_Gunn_V2_720p.mp4) · [Full HD em ZIP](https://codeload.github.com/Deriby/Shorts/zip/60c21cf7d4c5f874d76665f6f297f35949ac926b) · [Projeto Filmora com mídias](https://codeload.github.com/Deriby/Shorts/zip/1b87f47dd567c1bb61974f139e65e85f98c6a4ae) · [Legenda em português](https://raw.githubusercontent.com/Deriby/Shorts/7629bfb3848a6dbf50e0f8e7d988f28f45f6feab/shorts/029-ray-gunn/v2/output/Ray_Gunn_pt-BR.srt)

### Sem música a 30 fps

[MP4 Full HD compacto](output/Ray_Gunn_V2_1080p_Sem_Musica_Leve.mp4) · [Full HD com a imagem original em ZIP](https://codeload.github.com/Deriby/Shorts/zip/49014969d013ffda1d6537665a21c42d5f66fbd8) · [Verificação dos arquivos](relatorios/validacao_sem_musica.json)

Os dois vídeos mantêm a narração revisada e as 238 entradas de efeitos do Mario. As 33 músicas foram retiradas. A duração, os capítulos e a legenda permanecem iguais aos da revisão 2. Para editar ou publicar, prefira o ZIP. No Windows, extraia tudo e execute `Montar_MP4.cmd`. O MP4 compacto usa o mesmo áudio e tem a imagem mais comprimida.

## O que conferir

| No vídeo | Mudança |
| --- | --- |
| 02:47 | O Dery faz a piada do tripé sem os riscos amarelos. Os números ficam no canto da janela enquanto o Olhívio anda. |
| 06:17 | A montagem contrapõe o desejo da Venus de passar despercebida à vontade da Levity de ter o próprio nome reconhecido. |
| 07:32 | A explicação da pista volta à cena da garrafada e mostra a propaganda no momento em que a narração fala do remédio. |

A edição ficou 46,8 segundos mais curta. A narração manteve a velocidade original e passou de 35 para 19 menções a Venus. O novo corte muda a seleção de imagem de 41 planos. Os riscos saíram das sete cenas. Os efeitos de Super Mario World passaram de 153 para 238 entradas, com 46 sons distintos do acervo do canal.

## Como abrir

- **Vídeo Full HD** — Extraia o ZIP inteiro e execute `Montar_MP4.cmd` no Windows. Ele reúne as partes na mesma pasta e confere a integridade do MP4. O arquivo `LEIA_PRIMEIRO.txt` inclui o comando para macOS e Linux.
- **Filmora** — Extraia o ZIP e execute `Abrir_no_Filmora.cmd`. Abra o arquivo `_Local.wfp` e salve com outro nome antes de editar. Você também pode abrir o WFP original e indicar a pasta `midias` manualmente. A narração fica na faixa Dery, fora de clipes compostos. Exporte a 48 kHz.
- **Legenda** — O SRT é opcional. Os letreiros cômicos já aparecem no vídeo.

## Verificação

O MP4 original com música a 30 fps tem 19.324 quadros, −16,8 LUFS integrados e pico de −2,7 dBTP. A checagem das duas versões comparou o áudio em 84 trechos com a mixagem e 24 quadros por versão com a montagem. O teste de enquadramento estimou pelo menos 104 pixels de espaço entre janela e Dery nos 52 planos em que aparecem juntos, antes das transições. Os movimentos de boca vêm dos takes do acervo.

O projeto contém 865 clipes e 469 mídias. O teste em PowerShell religou as mídias em uma segunda pasta. O áudio reconstruído pelos cortes da voz foi idêntico ao WAV editado. A exportação do MP4 foi feita fora do Filmora. A abertura no aplicativo não foi testada e podem ocorrer pequenas diferenças nas transições e na mixagem.

[Capítulos](relatorios/capitulos.txt) · [Mapa de montagem](relatorios/montagem.csv) · [Fontes e créditos](relatorios/fontes.txt) · [Testes e integridade](relatorios/validacao.json) · [Versão anterior](../)
