# Shorts — Dery

Shorts, vídeos longos e memes do Massacote Tube com o Dery, narração própria e estética retrô low poly.

**[Relatório dos projetos 020 a 023](docs/relatorio-020-023.md)** · [Guia para continuar a edição](docs/continuidade-edicao-massacote-tube.md) · [Inventário de arquivos das últimas entregas](docs/arquivos-020-023.csv)

## Vídeos

| Nº | Título | Arquivos |
| --- | --- | --- |
| 001 | **E se você caísse em um BURACO NEGRO?** | [Roteiro, animação e vídeos](shorts/001-buraco-negro/) |
| 002 | **E se a Terra parasse de girar AGORA?** | [Roteiro, animação e vídeos](shorts/002-terra-parasse-de-girar/) |
| 003 | **Teste de formato — Massacote Games (5 segundos)** | [Prévia com voz e quarto gamer PS1](shorts/003-teste-quarto-gamer/) |
| 004 | **O apelido mais quinta série do Crash** | [Short 9:16, master 16:9 e projeto Blender](shorts/004-crash-apelido/) |
| 005 | **Misturaram GTA com POSTAL 2** | [Short 9:16, roteiros e projeto Blender](shorts/005-gta-postal2/) |
| 006 | **Esse jogo destruiu seu criador** | [Short 9:16, voz, roteiros e Blender](shorts/006-mizzurna-falls/) |
| 007 | **O verdadeiro chefe de Driver** | [Short 9:16, voz, gameplay, roteiros e Blender](shorts/007-verdadeiro-chefe-driver/) |
| 008 | **Personagens que a internet estragou** | [12 shorts, longo 16:9 no estilo aprovado e pacote Filmora](shorts/008-personagens-que-a-internet-estragou/) |
| 009 | **Jogos que a internet tentou cancelar** | [Vídeo completo 16:9, Filmora com mídias e shorts](shorts/009-jogos-que-a-internet-tentou-cancelar/) |
| 010 | **Sonic e a harmonização facial** (título provisório) | [Short 2D 9:16, revisão V3 e projeto Filmora com mídias](shorts/010-sonic-memories-beyond/) |
| 011 | **TED virou DESENHO** | [Revisão 3 com as reações do Massacote 2D](shorts/011-ted-virou-desenho/) |
| 012 | **O Novo Garfield** | [Vídeo 16:9 e Filmora com mídias](shorts/012-o-novo-garfield/) |
| 013 | **Bob Esponja no GTA 6** | [Short e versão 16:9](shorts/013-bob-esponja-no-gta-6/) |
| 014 | **GTA 6 tem um desenho animado inteiro!** | [Edição horizontal de Macca and Friends](shorts/014-gta-6-desenho-animado/) |
| 015 | **IAL-vin e os Esquilos** | [Vídeo 16:9](shorts/015-ialvin-e-os-esquilos/) |
| 016 | **Tipo-Irmãs** | [Vídeo longo](shorts/016-tipo-irmas/) |
| 017 | **Enfeitiçadas** | [Vídeo longo e Short](shorts/017-enfeiticadas/) |
| 018 | **A Ilha Esquecida** | [Referência aprovada para vídeos longos](shorts/018-a-ilha-esquecida/) |
| 019 | **A Ilha Esquecida · Short** | [Cenas recompostas em 9:16](shorts/019-a-ilha-esquecida-short/) |
| 020 | **Chapeuzinho no Século XXI** | [WFP de acabamento, edições anteriores e vinheta](shorts/020-chapeuzinho-no-seculo-xxi/) |
| 021 | **O YouTube quer acabar com os animadores?** | [Cadeira corrigida, efeitos do Mario e capa](shorts/021-youtube-animadores/) |
| 022 | **Ela foi CANCELADA! · Goommymuffin** | [Short aprovado, Filmora, capas e relatórios](shorts/022-ela-foi-cancelada/) |
| 023 | **Bob Esponja nos anos 60** | [Short aprovado, Filmora, capa V4 e relatórios](shorts/023-bob-esponja-anos-60/) |
| 024 | **O lado PROIBIDO dos ANIMADORES da internet!** | [Vídeo longo, Filmora, capítulos e fontes](shorts/024-lado-proibido-dos-animadores/) |
| 025 | **Ankha e Camel by Camel** | [Short 9:16, MP4, projeto Filmora e fontes](shorts/025-ankha-camel-by-camel/) |
| 026 | **Derpixon** | [Short sem trilha, MP4, Filmora e fontes](shorts/026-derpixon/) |
| 027 | **Shrek 5** | [Short sem trilha, MP4, Filmora e fontes](shorts/027-shrek-5/) |
| 028 | **As animações de IA estão ficando ASSUSTADORAS!** | [Short sem trilha, MP4, Filmora e fontes](shorts/028-animacoes-de-ia/) |
| 029 | **Ray Gunn · A nova animação da Netflix** | [Revisão 2 com vídeo, Filmora, legenda e capítulos](shorts/029-ray-gunn/v2/) · [Versão inicial](shorts/029-ray-gunn/) |

## Memes e projetos especiais

- [Sonic antigo](shitposts/001-sonic-antigo/)
- [Trilhas da infância · parte 1](shitposts/002-trilhas-da-infancia-parte-1/)
- [Traumas da infância · revisão PS1](shitposts/003-traumas-da-infancia/revisao-ps1/)

## Organização

- `shorts/NNN-assunto/`: uma pasta por produção ou conjunto de edições.
- `assets/personagens/dery/`: modelo original e texturas reutilizáveis do personagem.
- [`assets/biblioteca_psx/`](assets/biblioteca_psx/): fonte e registro do banco PSX enviado pelo usuário, com 26 conjuntos para reaproveitar nas animações. Os originais são um cache local obtido pelo Drive.
- Consulte a página de cada produção para identificar o vídeo e o pacote de edição correspondentes.
- Quadros intermediários, backups e ZIPs brutos ficam fora do Git. Pacotes de entrega solicitados pelo usuário podem ser versionados com Git LFS.

Parte dos arquivos grandes usa **Git LFS**. Os MP4s e ZIPs de 022 e 023 estão no Git comum. Para baixar também o conteúdo LFS após clonar, rode os comandos abaixo.

```bash
git lfs install
git lfs pull
```
