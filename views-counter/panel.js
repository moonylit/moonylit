// Draws the "grid.exe" profile views panel as one self-contained animated SVG.
// drawPanel({ count, prev }) returns the SVG text. prev defaults to count - 1.
const W = 1000, H = 350, CELL = 2, COLS = 54, ROWS = 112;
const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono','Courier New',monospace";

const DIGITS = {
  0: ['01110', '11011', '11011', '11011', '11011', '11011', '01110'],
  1: ['00110', '01110', '00110', '00110', '00110', '00110', '01111'],
  2: ['11110', '00011', '00011', '01110', '11000', '11000', '11111'],
  3: ['11110', '00011', '00011', '01110', '00011', '00011', '11110'],
  4: ['11011', '11011', '11011', '11111', '00011', '00011', '00011'],
  5: ['11111', '11000', '11000', '11110', '00011', '00011', '11110'],
  6: ['01110', '11000', '11000', '11110', '11011', '11011', '01110'],
  7: ['11111', '00011', '00011', '00110', '00110', '01100', '01100'],
  8: ['01110', '11011', '11011', '01110', '11011', '11011', '01110'],
  9: ['01110', '11011', '11011', '01111', '00011', '00011', '01110'],
};
const TINY = {
  M: ['10001', '11011', '10101', '10001', '10001'], N: ['1001', '1101', '1101', '1011', '1001'], n: ['111', '101', '101', '101', '101'],
  Y: ['101', '101', '010', '010', '010'], L: ['100', '100', '100', '100', '111'], T: ['111', '010', '010', '010', '010'],
  G: ['111', '100', '101', '101', '111'], S: ['111', '100', '111', '001', '111'], U: ['101', '101', '101', '101', '111'],
  D: ['110', '101', '101', '101', '110'], O: ['111', '101', '101', '101', '111'], B: ['110', '101', '110', '101', '110'],
  I: ['1', '1', '1', '1', '1'], H: ['101', '101', '111', '101', '101'], P: ['111', '101', '111', '100', '100'],
  E: ['111', '100', '110', '100', '111'], V: ['101', '101', '101', '101', '010'], C: ['111', '100', '100', '100', '111'],
  0: ['111', '101', '101', '101', '111'], 4: ['101', '101', '111', '001', '001'], Z: ['111', '001', '010', '100', '111'],
  A: ['111', '101', '111', '101', '101'], F: ['111', '100', '110', '100', '100'], R: ['110', '101', '110', '101', '101'],
  K: ['101', '101', '110', '101', '101'], X: ['101', '101', '010', '101', '101'], '#': ['01010', '11111', '01010', '11111', '01010'], '>': ['100', '010', '001', '010', '100'], _: ['000', '000', '000', '000', '111'],
  ' ': ['0', '0', '0', '0', '0'],
};

// Eleven colour schemes. Colours only hint at a team; the marks are made up.
// c body, s second colour, a accent, w wings, n nose, h helmet, d digit, o digit outline, m mark on the rear wing.
const CARS = [
  { id: 'papaya',  name: 'Papaya, sky and black',       c: '#ff8000', s: '#1d1d20', a: '#36c5ff', w: '#ff8000', n: '#ff8000', h: '#e8ff3a', d: '#ffffff', o: '#1d1d20', m: 'LGTM',   mc: '#1d1d20', t: '#ffffff', side: 'NO BUGS', sc: '#1d1d20', tip: 'OK', tc: '#1d1d20' },
  { id: 'green',   name: 'Racing green and lime',  c: '#04705c', s: '#03493d', a: '#cfe800', w: '#04705c', n: '#04705c', h: '#cfe800', d: '#ffffff', o: '#022a23', m: 'SHIP IT', mc: '#cfe800', t: '#f3f6e8', side: 'DEPLOY', sc: '#cfe800', tip: 'GO', tc: '#cfe800' },
  { id: 'red',     name: 'Red and white',          c: '#e0101c', s: '#a80a14', a: '#ffffff', w: '#e0101c', n: '#e0101c', h: '#f5e23c', d: '#ffffff', o: '#3a0206', m: 'MNYLT',  mc: '#ffffff', t: '#ffd23f', side: 'MOONLIT', sc: '#ffffff', tip: 'MNYLT', tc: '#ffffff' },
  { id: 'silver',  name: 'Silver, black and teal', c: '#c3c9cd', s: '#15171a', a: '#00e0c6', w: '#c3c9cd', n: '#c3c9cd', h: '#00e0c6', d: '#ffffff', o: '#15171a', m: 'SUDO',   mc: '#15171a', t: '#5d666c', side: 'ROOT', sc: '#00e0c6', tip: '#', tc: '#15171a' },
  { id: 'pinkblue', name: 'Blue and pink',         c: '#0a7fe0', s: '#ff7fbf', a: '#ff7fbf', w: '#ff7fbf', n: '#0a7fe0', h: '#ffffff', d: '#ffffff', o: '#052c57', m: 'COLD BUG', mc: '#052c57', t: '#ffffff', side: 'HOTFIX', sc: '#052c57', tip: 'BUG', tc: '#ffffff' },
  { id: 'navy',    name: 'Navy, red and yellow',   c: '#1c2a78', s: '#101a50', a: '#e8112d', w: '#1c2a78', n: '#ffcc00', h: '#ffffff', d: '#ffcc00', o: '#080d2c', m: '404',    mc: '#ffcc00', t: '#5a6fe0', side: 'NOT FOUND', sc: '#ffcc00', tip: '404', tc: '#101a50' },
  { id: 'white',   name: 'White and electric blue', c: '#f1f3f7', s: '#2449ff', a: '#e8112d', w: '#2449ff', n: '#f1f3f7', h: '#2449ff', d: '#2449ff', o: '#ffffff', m: 'TODO',  mc: '#ffffff', t: '#9db4ff', side: 'LATER', sc: '#2449ff', tip: 'TODO', tc: '#2449ff' },
  { id: 'titan',   name: 'Titanium and hot red',   c: '#8f9499', s: '#17181a', a: '#ff3b1f', w: '#ff3b1f', n: '#8f9499', h: '#17181a', d: '#ffffff', o: '#17181a', m: 'BUILD',  mc: '#17181a', t: '#d5dadd', side: 'DEBUG', sc: '#ff3b1f', tip: 'RUN', tc: '#17181a' },
  { id: 'split',   name: 'Half black, half white', c: '#17171a', s: '#f4f4f4', a: '#b9a46a', w: '#44444c', n: '#17171a', h: '#b9a46a', d: '#ffffff', o: '#55585e', m: 'CTO',    mc: '#ffffff', t: '#8a8f98', side: 'MEETING', sc: '#a08a48', tip: '', tc: '' },
  { id: 'royal',   name: 'Royal blue and sky',     c: '#1238c4', s: '#0a1f78', a: '#6fd0ff', w: '#0a1f78', n: '#6fd0ff', h: '#e8112d', d: '#ffffff', o: '#061244', m: 'PING',   mc: '#6fd0ff', t: '#ffffff', side: 'UPTIME', sc: '#ffffff', tip: 'PING', tc: '#0a1f78' },
  { id: 'mono',    name: 'White, black and red',   c: '#f1f1f1', s: '#141414', a: '#e6002b', w: '#e6002b', n: '#141414', h: '#e6002b', d: '#141414', o: '#ffffff', m: 'VOID',   mc: '#ffffff', t: '#8b8b8b', side: 'NULL', sc: '#141414', tip: '0', tc: '#e6002b' },
];

const px = (cells, size, ox = 0, oy = 0) => {
  // cells: Map "x,y" -> true. Runs along a row become one rectangle in the path.
  let d = '';
  for (const [y, xs] of cells) {
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length;) {
      let j = i; while (xs[j + 1] === xs[j] + 1) j++;
      const w = (xs[j] - xs[i] + 1) * size;
      d += `M${ox + xs[i] * size} ${oy + y * size}h${w}v${size}h-${w}z`;
      i = j + 1;
    }
  }
  return d;
};
const glyphs = (rows, size, ox, oy) => {
  const m = new Map();
  rows.forEach((r, y) => { const xs = [...r].flatMap((c, x) => c === '1' ? [x] : []); if (xs.length) m.set(y, xs); });
  return px(m, size, ox, oy);
};
const tiny = (text, size, cx, y, fill) => {
  const w = [...text].reduce((n, c) => n + TINY[c][0].length + 1, -1) * size;
  let x = cx - w / 2, d = '';
  for (const c of text) { d += glyphs(TINY[c], size, x, y); x += (TINY[c][0].length + 1) * size; }
  return `<path d="${d}" fill="${fill}"/>`;
};

// Turns a grid of booleans into one short path of rectangles, in grid units.
function outline(on, cols, rows) {
  const open = new Map(); let d = '';
  const close = ([x, w, y0], y) => { d += `M${x} ${y0}h${w}v${y - y0}h-${w}z`; };
  for (let y = 0; y <= rows; y++) {
    const runs = new Set();
    if (y < rows) for (let x = 0; x < cols;) {
      if (!on(x, y)) { x++; continue; }
      const x0 = x; while (x < cols && on(x, y)) x++;
      runs.add(x0 * 1000 + x - x0);
    }
    for (const [key, run] of open) if (!runs.has(key)) { close(run, y); open.delete(key); }
    for (const key of runs) if (!open.has(key)) open.set(key, [Math.floor(key / 1000), key % 1000, y]);
  }
  return d;
}
const mix = (hex, to, f) => '#' + [1, 3, 5].map(i => {
  const a = parseInt(hex.slice(i, i + 2), 16), b = parseInt(to.slice(i, i + 2), 16);
  return Math.round(a + (b - a) * f).toString(16).padStart(2, '0');
}).join('');
// Half width of the bodywork at each row, joined up from a few points.
const SHAPE = [[0, 1], [2, 2.6], [16, 3], [28, 4.6], [36, 7], [47, 8], [50, 14], [54, 18], [60, 19], [76, 18.6], [84, 16], [91, 11], [98, 7.5], [104, 6]];
const halfWidth = y => {
  for (let i = 1; i < SHAPE.length; i++) if (y <= SHAPE[i][0]) {
    const [y0, a] = SHAPE[i - 1], [y1, b] = SHAPE[i];
    return a + (b - a) * (y - y0) / (y1 - y0);
  }
  return 0;
};
const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
// The paint at distance o from the centre line in row y. right is true on the right-hand side.
// Every design is our own, built round the word on its wing. Rows 56 to 86 near the centre stay calm for the digit.
function paint(k, o, y, right) {
  const edge = halfWidth(y), in_ = edge - o, x = right ? o : -1 - o;
  const { c, s, a, t, n } = k, mod = (v, m) => ((v % m) + m) % m;
  const flank = o >= 13 && y > 55 && y < 88;
  switch (k.id) {
    case 'red': { // moonlit: white wings of light, gold pinstripe, a crescent and stars on the tail
      const moon = (x + .5) ** 2 + (y - 92) ** 2 < 27 && (x - 2) ** 2 + (y - 90.5) ** 2 > 16;
      if (moon) return t;
      if (y < 4) return a; if (y < 6) return t;
      if (y < 36) return o >= 1 + (y - 6) * .1 + 1.4 ? a : c;
      const e = 4 + (y - 44) * .8;
      if (y >= 44 && y < 60) { if (Math.abs(o - e) < 1) return t; if (o > e && o < e + 5) return a; if (o >= e + 5) return s; }
      if (flank) return in_ < 1.6 ? t : s;
      if (y > 84 && [[8, 87], [11, 86], [8, 91]].some(([p, q]) => o === p && y === q)) return a;
      return y > 98 ? s : c;
    }
    case 'papaya': { // approved: stacked chevrons, like ticks, running off the shoulders
      if (y < 2) return a;
      if (y < 36) return mod(y + o, 12) < 2 && y < 30 && y > 18 ? s : o === 0 ? t : n;
      const v = y - o * .8;
      if (y < 58 && v > 36) return v < 39 ? s : v < 40.5 ? t : v < 43 ? a : c;
      if (flank) return in_ < 2 ? a : c;
      const w = y + o * .8;
      return w > 94 && w < 96 ? t : w >= 96 && w < 99 ? a : w >= 99 ? s : c;
    }
    case 'silver': { // superuser: scan lines and dither falling into black, with teal light along the edge
      if (y < 2) return a;
      if (y < 36) return y > 18 && y % 4 === 0 ? t : o === 0 && y > 21 ? a : n;
      if (flank && in_ < 1.6) return a;
      if (y > 88 && y < 98 && mod(y, 3) === 0) return a;
      const d = (y - 47) / 18 * 16 > BAYER[y % 4][o % 4];
      return d ? s : y > 38 && y % 4 === 0 ? t : c;
    }
    case 'pinkblue': { // cold bug: a screen glitch, slices of paint slipped sideways
      if (y < 3) return s;
      const slip = [0, 3, -2, 5, 1, -4, 2][mod(Math.floor(y / 3), 7)];
      if (y < 36) return y > 24 && Math.abs(x + slip) < 2 ? s : n;
      if (y < 57) return x + slip * 1.6 > 3 && y > 45 ? (mod(y, 3) === 0 ? t : s) : c;
      if (flank) return in_ < 1.4 ? t : s;
      return y > 87 ? (mod(Math.floor(y / 2) + (o >> 2), 3) ? c : t) : s;
    }
    case 'navy': { // not found: missing blocks breaking away from the flanks
      const block = mod((o >> 1) * 5 + (y >> 1) * 3 + (o >> 1) * (y >> 2), 7);
      if (y < 2) return a;
      if (y < 36) return y > 24 && y < 32 && block < 2 + (y - 24) / 2 ? s : y >= 32 ? c : n;
      if (y > 45 && y < 57 && o > 5) return block < (o - 4) / 3 ? a : block === 5 ? t : c;
      if (flank) return in_ < 1.6 ? a : s;
      if (y > 86 && y < 100) return block < 2 ? a : block === 4 ? n : s;
      return c;
    }
    case 'green': { // ship it: a wake of waves and a load line
      const wave = Math.sin(o * .55 + 1) * 2;
      if (y < 3) return a;
      if (y < 36) return o >= halfWidth(y) - 1.4 && y > 8 ? a : n;
      for (const [r, col] of [[47, a], [50, s], [53, t]]) if (y < 58 && Math.abs(y - r - wave) < 1.1 && o > 5) return col;
      if (flank) return in_ < 1.4 ? t : in_ < 2.6 ? a : s;
      for (const [r, col] of [[89, a], [92, t], [95, a]]) if (Math.abs(y - r - wave * .6) < .8) return col;
      return y > 97 ? s : c;
    }
    case 'white': { // to do: squared paper with ticked boxes
      if (y < 3) return a;
      if (y < 36) return y % 6 === 0 && y < 34 ? t : o === 0 && y > 20 ? a : n;
      if (y >= 46 && y < 57 && o > 4) return y % 4 === 0 || o % 4 === 0 ? s : o + y > 66 ? a : c;
      if (flank) return in_ < 1.4 ? a : in_ < 2.6 ? s : t;
      if (y > 86) return y < 89 ? s : (y - 89) % 4 === 0 || o % 4 === 3 ? t : y > 97 ? s : c;
      return c;
    }
    case 'titan': { // build: bare metal with hazard tape
      const tape = mod(o + y, 6) < 3;
      if (y < 5) return y % 2 ? a : s;
      if (y < 36) return y > 26 && y < 33 ? (tape ? a : s) : o === 0 ? t : n;
      if (y > 50 && y < 56) return tape ? a : s;
      if (y === 50 || y === 56) return t;
      if (flank) return in_ < 1.6 ? a : s;
      return y > 86 && y < 92 ? (tape ? a : s) : y >= 92 ? s : c;
    }
    case 'split': { // chief of it all: half and half, a chequered seam and double pinstripes
      const base = right ? s : c, other = right ? c : s;
      if (y > 14 && y < 34 && o < 2) return mod((y >> 1) + (o >> 0), 2) ? base : other;
      if (y < 36) return y < 3 ? a : base;
      if (y > 85 && y < 100 && o < 4) return mod((y >> 1) + (o >> 1), 2) ? base : other;
      if (y > 45 && y < 57 && (Math.abs(o - (y - 42)) < .9 || Math.abs(o - (y - 38)) < .9)) return a;
      if (flank) return in_ < 1.4 ? a : base;
      return base;
    }
    case 'royal': { // ping: rings spreading from the cockpit
      const ring = Math.hypot(o, (y - 46) * 1.15);
      if (y < 2) return t;
      if (y < 36) return y > 24 && mod(ring, 4) < 1 ? c : n;
      if (y < 57 && ring > 8) return mod(ring, 5) < 1.2 ? t : mod(ring, 5) < 2.4 ? a : c;
      if (flank) return in_ < 1.6 ? a : s;
      return y > 86 && mod(y - 86, 4) < 1 ? a : y > 93 ? s : c;
    }
    case 'mono': { // void: paint pulled into the dark, dot by dot
      const pull = (y - 88) / 10 * 16;
      if (y < 3) return a;
      if (y < 36) return y > 22 && (y - 22) / 14 * 16 > BAYER[y % 4][o % 4] ? c : n;
      if (y > 46 && y < 57 && o > 6) return (o - 6) / 10 * 16 > BAYER[y % 4][o % 4] ? s : c;
      if (flank) return in_ < 1.6 ? s : in_ < 3 ? a : c;
      return y > 87 && pull > BAYER[y % 4][o % 4] ? s : y === 87 ? a : c;
    }
  }
}

// One car seen from above, nose up, without its digit.
function carBody(k) {
  const g = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  const set = (o, y, col) => { if (o >= 0 && o < 27 && y >= 0 && y < ROWS) { g[y][27 + o] = col; g[y][26 - o] = col; } };
  const box = (a, b, y0, y1, col) => { for (let y = y0; y <= y1; y++) for (let o = a; o <= b; o++) set(o, y, col); };
  const line = (o0, y0, o1, y1, col) => { for (let o = o0; o <= o1; o++) set(o, Math.round(y0 + (y1 - y0) * (o - o0) / (o1 - o0)), col); };
  const TYRE = '#08080a', WALL = '#3a3a42', SHINE = '#6a6a74', ARM = '#85858d', DARK = '#101013';

  // wishbones
  for (const [a, b, c, d] of [[23, 26, 34, 30], [80, 85, 97, 92]]) {
    line(4, a, 20, b, ARM); line(4, c, 20, d, ARM); line(4, c - 4, 20, d - 1, WALL);
  }
  // floor, a little wider than the side pods
  for (let y = 55; y < 92; y++) box(0, Math.round(Math.min(20, halfWidth(y) + 2)), y, y, DARK);
  // tyres with round shoulders, a lighter crown and a coloured band on the outer wall
  const tyre = (inner, y0, y1) => {
    for (let y = y0; y <= y1; y++) {
      const cut = Math.max(0, 2 - Math.min(y - y0, y1 - y));
      box(inner + cut, 26 - cut, y, y, TYRE);
    }
    box(inner + 2, inner + 3, y0 + 3, y1 - 3, WALL); box(inner + 2, inner + 2, y0 + 5, y0 + 9, SHINE);
    box(26, 26, y0 + 3, y1 - 3, k.a); box(26, 26, y0 + 8, y0 + 9, '#ffffff'); box(26, 26, y1 - 9, y1 - 8, '#ffffff'); box(25, 25, y0 + 3, y1 - 3, WALL);
    for (let y = y0 + 4; y < y1 - 2; y += 4) set(inner + 4, y, WALL);
  };
  tyre(20, 19, 38); tyre(19, 78, 102);
  box(18, 19, 26, 31, WALL);

  // front wing: a swept main plane and two flaps, then the end plates
  for (let o = 2; o <= 24; o++) {
    const y = Math.round(4 + o * o * .009);
    box(o, o, y, y, mix(k.w, '#ffffff', .35)); box(o, o, y + 1, y + 3, o > 19 ? k.t : k.w); box(o, o, y + 4, y + 4, mix(k.w, '#000000', .45));
    if (o > 4) { box(o, o, y + 5, y + 6, o > 16 && o < 19 ? k.t : k.a); if (o > 7 && o < 23) box(o, o, y + 8, y + 8, k.s); }
  }
  box(25, 26, 5, 17, k.s); box(25, 25, 5, 17, mix(k.s, '#ffffff', .25));

  // bodywork with the livery, shaded along its edge
  for (let y = 0; y < 105; y++) {
    const hw = halfWidth(y);
    for (let o = 0; o < hw; o++) for (const right of [false, true]) {
      let col = paint(k, o, y, right);
      if (o >= hw - 1 && hw > 5) col = mix(col, '#000000', .35);
      g[y][right ? 27 + o : 26 - o] = col;
    }
  }
  // air intakes, mirrors, cockpit, helmet and halo
  box(9, 14, 50, 50, DARK); box(9, 13, 49, 49, DARK);
  box(9, 11, 41, 42, k.a); box(8, 8, 42, 42, ARM);
  for (let y = 37; y <= 53; y++) box(0, Math.round(4.4 * Math.sqrt(Math.max(0, 1 - ((y - 45) / 8.6) ** 2))), y, y, DARK);
  for (let y = 43; y <= 50; y++) box(0, Math.round(3 * Math.sqrt(Math.max(0, 1 - ((y - 46.5) / 4) ** 2))), y, y, k.h);
  box(0, 2, 44, 45, DARK); set(2, 44, '#7fd8ff'); box(0, 0, 46, 50, k.s); box(2, 2, 47, 48, k.t);
  for (let y = 39; y <= 49; y++) set(Math.round(4.6 * Math.sqrt(Math.max(0, 1 - ((y - 48) / 9.5) ** 2))), y, y % 5 ? k.t : k.s);
  box(0, 0, 36, 41, k.t); box(0, 1, 52, 54, DARK);
  // spine, rain light and rear wing
  if (k.id !== 'red') box(0, 0, 91, 99, mix(k.c, '#ffffff', .3)); box(0, 1, 98, 99, '#ff2a2a');
  box(0, 18, 101, 111, k.w); box(0, 18, 100, 100, k.a); box(0, 18, 101, 101, mix(k.w, '#000000', .3)); box(15, 18, 102, 111, k.a); box(14, 14, 102, 111, k.t); box(0, 18, 111, 111, mix(k.w, '#000000', .3));
  box(19, 20, 97, 111, k.s); box(19, 19, 97, 111, mix(k.s, '#ffffff', .25));

  // Each colour is also laid under the colours painted after it, so no gaps show when the picture is scaled.
  const cols = [];
  g.forEach(row => row.forEach(c => { if (c && !cols.includes(c)) cols.push(c); }));
  const count = c => g.reduce((n, row) => n + row.filter(v => v === c).length, 0);
  const size = new Map(cols.map(c => [c, count(c)]));
  cols.sort((a, b) => size.get(b) - size.get(a));
  const out = cols.map(c => `<path d="${outline((x, y) => g[y][x] === c, COLS, ROWS)}" fill="${c}"/>`).join('');
  // small marks: along both side pods, and up the nose
  const upright = (text, size, cx, cy, turn, fill) => `<g transform="translate(${cx} ${cy}) rotate(${turn})">${tiny(text.replaceAll('N', 'n'), size, 0, -2.5 * size, fill)}</g>`;
  const marks = upright(k.side, 1.4, 23.5, 140, -90, k.sc) + upright(k.side, 1.4, 84.5, 140, 90, k.sc) + (k.tip ? upright(k.tip, 1.2, 54, 27, -90, k.tc) : '');
  const under = `<path d="${outline((x, y) => g[y][x], COLS, ROWS)}" fill="${mix(k.c, '#000000', .5)}"/>`;
  return `<g transform="scale(${CELL})">${under}${out}</g>${tiny(k.m, k.m.length > 7 ? 1.5 : 2, 54, k.m.length > 7 ? 209 : 208, k.mc)}${marks}`;
}

// The 5 x 7 digits, drawn four times finer with their corners rounded (the Scale2x rule, twice).
const FINE = {};
function fineDigit(n) {
  if (FINE[n]) return FINE[n];
  let a = DIGITS[n].map(r => [...r].map(Number));
  for (let t = 0; t < 2; t++) {
    const at = (x, y) => a[y]?.[x] ?? 0, b = [];
    a.forEach((row, y) => {
      const top = [], low = [];
      row.forEach((e, x) => {
        const u = at(x, y - 1), l = at(x - 1, y), r = at(x + 1, y), d = at(x, y + 1), go = u !== d && l !== r;
        top.push(go && l === u ? l : e, go && u === r ? r : e); low.push(go && l === d ? l : e, go && d === r ? r : e);
      });
      b.push(top, low);
    });
    a = b;
  }
  const on = (x, y) => a[y]?.[x], near = (x, y) => {
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (Math.abs(dx) + Math.abs(dy) < 4 && on(x + dx, y + dy)) return true;
  };
  return FINE[n] = { fill: outline(on, 20, 28), edge: outline((x, y) => near(x - 2, y - 2), 24, 32) };
}
const digitShapes = n => `<path id="e${n}" transform="translate(30 110) scale(2)" d="${fineDigit(n).edge}"/><path id="d${n}" transform="translate(34 114) scale(2)" d="${fineDigit(n).fill}"/>`;
const carDigit = (k, n) => `<g fill="${k.o}"><path transform="translate(30 110) scale(2)" d="${fineDigit(n).edge}"/></g><g fill="${k.d}"><path transform="translate(34 114) scale(2)" d="${fineDigit(n).fill}"/></g>`;
const BODY = {}; // drawn once, then reused
const FLAME = `<path d="M46 224h16v8h-4v8h-4v8h-4v-8h-4z" fill="#ff8a1f"/><path d="M50 224h8v8h-4v6h-2v-6h-2z" fill="#fff3a0"/>`;
const drawCar = (k, n) => `<use href="#car-${k.id}"/><use href="#e${n}" fill="${k.o}"/><use href="#d${n}" fill="${k.d}"/>`;

const bigNumber = (text, size, cx, y, fill) => {
  const wide = c => c === ',' ? 2 : 6;
  let x = cx - ([...text].reduce((n, c) => n + wide(c), -1) * size) / 2, d = '';
  for (const c of text) {
    d += c === ',' ? `M${x} ${y + 6 * size}h${size}v${size * 2}h-${size}z` : glyphs(DIGITS[c], size, x, y);
    x += wide(c) * size;
  }
  return `<path d="${d}" fill="${fill}"/>`;
};
const commas = n => String(n).replace(/\B(?=(\d{3})+$)/g, ',');

function windowFrame(x, y, w, h, title, t) {
  const cx = x + w / 2, half = title.length * 3.6 + 14;
  return `<rect x="${x + 7}" y="${y + 7}" width="${w}" height="${h}" fill="url(#dith)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${t.bg}" stroke="${t.edge}" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="20" fill="${t.bar}"/><rect x="${x + 7}" y="${y + 6}" width="8" height="8" fill="none" stroke="${t.ink}" stroke-width="1.5"/><rect x="${x + 9.5}" y="${y + 8.5}" width="3" height="3" fill="${t.ink}"/><path d="M${x + 24} ${y + 8.5}H${cx - half}M${x + 24} ${y + 11.5}H${cx - half}M${cx + half} ${y + 8.5}H${x + w - 24}M${cx + half} ${y + 11.5}H${x + w - 24}" stroke="${t.ink}" stroke-opacity=".7"/><text x="${cx}" y="${y + 14}" font-size="10" fill="${t.ink}" font-weight="700" text-anchor="middle" letter-spacing="1">${title}</text><path d="M${x + w - 16} ${y + 6}l8 8M${x + w - 8} ${y + 6}l-8 8" stroke="${t.ink}" stroke-width="1.5"/>`;
}

function drawPanel({ count, prev = Math.max(0, count - 1) }) {
  const lanes = Math.max(5, String(count).length);
  const now = String(count).padStart(lanes, '0'), was = String(prev).padStart(lanes, '0');
  const laneW = 700 / lanes, scale = Math.min(1, laneW / 140);
  const X0 = 26, TOP = 39, BOTTOM = 330, REST = 90 + (1 - scale) * 110;
  const GO = 2.6, LOOP = 8 * lanes, FIRST = 7;          // seconds: lights out, full loop, first swap
  // Every lane has its own two cars (three in the last lane), so no two cars on the grid match.
  // They take turns as the digit changes, and the garage moves round one place every 100 views.
  const garage = Math.floor((prev + 50) / 100);
  const scheme = (n, lane) => {
    const place = lanes - 1 - lane, step = Math.floor(n / 10 ** place);
    return CARS[(garage + (place ? 1 + place * 2 + step % 2 : step % 3)) % CARS.length];
  };
  const used = new Set(), numerals = new Set([...now, ...was]);
  const car = (k, n) => { used.add(k); return drawCar(k, n); };
  const s = v => +v.toFixed(2);

  let track = '', cars = '', lamps = '';
  for (let i = 0; i < lanes; i++) {
    const cx = X0 + laneW * (i + .5), x = cx - 54 * scale;
    const changed = now[i] !== was[i], a = scheme(count, i);
    const b = scheme(count + 10 ** (lanes - 1 - i), i);
    const swap = FIRST + (lanes - 1 - i) * 4;            // the last digit swaps first
    if (i) track += `<path d="M${s(X0 + laneW * i)} ${TOP}V${BOTTOM}" stroke="#e8e8e8" stroke-opacity=".3" stroke-width="3" stroke-dasharray="16 14"/>`;
    const bw = 58 * scale;
    track += `<path d="M${s(cx - bw)} ${s(REST + 18)}V${s(REST - 9)}H${s(cx + bw)}V${s(REST + 18)}" fill="none" stroke="#e8e8e8" stroke-width="4"/>`;
    track += `<path d="M${s(cx - 46 * scale)} ${s(REST + 190 * scale)}V${BOTTOM}M${s(cx + 46 * scale)} ${s(REST + 190 * scale)}V${BOTTOM}" stroke="#0b0b0b" stroke-width="${s(12 * scale)}" stroke-dasharray="10 4"/>`;

    const put = (cls, style, rest, inner) => `<g transform="translate(${s(x)} ${s(REST)}) scale(${s(scale)})"><g class="${cls}" style="${style}"${rest ? '' : ' transform="translate(0 340)"'}>${inner}</g></g>`;
    const smoke = [[0, 212, 20], [26, 224, 12], [70, 224, 12], [88, 212, 20], [10, 236, 12], [86, 236, 12]]
      .map(([sx, sy, r]) => `<rect x="${sx}" y="${sy}" width="${r}" height="${r}"/>`).join('');
    const fx = (cls, style) => `<g transform="translate(${s(x)} ${s(REST)}) scale(${s(scale)})"><g class="${cls}" style="${style}" opacity="0" fill="#cfcfd6">${smoke}</g></g>`;

    cars += fx('fxl', `animation-delay:${swap}s`);
    if (changed) {
      cars += fx('fx1', '');
      cars += put('old', '', false, `<g class="f1" opacity="0">${FLAME}</g>` + car(scheme(prev, i), was[i]));
    }
    cars += put(changed ? 'new' : 'stay', changed ? `animation-delay:${GO + .45}s,${swap}s` : `animation-delay:${swap}s`, true,
      `<g class="fa" style="animation-delay:${swap}s" opacity="0">${FLAME}</g>` + car(a, now[i]));
    cars += put('next', `animation-delay:${swap}s`, false,
      `<g class="fb" style="animation-delay:${swap}s" opacity="0">${FLAME}</g>` + car(b, now[i]));

    // start lights: one gantry box over each lane
    const box = `<rect x="${s(cx - 30)}" y="46" width="60" height="24" fill="#0a0a0a" stroke="#3a3a3a" stroke-width="2"/>`;
    const dot = (dx, col, cls = '', st = '') => `<rect x="${s(cx + dx)}" y="51" width="14" height="14" fill="${col}"${cls ? ` class="${cls}" style="${st}" opacity="0"` : ''}/>`;
    lamps += box + dot(-20, '#3a1010') + dot(6, '#0f3016')
      + dot(-20, '#ff3b30', 'lt', `animation-delay:${s(.4 + i * 1.6 / (lanes - 1))}s;animation-duration:${s(GO - .4 - i * 1.6 / (lanes - 1))}s`)
      + dot(-20, '#ff3b30', 'lr', `animation-delay:${s(swap - 1.6)}s`)
      + dot(6, '#39d353', 'g1', '') + dot(6, '#39d353', 'lg', `animation-delay:${swap}s`);
  }

  // red and white kerbs on both edges
  let kerb = '';
  for (let y = TOP, j = 0; y < BOTTOM; y += 12, j++) for (const kx of [16, 728]) kerb += `<rect x="${kx}" y="${y}" width="8" height="${Math.min(12, BOTTOM - y)}" fill="${j % 2 ? '#e8e8e8' : '#e5322d'}"/>`;

  const pc = t => `${+(t / LOOP * 100).toFixed(3)}%`, half = LOOP / 2;
  const css = `text{font-family:${MONO}}
.old,.new,.stay,.next{will-change:transform}
.old{animation:old .75s ${GO}s cubic-bezier(.6,0,.9,.45) both}
@keyframes old{0%{transform:translateY(0)}12%{transform:translateY(5px)}100%{transform:translateY(-340px)}}
.new{animation:in .95s cubic-bezier(.15,.7,.25,1) both,la ${LOOP}s linear infinite}
@keyframes in{0%{transform:translateY(340px)}72%{transform:translateY(-9px)}100%{transform:translateY(0)}}
.stay{animation:la ${LOOP}s linear infinite}
.next{animation:lb ${LOOP}s linear infinite both}
@keyframes la{0%{transform:translateY(0);animation-timing-function:cubic-bezier(.6,0,.9,.45)}${pc(.75)}{transform:translateY(-340px);animation-timing-function:steps(1,start)}${pc(.8)},${pc(half + .45)}{transform:translateY(340px);animation-timing-function:cubic-bezier(.15,.7,.25,1)}${pc(half + 1.2)}{transform:translateY(-9px)}${pc(half + 1.4)},100%{transform:translateY(0)}}
@keyframes lb{0%,${pc(.45)}{transform:translateY(340px);animation-timing-function:cubic-bezier(.15,.7,.25,1)}${pc(1.2)}{transform:translateY(-9px)}${pc(1.4)},${pc(half)}{transform:translateY(0);animation-timing-function:cubic-bezier(.6,0,.9,.45)}${pc(half + .75)}{transform:translateY(-340px);animation-timing-function:steps(1,start)}${pc(half + .8)},100%{transform:translateY(340px)}}
.f1{animation:fl .75s ${GO}s steps(1) forwards}@keyframes fl{0%,90%{opacity:1}100%{opacity:0}}
.fa{animation:fa ${LOOP}s steps(1) infinite}@keyframes fa{0%{opacity:1}${pc(.8)},100%{opacity:0}}
.fb{animation:fb ${LOOP}s steps(1) infinite}@keyframes fb{0%{opacity:0}${pc(half)}{opacity:1}${pc(half + .8)},100%{opacity:0}}
.fx1{animation:sm 1.1s ${GO}s steps(5) forwards}@keyframes sm{0%{opacity:.75;transform:translateY(0)}100%{opacity:0;transform:translateY(26px)}}
.fxl{animation:sl ${half}s steps(1) infinite}@keyframes sl{0%{opacity:.7;transform:translateY(0)}${pc(.5)}{opacity:.5;transform:translateY(8px)}${pc(1)}{opacity:.3;transform:translateY(16px)}${pc(1.5)}{opacity:.15;transform:translateY(22px)}${pc(2)},100%{opacity:0}}
.lt{animation:on 1s steps(1) none}@keyframes on{0%,100%{opacity:1}}
.g1{animation:on 1.1s ${GO}s steps(1) none}
.lr{animation:lr ${half}s steps(1) infinite}@keyframes lr{0%{opacity:1}${pc(3.2)},100%{opacity:0}}
.lg{animation:lg ${half}s steps(1) infinite}@keyframes lg{0%{opacity:1}${pc(2.4)},100%{opacity:0}}
.pv{animation:pv ${GO + .9}s steps(1) both}@keyframes pv{0%{opacity:1}100%{opacity:0}}
.nv{animation:nv ${GO + .9}s steps(1) both}@keyframes nv{0%{opacity:0}100%{opacity:1}}
.rad{animation:rd 8s ease-in-out infinite}@keyframes rd{0%,100%{opacity:.3}8%,30%{opacity:1}}
.blink{animation:bl 1.1s steps(1) infinite}@keyframes bl{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;

  const label = commas(count), size = label.length > 6 ? 4 : 5, mid = 870;
  const radio = ['push push push', 'box box, merge conflict', 'tests green, send it']
    .map((t, i) => `<text class="rad" style="animation-delay:${s(i * 2.6)}s" x="776" y="${268 + i * 20}" font-size="12" fill="#fff" font-weight="700">&gt; ${t}</text>`).join('');
  const pit = windowFrame(762, 18, 216, 314, 'pit.wall', { bg: '#2b28d6', edge: '#8e8bff', bar: '#5b58ff', ink: '#ffffff' })
    + `<rect x="776" y="55" width="8" height="8" fill="#39d353" class="blink"/><text x="792" y="64" font-size="13" fill="#fff" font-weight="800" letter-spacing="1.5">PROFILE VIEWS</text>`
    + `<rect x="776" y="78" width="188" height="66" fill="#14125a" stroke="#8e8bff"/>`
    + `<g class="nv">${bigNumber(label, size, mid, 111 - size * 3.5, '#f5e23c')}</g><g class="pv" opacity="0">${bigNumber(commas(prev), size, mid, 111 - size * 3.5, '#f5e23c')}</g>`
    + `<text x="776" y="172" font-size="12" fill="#d9d6ff" font-weight="700">this page load is</text><text x="776" y="192" font-size="14" fill="#4ff0e0" font-weight="800">view #${label}</text>`
    + `<rect x="776" y="212" width="188" height="1" fill="#8e8bff"/><text x="776" y="240" font-size="11" fill="#b9b4f0" font-weight="800" letter-spacing="2">TEAM RADIO</text>${radio}`;

  const defs = [...used].map(k => `<g id="car-${k.id}">${BODY[k.id] ??= carBody(k)}</g>`).join('') + [...numerals].map(digitShapes).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label} profile views, each digit carried by a pixel racing car">
<style>${css}</style>
<defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><rect x="5" y="5" width="1.4" height="1.4" fill="#262626"/></pattern><pattern id="dith" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0h2v2h-2zM2 2h2v2h-2z" fill="#8a8a8a"/></pattern><pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#fff" opacity=".035"/></pattern><clipPath id="road"><rect x="15" y="${TOP}" width="722" height="${BOTTOM - TOP + 1}"/></clipPath>${defs}</defs>
<rect width="${W}" height="${H}" rx="10" fill="#050505"/><rect width="${W}" height="${H}" rx="10" fill="url(#dots)"/>
${windowFrame(14, 18, 724, 314, 'grid.exe', { bg: '#000', edge: '#3a3a3a', bar: '#1a1a1a', ink: '#d8d8d8' })}
<g clip-path="url(#road)" shape-rendering="crispEdges"><rect x="15" y="${TOP}" width="722" height="${BOTTOM - TOP + 1}" fill="#232327"/><rect x="15" y="${TOP}" width="722" height="${BOTTOM - TOP + 1}" fill="url(#dots)"/>${track}${kerb}${cars}${lamps}</g>
${pit}
<rect width="${W}" height="${H}" rx="10" fill="url(#scan)" pointer-events="none"/>
</svg>`;
}

// Work done once while the worker starts, so each request stays cheap: draw every car and digit,
// then a few whole panels to get the code warm.
for (const k of CARS) BODY[k.id] = carBody(k);
for (const n of '0123456789') fineDigit(n);
for (let i = 0; i < 20; i++) drawPanel({ count: i * 7 });

export { drawPanel };
