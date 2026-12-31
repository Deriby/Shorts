# Ray Gunn · Metrópia

Piloto de 45 segundos em 1920 × 1080 a 60 fps. O quarto do Dery, o palco da Venus e a mesa de investigação ligam as cenas da abertura. A V3 termina no letreiro do filme. O restante aguarda aprovação.

- [Vídeo MP4](Ray_Gunn_V3_45s.mp4)
- [Projeto Remotion e mídias dos 45 segundos](Metropia_Remotion_V3.zip)
- [Verificação do vídeo e do áudio](conferencia.json)

## Comparar as montagens

Extraia o ZIP. Na pasta de `package.json`, execute `npm ci` e depois `npm start` com Node.js 22 ou 24. No Remotion Studio, alterne entre **Antes** e **Metropia** no mesmo quadro. O guia dentro do ZIP traz a lista de componentes, os pontos de sincronização e os comandos para exportar.

Os 23 cortes usam a montagem do autor como base. O brilho e os tremores manuais foram recriados fora do Filmora e incorporados à imagem de base. Esses efeitos podem variar em relação à prévia nativa. As camadas novas são editáveis em React. A narração e os efeitos sonoros permanecem na mesma faixa, sem música.

## Conferência

Foram verificados os tempos dos 2.700 quadros e examinados fotogramas do MP4 final, incluindo as mudanças de cenário. O WAV coincide amostra por amostra com os primeiros 45 segundos da faixa aprovada. A comparação em 45 pontos do áudio exportado em AAC não detectou deslocamento. A instalação e a renderização de teste foram conferidas a partir do ZIP extraído.
