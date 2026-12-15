# Massacote Tube · atualizações dos projetos 020 a 023

[Índice do canal](../README.md) · [Guia para continuar a edição](continuidade-edicao-massacote-tube.md) · [Inventário e hashes](arquivos-020-023.csv)

## Qual versão abrir

| Projeto | Versão de trabalho | O que ficou registrado |
| --- | --- | --- |
| [023 · Bob Esponja nos anos 60](../shorts/023-bob-esponja-anos-60/) | MP4 aprovado, Filmora e [capa V4](../shorts/023-bob-esponja-anos-60/output/Bob_Esponja_Anos_60_Thumb_V4_1080x1920.jpg) | Na V4, Bob reage ao colar do Patrick. A avaliação da nova capa está em aberto. |
| [022 · Ela foi CANCELADA!](../shorts/022-ela-foi-cancelada/) | MP4 aprovado e Filmora | O ritmo do vídeo virou referência para o 023. Os testes de enquadramento da capa estão arquivados separadamente. |
| [021 · YouTube e animadores](../shorts/021-youtube-animadores/) | `Cadeira_Corrigida_Mario` | Reúne a correção do Dery sentado e a revisão de som. A página identifica a miniatura aprovada. |
| [020 · Chapeuzinho no Século XXI](../shorts/020-chapeuzinho-no-seculo-xxi/) | WFP `Acabamento` para editar | O WFP mais recente inclui ajustes em 52 planos e 44 pausas. O MP4 `Revisado` é anterior a esse acabamento. |

## Como comparar os Shorts aprovados

| Medida | [022 · montagem](../shorts/022-ela-foi-cancelada/relatorios/montagem.md) | [023 · montagem](../shorts/023-bob-esponja-anos-60/relatorios/montagem.md) |
| --- | ---: | ---: |
| Duração | 59,25 s | 59,95 s |
| Quadros | 3.555 | 3.597 |
| Planos de base | 26 | 30 |
| Clipes em 11 faixas | 105 | 127 |
| Mídias no ZIP | 96 | 118 |
| Sobreposições animadas | 33 | 40 |
| Quadros-chave dessas sobreposições | 206 | 243 |
| Transições nativas | 10 | 15 |
| Efeitos sonoros do Mario | 35 | 46 |
| Cortes internos de voz | 9 | 9 |
| Pausas retiradas entre frases | 7,90 s | 8,85 s |
| Volume integrado | −15,5 LUFS | −15,5 LUFS |
| Pico verdadeiro | −2,8 dBTP | −2,5 dBTP |
| Desvio máximo de áudio nas janelas testadas | 0 amostras | 0 amostras |
| Dados por corte | [Validação 022](../shorts/022-ela-foi-cancelada/relatorios/validacao.json) | [Validação 023](../shorts/023-bob-esponja-anos-60/relatorios/validacao.json) |

Os dois vídeos usam H.264 vertical, 1080 × 1920, 60 fps e AAC estéreo a 48 kHz. As contagens descrevem essas montagens. O ritmo de uma nova edição depende das frases, das pausas e da ação em cena.

## O que foi verificado

- **Vídeo.** O FFmpeg decodificou os dois MP4s completos. A contagem de quadros e a duração bateram com a linha do tempo. A análise não detectou tela preta contínua de 45 ms ou mais.
- **Voz.** A concatenação dos dez trechos de cada WFP reproduziu a respectiva narração tratada e cortada, amostra por amostra. A soma dos WAVs do projeto diferiu da mixagem anterior à compressão em no máximo duas unidades de PCM de 16 bits.
- **Sincronismo do áudio.** Em cada corte da voz, a correlação entre o canal esquerdo do AAC decodificado e a soma das faixas foi calculada de meio segundo antes até um segundo depois. Nos 18 pontos o pico ocorreu sem deslocamento. Este teste mede o áudio exportado. A correspondência entre ação e fala pode ser revista nos mapas de montagem.
- **Filmora.** Os dois ZIPs passaram na verificação de integridade. O religador foi executado em modo de verificação em uma pasta com espaços e acentos. Foram conferidos caminhos, identificadores, hashes das mídias, faixas, duração, continuidade da voz e da base, transições e movimentos. A abertura e a exportação dentro do Filmora para Windows não foram testadas. O MP4 de cada Short foi renderizado separadamente.
- **Capa 023.** A V4 redesenha a dupla e mantém o título. O projeto preserva as quatro artes. A [atualização da capa](https://github.com/Deriby/Shorts/commit/0ee8486d1dff9481f6d68a8a69627176a1f912df) inclui os dois arquivos da imagem e o código, posteriores ao inventário abaixo. A referência principal de tipografia e composição continua sendo o Sonic enviado pelo Deriby.

## Alcance do inventário

O [CSV](arquivos-020-023.csv) lista os 35 arquivos de entrega e de arte existentes nos projetos 020 a 023 no [registro de origem](https://github.com/Deriby/Shorts/tree/67bb4eef2bf7ef704b9a5fea49a8e2b7c58bde00). Os hashes dos objetos Git foram calculados sobre os arquivos. Nos 13 itens Git LFS dos projetos 020 e 021, o tamanho e o identificador SHA-256 foram conferidos contra os cabeçalhos de download. Essa conferência não equivale a uma reprodução completa desses vídeos antigos.

Os relatórios preservam as decisões e os dados necessários para localizar cada corte. Os arquivos brutos do Drive, credenciais, diretórios temporários e cópias redundantes dos pacotes foram mantidos fora desta publicação.
