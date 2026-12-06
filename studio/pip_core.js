(function(){
  const OUT = '#1e1b4b';
  let uid = 0;
  const reduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // ---------- drawing ----------
  const star = (x, y, s, c = '#fbbf24') => `<path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z" fill="${c}"/>`;
  const dot = (x, y, r, cls = '') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="#e2e8f0" stroke="${OUT}" stroke-width="3"/>`;
  function arm(side, a, g, cls = '') {
    const [sx, sy] = side === 'L' ? [52, 118] : [148, 118];
    const r = (a * Math.PI) / 180;
    const cx = (sx + 20 * Math.sin(r)).toFixed(1);
    const cy = (sy - 20 * Math.cos(r)).toFixed(1);
    return `<g class="${cls}" transform-origin="${sx}px ${sy}px"><ellipse cx="${cx}" cy="${cy}" rx="12" ry="18" transform="rotate(${a} ${cx} ${cy})" fill="url(#${g})" stroke="${OUT}" stroke-width="5"/></g>`;
  }
  function eyes(kind, dx = 0, dy = 0) {
    if (kind === 'happy') return [80, 120].map((x) => `<path d="M${x - 10} 108 Q${x} 94 ${x + 10} 108" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>`).join('');
    if (kind === 'closed') return [80, 120].map((x) => `<path d="M${x - 10} 104 Q${x} 113 ${x + 10} 104" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>`).join('');
    const whites = [80, 120].map((x) => `<ellipse cx="${x}" cy="104" rx="11" ry="14" fill="#fff" stroke="${OUT}" stroke-width="2.5"/>`).join('');
    const pupils = [80, 120].map((x) => `<circle cx="${x + 2 + dx}" cy="${107 + dy}" r="6.5" fill="#0f172a"/><circle cx="${x + 5 + dx}" cy="${103 + dy}" r="2.2" fill="#fff"/>`).join('');
    return `<g class="pip-eyes">${whites}<g class="pip-pupils">${pupils}</g></g>`;
  }
  const MOUTH = {
    smile: '<path d="M88 127 Q100 142 112 127" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>',
    open: '<path d="M86 126 Q100 146 114 126 Z" fill="#0f172a"/><path d="M93 134 Q100 140 107 134" fill="#f472b6"/>',
    grin: '<path d="M82 122 Q100 152 118 122 Z" fill="#0f172a"/><path d="M91 137 Q100 144 109 137" fill="#f472b6"/>',
    small: '<ellipse cx="102" cy="133" rx="4" ry="4.5" fill="#0f172a"/>',
    wavy: '<path d="M86 134 Q93 128 100 134 Q107 140 114 134" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>',
  };
  const BROWS = '<path d="M68 88 L90 82" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/><path d="M132 88 L110 82" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>';
  const ZZ = `<g class="pip-zz"><text x="146" y="62" font-family="Inter, system-ui, sans-serif" font-weight="900" font-size="24" fill="#c7d2fe" stroke="${OUT}" stroke-width="6" paint-order="stroke">z</text><text x="164" y="38" font-family="Inter, system-ui, sans-serif" font-weight="900" font-size="32" fill="#c7d2fe" stroke="${OUT}" stroke-width="6" paint-order="stroke">Z</text></g>`;
  const SWEAT = `<path d="M152 66 C145 79 145 85 152 87 C159 85 159 79 152 66 Z" fill="#7dd3fc" stroke="${OUT}" stroke-width="3"/>`;
  // a folded map, for the lost Pip
  const MAP = `<g transform="rotate(-8 150 140)"><path d="M120 116 L140 108 L160 116 L180 108 L180 156 L160 164 L140 156 L120 164 Z" fill="#fef3c7" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/><path d="M140 108 L140 156 M160 116 L160 164" stroke="#d97706" stroke-width="2.5"/><path d="M128 146 Q140 128 152 138 T172 126" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="4 4"/><path d="M168 120 l6 6 m0 -6 l-6 6" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/></g>`;

  const MOODS = {
    hi: { mth: 'open', armR: 40, armRcls: 'pip-wave', top: star(176, 44, 8) },
    idle: { mth: 'smile' },
    think: { dx: 3, dy: -5, mth: 'small', armR: 250, top: dot(160, 56, 5, 'pip-d1') + dot(172, 40, 7, 'pip-d2') + dot(184, 22, 9, 'pip-d3') },
    yay: { eye: 'happy', mth: 'grin', armL: -40, armR: 40, top: star(26, 40, 9) + star(178, 34, 10, '#38bdf8') + star(182, 150, 7) + star(20, 150, 6, '#a5b4fc') },
    oops: { dy: 2, mth: 'wavy', front: BROWS, top: SWEAT },
    sleep: { eye: 'closed', mth: 'small', top: ZZ },
    point: { dx: -4, mth: 'open', armL: -60, armLcls: 'pip-point' },
    lost: { dx: -3, dy: -3, mth: 'wavy', armR: 210, front: MAP, top: `<text x="40" y="52" font-family="Inter, system-ui, sans-serif" font-weight="900" font-size="44" fill="#fbbf24" stroke="${OUT}" stroke-width="6" paint-order="stroke">?</text>` },
  };

  /** Pip as an SVG string. mood: hi, idle, think, yay, oops, sleep, point, lost. */
  function svg(mood = 'idle', { size = 96, label = '' } = {}) {
    const m = MOODS[mood] ?? MOODS.idle;
    const g = `pipg${++uid}`;
    const curl = 'M100 58 C92 38 106 22 122 28 C134 33 132 50 118 50';
    const body = 'M100 52 C146 52 164 86 164 118 C164 150 138 170 100 170 C62 170 36 150 36 118 C36 86 54 52 100 52 Z';
    const a11y = label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"';
    return `<svg class="pip-svg pip-${mood}" viewBox="0 0 200 200" width="${size}" height="${size}" ${a11y} focusable="false">`
      + `<defs><linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="165" y2="170"><stop offset="0" stop-color="#38bdf8"/><stop offset="0.55" stop-color="#6366f1"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>`
      + '<ellipse class="pip-shadow" cx="100" cy="186" rx="40" ry="6" fill="#020617" opacity="0.35"/>'
      + '<g class="pip-body">'
      + `<path d="${curl}" fill="none" stroke="${OUT}" stroke-width="17" stroke-linecap="round"/><path d="${curl}" fill="none" stroke="url(#${g})" stroke-width="10" stroke-linecap="round"/>`
      + arm('L', m.armL ?? 200, g, m.armLcls) + arm('R', m.armR ?? 160, g, m.armRcls)
      + `<path d="${body}" fill="url(#${g})" stroke="${OUT}" stroke-width="6" paint-order="stroke"/>`
      + '<ellipse cx="74" cy="78" rx="15" ry="8" fill="#fff" opacity="0.3" transform="rotate(-28 74 78)"/>'
      + '<ellipse cx="64" cy="127" rx="8" ry="5" fill="#f9a8d4" opacity="0.7"/><ellipse cx="136" cy="127" rx="8" ry="5" fill="#f9a8d4" opacity="0.7"/>'
      + eyes(m.eye, m.dx, m.dy) + MOUTH[m.mth ?? 'smile'] + (m.front ?? '')
      + '</g>' + (m.top ?? '') + '</svg>';
  }

  const HIDE_KEY = 'plair-pip-hidden';

  // ---------- Pip peeking over the edge of a card ----------
  // Pip hides behind the top edge of a card on the page: only the curl and eyes stick out. The eyes
  // follow the mouse, Pip blinks, ducks when the mouse comes close, jumps up to cheer and climbs up to talk.
window.pipSvg = svg;
})();
