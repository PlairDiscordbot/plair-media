// Real Plair dashboard mockup (matches PLAYBOOK.md "Dashboard reference", checked 2026-12-07, v2.2.0).
// dashHTML({ id, open, active, dots, title, body }) returns a browser-style window with the real top bar,
// server header, sidebar and a main area. Use made-up server names only.
document.head.insertAdjacentHTML('beforeend', `<style>
.dw { position: absolute; border-radius: 28px; overflow: hidden; border: 2px solid rgba(148,163,184,.22); box-shadow: 0 30px 80px rgba(2,6,23,.6);
  background: radial-gradient(500px 300px at 10% -10%, rgba(56,189,248,.13), transparent 60%), radial-gradient(480px 300px at 100% 6%, rgba(139,92,246,.17), transparent 62%), #0f172a;
  font-family: Inter, "Segoe UI", sans-serif; color: #e2e8f0; }
.dw .chrome { height: 50px; background: #1b2a48; display: flex; align-items: center; gap: 10px; padding: 0 18px; }
.dw .chrome i { width: 13px; height: 13px; border-radius: 50%; background: #475569; display: inline-block; }
.dw .chrome .u { margin-left: 12px; flex: 1; background: #0f172a; border-radius: 10px; font-size: 21px; color: #94a3b8; padding: 5px 16px; }
.dw .top { height: 66px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1px solid rgba(148,163,184,.14); }
.dw .top svg { width: 30px; height: 30px; }
.dw .top .nm { font-weight: 800; font-size: 26px; color: #fff; }
.dw .top .ver { font-size: 17px; color: #94a3b8; border: 1px solid rgba(148,163,184,.3); border-radius: 999px; padding: 2px 10px; }
.dw .top .sp { flex: 1; }
.dw .top .lang { font-size: 18px; color: #e2e8f0; border: 1px solid rgba(148,163,184,.25); border-radius: 999px; padding: 4px 12px; }
.dw .top .av { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg,#38bdf8,#8b5cf6); }
.dw .top .out { font-size: 18px; font-weight: 800; color: #fff; border: 1px solid rgba(148,163,184,.35); border-radius: 999px; padding: 5px 14px; }
.dw .srv { display: flex; align-items: center; gap: 16px; padding: 14px 22px 10px; }
.dw .srv .ic { width: 58px; height: 58px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 32px; background: #1b2a48; border: 1px solid rgba(148,163,184,.2); }
.dw .srv .sn { font-size: 32px; font-weight: 800; color: #fff; line-height: 1.1; }
.dw .srv .mc { font-size: 19px; color: #94a3b8; }
.dw .back { font-size: 18px; color: #94a3b8; padding: 12px 22px 0; }
.dw .side { position: absolute; left: 18px; width: 262px; background: linear-gradient(#15213b, #111c33); border: 1px solid rgba(148,163,184,.14); border-radius: 18px; padding: 10px 8px; }
.dw .gh { font-size: 15px; font-weight: 800; letter-spacing: 1.2px; color: #a5b4fc; padding: 9px 10px; display: flex; justify-content: space-between; border-top: 1px solid rgba(148,163,184,.1); }
.dw .gh:first-child { border-top: 0; }
.dw .gh .ar { color: #64748b; }
.dw .it { font-size: 20px; color: #cbd5e1; padding: 7px 12px; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid transparent; }
.dw .it.on { background: rgba(99,102,241,.22); color: #fff; font-weight: 800; border-left-color: #6366f1; }
.dw .it .dt { width: 9px; height: 9px; border-radius: 50%; background: #34d399; }
.dw .it .dt.off { background: #64748b; }
.dw .main { position: absolute; left: 296px; right: 18px; }
.dw .tb { background: linear-gradient(#15213b, #111c33); border: 1px solid rgba(148,163,184,.14); border-radius: 18px; padding: 14px 18px; font-size: 24px; font-weight: 800; color: #fff; margin-bottom: 12px; }
.dw .cd { background: linear-gradient(#15213b, #111c33); border: 1px solid rgba(148,163,184,.14); border-radius: 18px; padding: 16px 18px; margin-bottom: 12px; }
.dw .cd .ct { font-size: 22px; font-weight: 800; color: #fff; margin-bottom: 10px; }
.dw .lb { font-size: 17px; font-weight: 800; color: #e2e8f0; margin: 8px 0 6px; }
.dw .in { height: 46px; border-radius: 10px; background: #0f172a; border: 1px solid rgba(56,189,248,.28); font-size: 21px; color: #e2e8f0; display: flex; align-items: center; padding: 0 14px; }
.dw .in.ph { color: #64748b; }
.dw .in.focus { border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,.25); }
.dw .chips { display: flex; gap: 8px; flex-wrap: wrap; }
.dw .chip { font-size: 18px; font-weight: 800; color: #e2e8f0; background: #15213b; border: 1px solid rgba(148,163,184,.3); border-radius: 999px; padding: 6px 14px; }
.dw .chip.on { background: rgba(99,102,241,.35); border-color: #818cf8; color: #fff; }
.dw .go { display: inline-block; background: linear-gradient(135deg,#38bdf8 0%,#6366f1 55%,#8b5cf6 100%); color: #fff; font-weight: 800; font-size: 22px; padding: 12px 28px; border-radius: 999px; box-shadow: 0 8px 24px rgba(99,102,241,.34); }
.dw .note { font-size: 16px; color: #94a3b8; margin-top: 8px; }
.dw .pv { font-size: 17px; font-weight: 800; color: #e2e8f0; margin: 4px 0 8px; }
.dw .pip-peek { position: absolute; }
.cursor { width: 44px; height: 44px; z-index: 20; position: absolute; }
</style>`);
const DASH_GROUPS = [
  ['🚀', 'START', ['Getting started · 10/11', 'Insights']],
  ['💎', 'PLAIR PREMIUM', ['Plans & billing', "Plair's look 💎"]],
  ['🧱', 'SERVER CREATION', ['Build from template', 'Clean up']],
  ['🎫', 'TICKETS', ['Setup', 'Panel', 'FAQ', 'History']],
  ['📣', 'ANNOUNCEMENTS', ['New announcement', 'Scheduled & posted']],
  ['🎉', 'GIVEAWAYS', ['All giveaways', 'New giveaway']],
  ['👥', 'MEMBERS', ['Verification', 'Welcome & auto-roles', 'Self-roles']],
  ['💬', 'COMMUNITY', ['Levels & XP', 'Voice rooms']],
  ['🛡️', 'SECURITY', ['Automod', 'Anti-raid (joins)', 'Backups']],
];
const CURSOR_SVG = '<svg viewBox="0 0 24 24" width="44" height="44"><path d="M4 2l15 10-7 1.5 4 7.5-3 1.5-4-7.5L4 19z" fill="#fff" stroke="#0b1124" stroke-width="1.6" stroke-linejoin="round"/></svg>';
function dashHTML({ id, open = [], active = '', dots = {}, server = 'Pixel Squad', icon = '🎮', members = '128 members', body = '', sideTop = 236, mainTop = 236 }) {
  const side = DASH_GROUPS.map(([e, g, items]) => {
    const isOpen = open.includes(g);
    let h = `<div class="gh"><span>${e} ${g}</span><span class="ar">${isOpen ? '▾' : '›'}</span></div>`;
    if (isOpen) h += items.map((it) => `<div class="it${it === active ? ' on' : ''}" data-it="${it}"><span>${it}</span>${dots[it] ? `<span class="dt ${dots[it]}"></span>` : ''}</div>`).join('');
    return h;
  }).join('');
  return `<div class="dw" id="${id}">
  <div class="chrome"><i></i><i></i><i></i><span class="u">plair.dev/dashboard</span></div>
  <div class="top">${LOGO}<span class="nm">Plair</span><span class="ver">v2.2.0</span><span class="sp"></span><span class="lang">🇬🇧 English ▾</span><span class="av"></span><span class="out">Log out</span></div>
  <div class="back">← All servers</div>
  <div class="srv"><div class="ic">${icon}</div><div><div class="sn">${server}</div><div class="mc">${members}</div></div></div>
  <div class="side" style="top:${sideTop}px">${side}</div>
  <div class="main" style="top:${mainTop}px">${body}</div>
</div>`;
}
