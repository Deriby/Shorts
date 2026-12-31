import {
  make,
  U,
  G,
  A,
  R,
  L,
  V,
  S,
  F,
  P,
  T,
  times,
  rnd,
  box,
  dot,
  path,
  group,
  txt,
  pic,
  bolt,
  jewel,
  hatch,
  bulb,
  stamp,
} from './atelier.mjs';
const inky = '#170f23',
  jade = '#035264',
  sand = '#ffe6ac';
export const tags = {
  director: ['DIREÇÃO', 'BRAD BIRD'],
  timer: ['PRODUÇÃO', '30 ANOS'],
  artista: ['ESTÚDIO', 'ANIMAÇÃO'],
  old: ['ARQUIVO', 'ANOS 90'],
  norm: ['O PLANO', 'MUSICAIS'],
  idea: ['A PROPOSTA', 'NOIR'],
  alien: ['TESTEMUNHA', 'ALIENÍGENA'],
  fund: ['NETFLIX', 'FINANCIAMENTO'],
  crew: ['SKYDANCE', 'PRODUÇÃO'],
  proposal: ['PIXAR', 'NÃO MOSTROU'],
  good: ['PRODUÇÃO', 'APROVADA'],
  det: ['DETETIVE', 'PARTICULAR'],
  year: ['VISÃO DE FUTURO', '1939'],
  eyes: ['PARCEIRO', 'OLHÍVIO'],
  spies: ['CONCORRÊNCIA', 'ROBÔS'],
  snap: ['OLHÍVIO', 'FOTOGRAFIA'],
  buddy: ['OLHÍVIO', '3 PASSOS'],
  ray: ['INVESTIGADOR', 'RAY GUNN'],
  first: ['CLIENTE', 'ARNOLD DOM'],
  ven: ['CANTORA', 'VENUS NOVA'],
  lev: ['SÓSIA', 'LEVITY LOVE'],
  place: ['PRIMEIRA PISTA', 'O HOTEL'],
  double: ['A FOTO', 'QUEM É ELA?'],
  bar: ['EMPRESÁRIO', 'BARRY'],
  jazzclub: ['METRÓPIA', 'LUGAR NENHUM'],
  zero: ['NA PISTA', 'GRAVIDADE ZERO'],
  kimb: ['COMPOSIÇÃO', 'KIMBRA'],
  private: ['DIVÓRCIO', 'DINHEIRO'],
  accuse: ['A ARMAÇÃO', 'ARNOLD'],
  track: ['VENUS NOVA', 'INNOCENT'],
  secret: ['PISTA', 'INALADOR'],
  signal: ['A TESTEMUNHA', 'O ANÚNCIO'],
  thief: ['O MANDANTE', 'BARRY'],
  copy: ['PROJETO', 'CÓPIA DIGITAL'],
  levvoice: ['LEVITY', 'SER OUVIDA'],
  venvoice: ['VENUS', 'TER PRIVACIDADE'],
  mafia: ['METRÓPIA', 'MÁFIA ALIENÍGENA'],
  fake: ['IMPOSTORA', 'SÓSIA'],
  fake2: ['SUBSTITUTA', 'MÁQUINA'],
  file: ['CASO', 'ENCERRADO'],
  firsthus: ['BARRY', '1º MARIDO'],
  fourth: ['ARNOLD', '4º MARIDO'],
  vox: ['CÓPIA', 'ATÉ A VOZ'],
  raygun: ['INVENTÁRIO', 'RAIO'],
  sign: ['MASSACOTE', 'TUBE'],
  voice: ['NA VERSÃO ORIGINAL', 'VOZ'],
  memo: ['PROJETO', 'RAY GUNN'],
};
for (let [id, [a, b]] of Object.entries(tags)) {
  const k = ['copy', 'vox', 'spies', 'signal', 'levvoice', 'fake2'].includes(id),
    c = k ? L : G;
  const base =
    path('M6 27H55L74 9H610L632 28H653V192H637L620 211H45L27 193H6Z', '#100e208a') +
    path(
      'M3 17H37L58 3H604L624 16H652V179H630L610 197H46L26 179H3Z',
      k ? '@ink' : '@wine',
      k ? '@neon' : '@metal',
      5,
    );
  make(
    'tag-' + id,
    660,
    216,
    base +
      box(20, 27, 613, 144, 'none', 1, c, 1.6) +
      box(110, 11, 430, 54, k ? L : G) +
      jewel(58, 99, 0.45, c) +
      jewel(596, 99, 0.45, c) +
      txt(326, 48, Math.min(33, 590 / a.length), a, inky, S, 2) +
      txt(326, 151, Math.min(90, 854 / b.length), b, V, T, 2) +
      hatch(620, 178, 160, V, 0.095),
  );
}
const notes = {
  albums: 'VENUS RISING',
  cancel: 'POLÊMICA',
  motive: 'MOTIVO?',
  notthat: 'SEM TATUAGEM',
  high: 'SUCESSO!',
  thanks: 'VALEU!',
  two: '2 OSCARS',
  sus: 'SUSPEITA?',
  fake: 'NÃO GRAVOU!',
  off: 'FIM DO CANAL?',
  who: 'QUEM CANTOU?',
  comment: 'E VOCÊ?',
  repeat: 'DE NOVO?',
  clash: 'TRAIÇÃO?',
  clue: 'UMA PISTA!',
  why: 'POR QUÊ?',
  trip: 'TRIPÉ!',
  us: 'TRABALHO',
  expose: 'UMA REVELAÇÃO',
  case: 'O CASO',
  same: 'MESMA COISA!',
  hands: 'À MÃO',
  test: '2D',
  think: 'HUM...',
  stamp: 'DESDE 1939?',
  doubt: 'SERÁ?',
  dance: 'SEM PESO',
  mystery: 'UM SEGREDO',
  more: 'ANOS DEPOIS',
  deal: 'ACORDO',
  here: 'AQUI!',
  escape: 'FUGIU!',
  money: 'LUCRO?',
  note: 'INTERVALO',
  now: 'HOJE',
  oh: 'EITA!',
  pill: 'RESSACA?',
  candy: 'CHICLETE',
  credit: 'PRA QUEM?',
  last: 'À ESCOLHA DELA',
  vis: 'SEM FAMA',
  vis2: 'MEU TRABALHO',
  one: '1',
  second: '2',
  third: '3',
};
for (const [key, t] of Object.entries(notes)) {
  const c = key === 'test' ? '#7af3ef' : '#ffd364';
  make(
    'note-' + key,
    570,
    170,
    path('M12 27L567 9 540 74 561 142 5 168 29 105Z', '#140d2990') +
      path('M1 17L565 4 541 68 555 131 0 154 19 93Z', c) +
      path('M31 140L517 120 430 131 115 146Z', R) +
      hatch(525, 125, 230, '#7c3711', 0.11) +
      group(txt(277, 110, Math.min(93, 690 / t.length), t, U, P), 'rotate(-2 285 86)'),
  );
}
for (const [key, v] of Object.entries({
  no: 'NEGADO',
  yes: 'APROVADO',
  done: 'ARQUIVADO',
  stolen: 'CHANTAGEM',
  studio: 'DO ESTÚDIO',
  sus: 'SUSPEITA',
  false: 'FALSO',
  alert: 'SPOILER',
  live: 'AO VIVO',
  ended: 'FIM?',
  taken: 'GRAVADO',
  lost: 'SUMIU',
  deal: 'ASSINADO',
  nope: 'NÃO',
  innocent: 'INOCENTE',
  guilty: 'CULPADA?',
  reveal: 'IDENTIFICADO',
  urgent: 'URGENTE',
  paid: 'PAGO',
  stock: 'VENDEU!',
  isreal: 'ORIGINAL',
  isfake: 'CÓPIA',
  fin: 'ENCERRADO',
})) {
  make(
    'seal-' + key,
    580,
    170,
    stamp(580, 170, v, ['yes', 'deal', 'innocent', 'stock'].includes(key) ? '#047873' : '#bc2035'),
  );
}
make(
  'arrow',
  390,
  277,
  path('M24 262 Q81 72 255 84L236 15 379 114 251 215 263 146 Q120 118 24 262Z', U, V, 17) +
    path('M24 262 Q81 72 255 84L236 15 379 114 251 215 263 146 Q120 118 24 262Z', '@red', inky, 10) +
    path('M61 200 Q112 84 255 94L277 134 Q136 112 61 200', '#ff5c4c'),
);
make(
  'redline',
  1024,
  16,
  box(0, 4, 1024, 10, '#3c0929', 0.68) + box(0, 1, 1024, 8, '#b62031') + box(0, 1, 1024, 2, '#ff8e6a'),
);
make(
  'scan',
  1280,
  104,
  box(0, 0, 1280, 104, '@soft', 0.45) + box(0, 48, 1280, 6, '#7effed') + box(0, 52, 1280, 2, V),
);
make('flash', 128, 72, box(0, 0, 128, 72, '#ffefcb'));
make('shade', 256, 144, box(0, 0, 256, 144, '#0d0c20'));
make('fade', 260, 144, box(0, 0, 260, 144, '@strip'));
make(
  'heart',
  182,
  159,
  path('M91 152C-19 89 -13 22 34 9Q69 0 91 34Q116 -2 146 12C195 32 195 83 91 152Z', '@red', U, 10) +
    path('M19 51Q29 17 57 27', 'none', V, 7),
);
make('tick', 138, 143, path('M10 74L57 131 127 11 54 82 27 56Z', L, U, 8));
make(
  'question',
  155,
  218,
  txt(73, 192, 195, '?', U, T, 0, 'middle', 'stroke="#fff5df" stroke-width="22" paint-order="stroke"') +
    txt(
      68,
      178,
      195,
      '?',
      '#ffcb45',
      T,
      0,
      'middle',
      'stroke="#110d21" stroke-width="10" paint-order="stroke"',
    ),
);
make(
  'lens',
  512,
  514,
  dot(181, 181, 171, '#a9f6ff20', U, 12) +
    dot(181, 181, 157, 'none', '@metal', 22) +
    dot(181, 181, 142, 'none', '#181728', 9) +
    path('M73 129Q112 60 177 65', 'none', '#fff7d6', 12) +
    path('M304 304l160 160', 'none', U, 78) +
    path('M305 305l158 158', 'none', '@metal', 58) +
    path('M342 342l93 93', 'none', '#4b1d35', 61),
);
make(
  'focus',
  1700,
  930,
  times(4, (i) =>
    group(
      path('M0 116V0H160', 'none', U, 13) + path('M0 116V0H160', 'none', G, 7),
      'translate(' +
        (i % 2 ? 1682 : 16) +
        ' ' +
        (i >= 2 ? 912 : 17) +
        ') scale(' +
        (i % 2 ? -1 : 1) +
        ' ' +
        (i >= 2 ? -1 : 1) +
        ')',
    ),
  ) +
    dot(76, 62, 17, R, U, 4) +
    txt(119, 80, 48, 'REC', V, S, 2, 'start', 'stroke="#181426" stroke-width="6" paint-order="stroke"'),
);
make(
  'focusCenter',
  310,
  310,
  dot(155, 155, 115, 'none', '#fff8d291', 3) +
    times(4, (i) => group(path('M155 16V73', 'none', '#fff8d2', 5), 'rotate(' + i * 90 + ' 155 155)')),
);
make(
  'film',
  1440,
  204,
  box(0, 0, 1440, 204, '#161122') +
    times(2, (k) => times(36, (i) => box(i * 40 + 5, 9 + k * 168, 26, 17, G, 1, 'none', 0, 3))) +
    times(8, (i) => box(i * 180 + 3, 33, 172, 138, '#50404a', 0.85, '#ce9869', 2)),
);
make(
  'sheet',
  916,
  623,
  box(17, 22, 895, 597, '#150c248c') +
    box(2, 0, 894, 595, '#fff9e4') +
    times(16, (i) => path('M13 ' + (i * 36 + 38) + 'H888', 'none', '#53859637', 1.5)) +
    path('M92 2V590', 'none', '#dc444850', 2) +
    times(3, (i) => box(228 + 211 * i, 22, 36, 12, '#5c4437', 1, 'none', 0, 6)),
);
make(
  'pencil',
  531,
  100,
  path('M6 55L93 15H505Q525 15 525 39V68Q525 85 506 85H96Z', '#ffa822', U, 7) +
    path('M8 55L95 18 84 43 101 59 93 82Z', '#ffdc97') +
    path('M8 55L48 39 43 67Z', U) +
    box(97, 23, 319, 19, '#ffec85') +
    box(91, 60, 333, 19, '#c93f2e') +
    box(452, 18, 70, 62, '#e55360', 1, U, 5, 11) +
    box(411, 12, 53, 78, '@metal', 1, U, 5, 5),
);
make(
  'clock',
  465,
  465,
  dot(232, 232, 226, U, '@metal', 9) +
    dot(232, 232, 199, '@vellum', '#4a2828', 12) +
    times(60, (i) =>
      group(path('M232 45v' + (i % 5 ? 13 : 28), 'none', U, i % 5 ? 3 : 10), 'rotate(' + i * 6 + ' 232 232)'),
    ) +
    times(12, (i) =>
      txt(
        232 + 129 * Math.sin((i * Math.PI) / 6),
        246 - 129 * Math.cos((i * Math.PI) / 6),
        38,
        '' + (i || 12),
        U,
        T,
      ),
    ),
);
make('hand', 312, 312, path('M155 7L167 147H145Z', R, U, 5) + dot(156, 156, 16, '@metal', U, 5));
make(
  'calendar',
  575,
  529,
  box(12, 33, 559, 490, U, 1, U, 6, 28) +
    box(4, 17, 550, 483, '@vellum', 1, U, 9, 22) +
    box(10, 31, 537, 107, '@red') +
    txt(277, 108, 56, 'ANOS', V, S, 12) +
    txt(276, 439, 302, '90', U, T) +
    times(4, (i) => box(75 + 127 * i, 1, 22, 53, '@metal', 1, U, 5, 10)),
);
make('line', 820, 36, path('M5 18Q240 6 692 12L815 19 731 19 178 31 321 21Z', R));
make(
  'oscar',
  180,
  535,
  dot(105, 260, 110, '@shine') +
    path('M9 521H170L150 457H31Z', U, '@metal', 8) +
    box(29, 472, 115, 29, '@metal') +
    dot(88, 43, 34, '@metal', U, 5) +
    path(
      'M64 68Q8 63 16 116L48 195 53 292 77 422H48L42 459H145L126 422H106L129 267 127 207 157 112Q169 71 111 68Z',
      '@metal',
      U,
      6,
    ) +
    path('M36 121L118 169 129 115 53 170 86 205V395', 'none', '#81301d', 6),
);
make(
  'shuttle',
  520,
  346,
  dot(258, 164, 147, '#66d6d9', U, 15) +
    dot(220, 126, 58, '#b6ffff') +
    path('M5 201Q263 115 510 202L468 269Q300 341 70 277Z', '@metal', U, 11) +
    times(6, (i) => dot(89 + i * 68, 232 - 9 * Math.sin((i / 5) * Math.PI), 17, L, U, 5)),
);
make(
  'coin',
  210,
  210,
  dot(106, 112, 96, '#ad522a', U, 6) +
    dot(104, 101, 95, '@metal', '#633018', 5) +
    dot(104, 101, 75, 'none', '#aa5429', 6) +
    txt(104, 147, 108, '$', '#7b371d', T),
);
make(
  'ticket',
  711,
  236,
  path('M10 6H690V67Q638 113 690 159V222H10V166Q65 120 10 70Z', '@vellum', U, 6) +
    box(66, 24, 550, 178, 'none', 1, '#a12030', 4) +
    txt(335, 86, 35, 'ESTÚDIO  •  SESSÃO', U, S, 4) +
    txt(336, 177, 78, 'ANIMAÇÃO', U, F) +
    times(22, (i) => box(557 + 2 * i, 42, 1 + (i % 4), 135, U)),
);
make(
  'drawer',
  1196,
  301,
  box(0, 0, 1194, 300, '@ink', 1, U, 8, 13) +
    box(24, 18, 1145, 261, 'none', 1, '@metal', 3, 5) +
    box(260, 62, 680, 168, '@metal', 1, U, 5, 10) +
    box(282, 78, 636, 136, '@vellum') +
    txt(598, 172, 75, 'RAY GUNN', U, T, 9) +
    bolt(141, 154) +
    bolt(1054, 154),
);
make(
  'tripod',
  364,
  382,
  path('M39 370L172 57 331 370M172 57L172 348', 'none', U, 24) +
    path('M39 365L172 57 331 365M172 57L172 343', 'none', '@metal', 11) +
    box(20, 8, 302, 108, '@ink', 1, '@metal', 9, 19) +
    dot(172, 60, 52, U, A, 7) +
    dot(172, 60, 34, '@blue'),
);
make(
  'step',
  136,
  248,
  path('M25 137C-14 74 22 9 84 6Q145 5 119 113L98 161 38 147Z', G, U, 8) +
    path('M37 166L99 181Q99 253 37 233Q14 216 37 166Z', A, U, 8),
);
make(
  'mic',
  260,
  518,
  box(15, 123, 230, 212, '@metal', 1, U, 7, 78) +
    box(95, 288, 69, 182, '@metal', 1, U, 7) +
    box(13, 454, 232, 46, '@metal', 1, U, 7, 19) +
    box(44, 6, 172, 284, '@metal', 1, U, 8, 79) +
    times(7, (i) => box(69, 54 + 30 * i, 121, 14, U, 1, 'none', 0, 5)) +
    box(116, 11, 25, 274, '@metal'),
);
