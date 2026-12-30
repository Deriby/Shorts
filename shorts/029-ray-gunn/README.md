# Ray Gunn · A nova animação da Netflix

**[Abrir a revisão 2](v2/)** · 10min44s · [Ver uma amostra de 51 segundos](https://raw.githubusercontent.com/Deriby/Shorts/7629bfb3848a6dbf50e0f8e7d988f28f45f6feab/shorts/029-ray-gunn/v2/output/Ray_Gunn_V2_Trechos.mp4)

## Primeira versão

**Massacote Tube · Vídeo longo 029 · 11min30,93s · 16:9 · 30 fps**

[MP4 em 720p](https://raw.githubusercontent.com/Deriby/Shorts/main/shorts/029-ray-gunn/output/Ray_Gunn_720p.mp4) · [Vídeo em Full HD](https://codeload.github.com/Deriby/Shorts/zip/f78fc68ccd103585c77872c9954aac67301f2b7e) · [Projeto Filmora com mídias](https://codeload.github.com/Deriby/Shorts/zip/10d51d89d071cbc592616eb4cdbc9f409a437943) · [Legenda em português](output/Ray_Gunn_pt-BR.srt)

## Como abrir

- **Full HD.** Extraia o ZIP, abra a pasta e execute `Montar_MP4.cmd`. Ele reúne as partes, confere o SHA-256 e salva o MP4 na mesma pasta. O vídeo mantém a qualidade da exportação. Para macOS e Linux, use o comando indicado no arquivo `LEIA_PRIMEIRO.txt`.
- **Filmora.** Extraia o outro ZIP e execute `Abrir_no_Filmora.cmd`. O comando cria a cópia `_Local.wfp` com os caminhos do computador. Salve as alterações com um nome novo. Você também pode abrir o WFP manualmente e apontar para a pasta `midias`.
- **Legenda.** Importe o SRT para ativar as 201 legendas em português. O MP4 inclui os letreiros e as piadas visuais.

## Montagem

O Dery alterna entre o quarto e o céu vermelho. A marcação na mão da Levity acompanha a narração, e o movimento do Olhívio ganhou uma contagem de três passos. A dança tem planos mais longos. O aviso de spoiler vem antes da revelação sobre a Venus. No final, a piada da pistolinha ganhou uma tela de inventário.

Os 307 planos usam tomadas do Dery do acervo do canal, trechos dos dois vídeos enviados, fotos e 48 GIFs distintos do Tenor. Os gestos e a boca do Dery são das tomadas originais. Os recortes da análise e dos bastidores entram sem o áudio dos vídeos. Os letreiros são imagens PNG em faixas separadas, com ajustes de posição, duração e escala. Para trocar o texto de um letreiro, substitua o PNG correspondente.

A narração passou por filtro de graves, equalização, controle de picos e sibilância. A edição encurtou 84 pausas, preservando a velocidade da fala. A voz está em 85 trechos fora de clipes compostos, em PCM de 48 kHz. A mixagem inclui 33 músicas diferentes do banco do canal e 153 entradas de efeitos de Super Mario World. Confira as permissões de uso das músicas e das imagens de terceiros antes de publicar no YouTube.

## Verificação

O teste de enquadramento mediu pelo menos 104 pixels entre o Dery e as janelas nos 55 planos em que aparecem juntos, antes dos efeitos de transição. O MP4 em 1080p tem −16,8 LUFS integrados e pico de −2,9 dBTP. Os dois MP4 passaram por decodificação integral, conferência de 20.728 quadros e comparação de 85 amostras de áudio com a mixagem da edição.

O pacote do Filmora tem 811 clipes em nove faixas e 438 mídias. O teste extraiu os arquivos em outra pasta, executou a religação em PowerShell, conferiu os vínculos e reconstruiu os cortes da narração. O áudio reconstruído coincidiu com a voz da mixagem. O modelo é do Filmora 14.9.3.14445. O aplicativo não estava instalado no ambiente de montagem. O MP4 foi renderizado separadamente e a reprodução das transições e dos movimentos pode variar no Filmora.

[Capítulos para o YouTube](relatorios/capitulos.txt) · [Mapa dos planos](relatorios/montagem.csv) · [Créditos e fontes](relatorios/fontes.txt) · [Validação e integridade](relatorios/validacao.json)
