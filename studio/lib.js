// Shared helpers for Plair videos. Each video page defines frame(t) and calls it via window.seek(t).
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const prog = (t, a, b) => clamp((t - a) / (b - a));
const eOut = (x) => 1 - Math.pow(1 - x, 3);
const eIn = (x) => x * x * x;
const eBack = (x) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const mix = (a, b, x) => a + (b - a) * x;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
// in/out envelope: fades in over [a, a+d], out over [b-d, b]
const env = (t, a, b, d = 0.35) => Math.min(prog(t, a, a + d), 1 - prog(t, b - d, b));
function pop(el, t, a, { d = 0.45, dy = 60, out = null, od = 0.3, scale = true } = {}) {
  if (!el) return;
  const p = prog(t, a, a + d);
  const q = out == null ? 0 : prog(t, out, out + od);
  const s = scale ? mix(0.6, 1, eBack(p)) : 1;
  el.style.opacity = (Math.min(1, p * 1.6) * (1 - q)).toFixed(3);
  el.style.transform = `translateY(${(1 - eOut(p)) * dy - q * 40}px) scale(${s * (1 - q * 0.1)})`;
}
const LOGO = '<svg viewBox="0 0 256 256"><defs><linearGradient id="lg" gradientUnits="userSpaceOnUse" x1="40" y1="30" x2="220" y2="230"><stop offset="0" stop-color="#38bdf8"/><stop offset=".5" stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient><mask id="lc"><rect width="256" height="256" fill="#fff"/><path d="M10 202L246 96" stroke="#000" stroke-width="12"/></mask></defs><path mask="url(#lc)" fill="url(#lg)" fill-rule="evenodd" d="M62 40h82a64 64 0 0 1 0 128h-42v48H62z M102 78v52h40a26 26 0 0 0 0-52z"/></svg>';
function header() {
  const d = document.createElement('div');
  d.className = 'abs logo';
  d.innerHTML = LOGO + 'Plair';
  document.body.appendChild(d);
}
// Pip element that can swap mood; returns setter
function makePip(sel, size) {
  const el = $(sel); let cur = null;
  return (mood) => { if (mood !== cur) { el.innerHTML = window.pipSvg(mood, { size }); cur = mood; } };
}
// end card shared by all videos
function endCard(t, a) {
  const e = $('#end'); if (!e) return;
  e.style.opacity = prog(t, a, a + 0.4);
  pop($('#end .bigP'), t, a + 0.05, { dy: 0 });
  pop($('#end .name'), t, a + 0.2);
  pop($('#end .tag'), t, a + 0.4);
  pop($('#end .cta'), t, a + 0.6);
  pop($('#end .url'), t, a + 0.75);
}
const END_HTML = `<div id="end" class="abs" style="inset:0;opacity:0;background:radial-gradient(700px 700px at 50% 40%, rgba(99,102,241,.35), transparent 70%), #0b1124;">
  <div class="abs center bigP" style="top:470px"><div style="width:300px;height:300px;margin:auto">${LOGO}</div></div>
  <div class="abs center h grad name" style="top:790px;font-size:150px">Plair</div>
  <div class="abs center sub tag" style="top:990px;font-size:50px">Your whole Discord server, set up in seconds</div>
  <div class="abs center cta" style="top:1150px"><span class="pill teal" style="font-size:52px;padding:26px 54px">Add to Discord · Free</span></div>
  <div class="abs center url h" style="top:1330px;font-size:64px">plair.dev</div>
  <div class="abs" id="endpip" style="left:760px;top:1480px"></div>
</div>`;
