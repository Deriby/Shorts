import { framing } from './Viewport';
export type Plane = {
  file: string;
  x: number;
  y: number;
  w: number;
  h: number;
  angle: number;
  alpha: number;
  yaw: number;
  pitch: number;
  crop?: number;
  cy?: number;
  gate?: number;
};
export type Plan = Plane[];
export const sat = (v: number) => Math.max(0, Math.min(1, v));
export const ease = (v: number, a = 0, b = 1) => {
  let t = sat((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const enter = (v: number, d = 17) => 1 - (1 - sat(v / d)) ** 3;
export const radians = (n: number) => (n * Math.PI) / 180;
export const noise = (n: number) => Math.abs(Math.sin(n * 437.8 + 12.46) * 14771.947) % 1;
export const hit = (x: number, c: number, w: number) => Math.max(0, 1 - Math.abs(x - c) / w) ** 2;
export function shoot(i: number, t: number, len: number) {
  const plan: Plan = [],
    q = t / len,
    u = ease(q),
    end = (d = 8) => ease(len - t, 0, d),
    f = i * 43 + t;
  const a = (
    file: string,
    x = 960,
    y = 540,
    w = 1920,
    h = 1080,
    angle = 0,
    alpha = 1,
    yaw = 0,
    pitch = 0,
  ) => {
    if (alpha <= 0.003 || w <= 0.5 || h <= 0.5) return;
    plan.push({ file, x, y, w, h, angle, alpha: sat(alpha), yaw, pitch });
  };
  const base = () => a('take');
  const enterObj = (
    file: string,
    delay: number,
    x: number,
    y: number,
    w: number,
    h: number,
    angle = -5,
    d = 16,
  ) => {
    const k = enter(t - delay, d);
    a(
      file,
      x - 24 * (1 - k),
      y + 70 * (1 - k),
      w * (0.81 + 0.19 * k),
      h * (0.81 + 0.19 * k),
      angle - 9 * (1 - k),
      ease(t - delay, 0, 5) * end(),
      0.09 * (1 - k),
    );
  };
  const star = (x: number, y: number, when: number, w = 150, id = 'star') => {
    const k = hit(t, when, 22) ** 0.45;
    a(id, x, y, k * w, k * w, 90 * q, k);
  };
  const tag = (id: string, delay: number, x = 376, y = 871, w = 595) => {
    enterObj('tag-' + id, delay, x, y, w, w * 0.327, -3, 20);
    star(x + w * 0.36, y - w * 0.15, delay + 23, 129);
  };
  const note = (id: string, delay: number, x = 396, y = 833, w = 476, z = -5) =>
    enterObj('note-' + id, delay, x, y, w, w * 0.298, z);
  const pen = (x: number, y: number, delay: number, w = 412, angle = -5) => {
    let k = ease(t - delay, 0, 23),
      xx = x + ((k - 1) * w) / 2;
    a('line', xx, y, w * k, 21, angle, end());
    a(
      'pencil',
      xx + (w * k) / 2 + 120,
      y - 86,
      337,
      62,
      -33,
      ease(t - delay, 0, 5) * ease(delay + 40 - t, 0, 15),
    );
  };
  const seal = (id: string, delay: number, x: number, y: number, w: number, d = -8) => {
    const k = ease(t, delay, delay + 10);
    a(
      'seal-' + id,
      x,
      y,
      w * (1.42 - 0.42 * k),
      0.293 * w * (1.42 - 0.42 * k),
      d - 7 * (1 - k),
      ease(t - delay, 0, 6) * end(),
    );
  };
  const dust = (seed: number) => {
    for (let b = 0; b < 4; b++) {
      let h = seed * 13 + b;
      a(
        'dust',
        210 + 485 * b + 38 * Math.sin(f / 98 + b),
        220 + noise(h) * 630 - t * 0.39,
        690,
        490,
        0,
        0.56 + 0.2 * Math.cos(b + f * 0.037),
      );
    }
  };
  const light = (x: number, y: number, angle: number, length: number, alpha: number) => {
    let h = length / 2,
      r = radians(angle);
    a('beam', x + h * Math.sin(r), y - h * Math.cos(r), length * 0.41, length, angle, alpha);
  };
  const flash = (time: number, amount = 0.7) =>
    a('flash', 960, 540, 1920, 1080, 0, hit(t, time, 10) * amount);
  const city = (dir = 1, lights = true) => {
    a('sky', 960 + dir * (q - 0.5) * 61, 532, 2560, 1200);
    if (lights) {
      light(362, 900, -5 + dir * 35 * (q - 0.5), 1330, 0.86);
      light(1600, 865, 5 - dir * 22 * (q - 0.5), 1370, 0.95);
    }
    a('car', ((i * 105 + t * 7) % 2500) - 220, 120 + noise(i) * 162, 192, 43, -3);
    a('Plano2', 960 + dir * (q - 0.5) * 232, 548, 2560, 1200);
  };
  const desk = (dir = 1) => a('desk', 960 + dir * (q - 0.5) * 185, 520 + q * 52, 2180, 1280);
  const scope = (start = 0, d = 1) => {
    a('focus', 960, 540, 1735, 960, 0, ease(t - start, 0, 5) * end());
    a(
      'focusCenter',
      960 + d * 185 * (1 - u),
      525 - 85 * (1 - u),
      365 - u * 114,
      365 - u * 114,
      7 - 7 * u,
      ease(t - start, 0, 7) * end() * 0.83,
    );
  };
  // The screen and all its mountings share the same planar perspective transform.
  const keys = framing[i];
  let crop = 1,
    cy = 0.5,
    gate = 1;
  if (keys) {
    let n = 1;
    while (n < keys.length - 1 && keys[n][0] < t) n++;
    const [s1, w1, y1] = keys[n - 1],
      [s2, w2, y2] = keys[n],
      j = sat((t - s1) / (s2 - s1));
    crop = 0.989 * (w1 + j * (w2 - w1));
    cy = y1 + j * (y2 - y1);
    // Filmora's own transitions and overlays stay visible.
    if ([120, 126, 140, 145, 169, 174, 186, 225, 237, 254, 294, 302].includes(i)) {
      const inside = crop;
      crop = Math.max(0.875, crop);
      cy = 0.51;
      gate = Math.min(1, inside / crop);
    }
  }
  const screen = (caseId: string, x = 960, y = 540, w = 1500, z = -2, v = 0.06, p = 0.015, alpha = 1) => {
    const h = (w * 9) / 16;
    a('shadow', x + 19, y + 66, w * 1.29, h * 1.31, 0, alpha);
    a(caseId, x, y + 7, w * 1.075, h * 1.12222, z, alpha, v * 1.075, p * 1.12222);
    a('take', x, y, w, h, z, alpha, v, p);
    if (crop < 1) {
      const layer = plan[plan.length - 1];
      layer.crop = crop;
      layer.cy = cy;
      if (gate < 1) layer.gate = gate;
    }
    if (!['foto', 'folha', 'negativo'].includes(caseId)) a('glass', x, y, w, h, z, 0.42 * alpha, v, p);
  };
  const venue = (id: string, dir = 1, scale = 1) => {
    if (['foto', 'folha', 'negativo'].includes(id)) {
      desk(dir);
      a('paper', 1150 - dir * 760 + dir * u * 70, 460, 910, 777, 18 * dir);
      a('film', 1170 + dir * 522 - dir * q * 49, 600, 1220, 175, dir * 62);
    } else if (id === 'jazz') {
      a('club', 910 + dir * 113 * q, 526, 2200, 1260);
      light(50, 960, 18 + q * 31, 1840, 1);
      light(1835, 1030, -15 - q * 34, 1782, 1);
    } else if (id === 'visor') a('blueprint', 960 + dir * (q - 0.5) * 184, 541, 2160, 1220);
    else city(dir);
    let d = dir * (q - 0.5),
      w = (1485 + 63 * u) * scale;
    screen(
      id,
      960 + 90 * d,
      550 - 25 * u,
      w,
      dir * (-3.1 + u * 4),
      dir * (0.094 - 0.134 * u),
      0.029 - 0.046 * u,
    );
    if (id === 'foto' || id === 'folha') {
      a('tape', 330 + dir * d * 127, 99 + 36 * dir * (1 - u), 225, 68, -12 * dir);
      a('clipe', 1490, 120, 72, 145, dir * 14);
    } else {
      star(185, 153, 22, 150);
      star(1726, 882, len - 35, 126);
    }
    dust(i);
  };
  const money = (start: number, num = 9) => {
    for (let b = 0; b < num; b++) {
      let h = b + i * 13,
        j = (t - start - 6 * b) / 76;
      if (j < 0 || j > 1) continue;
      let y = -90 + 1320 * j * j,
        x = (b % 2 ? 1464 : 150) + noise(h) * 312;
      a(
        'coin',
        x + 53 * Math.sin(j * 4 + h),
        y,
        131 * (0.14 + 0.86 * Math.abs(Math.cos(j * 6 + h))),
        131,
        j * 120 + h,
        end(),
      );
    }
  };
  const file = (id: string, delay: number, mark = '', stampAt = delay + 43, x = 363, y = 439, w = 530) => {
    let k = enter(t - delay, 23),
      alpha = ease(t - delay, 0, 6) * end();
    let yy = y + 230 * (1 - k);
    a('folder', x, yy, w, 0.716 * w, -5 - 11 * (1 - k), alpha);
    a('tag-' + id, x, yy - 26, w * 0.83, w * 0.27, -5 - 11 * (1 - k), alpha);
    if (mark) seal(mark, stampAt, x + 61, y + 87, w * 0.57, -10);
  };
  const stars = (start: number, x: number, y: number, count = 9, radius = 233) => {
    for (let r = 0; r < count; r++) {
      let k = (t - start - 2 * r) / 63;
      if (k <= 0 || k >= 1) continue;
      const m = Math.sin(k * Math.PI),
        j = r * 2.39,
        rad = radius * (0.45 + 0.65 * k);
      a('star', x + Math.cos(j) * rad, y + Math.sin(j) * rad, 92 * m, 92 * m, j * 26 + 70 * k, m * 0.94);
    }
  };
  const charts = (delay: number, x: number, y: number, w = 375, count = 15) => {
    for (let j = 0; j < count; j++) {
      const o = (j - count * 0.5) / count,
        k = enter(t - delay - j * 0.65, 16);
      const h =
        k *
        (15 +
          (112 - 133 * Math.abs(o)) *
            (0.48 + 0.42 * Math.cos(0.141 * t + 2 * j) + 0.15 * Math.sin(0.22 * t + j)));
      a('meter', x + w * o, y, h, (w / count) * 0.61, 90, end() * k);
    }
  };
  const record = (delay: number, x: number, y: number, w: number, gold = false) => {
    const k = enter(t - delay, 24),
      g = ease(t, delay + 13, delay + 65);
    const alpha = ease(t - delay, 0, 7) * end(),
      h = w * (0.84 + 0.16 * k);
    a(gold ? 'gold' : 'lp', x + w * 0.59 * g, y + 84 * (1 - k) - w * 0.05 * g, h, h, t * 1.74, alpha);
    a('sleeve', x, y + 84 * (1 - k), h, h, -11 + 5 * k, alpha);
    star(x - w * 0.27, y - w * 0.4, delay + 26, 138);
  };
  const call = (id: string, when: number, x = 392, y = 385, w = 448) => {
    enterObj('paper', when, x, y, w * 1.28, w * 0.66, -8);
    seal(id, when + 12, x, y + 13, w, -14);
  };
  const strings = (delay: number, x: number, y: number, xx: number, yy: number) => {
    const k = ease(t, delay, delay + 27),
      z = (Math.atan2(yy - y, xx - x) * 180) / Math.PI;
    a(
      'redline',
      x + ((xx - x) * k) / 2,
      y + ((yy - y) * k) / 2,
      Math.hypot(xx - x, yy - y) * k,
      13,
      z,
      end(),
    );
    enterObj('pin', delay - 6, x, y, 84, 84, 11);
    enterObj('pin', delay + 20, xx, yy, 88, 88, -17);
  };
  const ribbon = (x: number, y: number, j: number) => {
    const phi = j * 2.49 + q * 1.75;
    let b = 55 + 130 * noise(j + 4);
    a(
      'star',
      x + Math.cos(phi) * b,
      y + Math.sin(phi) * b * 0.66,
      40 + 13 * j,
      38 + 13 * j,
      phi * 60,
      ease(t, 0, 35) * end(18) * 0.62,
    );
  };
  const evidence = (which: string, offset: number) => {
    desk();
    a('folder', 524, 595, 890, 652, 14);
    a('sheet', 1420, 770, 1281, 756, -6);
    screen('foto', 759 + 67 * u, 506, 1250 + u * 83, -8 + u * 6, 0.026, -0.026);
    a('pin', 700 - 48 * u, 126, 90, 90, 12);
    const l = enter(t - offset, 22);
    a('paper', 1589, 624 - 162 * l, 551, 320, 8, enter(t - offset, 9) * end());
    tag(which, offset + 4, 1577, 488, 476);
    strings(offset + 11, 1209, 231, 1557, 363);
    dust(i);
  };
  const club = (phase: number) => {
    a('club', 960 + 91 * Math.sin(phase), 541, 2200, 1260);
    for (let j = 0; j < 3; j++) light(184 + j * 759, 1220, 27 * Math.sin(phase * 2 + j * 1.32), 1827, 0.81);
  };
  const scene = () => {
    switch (i) {
      // I. A câmera sai do cinema direto para a filmografia e a mesa de desenho.
      case 24:
        venue('negativo', -1);
        star(1680, 106, 29);
        break;
      case 25:
      case 26:
      case 27: {
        base();
        const j = i - 25;
        a('film', 503, 899, 823, 113, -3, ease(t, 1, 9) * end());
        for (let b = 0; b < 3; b++)
          a(
            'star',
            259 + b * 244,
            913 - b * 13,
            b === j ? 112 : 59,
            b === j ? 112 : 59,
            b * 25 + q * 68,
            ease(t, 0, 10) * end() * (b <= j ? 1 : 0.2),
          );
        break;
      }
      case 28:
        base();
        enterObj('clock', 42, 274, 406, 366, 366);
        break;
      case 29: {
        base();
        let k = enter(t, 16);
        let y = 904 - 40 * k;
        a('clock', 200, y, 270 * k, 270 * k, -7, end());
        a('hand', 200, y, 182 * k, 182 * k, -88 + u * 650, end());
        tag('timer', 10, 595, 877, 520);
        break;
      }
      case 30:
        base();
        file('memo', 98, '', 0, 379, 433, 473);
        break;
      case 31:
        desk();
        a('paper', 1520, 406, 911, 573, 13);
        screen('foto', 942 - 124 * q, 508 + 37 * u, 1390, 7 - u * 10, -0.09 + 0.16 * q);
        a('pin', 990 - 105 * q, 76 + q * 33, 114, 114, 0);
        a('lens', 286 + q * 255, 681 + 69 * Math.sin(q * 3), 436, 436, 6 + q * 18, ease(t, 40, 62) * end());
        dust(3);
        break;
      case 32:
        base();
        enterObj('question', 65, 1194, 255, 112, 168, -13);
        break;
      case 33:
        base();
        enterObj('question', 91, 352, 403, 190, 272, -18);
        break;
      case 34:
        base();
        a('clock', 403, 460, 435, 435, -12, enter(t, 18) * end());
        a('hand', 403, 460, 294, 294, 360 * u + 4, enter(t, 18) * end());
        enterObj('question', 70, 1431, 464, 172, 253, 19);
        break;
      case 35:
        venue('cinema');
        break;
      case 36:
        base();
        enterObj('pencil', 119, 1240, 177, 387, 71, -55);
        break;
      case 37: {
        desk(-1);
        a('sheet', 437, 582, 986, 697, 12);
        screen('folha', 966 + 42 * q, 523 + 23 * q, 1460, -4 + q * 5, 0.05 - q * 0.08, 0.09 - u * 0.08);
        note('test', 39, 296, 249, 275, -9);
        pen(244, 946, 99, 252, -2);
        break;
      }
      case 38:
        base();
        pen(352, 434, 96, 408, -11);
        break;
      case 39:
        venue('negativo', -1);
        break;
      case 40:
        base();
        enterObj('calendar', 60, 297, 403, 425, 397, -7);
        break;
      case 41:
        base();
        enterObj('ticket', 23, 362, 446, 566, 188, -11);
        break;
      case 42:
        venue('cinema');
        stars(32, 1565, 249, 11, 167);
        break;
      case 43:
        venue('jazz', -1);
        break;
      case 44:
        base();
        stars(8, 1103, 313, 9, 175);
        break;
      case 45:
        base();
        file('idea', 83, '', 0, 538, 916, 389);
        break;
      case 46:
        base();
        enterObj('lens', 48, 307, 682, 400, 400, -12);
        break;
      case 47:
        base();
        enterObj('question', 13, 325, 411, 162, 227, -16);
        break;
      case 48:
        venue('visor');
        enterObj('shuttle', 7, 347 + q * 625, 189, 340, 221, -8);
        break;
      case 49: {
        desk();
        let l = ease(t, 69, 103);
        a('folder', 958, 536 + 155 * l, 1549, 990, 1);
        screen('negativo', 956, 464 + 65 * l, 1248 - 104 * l, -5 + 4 * l, -0.04, 0.077);
        a('drawer', 946, 1186 - 424 * l, 1612, 408, -1);
        seal('done', 91, 1336, 797, 337, -12);
        break;
      }
      case 50:
        base();
        break;
      case 51:
        base();
        file('memo', 9, 'studio', 132, 522, 915, 413);
        break;
      case 52:
        base();
        enterObj('paper', 49, 308, 473, 520, 276, -10);
        seal('deal', 94, 342, 477, 392, -12);
        break;
      case 53:
        venue('moldura', -1);
        stars(112, 315, 852);
        break;
      case 54:
        base();
        break;
      case 55:
        base();
        enterObj('folder', 78, 477, 966, 390, 278);
        break;
      case 56:
        base();
        file('memo', 0, 'nope', 11, 335, 433, 507);
        break;
      case 57:
        base();
        break;
      case 58:
        venue('cinema', -1);
        break;
      case 59:
        base();
        enterObj('clock', 2, 392, 467, 350, 350, -16);
        a('hand', 392, 467, 230, 230, 495 * u, ease(t, 19, 24) * end());
        break;
      case 60:
        base();
        star(993, 768, 122, 162);
        break;
      case 61:
        venue('cinema');
        money(70, 4);
        break;
      case 62:
        base();
        money(-29, 7);
        break;
      case 63:
        base();
        break;
      case 64:
        base();
        for (let b = 0; b < 2; b++) {
          enterObj('oscar', 24 + 13 * b, 991 + b * 137, 803 - 18 * b, 118, 348, 5 - 10 * b);
          star(997 + b * 137, 659, 51 + 13 * b, 135);
        }
        break;
      case 65:
        base();
        enterObj('folder', 42, 298, 474, 482, 355);
        enterObj('question', 56, 317, 455, 125, 179, 9);
        break;
      case 66:
        venue('moldura', -1);
        break;
      case 67:
        base();
        file('memo', 42, 'yes', 116, 385, 472, 597);
        stars(116, 438, 459, 7, 229);
        break;
      // II. Objetiva, filme fotográfico e dados que entram nos arquivos do investigador.
      case 68:
        base();
        a('car', -185 + t * 16, 263 - q * 72, 382, 84, -4, end());
        a('post', 2400 - t * 39, 553, 395, 1406, 0);
        break;
      case 69:
        venue('cinema', -1);
        break;
      case 70:
        base();
        star(1084, 288, 102, 157);
        break;
      case 71:
        base();
        a('film', 195 + 60 * u, 172, 1154, 128, -8, ease(t, 4, 24) * end());
        enterObj('ticket', 22, 362, 168, 446, 146, -6);
        break;
      case 72:
        base();
        tag('det', 98, 1510, 870, 544);
        break;
      case 73:
        base();
        break;
      case 74:
        venue('visor', -1);
        a('scan', 957, 196 + u * 650, 1326, 112, -2, 0.81 * end());
        break;
      case 75:
        base();
        enterObj('lens', 81, 1116, 688, 298, 298, -3);
        break;
      case 76:
        base();
        for (let b = 0; b < 3; b++)
          enterObj('step', 23 + b * 14, 190 + 120 * b, 864 - 70 * (b % 2), 77, 141, b % 2 ? 10 : -17);
        flash(144, 0.55);
        break;
      case 77:
        venue('foto');
        star(839, 385, 99, 211);
        break;
      case 78:
        base();
        break;
      case 79:
        venue('visor', 1, 0.97);
        break;
      case 80:
        base();
        enterObj('tripod', 41, 409, 592, 392, 414, -8);
        break;
      case 81:
        base();
        enterObj('lens', 46, 353, 429, 349, 349, -15);
        break;
      case 82:
        base();
        for (let j = 0; j < 3; j++)
          enterObj('step', 60 + j * 19, 280 + 130 * j, 836 - 51 * (j % 2), 68, 126, 12 + j * 11);
        break;
      case 83:
        base();
        enterObj('pencil', 27, 303, 456, 409, 76, -42);
        break;
      case 84:
        base();
        enterObj('question', 127, 1188, 254, 115, 159, -8);
        break;
      case 85:
        base();
        break;
      case 86:
        venue('folha');
        for (let j = 0; j < 3; j++)
          enterObj('step', 28 + j * 25, 714 + j * 191, 903 - 32 * (j % 2), 74, 133, j % 2 ? 27 : -22);
        break;
      case 87:
      case 88:
        base();
        break;
      case 89:
        base();
        a('post', 2360 - t * 39, 526, 383, 1390, -2);
        break;
      case 90:
        base();
        tag('first', 74, 1474, 890, 585);
        break;
      case 91:
        base();
        note('clash', 75, 562, 895, 498);
        break;
      case 92:
        base();
        light(261, 1101, 32 + 15 * q, 1540, 0.7);
        light(1710, 1090, -24 - 18 * q, 1430, 0.62);
        stars(55, 1216, 320, 9, 190);
        break;
      case 93:
        venue('jazz', -1);
        break;
      case 94:
        venue('negativo');
        enterObj('mic', 31, 281, 814, 169, 331, -11);
        break;
      case 95:
        base();
        tag('place', 96, 549, 895, 533);
        break;
      case 96:
        base();
        scope(32);
        break;
      case 97:
        venue('foto', -1);
        flash(72);
        break;
      case 98:
        base();
        flash(4, 0.46);
        break;
      case 99:
        base();
        enterObj('lens', 48, 312, 419, 379, 379, -10);
        break;
      case 100:
        venue('foto', -1);
        break;
      case 101:
        base();
        enterObj('heart', 67, 1460, 293, 203, 183, 14);
        break;
      case 102:
        base();
        break;
      case 103:
        base();
        star(1410, 770, 90, 127);
        break;
      case 104:
        base();
        enterObj('question', 31, 1172, 254, 117, 176, 9);
        enterObj('question', 43, 493, 882, 89, 132, -13);
        break;
      case 105:
        venue('foto', -1);
        tag('accuse', 102, 532, 872, 553);
        break;
      case 106:
        base();
        break;
      case 107:
        venue('cinema');
        money(40);
        break;
      case 108:
        base();
        enterObj('question', 63, 433, 383, 167, 238, 11);
        break;
      case 109:
        base();
        break;
      case 110:
        base();
        star(1309, 474, 110, 180);
        break;
      case 111:
        base();
        break;
      case 112:
        base();
        break;
      case 113:
        venue('negativo', -1);
        flash(116, 0.41);
        flash(138, 0.43);
        break;
      case 114:
      case 115:
        base();
        break;
      case 116:
        base();
        a('clock', 282, 392, 318, 318, -4, enter(t, 20) * end());
        a('hand', 282, 392, 216, 216, 387 * u, ease(t, 12, 19) * end());
        break;
      case 117:
        base();
        break;
      case 118:
        venue('negativo', 1, 0.98);
        break;
      // O disco, o telejornal e o intervalo comercial.
      case 119:
        base();
        call('innocent', 105, 567, 894, 353);
        break;
      case 120:
        desk(-1);
        screen('moldura', 927 + 114 * q, 506, 1413 + 102 * u, -3 + q * 4, 0.086 - u * 0.138, 0.02);
        money(91, 6);
        star(1520, 417, 120, 177);
        break;
      case 121:
        base();
        record(39, 261, 443, 312);
        break;
      case 122:
        base();
        a('lp', 252, 744, 361, 361, t * 1.46, enter(t - 41, 21) * end());
        star(339, 596, 67);
        break;
      case 123:
        venue('negativo');
        break;
      case 124:
        base();
        enterObj('mic', 22, 1078, 763, 155, 308, 10);
        charts(56, 602, 897, 463);
        break;
      case 125:
        base();
        break;
      case 126:
        venue('moldura', 1, 0.97);
        break;
      case 127:
        base();
        a('lp', 339, 426, 384, 384, t * 2.7, enter(t - 30, 18) * end());
        a('needle', 499, 404, 88, 273, 28 * ease(t, 44, 76), enter(t - 41, 18) * end());
        break;
      case 128:
        base();
        break;
      case 129:
        venue('cinema', -1);
        break;
      case 130:
        base();
        charts(6, 558, 882, 512, 27);
        break;
      case 131:
        venue('visor');
        enterObj('air', 35, 1476, 193, 445, 122, 2);
        break;
      case 132:
        base();
        enterObj('air', 0, 1536, 158, 411, 116, 0);
        break;
      case 133:
        base();
        call('guilty', 28, 296, 858, 304);
        call('innocent', 77, 850, 882, 338);
        break;
      case 134:
        base();
        enterObj('pause', 39, 319, 427, 475, 232, -7);
        break;
      case 135: {
        city(-1);
        const f = ease(t, 10, 64);
        screen('jazz', 960 + 284 * f, 505, 1450 - 326 * f, 1 + 3 * u, -0.109 + 0.175 * q, 0.015);
        record(18, 292, 461, 385, true);
        charts(22, 446, 847, 454, 19);
        dust(13);
        break;
      }
      case 136:
        base();
        enterObj('question', 32, 316, 415, 168, 234, -14);
        break;
      case 137:
        base();
        enterObj('news', 62, 422, 409, 648, 128, -12);
        seal('urgent', 82, 359, 540, 370, -11);
        break;
      case 138:
        base();
        a('lp', 282, 805, 233, 233, 1.8 * t, enter(t - 93, 24) * end());
        enterObj('question', 121, 379, 828, 128, 173, 12);
        break;
      case 139:
        base();
        break;
      case 140:
        venue('negativo', -1);
        for (let j = 0; j < 3; j++)
          enterObj('label', 64 + j * 10, 355 + j * 38, 314 + j * 143, 298, 93, -6 + j * 2);
        break;
      case 141:
        base();
        break;
      case 142:
        base();
        money(79, 5);
        break;
      case 143:
        base();
        tag('firsthus', 70, 1503, 860, 532);
        break;
      case 144:
        base();
        break;
      case 145:
        venue('cinema', -1);
        break;
      // Lugar Nenhum. O refletor segue a ruiva e, na dança, a poeira começa a subir.
      case 146:
        club(q);
        screen('jazz', 935, 537, 1453 + 72 * u, -1.2 + 3 * u, 0.148 * (1 - u), 0.04);
        dust(8);
        break;
      case 147:
        base();
        star(508, 227, 70, 179, 'spark');
        star(1423, 313, 108, 129, 'spark');
        break;
      case 148:
        base();
        enterObj('replay', 18, 305, 362, 426, 160, -7);
        break;
      case 149:
        base();
        break;
      case 150:
        base();
        break;
      case 151:
        base();
        light(255, 1254, 32 - 13 * u, 1810, 0.48 * enter(t - 54, 34));
        dust(14);
        break;
      case 152:
        club(1 + q);
        screen('jazz', 957 + 61 * q, 506, 1452 + 54 * u, -4 + 4 * u, 0.126 - 0.166 * u, 0.013);
        enterObj('mic', 36, 279, 753, 217, 430, -14);
        tag('ven', 103, 1340, 897, 559);
        stars(115, 1518, 467, 6, 245);
        break;
      case 153:
        base();
        break;
      case 154:
        base();
        charts(104, 611, 871, 489);
        break;
      case 155:
        base();
        break;
      case 160:
        base();
        break;
      case 161:
        base();
        light(387, 1149, 12 + 9 * u, 1450, 0.38);
        break;
      case 162:
        venue('jazz', -1);
        break;
      case 163:
        base();
        break;
      case 164:
      case 165: {
        base();
        const r = i === 164 ? t - 95 : t + 105,
          k = ease(r, 19, 181),
          fade = ease(r, 0, 42) * (i === 165 ? end(51) : 1);
        for (let j = 0; j < 22; j++) {
          const x = noise(j) * 2030 - 52,
            y = ((1534 + noise(2 * j + 37) * 1150 - r * (1.18 + noise(j * 2 + 1) * 1.34)) % 1240) - 45;
          const size = 13 + 31 * noise(31 * j);
          a(
            j % 3 ? 'star' : 'spark',
            x + 62 * Math.sin(j * 43 + r * 0.009),
            y,
            size,
            size,
            r * 0.4,
            fade * (0.35 + 0.51 * noise(2 * j)),
          );
        }
        a('dial', 257, 844 - 606 * k, 187, 187, 180 * k, 0.93 * fade * ease(201 - r, 0, 31));
        break;
      }
      case 166:
        base();
        break;
      case 167:
        club(q);
        screen('negativo', 980 - 50 * u, 530, 1501, -6 + 10 * u, 0.04, -0.02);
        a('film', 512 + q * 356, 1003, 1688, 135, 5);
        break;
      case 168:
        base();
        enterObj('route', 28, 354, 440, 591, 282, -6);
        for (let j = 0; j < 3; j++)
          enterObj('step', 36 + j * 19, 168 + 158 * j, 473 - 123 * (j % 2), 69, 131, -11 + j * 14);
        break;
      case 169:
        club(q);
        screen('jazz', 953, 560 - 49 * u, 1438, -8 + 16 * u, 0.05 - 0.1 * u, 0.035);
        dust(19);
        break;
      case 170:
        base();
        for (let j = 0; j < 5; j++) ribbon(214, 770 - 521 * u, j);
        break;
      case 171:
        venue('negativo', -1);
        break;
      case 172:
        base();
        enterObj('pencil', 133, 911, 889, 444, 86, -11);
        break;
      case 173:
        base();
        break;
      case 174:
        venue('cinema');
        stars(102, 1675, 250, 11, 139);
        break;
      case 175:
        base();
        break;
      // O mesmo espaço para duas mulheres que querem coisas opostas.
      case 179:
        base();
        tag('venvoice', 106, 442, 180, 650);
        break;
      case 180:
        desk(-1);
        a('sleeve', 1638, 417, 537, 537, 16, 0.94);
        screen('foto', 906 + 50 * u, 523, 1422 + 60 * u, -6 + 5 * u, 0.043, -0.018);
        a('pin', 866, 123, 92, 92);
        tag('levvoice', 89, 1405, 890, 557);
        break;
      case 184:
        base();
        break;
      case 185:
        venue('foto', 1);
        tag('secret', 15, 447, 869, 531);
        break;
      case 186:
        venue('visor', -1);
        enterObj('air', 18, 1427, 186, 395, 111, 3);
        break;
      case 187:
        base();
        break;
      case 188:
        base();
        break;
      case 189:
        venue('negativo', -1);
        break;
      case 190:
        base();
        a('lens', 304 + 96 * q, 733 - 154 * q, 366, 369, -6, enter(t - 62, 36) * end(23));
        break;
      case 191:
        base();
        break;
      case 192:
        base();
        enterObj('alarm', 92, 307, 479, 259, 237, 0);
        break;
      case 193: {
        city();
        screen('moldura', 960, 540, 1368 + 98 * u, 0, 0, 0.087 - 0.087 * u);
        for (let j = 0; j < 2; j++) {
          a('warning', 953, 78 + j * 920, 2102, 80, 0, enter(t, 15) * end());
          a('blot', 173 + 1577 * j, 212 + 621 * j, 473, 473, 0, 0.49 + 0.31 * Math.sin(t * 0.13));
          a('alarm', 169 + 1578 * j, 211 + 616 * j, 211, 193, 0, enter(t - 7, 17) * end());
        }
        break;
      }
      case 194:
        base();
        a('scan', 1382, 229 + q * 588, 836, 83, 3, 0.65 * ease(t, 56, 79) * end(35));
        break;
      case 195:
        base();
        break;
      case 196:
        base();
        break;
      case 197:
        venue('visor', -1);
        star(1027, 422, 29, 150, 'spark');
        break;
      case 198:
        base();
        break;
      case 199:
        base();
        enterObj('lens', 65, 314, 433, 427, 427, -17);
        break;
      case 200:
        venue('foto', -1);
        break;
      case 201:
        base();
        note('motive', 30, 575, 897, 456, -8);
        break;
      case 203:
        venue('negativo');
        break;
      case 204:
        base();
        call('sus', 12, 394, 822, 433);
        break;
      case 205:
        venue('foto');
        enterObj('alarm', 118, 1465, 782, 276, 254, 12);
        break;
      case 206:
        base();
        break;
      case 207:
        base();
        enterObj('heart', 79, 447, 333, 163, 143, -15);
        break;
      case 208:
        venue('jazz', -1);
        break;
      case 209:
        base();
        enterObj('question', 33, 1112, 272, 112, 152, 11);
        break;
      case 210:
        base();
        stars(44, 837, 510, 7, 171);
        break;
      case 211:
        base();
        break;
      case 212:
        base();
        call('yes', 0, 302, 485, 371);
        break;
      case 213:
        base();
        break;
      // III. A apresentação e o caso resolvido por um anúncio.
      case 214:
        base();
        break;
      case 215:
        base();
        light(153, 1123, 32 - 9 * u, 1588, 0.38);
        break;
      case 216: {
        club(q);
        screen('jazz', 960, 463, 1327 + 55 * u, -3 + 5 * u, 0.093 - 0.154 * u, -0.025);
        for (let j = 0; j < 3; j++) charts(31 + 16 * j, 476 + 512 * j, 933, 399, 17);
        break;
      }
      case 217:
        base();
        enterObj('folder', 59, 295, 414, 460, 335);
        enterObj('lens', 78, 365, 438, 281, 283, -4);
        break;
      case 218:
        base();
        break;
      case 219:
        base();
        enterObj('question', 12, 281, 389, 202, 283, -13);
        break;
      case 220:
        venue('visor');
        break;
      case 221:
        base();
        break;
      case 222:
        venue('negativo', -1);
        break;
      case 224:
        base();
        star(933, 509, 66, 235, 'spark');
        break;
      case 225:
        venue('visor', -1);
        enterObj('med', 80, 1428, 697, 323, 205, 8);
        stars(91, 1476, 682, 9, 188);
        break;
      case 226:
        base();
        enterObj('question', 30, 405, 357, 151, 203, -15);
        break;
      case 227:
        venue('negativo');
        break;
      case 228:
        base();
        a('scan', 574, 296 + 365 * ease(t, 62, 141), 975, 73, 0, ease(t, 60, 90) * end());
        break;
      case 229:
        base();
        star(1274, 602, 58, 137, 'spark');
        break;
      case 230:
        venue('visor', -1);
        a('scan', 1004, 175 + u * 657, 1383, 102, -4, 0.58 * end());
        break;
      case 231:
        base();
        break;
      case 232:
        base();
        break;
      case 233:
        base();
        enterObj('lens', 83, 1064, 697, 310, 310, -3);
        break;
      case 234:
        desk();
        screen('foto', 894 + 82 * u, 506, 1457, 6 - 7 * u, -0.04, 0.026);
        call('stolen', 42, 1414, 826, 482);
        strings(34, 318, 215, 1088, 759);
        break;
      case 235:
        base();
        break;
      case 236:
        base();
        break;
      case 237:
        venue('moldura');
        money(78, 6);
        break;
      case 238:
        evidence('lev', 49);
        break;
      // A cópia digital reutiliza os mesmos reflexos do aparelho de vigilância.
      case 240:
        base();
        break;
      case 241:
        base();
        a('scan', 970, 73 + 943 * ease(t, 39, 116), 1309, 156, 0, ease(t, 39, 50) * end());
        break;
      case 242:
        venue('visor');
        star(426, 644, 37, 179, 'spark');
        star(1269, 326, 60, 136, 'spark');
        break;
      case 243:
        base();
        enterObj('holo', 11, 355, 442, 368, 412);
        enterObj('mic', 31, 351, 433, 97, 199, 0);
        break;
      case 244:
      case 245:
      case 246:
        base();
        break;
      case 247:
        base();
        break;
      case 248:
        base();
        break;
      case 249:
        base();
        a('scan', 931, 218 + 523 * ease(t, 44, 139), 1003, 99, 0, 0.71 * ease(t, 35, 63) * end());
        break;
      case 250:
        venue('visor', -1);
        charts(72, 472, 798, 470, 16);
        break;
      case 252:
        base();
        enterObj('gold', 75, 327, 861, 278, 278, -13);
        break;
      case 253:
        base();
        stars(29, 1512, 457, 7, 172);
        break;
      case 254:
        venue('negativo', -1);
        break;
      // Retorno à mesa, ao calendário e ao PC da abertura.
      case 255:
        base();
        enterObj('paper', 43, 319, 435, 485, 266);
        enterObj('pencil', 83, 396, 486, 356, 68, -27);
        break;
      case 256:
        venue('folha');
        break;
      case 257:
        base();
        break;
      case 258:
        base();
        enterObj('calendar', 41, 309, 424, 396, 362, -8);
        break;
      case 259:
        base();
        break;
      case 260:
        venue('moldura', 1, 0.965);
        break;
      case 261:
        base();
        charts(14, 571, 878, 612, 19);
        break;
      case 262:
        base();
        call('nope', 9, 311, 409, 372);
        break;
      case 263:
        venue('negativo', -1);
        enterObj('mic', 65, 287, 776, 153, 301, -14);
        break;
      case 264:
        base();
        break;
      case 265:
        base();
        a('mic', 398, 447, 197, 398, -13, enter(t - 3, 27) * end());
        charts(63, 404, 719, 419, 17);
        enterObj('question', 100, 1456, 408, 193, 258, 12);
        break;
      case 266:
        base();
        break;
      case 267:
        base();
        file('sign', 28, 'ended', 79, 372, 382, 544);
        break;
      case 268:
        base();
        break;
      case 269:
        base();
        break;
      case 270:
        base();
        for (let j = 0; j < 3; j++)
          enterObj('tile', 24 + j * 21, 228 + 43 * j, 304 + 145 * j, 322, 147, -8 + 4 * j);
        break;
      case 271:
        base();
        break;
      // A solução, as partículas e o inventário.
      case 272:
        base();
        call('reveal', 91, 1449, 786, 441);
        break;
      case 273:
        base();
        break;
      case 274:
        venue('negativo', -1);
        break;
      case 275:
        base();
        stars(57, 962, 475, 13, 237);
        break;
      case 276:
        base();
        break;
      case 277:
        base();
        star(1224, 465, 82, 151, 'spark');
        break;
      case 278:
      case 279: {
        if (i === 278) venue('visor');
        else base();
        const j = i === 278 ? t - 105 : t + 53;
        const enterIn = ease(j, -24, 29),
          alpha = enterIn * ease(175 - j, 0, 26);
        const sx = 1236 - 210 * ease(j, 62, 132),
          sy = 785;
        a('slot', sx, sy, 206, 206, -4, alpha);
        for (let l = 0; l < 33; l++) {
          const k = sat((j - 1.58 * l) / 84);
          if (k <= 0 || k >= 1) continue;
          const mix = ease(k),
            x = 214 + noise(l) * 648,
            y = 198 + 578 * noise(l + 53);
          const w = (17 + 17 * noise(l + 28)) * (1 - 0.39 * k);
          a(
            l % 3 ? 'pixel' : 'pixelA',
            x + (sx - x) * mix,
            y + (sy - y) * mix - 246 * Math.sin(k * Math.PI),
            w,
            w,
            138 * k + 10 * l,
            Math.sin(k * Math.PI) ** 0.55,
          );
        }
        star(sx, sy, i === 279 ? 65 : 173, 238, 'spark');
        break;
      }
      case 280:
        base();
        star(422, 511, 73, 130, 'spark');
        break;
      case 281:
      case 283:
      case 284:
      case 285:
        base();
        break;
      case 286:
        venue('foto', -1);
        break;
      case 287:
        base();
        break;
      case 288:
        base();
        enterObj('pencil', 36, 363, 469, 446, 81, -27);
        break;
      case 289:
        base();
        break;
      case 290:
        base();
        break;
      case 291:
        desk();
        a('folder', 621, 476, 1062, 779, -12);
        screen('foto', 933 + 18 * q, 514, 1532, 4 - 6 * u, -0.037, 0.075);
        a('pin', 1168, 87, 95, 95, 15);
        dust(8);
        break;
      case 292:
        base();
        enterObj('mic', 39, 329, 421, 172, 331, -10);
        break;
      case 293:
        base();
        break;
      case 294:
        venue('visor');
        break;
      case 295:
        base();
        break;
      case 296:
        base();
        tag('fake', 28, 403, 872, 537);
        break;
      case 297:
        base();
        tag('fake2', 58, 403, 872, 537);
        charts(112, 1495, 785, 420);
        break;
      case 298:
        base();
        enterObj('eye', 29, 317, 432, 449, 226, 0);
        a('scan', 311, 342 + 119 * ease(t, 65, 114), 419, 45, 0, enter(t - 58, 10) * end());
        break;
      // A voz, o público e a volta ao letreiro.
      case 299:
        base();
        enterObj('question', 15, 404, 461, 164, 233, -16);
        enterObj('question', 62, 1467, 413, 177, 241, 17);
        break;
      case 300:
        base();
        enterObj('lp', 63, 158, 853, 225, 225);
        break;
      case 301:
        base();
        record(1, 288, 450, 311);
        break;
      case 302:
        venue('moldura', -1);
        break;
      case 303:
        base();
        enterObj('bubble', 25, 278, 409, 422, 253, -11);
        break;
      case 304:
        base();
        enterObj('heart', 76, 469, 478, 224, 197, -12);
        stars(82, 479, 481, 6, 125);
        break;
      case 305:
        base();
        enterObj('subscribe', 14, 351, 385, 505, 154, -9);
        enterObj('pinch', 38, 523, 467, 155, 154, 4);
        star(506, 401, 56, 110);
        break;
      case 306:
        base();
        break;
      case 307: {
        // O cartão congelado do autor continua em exibição, com movimento no ambiente.
        const k = t - 147;
        if (k < 0) {
          base();
          break;
        }
        const r = ease(k, 0, 72),
          d = ease(k, 59, 736);
        const tracking = 1 - ease(k, 724, 805);
        city(-1, false);
        light(235, 947, 24 + 23 * Math.sin(k * 0.0094), 1584, 0.84 * tracking);
        light(1704, 931, -23 - 26 * Math.sin(k * 0.0094 + 0.44), 1640, 0.87 * tracking);
        a('car', 2338 - 5.21 * k, 137 + 29 * Math.sin(k / 86), 211, 47, 181, 0.88);
        a('car', -289 + 3.23 * k, 910 - 92 * Math.sin(k / 110), 318, 69, -5, 0.88);
        const w = 2030 - 747 * r + 90 * d;
        const y = 540 - 67 * r - 14 * d;
        screen('cinema', 960, y, w, 3.1 * r - 4.3 * d, 0.086 * r - 0.154 * d, 0.044 * r - 0.051 * d);
        a('banner', 966, 1190 - 324 * enter(k - 63, 69), 813, 233, 0, ease(k, 61, 90));
        a('star', 566, 871, 117, 117, 60 * q, tracking * (0.62 + 0.32 * Math.sin(0.039 * k)));
        a('star', 1325, 871, 117, 117, -70 * q, tracking * (0.59 + 0.37 * Math.cos(0.042 * k)));
        for (let h = 0; h < 4; h++)
          a(
            'dust',
            133 + 537 * h + 52 * Math.sin(k * 0.01 + h),
            747 - ((k * 0.45 + h * 108) % 550),
            690,
            490,
            0,
            0.57 * tracking,
          );
        a('shade', 960, 540, 1920, 1080, 0, ease(t, len - 57, len - 1));
        break;
      }
      default:
        base();
    }
  };
  scene();
  return plan;
}
