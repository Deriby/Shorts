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
make(
  'sleeve',
  660,
  660,
  box(0, 0, 660, 660, '#210d28') +
    pic('Venus.jpg', 8, 8, 644, 644) +
    box(3, 466, 652, 190, '@wine') +
    box(16, 16, 628, 628, 'none', 1, '@metal', 6) +
    box(24, 24, 612, 612, 'none', 1, A, 1) +
    txt(330, 551, 83, 'Venus Nova', G, F, -1) +
    txt(330, 612, 32, 'VENUS RISING', V, S, 8) +
    times(2, (i) => jewel(77 + 504 * i, 584, 0.46, G)) +
    hatch(610, 460, 180, V, 0.11),
);
for (const id of ['lp', 'gold']) {
  const gold = id === 'gold';
  make(
    id,
    720,
    720,
    dot(360, 365, 354, '#090820') +
      dot(360, 357, 349, gold ? '@metal' : '#130f21', U, 7) +
      times(64, (i) => dot(360, 357, 119 + i * 3.5, 'none', i % 7 === 4 ? '#ffe5b64a' : '#ffffff15', 1.9)) +
      times(2, (j) =>
        group(
          path('M360 357L50 213Q79 149 121 115Z', '#ffeecd32') +
            path('M360 357L143 93Q174 67 210 52Z', '#fcc19822'),
          'rotate(' + j * 180 + ' 360 357)',
        ),
      ) +
      dot(360, 357, 113, '@wine', '@metal', 5) +
      dot(360, 357, 93, 'none', G, 2) +
      txt(360, 324, 32, 'VENUS', V, T, 3) +
      txt(360, 412, 18, 'RISING', G, S, 3) +
      dot(360, 357, 13, U, G, 5),
  );
}
make(
  'needle',
  195,
  594,
  path('M110 56V402L30 528', 'none', U, 34) +
    path('M110 56V402L30 528', 'none', '@metal', 20) +
    dot(110, 84, 74, '@ink', '@metal', 9) +
    dot(110, 84, 29, '@metal', U, 4) +
    path('M6 549L61 463 118 501 64 585Z', '@wine', '@metal', 6),
);
make(
  'air',
  559,
  155,
  box(9, 11, 543, 138, U, 1, U, 4, 24) +
    box(4, 5, 542, 131, '@wine', 1, '@metal', 5, 20) +
    dot(65, 73, 46, '@ruby') +
    dot(65, 72, 19, '#ff505d') +
    txt(315, 103, 78, 'NO AR', V, T, 13),
);
make(
  'pause',
  520,
  255,
  box(8, 8, 498, 229, '@ink', 1, '@metal', 7, 13) +
    box(27, 23, 459, 197, 'none', 1, G, 3, 4) +
    txt(258, 89, 37, 'M E T R Ó P I A', L, S) +
    txt(258, 181, 74, 'INTERVALO', G, T, 2) +
    times(2, (i) => bolt(52 + i * 411, 120)),
);
make(
  'marq',
  760,
  314,
  path('M15 33H86L149 10H607L675 33H746L700 275L380 309L59 270Z', '@ink', '@metal', 7) +
    times(2, (j) => times(13, (i) => bulb(89 + i * 48, 52 + j * 199, i))) +
    txt(380, 117, 36, 'CLUBE', G, S, 12) +
    txt(379, 213, 85, 'LUGAR NENHUM', L, T, 1),
);
make(
  'label',
  625,
  160,
  box(8, 9, 609, 142, '@ink', 1, '@metal', 5, 11) +
    box(22, 26, 579, 108, 'none', 1, G, 1, 8) +
    txt(313, 111, 74, '40 MIN', G, T, 9),
);
make('meter', 308, 45, box(0, 0, 308, 45, '@neon', 1, U, 2, 21));
make(
  'holo',
  562,
  632,
  dot(280, 338, 278, '@blue') +
    path('M49 66H515L428 564H142Z', '#11eaef31') +
    times(52, (i) =>
      path('M' + (49 + i * 1.73) + ' ' + (66 + 9 * i) + 'h' + (466 - 3.45 * i), 'none', '#a9fff798', 2),
    ) +
    path('M48 476V38H505V473', 'none', L, 5) +
    box(85, 542, 394, 65, '@ink', 1, '@metal', 3, 15) +
    box(155, 553, 254, 16, L, 1, 'none', 0, 7),
);
make(
  'dial',
  376,
  376,
  dot(188, 188, 182, '@ink', '@metal', 7) +
    dot(188, 188, 143, 'none', L, 3) +
    times(20, (i) => group(path('M188 22V45', 'none', V, 6), 'rotate(' + i * 18 + ' 188 188)')) +
    path('M188 56L247 189H210V290H166V189H129Z', L) +
    dot(188, 188, 19, U),
);
make(
  'route',
  846,
  370,
  group(
    times(25, (i) => dot(56 + 30 * i, 322 - 282 * Math.sin(i * 0.127), 7, G)),
    'translate(0)',
  ) +
    dot(40, 322, 17, L, U, 8) +
    dot(791, 301, 17, R, U, 8),
);
make(
  'alarm',
  188,
  171,
  dot(96, 77, 74, '@ruby') +
    path('M20 120L34 57Q91 -12 149 52L168 123Z', '@red', U, 8) +
    path('M57 63Q77 35 108 46', 'none', '#ffcc94', 13) +
    box(8, 113, 174, 53, '@ink', 1, '@metal', 7, 8) +
    box(43, 128, 101, 10, R),
);
make(
  'warning',
  2120,
  102,
  box(0, 0, 2120, 102, U) +
    times(29, (i) => path('M' + (i * 80 - 72) + ' 4h46l-62 94h-46Z', G)) +
    hatch(2100, 99, 380, U, 0.2),
);
make(
  'bubble',
  414,
  248,
  path(
    'M48 8H353Q401 8 401 53V153Q401 192 354 192H248L174 235 183 192H48Q11 192 11 155V52Q11 11 48 8Z',
    '@vellum',
    U,
    10,
  ) + times(3, (i) => dot(110 + i * 93, 103, 21, U)),
);
make(
  'subscribe',
  538,
  161,
  box(6, 12, 521, 142, '#710e20', 1, U, 8, 29) +
    box(6, 6, 520, 136, '@red', 1, U, 9, 26) +
    path('M39 38V112L113 75Z', V) +
    txt(311, 101, 67, 'INSCREVA-SE', V, T, 1),
);
make(
  'pinch',
  264,
  267,
  path(
    'M99 247L22 140Q7 100 46 102L88 133 79 41Q77 5 112 6Q128 9 134 35L141 87Q176 51 192 98Q216 90 245 122L233 220 208 242Z',
    '#fff2dc',
    U,
    13,
  ) + path('M144 86L151 129M192 100L196 136M86 127L95 149', 'none', U, 9),
);
make(
  'banner',
  982,
  283,
  path('M8 34H141L183 9H794L835 34H974L936 221H777L740 266H246L207 221H43Z', '@ink', '@metal', 7) +
    txt(490, 105, 42, 'M A S S A C O T E   T U B E', G, S) +
    txt(491, 199, 83, 'ATÉ O PRÓXIMO!', V, T, 5) +
    times(2, (j) => times(3, (i) => box(49 + 813 * j, 69 + i * 39, 54, 14, '@metal'))),
);
make(
  'eye',
  380,
  192,
  path('M9 99Q193 -64 367 99Q185 259 9 99Z', V, U, 10) +
    dot(189, 97, 73, L, U, 7) +
    dot(189, 97, 44, U) +
    dot(167, 79, 17, V),
);
make(
  'slot',
  242,
  241,
  box(5, 5, 230, 230, '@ink', 1, '@metal', 7, 15) +
    box(16, 16, 208, 208, 'none', 1, L, 2, 11) +
    jewel(122, 120, 1.2, G),
);
make('pixel', 30, 30, box(2, 2, 26, 26, L, 1, '#1ea196', 2));
make('pixelA', 30, 30, box(2, 2, 26, 26, G, 1, '#cf8850', 2));
make(
  'replay',
  429,
  162,
  box(6, 7, 418, 142, '@ink', 1, '@metal', 7, 17) +
    path('M39 79L91 37V117ZM92 79L143 37V120Z', R) +
    txt(275, 106, 63, 'REPLAY', G, T, 2),
);
make(
  'stripes',
  812,
  138,
  times(12, (i) => box(0, 12 * i, 812, 5, '#9cfafa42')),
);
make(
  'tile',
  447,
  198,
  box(18, 19, 427, 178, U, 1, U, 3, 14) +
    box(7, 5, 421, 168, '@vellum', 1, U, 5, 11) +
    box(25, 25, 158, 126, '@red', 1, U, 4, 12) +
    path('M81 53V123L138 88Z', V) +
    txt(306, 84, 53, 'VÍDEO', U, T, 2) +
    txt(306, 141, 49, 'NOVO', R, T, 3),
);
make(
  'med',
  430,
  274,
  path('M39 216Q-17 156 47 101L252 18Q362 -19 401 64Q446 145 366 180L156 259Q77 285 39 216Z', V, U, 10) +
    path('M181 54L250 22Q360 -21 404 66Q440 147 361 181L268 215Z', '@red', U, 10) +
    path('M269 55Q340 26 367 73', 'none', G, 14),
);
make(
  'news',
  1024,
  200,
  box(2, 8, 1013, 185, '@vellum', 1, U, 6) +
    box(16, 19, 980, 146, 'none', 1, U, 3) +
    txt(512, 128, 91, 'O METROPOLITANO', U, F, -1) +
    hatch(1024, 197, 532, '#917452', 0.2),
);
make('blot', 160, 160, dot(80, 80, 80, '@ruby'));
make(
  'score',
  882,
  289,
  box(1, 1, 878, 284, '@ink', 1, '@metal', 6, 12) +
    txt(438, 94, 68, 'VENUS RISING', G, F, 2) +
    times(31, (i) =>
      box(i * 26 + 42, 166 - (14 + 65 * rnd(i)), 12, 28 + 130 * rnd(i), L, 0.48, 'none', 0, 4),
    ),
);
