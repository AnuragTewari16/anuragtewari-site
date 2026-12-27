// One made-up price history, drawn at three speeds: 5-minute candles of the last
// day, daily candles of the last months, weekly candles of the last four years.
type Bar = { t: number; w: number; o: number; h: number; l: number; c: number };

const DAYS = 1008, PER_DAY = 78, FINE_DAYS = 10;
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const wave = () => rnd() + rnd() - 1;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

const path: [number, number][] = [
  [0, 62], [90, 74], [180, 86], [240, 82], [310, 101], [352, 88], [385, 91], [425, 74], [455, 78], [500, 63], [530, 60],
  [580, 72], [625, 70], [700, 92], [745, 89], [805, 118], [840, 134], [868, 119], [890, 124],
  [913, 113], [932, 123], [950, 111.6], [966, 121], [981, 111.2], [993, 117.5], [1001, 111.4], [1005, 113.4], [1006, 114.4],
];
function level(d: number) {
  const i = Math.max(1, path.findIndex(([x]) => x >= d));
  const [x0, y0] = path[i - 1], [x1, y1] = path[i] ?? path[path.length - 1];
  return mix(y0, y1, smooth(clamp((d - x0) / (x1 - x0 || 1))));
}

const daily: Bar[] = [];
let noise = 0, prev = 62;
for (let d = 0; d < DAYS - 1; d++) {
  const near = d > 900;
  noise = noise * 0.72 + wave() * (near ? 0.012 : 0.02);
  const c = level(d) * (1 + noise), o = prev * (1 + wave() * 0.003), s = c * (near ? 0.007 : 0.013);
  daily.push({ t: d, w: 1, o, c, h: Math.max(o, c) + rnd() * s, l: Math.min(o, c) - rnd() * s });
  prev = c;
}

const fine: Bar[] = [];
const last: [number, number][] = [[0, 114.7], [2, 115.4], [4, 114.5], [6, 115.3], [10, 116.3], [15, 115.8], [26, 117.2], [34, 116.7], [48, 118.3], [58, 117.7], [70, 118.8], [78, 118.5]];
for (let d = DAYS - FINE_DAYS; d < DAYS; d++) {
  const day = daily[d];
  let p = day ? day.o : 114.7, n = 0;
  for (let i = 0; i < PER_DAY; i++) {
    const f = (i + 1) / PER_DAY;
    n = n * 0.8 + wave() * 0.13;
    let c: number;
    if (day) c = clamp(mix(day.o, day.c, f) + n * 2.2 * Math.sin(Math.PI * f), day.l, day.h);
    else {
      const k = last.findIndex(([x]) => x >= i + 1), [x0, y0] = last[k - 1], [x1, y1] = last[k];
      c = 114.6 + 0.6 * (mix(y0, y1, (i + 1 - x0) / (x1 - x0)) - 114.6) + n * 0.33;
    }
    const lo = day ? day.l : 114.3, wick = 0.09;
    fine.push({ t: d + i / PER_DAY, w: 1 / PER_DAY, o: p, c, h: Math.max(p, c) + rnd() * wick, l: Math.max(lo, Math.min(p, c) - rnd() * wick) });
    p = c;
  }
}
const group = (bars: Bar[], t: number, w: number): Bar => ({
  t, w, o: bars[0].o, c: bars[bars.length - 1].c, h: Math.max(...bars.map((b) => b.h)), l: Math.min(...bars.map((b) => b.l)),
});
const today = fine.slice(-PER_DAY);
daily.push(group(today, DAYS - 1, 1));
const weekly: Bar[] = [];
for (let d = 0; d + 5 <= DAYS; d += 5) weekly.push(group(daily.slice(d, d + 5), d, 5));
weekly.push(group(daily.slice(1005), 1005, 3));

// What gets marked at each speed.
const open = group(today.slice(0, 6), 0, 0);
const breakout = today.find((b, i) => i >= 6 && b.c > open.h)!;
const zone = [109.6, 111.9];
const touch = daily.slice(995, 1005).reduce((a, b) => (b.l < a.l ? b : a));
const steps = [90, 80, 70, 62].map((y) => ({ y, t: daily.find((b) => b.t > 325 && b.l <= y)!.t }));
const top = daily.slice(780, 880).reduce((a, b) => (b.h > a.h ? b : a));

const WINDOWS = [1, 100, DAYS];
const CAPTIONS = ['5-minute candles, one day', 'Daily candles, five months', 'Weekly candles, four years'];
const C = { up: '#e6ebf0', down: '#64758a', gold: '#ffc83d', wrong: '#ff8576', soft: '#aab5c0', night: '#10161d' };

export function zoomChart(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  let W = 0, H = 0, target = 0, p = 0, lo = NaN, hi = NaN, raf = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function range(w: number) {
    const bars = w < 8 ? fine : daily;
    let a = Infinity, b = -Infinity;
    for (const k of bars) if (k.t + k.w > DAYS - w) { a = Math.min(a, k.l); b = Math.max(b, k.h); }
    const pad = (b - a) * 0.16;
    return [a - pad, b + pad];
  }

  function draw() {
    const small = W < 480, right = small ? 14 : 28, left = small ? 4 : 0, topPad = 24, bottom = 44;
    const seg = Math.min(1, Math.floor(p));
    const w = Math.exp(mix(Math.log(WINDOWS[seg]), Math.log(WINDOWS[seg + 1]), p - seg));
    const [a, b] = range(w);
    const k = Number.isNaN(lo) || still ? 1 : 0.16;
    lo = Number.isNaN(lo) ? a : mix(lo, a, k); hi = Number.isNaN(hi) ? b : mix(hi, b, k);
    const x = (t: number) => left + ((t - (DAYS - w)) / w) * (W - left - right);
    const y = (v: number) => topPad + (1 - (v - lo) / (hi - lo)) * (H - topPad - bottom);

    ctx.clearRect(0, 0, W, H);
    const candles = (bars: Bar[], alpha: number) => {
      if (alpha <= 0) return;
      ctx.globalAlpha = alpha;
      for (const q of bars) {
        const x0 = x(q.t), x1 = x(q.t + q.w);
        if (x1 < 0 || x0 > W) continue;
        const cw = x1 - x0, bw = Math.max(1, cw * 0.64), mid = (x0 + x1) / 2;
        ctx.fillStyle = q.c >= q.o ? C.up : C.down;
        ctx.fillRect(mid - Math.min(0.75, bw / 2), y(q.h), Math.min(1.5, bw), y(q.l) - y(q.h));
        const yt = y(Math.max(q.o, q.c));
        ctx.fillRect(mid - bw / 2, yt, bw, Math.max(1.2, y(Math.min(q.o, q.c)) - yt));
      }
    };
    const f1 = clamp((w - 4) / 4), f2 = clamp((w - 230) / 170);
    candles(fine, 1 - f1); candles(daily, f1 * (1 - f2)); candles(weekly, f2);

    const size = small ? 13 : 15;
    ctx.font = `600 ${size}px "Archivo Variable", sans-serif`;
    const text = (s: string, tx: number, ty: number, color: string, align: CanvasTextAlign = 'left') => {
      ctx.textAlign = align; ctx.lineJoin = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = C.night;
      ctx.strokeText(s, tx, ty); ctx.fillStyle = color; ctx.fillText(s, tx, ty);
    };
    const line = (x0: number, x1: number, v: number, color: string, dash: number[] = []) => {
      ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(x0, y(v)); ctx.lineTo(x1, y(v)); ctx.stroke(); ctx.setLineDash([]);
    };
    const dot = (tx: number, ty: number) => {
      ctx.fillStyle = C.night; ctx.beginPath(); ctx.arc(tx, ty, 8, 0, 7); ctx.fill();
      ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(tx, ty, 5.5, 0, 7); ctx.fill();
    };
    const show = (i: number) => (ctx.globalAlpha = clamp(1.35 - Math.abs(p - i) * 6));
    const edge = W - right;

    if (show(0)) {
      const x0 = x(DAYS - 1), x1 = x(DAYS - 1 + 6 / PER_DAY);
      ctx.strokeStyle = C.gold; ctx.lineWidth = 1.5; ctx.strokeRect(x0, y(open.h), x1 - x0, y(open.l) - y(open.h));
      line(x1, edge, open.h, C.gold, [3, 5]); line(x1, edge, open.l, C.wrong, [3, 5]);
      text('First 30 minutes', x0 + 2, y(open.h) - 12, C.gold);
      const bx = x(breakout.t + breakout.w / 2), by = y(breakout.c);
      dot(bx, by); text('I buy the break', bx + 16, y(open.h) + size + 6, C.gold);
      text('I’m wrong down here', edge, y(open.l) + size + 6, C.wrong, 'right');
    }
    if (show(1)) {
      const g = ctx.globalAlpha;
      ctx.globalAlpha = g * 0.16; ctx.fillStyle = C.gold; ctx.fillRect(0, y(zone[1]), edge, y(zone[0]) - y(zone[1]));
      ctx.globalAlpha = g;
      const tx = x(touch.t + 0.5);
      dot(tx, y(touch.l) + 2);
      text('Buyers came in here before', left + 8, y(zone[0]) - 9, C.gold);
      line(0, edge, 107.3, C.wrong, [3, 5]);
      text('I buy near the zone', tx - 14, y(zone[0]) + size + 6, C.gold, 'right');
      text('I’m wrong below here', left + 8, y(107.3) - 7, C.wrong);
    }
    if (show(2)) {
      steps.forEach((s, i) => {
        const sx = x(s.t), sy = y(s.y);
        line(sx, sx + W * 0.24, s.y, C.gold, [3, 5]); dot(sx, sy);
        text(`Step ${i + 1}`, sx - 14, sy + 5, C.gold, 'right');
      });
      const tx = x(top.t), ty = y(top.h) - 14;
      dot(tx, ty); text('I trim a little', tx - 14, ty + 5, C.gold, 'right');
    }
    ctx.font = `500 ${size - 1}px "Archivo Variable", sans-serif`;
    CAPTIONS.forEach((s, i) => { if (show(i)) text(s, left + (small ? 8 : 0), H - 12, C.soft); });
    ctx.globalAlpha = 1;
    text('Made-up example', edge, H - 12, C.soft, 'right');
    return Math.abs(lo - a) + Math.abs(hi - b) > 0.02 * (b - a);
  }

  function tick() {
    raf = 0;
    p = still ? Math.round(target) : Math.abs(target - p) < 0.002 ? target : mix(p, target, 0.2);
    if (draw() || p !== (still ? Math.round(target) : target)) wake();
  }
  const wake = () => { raf ||= requestAnimationFrame(tick); };
  new ResizeObserver(() => {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); draw();
  }).observe(canvas);
  document.fonts.load('600 15px "Archivo Variable"').then(wake);
  return { to(v: number, now = false) { target = v; if (now) { p = v; lo = hi = NaN; } wake(); } };
}
