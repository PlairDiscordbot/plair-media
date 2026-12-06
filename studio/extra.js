// Extra helpers (added 2026-12-06 batch): Discord-like chat messages, Pip speech bubbles, snow, Santa hat, captions.
document.head.insertAdjacentHTML('beforeend', `<style>
.msg { display: flex; gap: 22px; padding: 14px 10px; align-items: flex-start; }
.msg .av { width: 76px; height: 76px; border-radius: 50%; flex: none; display: flex; align-items: center; justify-content: center; font-size: 40px; font-weight: 800; color: #fff; }
.msg .nm { font-size: 34px; font-weight: 800; color: #fff; }
.msg .nm .bot { font-size: 22px; background: #6366f1; color: #fff; border-radius: 8px; padding: 3px 9px; margin-left: 10px; vertical-align: 4px; }
.msg .nm .tm { font-size: 24px; color: #64748b; font-weight: 600; margin-left: 10px; }
.msg .tx { font-size: 36px; color: #cbd5e1; line-height: 1.3; margin-top: 4px; }
.msg .tx a { color: #60a5fa; text-decoration: underline; }
.embed { margin-top: 10px; border-left: 8px solid #6366f1; background: rgba(15,23,42,.7); border-radius: 12px; padding: 18px 24px; font-size: 32px; color: #e2e8f0; }
.embed .et { font-weight: 800; color: #fff; font-size: 34px; margin-bottom: 6px; }
.bubble { background: #fff; color: #0b1124; font-weight: 800; font-size: 46px; padding: 24px 34px; border-radius: 34px; box-shadow: 0 16px 40px rgba(2,6,23,.45); position: absolute; white-space: nowrap; }
.bubble::after { content: ""; position: absolute; bottom: -22px; right: 70px; border: 14px solid transparent; border-top: 22px solid #fff; border-bottom: 0; }
.bubble.l::after { right: auto; left: 70px; }
.cap { left: 60px; right: 60px; text-align: center; font-size: 54px; font-weight: 800; color: #fff; line-height: 1.2; text-shadow: 0 4px 18px rgba(2,6,23,.8); }
.cap span { background: rgba(11,17,36,.78); padding: 8px 20px; border-radius: 16px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
</style>`);
function msgHTML({ name, color = '#6366f1', letter, text, bot = false, time = 'Today at 21:04', embed = '' }) {
  return `<div class="msg"><div class="av" style="background:${color}">${letter ?? name[0]}</div><div style="flex:1;min-width:0">
    <div class="nm">${name}${bot ? '<span class="bot">APP</span>' : ''}<span class="tm">${time}</span></div>
    <div class="tx">${text}</div>${embed}</div></div>`;
}
// snow: call snowInit(n) once, snow(t) per frame
function snowInit(n = 70) {
  const box = document.createElement('div'); box.id = 'snow'; box.className = 'abs'; box.style.cssText = 'inset:0;pointer-events:none;z-index:5';
  let r = 12345; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) {
    const f = document.createElement('div'); const s = 6 + rnd() * 14;
    f.style.cssText = `position:absolute;width:${s}px;height:${s}px;border-radius:50%;background:#fff;opacity:${0.35 + rnd() * 0.5}`;
    f.dataset.x = rnd() * 1080; f.dataset.y = rnd() * 2100; f.dataset.v = 60 + rnd() * 120; f.dataset.w = rnd() * 6;
    box.appendChild(f);
  }
  document.body.appendChild(box);
}
function snow(t) {
  $$('#snow div').forEach((f) => {
    const y = ((+f.dataset.y + t * f.dataset.v) % 2100) - 80;
    const x = +f.dataset.x + Math.sin(t * 1.3 + +f.dataset.w) * 30;
    f.style.transform = `translate(${x}px, ${y}px)`;
  });
}
// Santa hat that sits on Pip's head; put it inside the Pip container (same size as Pip)
function santaHat(size) {
  return `<svg viewBox="0 0 200 200" width="${size}" height="${size}" style="position:absolute;left:0;top:0;overflow:visible">
    <path d="M58 66 C70 22 120 4 150 30 C162 40 170 58 176 74 L150 66 C140 52 128 48 118 50 C100 54 90 60 58 66 Z" fill="#dc2626" stroke="#1e1b4b" stroke-width="5" stroke-linejoin="round"/>
    <path d="M150 30 C166 40 178 56 176 74" fill="none" stroke="#1e1b4b" stroke-width="5"/>
    <circle cx="178" cy="80" r="13" fill="#fff" stroke="#1e1b4b" stroke-width="4"/>
    <path d="M48 72 C80 56 120 50 152 60 L156 76 C122 66 82 70 52 88 Z" fill="#fff" stroke="#1e1b4b" stroke-width="5" stroke-linejoin="round"/>
  </svg>`;
}
