// Story kit for the "Max's Server" series (added 2026-12-20).
// Characters: Max (server owner), Nova (new member), Raidlord (villain), plus Pip from pip_core.js.
// Layout (1080x1920): episode tag 140, hook 205, monitor 440-1060, desk 1090, characters below, captions 1530.
document.head.insertAdjacentHTML('beforeend', `<style>
#room { position: absolute; inset: 0; background: radial-gradient(700px 500px at 50% 62%, rgba(251,191,36,.10), transparent 70%), linear-gradient(180deg,#141a36 0%,#1a2046 60%,#141936 100%); }
#room.night { background: radial-gradient(700px 500px at 50% 55%, rgba(99,102,241,.16), transparent 70%), linear-gradient(180deg,#070a18 0%,#0b1028 60%,#080b1c 100%); }
#room.xmas { background: radial-gradient(700px 520px at 50% 60%, rgba(248,113,113,.14), transparent 70%), radial-gradient(600px 600px at 10% 95%, rgba(22,163,74,.18), transparent 70%), linear-gradient(180deg,#141a36 0%,#1a2046 60%,#141936 100%); }
#tag { left: 0; right: 0; top: 128px; text-align: center; }
#tag span { display: inline-block; font-size: 30px; font-weight: 800; letter-spacing: 3px; color: #c7d2fe; background: rgba(99,102,241,.22); border: 2px solid rgba(129,140,248,.6); border-radius: 999px; padding: 6px 22px; }
#hook { top: 200px; left: 40px; right: 40px; text-align: center; font-size: 74px; font-weight: 800; color: #fff; line-height: 1.08; letter-spacing: -1.5px; text-shadow: 0 8px 30px rgba(2,6,23,.7); }
#mon { left: 70px; top: 440px; width: 940px; height: 620px; background: #0b0f1e; border-radius: 28px; padding: 14px; box-shadow: 0 30px 90px rgba(2,6,23,.7), 0 0 0 3px #1e2440; }
#scr { position: relative; width: 912px; height: 592px; border-radius: 16px; overflow: hidden; background: #313338; }
#scrIn { position: absolute; left: 0; top: 0; width: 1140px; height: 740px; transform: scale(0.8); transform-origin: 0 0; }
.sc { position: absolute; inset: 0; opacity: 0; }
#stand { left: 480px; top: 1060px; width: 120px; height: 40px; background: linear-gradient(#1e2440,#151a30); }
#desk { left: 0; right: 0; top: 1092px; height: 70px; background: linear-gradient(#3a2d4f,#2a2140); box-shadow: 0 -2px 0 #4b3a66; }
#max { left: 10px; top: 1050px; width: 440px; height: 500px; }
#pip { left: 800px; top: 1250px; }
.nt { position: absolute; font-size: 26px; font-weight: 800; color: #fff; background: rgba(11,17,36,.75); border-radius: 999px; padding: 4px 16px; }
.bub { position: absolute; background: #fff; color: #0b1124; font-weight: 800; font-size: 44px; line-height: 1.15; padding: 20px 30px; border-radius: 30px; box-shadow: 0 16px 40px rgba(2,6,23,.5); max-width: 620px; z-index: 6; }
.bub::after { content: ""; position: absolute; bottom: -20px; left: 60px; border: 14px solid transparent; border-top: 22px solid #fff; border-bottom: 0; }
.bub.r::after { left: auto; right: 60px; }
.bub.pipb { background: #e0e7ff; }
.bub.pipb::after { border-top-color: #e0e7ff; }
.bub.raidb { background: #2a0f1d; color: #fecaca; border: 3px solid #ef4444; }
.bub.raidb::after { border-top-color: #ef4444; }
#cap { left: 50px; right: 50px; top: 1530px; text-align: center; font-size: 50px; font-weight: 800; color: #fff; line-height: 1.2; text-shadow: 0 4px 18px rgba(2,6,23,.8); z-index: 7; }
#cap span { background: rgba(11,17,36,.82); padding: 8px 20px; border-radius: 16px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
#clock { left: 70px; top: 380px; font-size: 34px; font-weight: 800; color: #fff; background: rgba(11,17,36,.7); border-radius: 14px; padding: 4px 16px; z-index: 5; }
#next { inset: 0; opacity: 0; z-index: 20; background: radial-gradient(700px 700px at 50% 42%, rgba(99,102,241,.4), transparent 70%), #0b1124; }
#next .ep { top: 560px; left: 0; right: 0; text-align: center; font-size: 220px; font-weight: 800; background: linear-gradient(135deg,#38bdf8,#6366f1 55%,#8b5cf6); -webkit-background-clip: text; background-clip: text; color: transparent; }
#next .wh { top: 820px; left: 60px; right: 60px; text-align: center; font-size: 64px; font-weight: 800; color: #fff; line-height: 1.15; }
#next .fo { top: 1040px; left: 0; right: 0; text-align: center; }
#next .fo span { display: inline-block; font-size: 46px; font-weight: 800; color: #fff; background: linear-gradient(135deg,#38bdf8,#6366f1 55%,#8b5cf6); border-radius: 999px; padding: 18px 44px; }
#next .ur { top: 1200px; left: 0; right: 0; text-align: center; font-size: 52px; font-weight: 800; color: #c7d2fe; }
#next .np { left: 430px; top: 1300px; }
/* screens */
.dchat { position: absolute; inset: 0; background: #313338; padding: 18px 26px; }
.dchat .ch { font-size: 30px; font-weight: 800; color: #f2f3f5; padding-bottom: 12px; border-bottom: 2px solid #26272b; margin-bottom: 8px; }
.dchat .ch b { color: #80848e; }
.side2 { position: absolute; left: 0; top: 0; bottom: 0; width: 330px; background: #2b2d31; padding: 18px 10px; }
.side2 .sn { font-size: 30px; font-weight: 800; color: #fff; padding: 4px 12px 14px; border-bottom: 2px solid #1f2023; margin-bottom: 8px; }
.side2 .cat2 { font-size: 22px; } .side2 .chan2 { font-size: 30px; padding: 5px 12px; }
.side2 + .dchat { left: 330px; }
.mc { position: absolute; right: 22px; top: 18px; font-size: 28px; font-weight: 800; color: #b5bac1; background: #1e1f22; border-radius: 999px; padding: 6px 18px; z-index: 3; }
.rm { opacity: .55; text-decoration: line-through; }
.note { font-size: 24px; color: #f87171; font-weight: 800; margin: -4px 0 6px 108px; }
</style>`);

function personSVG({ hair = 'spiky', hairCol = '#2b1d14', hoodie = '#7c3aed', skin = '#f1c9a0', mood = 'idle', hat = false, phones = true } = {}) {
  const dark = '#1f2937';
  let eyes, mouth, brows = '', extra = '';
  const E = (x) => `<ellipse cx="${x}" cy="168" rx="15" ry="18" fill="#fff"/><circle cx="${x + 2}" cy="171" r="9" fill="${dark}"/><circle cx="${x + 5}" cy="167" r="3" fill="#fff"/>`;
  switch (mood) {
    case 'shock': eyes = `<ellipse cx="112" cy="166" rx="20" ry="24" fill="#fff"/><circle cx="112" cy="168" r="6" fill="${dark}"/><ellipse cx="188" cy="166" rx="20" ry="24" fill="#fff"/><circle cx="188" cy="168" r="6" fill="${dark}"/>`;
      mouth = `<ellipse cx="150" cy="228" rx="18" ry="24" fill="#7f1d1d"/>`; brows = `<path d="M92 128 Q112 116 132 126 M168 126 Q188 116 208 128" stroke="${hairCol}" stroke-width="7" fill="none" stroke-linecap="round"/>`; break;
    case 'stress': eyes = E(112) + E(188); mouth = `<path d="M124 232 Q137 220 150 232 Q163 244 176 232" stroke="#7f1d1d" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      brows = `<path d="M94 140 Q110 128 130 134 M170 134 Q190 128 206 140" stroke="${hairCol}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      extra = `<path d="M232 120 q12 22 0 32 q-12 -10 0 -32z" fill="#7dd3fc"/>`; break;
    case 'happy': eyes = `<path d="M96 172 Q112 154 128 172 M172 172 Q188 154 204 172" stroke="${dark}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M118 214 Q150 254 182 214 Z" fill="#7f1d1d"/>`; extra = `<ellipse cx="90" cy="200" rx="16" ry="9" fill="#fb7185" opacity=".45"/><ellipse cx="210" cy="200" rx="16" ry="9" fill="#fb7185" opacity=".45"/>`; break;
    case 'sleep': eyes = `<path d="M98 170 Q112 180 126 170 M174 170 Q188 180 202 170" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      mouth = `<ellipse cx="150" cy="226" rx="9" ry="7" fill="#7f1d1d"/>`; break;
    case 'smug': eyes = `<path d="M98 168 L126 168 M174 168 L202 168" stroke="${dark}" stroke-width="8" stroke-linecap="round"/>`; mouth = `<path d="M128 222 Q156 236 178 216" stroke="#7f1d1d" stroke-width="7" fill="none" stroke-linecap="round"/>`; break;
    case 'nervous': eyes = E(112) + E(188); mouth = `<path d="M130 228 L170 228" stroke="#7f1d1d" stroke-width="7" stroke-linecap="round"/>`;
      brows = `<path d="M96 138 Q112 132 128 140 M172 140 Q188 132 204 138" stroke="${hairCol}" stroke-width="6" fill="none" stroke-linecap="round"/>`; extra = `<ellipse cx="90" cy="200" rx="14" ry="8" fill="#fb7185" opacity=".35"/><ellipse cx="210" cy="200" rx="14" ry="8" fill="#fb7185" opacity=".35"/>`; break;
    default: eyes = E(112) + E(188); mouth = `<path d="M126 218 Q150 238 174 218" stroke="#7f1d1d" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  }
  const hairBack = hair === 'long' ? `<path d="M58 150 Q52 60 150 48 Q248 60 242 150 L252 330 L206 330 L212 170 L88 170 L94 330 L48 330 Z" fill="${hairCol}"/>` : '';
  const hairTop = hair === 'long'
    ? `<path d="M62 160 Q58 58 150 52 Q244 58 238 160 Q214 98 150 104 Q96 104 62 160 Z" fill="${hairCol}"/>`
    : `<path d="M60 176 C46 112 70 58 122 46 C132 30 156 26 168 38 C186 26 214 36 220 56 C246 70 256 118 242 176 C236 150 228 130 216 118 C200 128 172 124 154 112 C138 132 108 138 84 128 C74 140 66 156 60 176 Z" fill="${hairCol}"/>
       <path d="M96 76 C118 58 150 52 176 58" stroke="rgba(255,255,255,.18)" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  const hatSvg = hat ? `<path d="M64 108 Q150 10 236 108 Z" fill="#dc2626"/><path d="M200 60 Q250 40 268 92" stroke="#dc2626" stroke-width="26" fill="none" stroke-linecap="round"/><circle cx="270" cy="98" r="20" fill="#fff"/><rect x="56" y="98" width="188" height="28" rx="14" fill="#fff"/>` : '';
  const ph = phones ? `<path d="M74 262 Q150 300 226 262" stroke="#0f172a" stroke-width="12" fill="none"/><rect x="58" y="248" width="34" height="44" rx="12" fill="#0f172a"/><rect x="208" y="248" width="34" height="44" rx="12" fill="#0f172a"/>` : '';
  return `<svg viewBox="0 0 300 340" width="100%" height="100%">
    ${hairBack}
    <path d="M10 340 Q14 270 92 252 L208 252 Q286 270 290 340 Z" fill="${hoodie}"/>
    <path d="M118 252 L150 300 L182 252 Z" fill="rgba(0,0,0,.18)"/>
    <rect x="128" y="222" width="44" height="40" fill="${skin}"/>
    <ellipse cx="60" cy="172" rx="14" ry="20" fill="${skin}"/><ellipse cx="240" cy="172" rx="14" ry="20" fill="${skin}"/>
    <ellipse cx="150" cy="160" rx="88" ry="96" fill="${skin}"/>
    ${hairTop}${hatSvg}${brows}${eyes}${mouth}${extra}${ph}
  </svg>`;
}
function raidSVG(mood = 'evil') {
  let eyes, mouth, extra = '';
  if (mood === 'mad') { eyes = `<path d="M92 150 L138 170 L96 178 Z M208 150 L162 170 L204 178 Z" fill="#ef4444"/>`; mouth = `<path d="M110 232 Q150 206 190 232" stroke="#ef4444" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
  else if (mood === 'sad') { eyes = `<ellipse cx="116" cy="170" rx="13" ry="9" fill="#f87171"/><ellipse cx="184" cy="170" rx="13" ry="9" fill="#f87171"/>`; mouth = `<path d="M126 236 Q150 222 174 236" stroke="#f87171" stroke-width="6" fill="none" stroke-linecap="round"/>`; extra = `<path d="M222 140 q10 20 0 28 q-10 -8 0 -28z" fill="#7dd3fc"/>`; }
  else if (mood === 'shy') { eyes = `<path d="M100 172 Q116 158 132 172 M168 172 Q184 158 200 172" stroke="#fda4af" stroke-width="7" fill="none" stroke-linecap="round"/>`; mouth = `<path d="M132 226 Q150 238 168 226" stroke="#fda4af" stroke-width="6" fill="none" stroke-linecap="round"/>`; extra = `<ellipse cx="96" cy="200" rx="14" ry="8" fill="#fb7185" opacity=".5"/><ellipse cx="204" cy="200" rx="14" ry="8" fill="#fb7185" opacity=".5"/>`; }
  else { eyes = `<path d="M92 156 L138 168 L100 182 Z M208 156 L162 168 L200 182 Z" fill="#ef4444"/>`; mouth = `<path d="M104 214 Q150 262 196 214 Z" fill="#0b0b12"/><path d="M112 218 L122 232 L132 222 L142 236 L152 224 L162 236 L172 222 L182 232 L190 218" stroke="#fff" stroke-width="5" fill="none"/>`; }
  return `<svg viewBox="0 0 300 340" width="100%" height="100%">
    <defs><radialGradient id="rg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ef4444" stop-opacity=".45"/><stop offset="1" stop-color="#ef4444" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="150" cy="180" rx="150" ry="150" fill="url(#rg)"/>
    <path d="M8 340 Q20 250 80 230 L220 230 Q280 250 292 340 Z" fill="#241433"/>
    <path d="M150 20 Q262 40 262 200 Q262 262 150 268 Q38 262 38 200 Q38 40 150 20 Z" fill="#2e1a45"/>
    <ellipse cx="150" cy="182" rx="88" ry="84" fill="#0b0712"/>
    ${eyes}${mouth}${extra}
  </svg>`;
}
// cache-aware setter for an element's SVG
function setter(sel, fn) { let k = null; return (o) => { const key = JSON.stringify(o); if (key !== k) { $(sel).innerHTML = fn(o); k = key; } }; }
// speech bubble: shows text between a and b with a pop and a quick type-on
function say(sel, t, a, b, text, { cps = 40 } = {}) {
  const el = $(sel); if (!el) return;
  if (t < a || t > b + 0.2) { el.style.opacity = 0; return; }
  const p = prog(t, a, a + 0.2), q = prog(t, b, b + 0.2);
  el.style.opacity = Math.min(1, p * 2) * (1 - q);
  el.style.transform = `scale(${mix(0.6, 1, eBack(p))})`;
  const n = Math.max(1, Math.floor((t - a) * cps));
  el.textContent = [...text].slice(0, n).join('');
}
// several lines for one bubble: list of [a, b, text]
function talk(sel, t, list) {
  const cur = list.find(([a, b]) => t >= a - 0.05 && t <= b + 0.25) || list[0];
  say(sel, t, cur[0], cur[1], cur[2]);
}
// crossfade screens inside the monitor: list of [id, from, to]
function screens(t, list) {
  for (const [id, a, b] of list) { const s = $(id); if (s) s.style.opacity = Math.min(prog(t, a, a + 0.2), 1 - prog(t, b, b + 0.2)); }
}
function caps(t, list) {
  const c = list.find(([a, b]) => t >= a && t < b);
  $('#cap').innerHTML = c ? `<span>${c[2]}</span>` : '';
}
function sceneHTML({ ep, title = "MAX'S SERVER", hook, room = '', screensHTML = '', who = 'Max' }) {
  return `<div id="room" class="${room}"></div>
  <div id="tag" class="abs"><span>EP ${ep} · ${title}</span></div>
  <div id="hook" class="abs">${hook}</div>
  <div id="clock" class="abs" style="opacity:0"></div>
  <div id="mon" class="abs"><div id="scr"><div id="scrIn">${screensHTML}</div></div></div>
  <div id="stand" class="abs"></div><div id="desk" class="abs"></div>
  <div id="max" class="abs"></div><div class="nt" id="maxnt" style="left:185px;top:1478px">${who}</div>
  <div id="pip" class="abs" style="opacity:0"></div>
  <div id="raid" class="abs" style="opacity:0"></div>
  <div class="bub" id="bm" style="left:330px;top:965px;opacity:0"></div>
  <div class="bub r pipb" id="bp" style="right:70px;top:1110px;opacity:0"></div>
  <div class="bub raidb" id="br" style="opacity:0"></div>
  <div id="cap" class="abs"></div>
  <div id="next" class="abs"><div class="abs ep"></div><div class="abs wh"></div><div class="abs fo"><span>Follow so you don't miss it</span></div><div class="abs ur">plair.dev</div><div class="abs np" id="npip"></div></div>`;
}
function nextCard(t, a, ep, line) {
  const n = $('#next'); n.style.opacity = prog(t, a, a + 0.3);
  $('#next .ep').textContent = ep; $('#next .wh').innerHTML = line;
  pop($('#next .ep'), t, a + 0.05, { dy: 0 });
  pop($('#next .wh'), t, a + 0.2);
  pop($('#next .fo'), t, a + 0.35);
  pop($('#next .ur'), t, a + 0.5);
  pop($('#npip'), t, a + 0.45, { dy: 80 });
}
// hook: visible at frame 0, can swap text at given times: [[t, html], ...]
function hookSeq(t, seq, out = 99) {
  let cur = seq[0]; for (const s of seq) if (t >= s[0]) cur = s;
  const h = $('#hook'); if (h.dataset.k !== String(cur[0])) { h.innerHTML = cur[1]; h.dataset.k = cur[0]; }
  const p = cur[0] === 0 ? 1 : prog(t, cur[0], cur[0] + 0.2);
  h.style.opacity = p * (1 - prog(t, out, out + 0.2));
  h.style.transform = `scale(${mix(1.08, 1, eOut(cur[0] === 0 ? prog(t, 0, 0.3) : p))})`;
}
