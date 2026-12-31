// Cenários originais. As fachadas são geradas uma vez e movidas em planos distintos.
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
let seed = 495;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const map = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const emit = (name, s, w = 2560, h = 1200) => {
  const code = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`;
  writeFileSync('public/' + name + '.png', new Resvg(code).render().asPng());
};
const rect = (x, y, w, h, c, o = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`;
const path = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
const stroke = (d, c, w = 2, o = 1) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
const circle = (x, y, r, c, o = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const shine = `<defs><radialGradient id="light"><stop stop-color="#ffe2b6"/><stop offset="1" stop-color="#fc4928" stop-opacity="0"/></radialGradient></defs>`;
let sky =
  `<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#071225"/><stop offset=".33" stop-color="#125467"/><stop offset=".6" stop-color="#3aa3a8"/><stop offset=".78" stop-color="#f68867"/><stop offset="1" stop-color="#460d46"/></linearGradient></defs>` +
  rect(0, 0, 2560, 1200, 'url(#a)') +
  shine;
sky += map(680, () => {
  let x = rnd() * 2560,
    y = rnd() * 710;
  return (
    circle(x, y, 0.5 + rnd() * 2, '#ffefce', rnd()) +
    (rnd() > 0.965 ? path(`M${x} ${y - 12}l2 10 7 2-7 2-2 10-2-10-7-2 7-2Z`, '#fff6c8', 0.86) : '')
  );
});
sky +=
  circle(1900, 323, 475, 'url(#light)', 0.62) +
  circle(1900, 323, 173, '#fed595') +
  circle(1917, 306, 146, '#ffebb3', 0.69);
sky += map(86, () => {
  const x = rnd() * 2900 - 400,
    y = rnd() * 560 + 210,
    w = rnd() * 620;
  return path(`M${x} ${y}l${w} -33 -63 30 54 -3 -110 16Z`, '#172c46', rnd() * 0.22);
});
emit('Ceu', sky);
for (let l = 0; l < 3; l++) {
  let b = shine;
  const dark = ['#294469', '#172842', '#080f20'][l],
    edge = ['#6c7792', '#2b5364', '#143649'][l],
    black = ['#363252', '#16152f', '#060818'][l];
  function tower(x, y, w, id) {
    const k = 1 + l * 0.37;
    const lamp = pick(['#ffce78', '#6ce7eb', '#ff8a7c', '#ffdba2']);
    let t =
      rect(0, 0, w, 1280, dark) +
      path(`M${w * 0.76} 0H${w}v1200h-${w * 0.24}Z`, black) +
      rect(2, 0, 6, 1200, edge);
    for (let n = 0; n < 3; n++)
      t +=
        rect(n * w * 0.11, -n * 16 * k, w * (1 - n * 0.22), k * 24, edge) +
        rect(n * w * 0.11, -n * 16 * k + 3, w * (1 - n * 0.22), k * 6, dark);
    t +=
      rect(w * 0.49, -90 * k, 4, 120 * k, dark) +
      circle(w * 0.49 + 2, -90 * k, 25, 'url(#light)') +
      circle(w * 0.49 + 2, -90 * k, 3.5, '#ffa591');
    if (id % 3 === 0)
      t +=
        path(`M${w * 0.34} -20L${w * 0.5} ${-85 * k}L${w * 0.66} -20Z`, edge) +
        rect(w * 0.49, -55 * k, 5, 44 * k, lamp);
    if (id % 4 === 0)
      t +=
        rect(w * 0.28, -56 * k, w * 0.44, 80 * k, dark) +
        map(5, (m) => rect(w * 0.33 + m * w * 0.076, -47 * k, 4, 54 * k, lamp, 0.74));
    for (let cy = 28 * k; cy < 1200 - y; cy += 18 * k) {
      for (let cx = 12; cx < w - 7; cx += 11 * k) {
        let c = rnd();
        t += rect(cx, cy, 5 * k, 10 * k, c > 0.58 ? lamp : black, c > 0.58 ? 0.74 : 0.52);
      }
      if (rnd() > 0.83) t += rect(-3, cy - 7, w + 6, 3, edge);
    }
    if (l === 2 || id % 2)
      t += rect(0.72 * w, 5, 8, 1200, edge) + rect(0.72 * w + 2, 15, 2, 200, lamp, 0.8);
    if (id % 5 === 0) t += rect(-6, 23, w + 14, 5, lamp) + rect(-6, 34, w + 14, 3, lamp);
    if (id % 3 === 1)
      t +=
        rect(w * 0.28, 14, w * 0.19, 390, black) +
        map(6, (v) =>
          path(
            `M${w * 0.31} ${40 + v * 39}l${w * 0.062} -12 ${w * 0.067} 12v5l${-w * 0.067} -11 ${-w * 0.062} 11Z`,
            lamp,
          ),
        );
    b += `<g transform="translate(${x} ${y})">${t}</g>`;
  }
  let x = -90,
    i = 0;
  while (x < 2560) {
    let w = (65 + rnd() * 77) * (1 + 0.48 * l);
    let y =
      [645, 818, 1110][l] -
      (130 + rnd() * 355) * Math.pow(Math.abs(x - 1280) / 1280, 1.7) -
      rnd() * (l === 1 ? 274 : 158);
    tower(x, Math.floor(y), w, i++);
    x += w * (0.81 + rnd() * 0.27);
  }
  if (l === 2) {
    b +=
      stroke('M-10 729 Q520 1170 1220 1010 T2570 724', '#04081a', 22) +
      stroke('M-10 716 Q520 1157 1220 997 T2570 711', '#67b4be', 4);
    b += stroke('M-10 756 Q520 1197 1220 1037 T2570 751', '#0e1124', 13);
  }
  emit('Plano' + l, b);
}
// Textura de hachura e grãos de impressão determinísticos.
emit(
  'Tinta',
  map(4900, () => {
    const x = rnd() * 512,
      y = rnd() * 512;
    return stroke(
      `M${x} ${y}l${rnd() * 9} ${-rnd() * 8}`,
      rnd() > 0.52 ? '#faebd0' : '#120817',
      0.88,
      0.045 + rnd() * 0.085,
    );
  }),
  512,
  512,
);
