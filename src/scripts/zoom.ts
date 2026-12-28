// One made-up price history, drawn at three speeds: 1-minute candles of the last
// two hours (with the whole day in 5-minute candles next to them), daily candles
// of the last months, weekly candles of the last four years.
type Scale = (v: number) => number;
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
for (let d = DAYS - FINE_DAYS; d < DAYS - 1; d++) {
  const day = daily[d];
  let p = day.o, n = 0;
  for (let i = 0; i < PER_DAY; i++) {
    const f = (i + 1) / PER_DAY;
    n = n * 0.8 + wave() * 0.13;
    const c = clamp(mix(day.o, day.c, f) + n * 2.2 * Math.sin(Math.PI * f), day.l, day.h), wick = 0.09;
    fine.push({ t: d + i / PER_DAY, w: 1 / PER_DAY, o: p, c, h: Math.max(p, c) + rnd() * wick, l: Math.max(day.l, Math.min(p, c) - rnd() * wick) });
    p = c;
  }
}
const group = (bars: Bar[], t: number, w: number): Bar => ({
  t, w, o: bars[0].o, c: bars[bars.length - 1].c, h: Math.max(...bars.map((b) => b.h)), l: Math.min(...bars.map((b) => b.l)),
});
// The last day, minute by minute: quiet, a catalyst, a dip, and on it goes.
const MINUTES = PER_DAY * 5, NEWS = 302;
const lastDay: [number, number][] = [[0, 114.7], [30, 115], [70, 114.75], [120, 115.05], [180, 114.8], [240, 115], [NEWS, 114.9], [312, 116.1], [318, 116.25], [332, 115.72], [352, 116.6], [362, 116.4], [390, 117.15]];
const minutes: Bar[] = [];
for (let i = 0, p = 114.7, n = 0; i < MINUTES; i++) {
  const k = lastDay.findIndex(([x]) => x >= i + 1), [x0, y0] = lastDay[k - 1], [x1, y1] = lastDay[k];
  n = n * 0.75 + wave() * 0.05;
  const c = mix(y0, y1, (i + 1 - x0) / (x1 - x0)) + n;
  minutes.push({ t: DAYS - 1 + i / MINUTES, w: 1 / MINUTES, o: p, c, h: Math.max(p, c) + rnd() * 0.035, l: Math.min(p, c) - rnd() * 0.035 });
  p = c;
}
for (let i = 0; i < PER_DAY; i++) fine.push(group(minutes.slice(i * 5, i * 5 + 5), DAYS - 1 + i / PER_DAY, 1 / PER_DAY));
const today = fine.slice(-PER_DAY);
daily.push(group(today, DAYS - 1, 1));
const weekly: Bar[] = [];
for (let d = 0; d + 5 <= DAYS; d += 5) weekly.push(group(daily.slice(d, d + 5), d, 5));
weekly.push(group(daily.slice(1005), 1005, 3));

// What gets marked at each speed.
const dip = minutes.slice(322, 342).reduce((a, b) => (b.l < a.l ? b : a));
const wrong = dip.l - 0.36;
const zone = [109.6, 111.9];
const touch = daily.slice(995, 1005).reduce((a, b) => (b.l < a.l ? b : a));
const steps = [90, 80, 70, 62].map((y) => ({ y, t: daily.find((b) => b.t > 325 && b.l <= y)!.t }));
const top = daily.slice(780, 880).reduce((a, b) => (b.h > a.h ? b : a));

const CLOSE = 120 / MINUTES;
const WINDOWS = [CLOSE, 100, DAYS];
const CAPTIONS = ['1-minute candles, two hours', 'Daily candles, five months', 'Weekly candles, four years'];
const C = { up: '#35bd86', down: '#e2555f', gold: '#ffc83d', wrong: '#ff8576' };

export function zoomChart(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  // The background colors come from the section the chart sits in.
  const css = getComputedStyle(canvas);
  const night = css.getPropertyValue('--night').trim(), panel = css.getPropertyValue('--night-2').trim(), soft = css.getPropertyValue('--night-soft').trim();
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
    // At the fastest speed the chart makes room for a second one: beside it, or below it on a phone.
    const split = smooth(clamp(1 - p / 0.3));
    const cw0 = small ? W : mix(W, W * 0.62, split), ch0 = small ? mix(H, H * 0.6, split) : H;
    const seg = Math.min(1, Math.floor(p));
    const w = Math.exp(mix(Math.log(WINDOWS[seg]), Math.log(WINDOWS[seg + 1]), p - seg));
    const [a, b] = range(w);
    const k = Number.isNaN(lo) || still ? 1 : 0.16;
    lo = Number.isNaN(lo) ? a : mix(lo, a, k); hi = Number.isNaN(hi) ? b : mix(hi, b, k);
    const x = (t: number) => left + ((t - (DAYS - w)) / w) * (cw0 - left - right);
    const y = (v: number) => topPad + (1 - (v - lo) / (hi - lo)) * (ch0 - topPad - bottom);

    ctx.clearRect(0, 0, W, H);
    const candles = (bars: Bar[], alpha: number, x: Scale, y: Scale) => {
      if (alpha <= 0) return;
      ctx.globalAlpha = alpha;
      for (const q of bars) {
        const x0 = x(q.t), x1 = x(q.t + q.w);
        if (x1 < 0) continue;
        const cw = x1 - x0, bw = Math.max(1, cw * 0.64), mid = (x0 + x1) / 2;
        ctx.fillStyle = q.c >= q.o ? C.up : C.down;
        ctx.fillRect(mid - Math.min(0.75, bw / 2), y(q.h), Math.min(1.5, bw), y(q.l) - y(q.h));
        const yt = y(Math.max(q.o, q.c));
        ctx.fillRect(mid - bw / 2, yt, bw, Math.max(1.2, y(Math.min(q.o, q.c)) - yt));
      }
    };
    const f0 = clamp((w - 0.45) / 0.5), f1 = clamp((w - 4) / 4), f2 = clamp((w - 230) / 170);
    candles(minutes, 1 - f0, x, y); candles(fine, f0 * (1 - f1), x, y); candles(daily, f1 * (1 - f2), x, y); candles(weekly, f2, x, y);

    const size = small ? 13 : 15;
    ctx.font = `600 ${size}px "Archivo Variable", sans-serif`;
    const text = (s: string, tx: number, ty: number, color: string, align: CanvasTextAlign = 'left') => {
      ctx.textAlign = align; ctx.lineJoin = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = night;
      ctx.strokeText(s, tx, ty); ctx.fillStyle = color; ctx.fillText(s, tx, ty);
    };
    const line = (x0: number, x1: number, v: number, color: string, dash: number[] = []) => {
      ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(x0, y(v)); ctx.lineTo(x1, y(v)); ctx.stroke(); ctx.setLineDash([]);
    };
    const dot = (tx: number, ty: number) => {
      ctx.fillStyle = night; ctx.beginPath(); ctx.arc(tx, ty, 8, 0, 7); ctx.fill();
      ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(tx, ty, 5.5, 0, 7); ctx.fill();
    };
    const show = (i: number) => (ctx.globalAlpha = clamp(1.35 - Math.abs(p - i) * 6));
    const edge = cw0 - right;

    if (show(0)) {
      const alpha = ctx.globalAlpha;
      const nx = x(DAYS - 1 + NEWS / MINUTES), dx = x(dip.t + dip.w / 2), dy = y(dip.l) + (small ? 8 : 10);
      ctx.strokeStyle = C.gold; ctx.lineWidth = 1.5; ctx.setLineDash([3, 5]);
      ctx.beginPath(); ctx.moveTo(nx, topPad + 14); ctx.lineTo(nx, ch0 - bottom); ctx.stroke(); ctx.setLineDash([]);
      text('Catalyst', nx, topPad + 6, C.gold, 'center');
      dot(dx, dy); text('I buy the dip', dx + 14, dy + 5, C.gold);
      line(nx, edge, wrong, C.wrong, [3, 5]);
      text('I’m wrong below here', edge, y(wrong) + size + 6, C.wrong, 'right');

      // The whole day in 5-minute candles, with the part shown in the big chart marked.
      const bx0 = small ? left : cw0 + 12, bx1 = W - right, by0 = small ? ch0 + 6 : H * 0.2, by1 = small ? H - bottom + 6 : H * 0.72;
      const all = group(today, 0, 0), pad = (all.h - all.l) * 0.14;
      const sx: Scale = (t) => mix(bx0 + 10, bx1 - 10, t - (DAYS - 1));
      const sy: Scale = (v) => mix(by1, by0, (v - all.l + pad) / (all.h - all.l + 2 * pad));
      ctx.fillStyle = panel; ctx.fillRect(bx0, by0, bx1 - bx0, by1 - by0);
      ctx.globalAlpha = alpha * 0.16; ctx.fillStyle = C.gold; ctx.fillRect(sx(DAYS - CLOSE), by0, sx(DAYS) - sx(DAYS - CLOSE), by1 - by0);
      candles(today, alpha, sx, sy);
      ctx.globalAlpha = alpha;
      if (!small) {
        ctx.font = `500 ${size - 1}px "Archivo Variable", sans-serif`;
        text('5-minute candles, one day', bx0, by1 + size + 10, soft);
        ctx.font = `600 ${size}px "Archivo Variable", sans-serif`;
      }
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
    if (small && show(0)) text('5-minute candles, one day', left + 8, H - 12, soft);
    CAPTIONS.forEach((s, i) => { if (show(i)) text(s, left + (small ? 8 : 0), ch0 - 12, soft); });
    ctx.globalAlpha = 1;
    text('Made-up example', W - right, H - 12, soft, 'right');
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
