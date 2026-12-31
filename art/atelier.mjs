import { Resvg } from '@resvg/resvg-js';
import { writeFileSync, readFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';
const dir = 'public/art/';
mkdirSync(dir, { recursive: true });
const font = {
  fontFiles: readdirSync('art/fonts')
    .filter((x) => x.endsWith('ttf'))
    .map((x) => 'art/fonts/' + x),
  loadSystemFonts: false,
  defaultFontFamily: 'Anton',
};
export const U = '#12152c',
  G = '#ffe2a7',
  A = '#f3c06c',
  R = '#ed384b',
  L = '#73ffe7',
  V = '#faeee0',
  S = 'Space Mono',
  F = 'DM Serif Display',
  P = 'Permanent Marker',
  T = 'Anton';
export const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const rnd = (i) => Math.abs(Math.sin(i * 437.8 + 12.46) * 14771.947) % 1;
export const clr = (x) => (x.startsWith('@') ? 'url(#' + x.slice(1) + ')' : x);
export const box = (x, y, w, h, c, k = 0, b = 'none', s = 0, r = 0) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  clr(c) +
  '" opacity="' +
  (k || 1) +
  '" stroke="' +
  clr(b) +
  '" stroke-width="' +
  s +
  '"/>';
export const dot = (x, y, r, c, b = 'none', s = 0) =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  clr(c) +
  '" stroke="' +
  clr(b) +
  '" stroke-width="' +
  s +
  '"/>';
export const path = (d, c = 'none', b = 'none', s = 0) =>
  '<path d="' +
  d +
  '" fill="' +
  clr(c) +
  '" stroke="' +
  clr(b) +
  '" stroke-width="' +
  s +
  '" stroke-linejoin="round" stroke-linecap="round"/>';
export const group = (g, t, op = 1) => '<g transform="' + t + '" opacity="' + op + '">' + g + '</g>';
export const txt = (x, y, s, t, c = V, font = T, sp = 0, anchor = 'middle', style = '') =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" fill="' +
  clr(c) +
  '" font-family="' +
  font +
  '" font-size="' +
  s +
  '" font-weight="' +
  (font == S ? '700' : '400') +
  '" text-anchor="' +
  anchor +
  '" letter-spacing="' +
  sp +
  '" ' +
  style +
  '>' +
  t.replaceAll('&', '&amp;') +
  '</text>';
export const pic = (f, x, y, w, h) =>
  '<image x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" preserveAspectRatio="none" href="data:image/' +
  (f.endsWith('.png') ? 'png' : 'jpeg') +
  ';base64,' +
  readFileSync('public/' + f).toString('base64') +
  '"/>';
const grad = (id, colors, rad = false, dir = 'x2="0" y2="1"') =>
  '<' +
  (rad ? 'radialGradient' : 'linearGradient') +
  ' id="' +
  id +
  '" ' +
  (rad ? '' : dir) +
  '>' +
  colors
    .map(
      (c, i) =>
        '<stop offset="' +
        i / (colors.length - 1) +
        '" stop-color="' +
        c.slice(0, 7) +
        '" stop-opacity="' +
        (c.length > 7 ? parseInt(c.slice(7), 16) / 255 : 1) +
        '"/>',
    )
    .join('') +
  '</' +
  (rad ? 'radialGradient' : 'linearGradient') +
  '>';
const defs =
  '<defs>' +
  grad(
    'metal',
    ['#6a2e19', '#fcb860', '#fff6be', '#be782b', '#f6bd69', '#fff6c5', '#a85622'],
    false,
    'x2=".94" y2=".4"',
  ) +
  grad('ink', ['#245163', '#101228', '#322543']) +
  grad('wine', ['#852338', '#380f23', '#200e21']) +
  grad('cream', ['#ffeebf', '#e5b875']) +
  grad('vellum', ['#fff7dc', '#e5c997', '#c79469'], false, 'x2=".8" y2="1"') +
  grad('red', ['#ff9279', '#f33143', '#c0154d']) +
  grad('neon', ['#d9fff9', '#51fae4', '#167682']) +
  grad('shine', ['#fff8d7', '#ffae598a', '#f9793500'], true) +
  grad('ruby', ['#ff7686', '#ed405975', '#d9006600'], true) +
  grad('blue', ['#aafff9', '#34edd958', '#149db400'], true) +
  grad('shadow', ['#060816a8', '#0c0a19a2', '#06081600'], true) +
  grad('beam', ['#c8ebff00', '#fff0cf38', '#ffefc92d']) +
  grad('soft', ['#f1bd6900', '#fffbf171', '#ea974600']) +
  grad('glass', ['#00FFFF00', '#f6f8ff24', '#88c4ff00'], false, 'x2=".93" y2=".26"') +
  grad('strip', ['#080514ec', '#09081ae0', '#280e2230'], false, 'x2="1" y2="0"') +
  '</defs>';
export const make = (name, w, h, body) => {
  const raw =
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
    w +
    '" height="' +
    h +
    '" viewBox="0 0 ' +
    w +
    ' ' +
    h +
    '">' +
    defs +
    body.replaceAll(' href=', ' xlink:href=') +
    '</svg>';
  writeFileSync(dir + name + '.png', new Resvg(raw, { font }).render().asPng());
};
export const hatch = (w, h, num, col, op = 0.1) =>
  group(
    times(num, (i) => {
      let x = rnd(3 * i) * w,
        y = rnd(i * 3 + 1) * h;
      return path('M' + x + ' ' + y + 'l' + (5 + 25 * rnd(3 * i + 2)) + ' -8', 'none', col, 1.3);
    }),
    'translate(0)',
    op,
  );
export const jewel = (x, y, s, c) =>
  group(
    path('M0 -40L8 -9 40 0 8 9 0 40 -8 9 -40 0 -8 -9Z', c),
    'translate(' + x + ' ' + y + ') scale(' + s + ')',
  );
export const bolt = (x, y) =>
  dot(x, y, 8, '@metal', U, 2) + path('M' + (x - 4) + ' ' + (y + 4) + 'l8 -8', 'none', '#744320', 2);
export const bulb = (x, y, i) => dot(x, y, 20, '@shine') + dot(x, y, 4, i % 4 ? '#fff8d4' : '#ffd781');
export const stamp = (w, h, t, c = R) =>
  box(7, 7, w - 14, h - 14, 'none', 1, c, 9, 14) +
  box(18, 18, w - 36, h - 36, 'none', 1, c, 3, 9) +
  txt(w / 2, h * 0.74, Math.min(h * 0.57, (w * 1.6) / t.length), t, c, T, 2) +
  hatch(w, h, 66, c, 0.23);
