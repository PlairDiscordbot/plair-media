// Small helpers for the short format (added 2026-12-12): hook on screen at frame 0, stamps, Discord-style embeds.
document.head.insertAdjacentHTML('beforeend', `<style>
.hook { top: 180px; left: 40px; right: 40px; text-align: center; font-size: 88px; font-weight: 800; color: #fff; line-height: 1.06; letter-spacing: -2px; text-shadow: 0 8px 30px rgba(2,6,23,.6); }
.stamp { font-size: 120px; font-weight: 800; padding: 10px 34px; border: 10px solid; border-radius: 28px; transform: rotate(-10deg); background: rgba(11,17,36,.6); }
.dc { background: #313338; border-radius: 26px; padding: 26px 28px; box-shadow: 0 30px 80px rgba(2,6,23,.6); font-family: Inter, sans-serif; }
.emb { border-left: 8px solid #6366f1; background: #2b2d31; border-radius: 12px; padding: 20px 24px; }
.emb .au { display: flex; align-items: center; gap: 12px; font-size: 26px; font-weight: 800; color: #fff; }
.emb .au svg { width: 34px; height: 34px; }
.emb .et { font-size: 38px; font-weight: 800; color: #fff; margin-top: 12px; }
.emb .ed { font-size: 29px; color: #dbdee1; margin-top: 8px; line-height: 1.35; }
.dbtn { display: inline-block; background: #5865f2; color: #fff; font-weight: 800; font-size: 32px; padding: 12px 28px; border-radius: 12px; }
.dbtn.g { background: #248046; }
.chan2 { font-size: 36px; color: #b5bac1; padding: 6px 18px; display: flex; gap: 14px; align-items: center; white-space: nowrap; }
.chan2 b { color: #80848e; font-weight: 600; }
.cat2 { font-size: 26px; letter-spacing: 1.5px; color: #949ba4; font-weight: 800; margin: 18px 0 4px 8px; white-space: nowrap; }
</style>`);
// hook that is fully visible at t=0 and settles from a slight zoom; fades out at `out`
function hookAt(el, t, out = 99, start = 0) {
  if (!el) return;
  const p = prog(t, start, start + 0.3), q = prog(t, out, out + 0.25);
  el.style.opacity = (start === 0 ? 1 : Math.min(1, p * 2)) * (1 - q);
  el.style.transform = `scale(${mix(1.08, 1, eOut(p))}) translateY(${-q * 30}px)`;
}
// stamp slam: big -> normal with rotation
function slam(el, t, a, out = 99) {
  const p = prog(t, a, a + 0.25), q = prog(t, out, out + 0.25);
  el.style.opacity = Math.min(1, p * 3) * (1 - q);
  el.style.transform = `rotate(-10deg) scale(${mix(2.4, 1, eOut(p))})`;
}
