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
const sky = pic('Ceu.png', 0, 0, 2560, 1200);
make('sky', 2560, 1200, sky + pic('Plano0.png', 0, 0, 2560, 1200) + pic('Plano1.png', 0, 0, 2560, 1200));
make('night', 2560, 1200, sky + times(3, (i) => pic('Plano' + i + '.png', 0, 0, 2560, 1200)));
make(
  'desk',
  2180,
  1280,
  box(0, 0, 2180, 1280, '#341928') +
    group(
      times(10, (i) => {
        const y = i * 191;
        return (
          box(-400, y, 3200, 191, ['#502e31', '#562c2c', '#3f2128'][i % 3], 1, '#250e1d', 5) +
          times(97, (j) =>
            path(
              'M-300 ' + (y + 190 * rnd(83 * i + j)) + ' q640 -12 1320 2 t1620 -5',
              'none',
              j % 3 ? '#31102326' : '#ffab8712',
              1 + rnd(j) * 2,
            ),
          ) +
          path('M-450 ' + (y + 4) + 'h3200', 'none', '#fdc48b32', 2)
        );
      }),
      'translate(-160 290) rotate(-13)',
    ) +
    group(dot(0, 0, 1200, '@shine'), 'translate(840 380) scale(1.26 1)', 0.51) +
    group(
      times(11, (i) => box(-380, i * 204, 3700, 97, '#100c25', 0.21)),
      'translate(0 140) rotate(-21)',
    ) +
    group(dot(0, 0, 1210, '@shadow'), 'translate(2100 1300) scale(1.6 1.1)', 0.87),
);
make(
  'blueprint',
  2160,
  1220,
  box(0, 0, 2160, 1220, '@ink') +
    times(34, (i) => path('M0 ' + i * 38 + 'h2160', 'none', '#b8f1ff20', 1.6)) +
    times(58, (i) => path('M' + i * 38 + ' 0v1220', 'none', '#88cce731', 1.1)) +
    group(dot(0, 0, 920, '@blue'), 'translate(1060 660) scale(1.66 .95)', 0.24) +
    times(9, (i) => dot(1130, 597, 140 + i * 105, 'none', '#60dcca4f', 1.8)) +
    times(14, (i) => path('M15 ' + i * 110 + 'l160 -187', 'none', '#ffc65f1c', 15)),
);
make(
  'club',
  2200,
  1260,
  box(0, 0, 2200, 1260, '#130d27') +
    times(36, (i) => box(i * 62, 0, 32, 1260, '#551133', 0.37)) +
    times(20, (i) => dot(1100, 940, 132 + i * 65, 'none', i % 2 ? '#973652' : '#321739', 5)) +
    times(17, (i) => path('M1100 940L' + (i * 330 - 1320) + ' -180', 'none', '#f89b9d42', 3)) +
    group(dot(0, 0, 1100, '@ruby'), 'translate(550 180) scale(1.2 1)', 0.6) +
    group(dot(0, 0, 1060, '@blue'), 'translate(1760 960) scale(1.3 1)', 0.5) +
    times(380, (i) => dot(rnd(i * 2) * 2200, rnd(i * 2 + 1) * 1260, 1 + rnd(i * 7) * 3.4, '#ffe8aa9e')),
);
make('beam', 580, 1380, path('M0 0H580L314 1380H266Z', '@beam'));
make(
  'dust',
  690,
  490,
  times(36, (i) => dot(rnd(i * 2) * 680 + 5, rnd(i * 2 + 1) * 480 + 5, 1 + rnd(i * 7) * 2.7, '#ffedb0b2')) +
    jewel(292, 67, 0.22, G) +
    jewel(560, 385, 0.29, V),
);
make('star', 186, 186, dot(93, 93, 93, '@shine') + jewel(93, 93, 1.5, V));
make('spark', 154, 154, dot(77, 77, 77, '@blue') + jewel(77, 77, 1.2, V));
make(
  'car',
  260,
  58,
  path('M0 29H169V36L0 31M33 47H176L8 43', '#92f0ea') +
    path('M155 21L185 23L200 7H224L234 19L253 27L240 43H180L144 19Z', '#2b1935', '#090d22', 4) +
    path('M196 21L202 11H222L230 21Z', A) +
    dot(246, 30, 4, '#fff8bc') +
    box(166, 27, 25, 7, R),
);
make(
  'post',
  390,
  1380,
  box(95, 0, 182, 1400, '#0b0b1b') +
    box(158, 0, 22, 1400, '#231d32') +
    box(265, 0, 10, 1400, '#663946') +
    times(6, (i) => box(76, 100 + 216 * i, 227, 18, '#332b3b') + bolt(234, 109 + 216 * i)) +
    box(10, 248, 360, 125, '#172132', 1, '@metal', 4, 14) +
    txt(190, 335, 78, 'M E T R Ô', L, T),
);
make('shadow', 1024, 640, box(0, 0, 1024, 640, '@shadow'));
for (const name of ['cinema', 'foto', 'visor', 'moldura', 'jazz', 'folha', 'negativo']) {
  const w = 1720,
    h = 1010,
    tx = name === 'cinema' || name === 'jazz',
    pic = name === 'foto' || name === 'folha',
    v = name === 'visor',
    n = name === 'negativo';
  const fill = pic ? '@vellum' : v ? '@ink' : n ? '#171620' : name === 'jazz' ? '@wine' : '@ink',
    c = v ? L : G;
  let g =
    box(18, 32, w - 32, h - 36, '#07091a', 0.79, 'none', 0, 23) +
    box(8, 7, w - 25, h - 32, fill, 1, pic ? '#a58359' : '#110f20', 10, pic ? 0 : 26);
  if (!pic && !n)
    g +=
      box(20, 19, w - 50, h - 55, 'none', 1, v ? '@neon' : '@metal', 5, 20) +
      box(30, 30, w - 70, h - 77, 'none', 1, c, 2, 15);
  if (tx)
    g += times(
      2,
      (k) =>
        times(42, (i) => bulb(60 + i * 38.8, 41 + k * 898, i)) +
        times(22, (i) => bulb(35 + k * 1636, 80 + i * 39, i)),
    );
  if (v)
    g +=
      times(2, (k) => times(72, (i) => box(84 + 21 * i, k ? 938 : 34, 4, i % 6 ? 9 : 20, L, 0.73))) +
      times(7, (i) => box(170, 35, 360, 5, '#294651'));
  if (n)
    g += times(2, (k) =>
      times(39, (i) => box(33 + 42 * i, 26 + k * 901, 28, 27, '#ebcf98', 1, 'none', 0, 4)),
    );
  if (pic)
    g +=
      hatch(w, h, 2050, '#6a4120', 0.099) +
      box(42, 48, 1626, 909, 'none', 1, '#665248', 4) +
      times(2, (i) =>
        group(
          box(-93, -37, 185, 78, '#ecc38d', 0.72) +
            times(10, (j) => path('M-91 ' + (-36 + 8 * j) + 'h182', 'none', '#d5aa7948', 1)),
          'translate(' + (i ? 1602 : 102) + ' 58) rotate(' + (i ? 35 : -35) + ')',
        ),
      );
  if (!pic && !n && !tx)
    g +=
      times(2, (i) => times(2, (j) => bolt(43 + i * 1620, 43 + j * 888))) +
      group(
        times(3, (i) => box(i * 60, 0, 34, 12, '@metal')),
        'translate(761 943)',
      );
  g += box(53, 41, 1608, 911, '#0e0a14', 1, pic ? '#472f39' : n ? '#463743' : '@metal', 4, 5);
  make(name, w, h, g);
}
make(
  'glass',
  1600,
  900,
  path('M0 0H820L30 900H0ZM910 0H999L199 900H107Z', '@glass') +
    times(2, (i) => path('M0 ' + i * 899 + 'h1600', 'none', '#f2d3af4b', 3)),
);
make(
  'folder',
  760,
  544,
  path('M19 72V9H272L313 64H716L749 504L55 541Z', '#201521') +
    path('M15 56V9H277L321 54H710L743 498L45 526Z', '@cream', '#a56337', 5) +
    box(32, 73, 678, 417, '#fff6d3') +
    hatch(710, 482, 450, '#af552c', 0.12) +
    txt(124, 40, 27, 'RAY GUNN', U, S, 3),
);
make(
  'paper',
  820,
  426,
  box(18, 22, 799, 401, '#120c24', 0.55) +
    box(0, 0, 800, 401, '@vellum') +
    box(20, 23, 760, 347, 'none', 1, '#884832', 3) +
    times(7, (i) => path('M54 ' + (106 + i * 37) + 'h685', 'none', '#60391f57', 3)) +
    txt(402, 75, 41, 'ARQUIVO   /   METRÓPIA', U, S, 4) +
    hatch(800, 400, 345, '#56322b', 0.1),
);
make(
  'pin',
  100,
  100,
  dot(54, 60, 40, '@shadow') +
    path('M36 74L52 37', 'none', U, 7) +
    dot(57, 41, 31, '@red', U, 4) +
    dot(49, 30, 9, '#ffe4b4'),
);
make('tape', 290, 92, box(8, 5, 270, 80, '#fbdfa4', 0.78) + hatch(260, 77, 250, '#815234', 0.13));
make(
  'clipe',
  120,
  244,
  path(
    'M46 130V56Q46 43 64 46Q77 48 77 66V192Q77 227 46 222Q17 218 17 174V52Q17 15 56 15Q96 15 96 54V157',
    'none',
    '@metal',
    12,
  ),
);
