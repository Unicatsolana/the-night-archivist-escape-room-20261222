// The whole archive in one frame: shelf, window, portrait, door, desk, safe, rug.
// Every clickable thing is a .hot group carrying data-action for escape-app.js.

const BOOK_COLORS = ['#7a3b3b', '#33506e', '#3f6647', '#6e5833', '#51386e', '#7a5a2e', '#2e5e63'];

function bookRow(x, y, count, seed, redAt = {}) {
  let out = '', cx = x;
  for (let i = 0; i < count; i++) {
    const w = 17 + ((seed * (i + 3)) % 9);
    const h = 74 + ((seed * (i + 5)) % 22);
    const red = redAt[i];
    const fill = red ? '#a31621' : BOOK_COLORS[(seed + i) % BOOK_COLORS.length];
    out += `<g>
      <rect x="${cx}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${fill}" stroke="#0a0f1c" stroke-width="1.5"/>
      <rect x="${cx + 2}" y="${y - h + 8}" width="${w - 4}" height="3" fill="#c9a45c" opacity=".75"/>
      <rect x="${cx + 2}" y="${y - 12}" width="${w - 4}" height="3" fill="#c9a45c" opacity=".75"/>
      ${red ? `<text x="${cx + w / 2}" y="${y - h / 2 + 7}" text-anchor="middle" font-size="19" font-weight="bold" fill="#ffd98a" font-family="Georgia">${red}</text>` : ''}
    </g>`;
    cx += w + 3;
  }
  return out;
}

function bookshelf(state) {
  const glow = state.clockWound ? 'filter="drop-shadow(0 0 7px #ffd98a)"' : '';
  return `<g class="hot" data-action="books" tabindex="0">
    <rect class="glow" x="38" y="96" width="252" height="470" rx="10" fill="none" stroke="#ffd98a" stroke-width="3"/>
    <rect x="48" y="104" width="232" height="454" rx="6" fill="#3a2817" stroke="#1d1208" stroke-width="4"/>
    <rect x="60" y="116" width="208" height="430" fill="#241708"/>
    <g ${glow}>${bookRow(66, 238, 9, 3, { 1: 'IV', 4: 'VII' })}</g>
    <rect x="60" y="238" width="208" height="10" fill="#4c351d"/>
    <g ${glow}>${bookRow(66, 372, 9, 7, { 2: 'II', 6: 'IX' })}</g>
    <rect x="60" y="372" width="208" height="10" fill="#4c351d"/>
    ${bookRow(66, 500, 6, 5)}
    <g transform="translate(222,462)"><circle r="24" fill="#1d2c4e" stroke="#c9a45c" stroke-width="3"/>
      <path d="M-16 8 Q0 -22 16 8 Q0 2 -16 8" fill="#9db4d4"/><circle cx="-6" cy="-4" r="2.6" fill="#ffd98a"/><circle cx="7" cy="-4" r="2.6" fill="#ffd98a"/></g>
    <rect x="60" y="500" width="208" height="10" fill="#4c351d"/>
    <text x="164" y="540" text-anchor="middle" font-size="15" letter-spacing="3" fill="#c9a45c">RED SPINES REMEMBER</text>
  </g>`;
}

function windowAndMoon(state) {
  const lit = state.lampOff ? '#ffe9b8' : '#ffd98a';
  return `<g class="hot" data-action="window" tabindex="0">
    <rect class="glow" x="330" y="84" width="218" height="330" rx="90" fill="none" stroke="#ffd98a" stroke-width="3"/>
    <path d="M344 410 L344 190 Q344 96 439 96 Q534 96 534 190 L534 410 Z" fill="#0a1a33" stroke="#3a2817" stroke-width="12"/>
    <circle cx="486" cy="158" r="27" fill="#f5ead0"/><circle cx="474" cy="150" r="23" fill="#0a1a33"/>
    ${[[378, 150], [410, 118], [380, 230], [505, 250], [440, 300], [372, 330]].map(([x, y]) =>
      `<path d="M${x} ${y - 6} L${x + 2} ${y - 2} L${x + 6} ${y} L${x + 2} ${y + 2} L${x} ${y + 6} L${x - 2} ${y + 2} L${x - 6} ${y} L${x - 2} ${y - 2} Z" fill="#dfe8f5"/>`).join('')}
    <path d="M344 410 L534 410 L600 620 L300 620 Z" fill="#bcd3f2" opacity="${state.lampOff ? .20 : .08}"/>
    <rect x="432" y="104" width="14" height="306" fill="#3a2817"/>
    <rect x="344" y="252" width="190" height="12" fill="#3a2817"/>
    <g font-size="34" fill="${lit}" text-anchor="middle" font-family="Georgia">
      <circle cx="388" cy="448" r="25" fill="#1d2c4e" stroke="#c9a45c" stroke-width="3"/><text x="388" y="460">☾</text>
      <circle cx="439" cy="448" r="25" fill="#1d2c4e" stroke="#c9a45c" stroke-width="3"/><text x="439" y="460">⚷</text>
      <circle cx="490" cy="448" r="25" fill="#1d2c4e" stroke="#c9a45c" stroke-width="3"/><text x="490" y="460">★</text>
    </g>
    <text x="439" y="492" text-anchor="middle" font-size="14" letter-spacing="3" fill="#9db4d4">WINDOW REMEMBERS THE BOLT</text>
  </g>`;
}

function clockAndPortrait(state) {
  const swing = state.clockWound ? 'transform="rotate(30 688 324)"' : '';
  const hour = state.clockWound ? 'rotate(352 640 205)' : 'rotate(118 640 205)';
  const minute = state.clockWound ? 'rotate(282 640 205)' : 'rotate(204 640 205)';
  return `
  <g class="hot" data-action="clock" tabindex="0">
    <circle class="glow" cx="640" cy="205" r="72" fill="none" stroke="#ffd98a" stroke-width="3"/>
    <circle cx="640" cy="205" r="62" fill="#efe3c2" stroke="#6e4f24" stroke-width="9"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const a = i * Math.PI / 6;
      return `<circle cx="${640 + 48 * Math.sin(a)}" cy="${205 - 48 * Math.cos(a)}" r="${i % 3 ? 2.4 : 4}" fill="#3c2f1a"/>`;
    }).join('')}
    <line x1="640" y1="205" x2="640" y2="168" stroke="#222" stroke-width="7" stroke-linecap="round" transform="${hour}"/>
    <line x1="640" y1="205" x2="640" y2="158" stroke="#222" stroke-width="4" stroke-linecap="round" transform="${minute}"/>
    <circle cx="640" cy="205" r="6" fill="#a31621"/>
    ${state.clockWound ? '' : '<circle cx="690" cy="252" r="9" fill="none" stroke="#c9a45c" stroke-width="4"/><text x="640" y="292" text-anchor="middle" font-size="14" fill="#9db4d4">STOPPED — NEEDS A CRANK</text>'}
  </g>
  <g class="hot" data-action="portrait" tabindex="0">
    <rect class="glow" x="584" y="316" width="112" height="142" rx="8" fill="none" stroke="#ffd98a" stroke-width="3"/>
    <rect x="592" y="324" width="96" height="126" fill="#101b30" stroke="#8a6a33" stroke-width="3"/>
    <text x="640" y="380" text-anchor="middle" font-size="30" fill="#ffd98a">☾ ⚷ ★</text>
    <text x="640" y="414" text-anchor="middle" font-size="13" fill="#dfe8f5">bolt order,</text>
    <text x="640" y="434" text-anchor="middle" font-size="13" fill="#dfe8f5">left to right</text>
    <g ${swing} style="transition:transform .8s">
      <rect x="592" y="324" width="96" height="126" fill="#2c3d63" stroke="#c9a45c" stroke-width="6"/>
      <circle cx="640" cy="376" r="24" fill="#d9b48c"/>
      <path d="M612 450 Q640 398 668 450 Z" fill="#51386e"/>
      <path d="M614 368 Q640 338 666 368 L660 352 Q640 340 620 352 Z" fill="#22202c"/>
      <circle cx="631" cy="376" r="3" fill="#222"/><circle cx="649" cy="376" r="3" fill="#222"/>
      <path d="M632 392 Q640 397 648 392" stroke="#7a3b3b" fill="none" stroke-width="2.5"/>
    </g>
  </g>`;
}

function doorWithThreeLocks(state) {
  const open = state.escaped;
  return `<g>
    <rect x="724" y="92" width="216" height="482" rx="8" fill="#160f08"/>
    ${open ? `<path d="M738 106 L926 106 L926 574 L738 574 Z" fill="#ffe9b8"/>
      <path d="M738 574 L926 574 L1040 660 L640 660 Z" fill="#ffd98a" opacity=".45"/>
      <text x="832" y="330" text-anchor="middle" font-size="30" letter-spacing="4" fill="#6e4f24">DAYBREAK</text>` : ''}
    <g class="hot" data-action="door" tabindex="0" style="transition:transform 1s;transform-origin:738px 330px;${open ? 'transform:perspective(700px) rotateY(-64deg)' : ''}">
      <rect class="glow" x="730" y="98" width="204" height="470" rx="8" fill="none" stroke="#ffd98a" stroke-width="3"/>
      <rect x="738" y="106" width="188" height="468" rx="6" fill="#4c2f18" stroke="#241708" stroke-width="5"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${752 + i * 44}" y="118" width="34" height="444" fill="${i % 2 ? '#553619' : '#462b15'}" stroke="#2c1a0b" stroke-width="2"/>`).join('')}
      <rect x="758" y="140" width="148" height="118" fill="none" stroke="#2c1a0b" stroke-width="5"/>
      <rect x="758" y="452" width="148" height="96" fill="none" stroke="#2c1a0b" stroke-width="5"/>
      <g class="hot" data-action="dial" tabindex="0">
        <circle class="glow" cx="832" cy="330" r="58" fill="none" stroke="#7ee2a0" stroke-width="3"/>
        <circle cx="832" cy="330" r="50" fill="#1d2c4e" stroke="${state.boltOpen ? '#7ee2a0' : '#c9a45c'}" stroke-width="6"/>
        <text x="832" y="326" text-anchor="middle" font-size="27" fill="#ffd98a">${state.dial.join(' ')}</text>
        <text x="832" y="356" text-anchor="middle" font-size="11" letter-spacing="1" fill="#dfe8f5">${state.boltOpen ? 'BOLT OPEN ✓' : 'SYMBOL BOLT'}</text>
      </g>
      <rect x="${state.boltOpen ? 884 : 900}" y="318" width="34" height="24" rx="4" fill="${state.boltOpen ? '#7ee2a0' : '#8a93a6'}" stroke="#222" stroke-width="2"/>
      <circle cx="832" cy="424" r="17" fill="#c9a45c" stroke="#6e4f24" stroke-width="4"/>
      <circle cx="832" cy="420" r="5" fill="#160f08"/><path d="M828 424 L836 424 L834 438 L830 438 Z" fill="#160f08"/>
      <text x="832" y="472" text-anchor="middle" font-size="13" letter-spacing="2" fill="#e8c87e">${state.escaped ? 'SILVER KEY ✓' : 'SILVER KEYHOLE'}</text>
    </g>
  </g>`;
}

function deskDrawerSafe(state) {
  return `<g>
    <g class="hot" data-action="lamp" tabindex="0">
      <circle class="glow" cx="1018" cy="300" r="66" fill="none" stroke="#ffd98a" stroke-width="3"/>
      ${state.lampOff ? '' : '<circle cx="1018" cy="318" r="86" fill="#ffd98a" opacity=".16"/>'}
      <path d="M986 330 L1002 282 L1034 282 L1050 330 Z" fill="${state.lampOff ? '#54688c' : '#e8c87e'}" stroke="#6e4f24" stroke-width="3"/>
      <rect x="1014" y="330" width="8" height="76" fill="#333"/><ellipse cx="1018" cy="412" rx="30" ry="7" fill="#333"/>
    </g>
    <rect x="952" y="412" width="292" height="18" rx="4" fill="#4c351d" stroke="#241708" stroke-width="3"/>
    <rect x="966" y="430" width="16" height="144" fill="#3a2817"/><rect x="1212" y="430" width="16" height="144" fill="#3a2817"/>
    <g class="hot" data-action="drawer" tabindex="0">
      <rect class="glow" x="978" y="436" width="128" height="66" rx="8" fill="none" stroke="#ffd98a" stroke-width="3"/>
      <rect x="984" y="442" width="116" height="54" rx="5" fill="${state.drawerOpen ? '#2c1f10' : '#553619'}" stroke="#241708" stroke-width="3"/>
      ${state.drawerOpen
        ? '<rect x="994" y="452" width="96" height="34" fill="#171006"/><text x="1042" y="475" text-anchor="middle" font-size="13" fill="#9db4d4">drawer open</text>'
        : '<circle cx="1042" cy="462" r="9" fill="#c9a45c"/><circle cx="1042" cy="459" r="3" fill="#160f08"/><text x="1042" y="490" text-anchor="middle" font-size="11" fill="#e8c87e">BRASS LOCK</text>'}
    </g>
    <g transform="translate(1186,398)"><rect x="-30" y="0" width="60" height="11" fill="#7a3b3b"/><rect x="-25" y="-12" width="52" height="11" fill="#33506e"/></g>
    <g class="hot" data-action="safe" tabindex="0">
      <rect class="glow" x="1110" y="436" width="130" height="134" rx="10" fill="none" stroke="#ffd98a" stroke-width="3"/>
      <rect x="1116" y="442" width="118" height="122" rx="9" fill="#26324a" stroke="#0c1424" stroke-width="5"/>
      ${state.safeOpen
        ? `<rect x="1128" y="454" width="94" height="98" fill="#0a101e"/>
           <text x="1175" y="502" text-anchor="middle" font-size="30" fill="#dfe8f5">⚷</text>
           <text x="1175" y="534" text-anchor="middle" font-size="12" fill="#7ee2a0">SAFE OPEN ✓</text>
           <rect x="1116" y="442" width="22" height="122" fill="#3a4a6e" stroke="#0c1424"/>`
        : `<rect x="1132" y="456" width="86" height="28" rx="4" fill="#07130d"/>
           <text x="1175" y="478" text-anchor="middle" font-size="19" letter-spacing="4" fill="#8dffa9" font-family="Courier New">${'●'.repeat(state.keypad.length)}${'○'.repeat(4 - state.keypad.length)}</text>
           ${[0, 1, 2].map(r => [0, 1, 2].map(c =>
             `<circle cx="${1150 + c * 25}" cy="${502 + r * 17}" r="6.5" fill="#c9a45c" stroke="#6e4f24"/>`).join('')).join('')}
           <text x="1175" y="578" text-anchor="middle" font-size="11" letter-spacing="2" fill="#dfe8f5">KEYPAD SAFE</text>`}
    </g>
  </g>`;
}

function rugAndCat(state) {
  return `<g>
    <ellipse cx="560" cy="602" rx="330" ry="46" fill="#5e2430" stroke="#c9a45c" stroke-width="3"/>
    <ellipse cx="560" cy="602" rx="272" ry="34" fill="none" stroke="#c9a45c" stroke-width="2" opacity=".65"/>
    <ellipse cx="560" cy="602" rx="190" ry="22" fill="none" stroke="#e8c87e" stroke-width="2" opacity=".5"/>
    <g class="hot" data-action="rug" tabindex="0">
      <path class="glow" d="M250 626 L360 626 L330 578 Z" fill="#ffd98a" opacity="0"/>
      <path d="M252 628 L366 628 L326 572 Q282 590 252 628" fill="${state.rugLifted ? '#7a3040' : '#5e2430'}" stroke="#c9a45c" stroke-width="3"/>
      ${state.rugLifted && !state.hasBrassKey
        ? '<text x="308" y="612" text-anchor="middle" font-size="30" fill="#ffd98a">⚷</text>'
        : state.rugLifted ? '<text x="308" y="616" text-anchor="middle" font-size="13" fill="#e8c87e">corner lifted</text>'
        : '<text x="308" y="616" text-anchor="middle" font-size="13" fill="#e8c87e">rug corner curls…</text>'}
    </g>
    <g transform="translate(742,598)">
      <ellipse rx="52" ry="22" fill="#22202c"/><circle cx="-42" cy="-12" r="19" fill="#22202c"/>
      <path d="M-56 -26 L-50 -40 L-42 -27 M-38 -28 L-30 -40 L-26 -25" fill="#22202c"/>
      <path d="M48 4 Q78 -14 66 -34" stroke="#22202c" stroke-width="9" fill="none" stroke-linecap="round"/>
      <text x="6" y="-34" font-size="17" fill="#9db4d4" font-style="italic">z z</text>
    </g>
    <g transform="translate(180,604)"><path d="M-26 0 L26 0 L18 34 L-18 34 Z" fill="#7a4a2e"/>
      ${[-18, -6, 6, 18].map(x => `<path d="M0 0 Q${x} -44 ${x * 1.7} -66" stroke="#3f7a4d" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>
  </g>`;
}

export function buildRoomSvg(state) {
  return `<svg viewBox="0 0 1280 644" preserveAspectRatio="xMidYMid slice" role="img"
      aria-label="One archive room: bookshelf with red spines, moon window, stopped clock, portrait, door with symbol bolt and silver keyhole, desk with brass drawer, keypad safe, rug">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#22365c"/><stop offset="1" stop-color="#14223e"/>
      </linearGradient>
      <pattern id="diamond" width="46" height="46" patternUnits="userSpaceOnUse">
        <path d="M23 4 L42 23 L23 42 L4 23 Z" fill="none" stroke="#ffffff" stroke-opacity=".07"/>
      </pattern>
    </defs>
    <rect width="1280" height="574" fill="url(#wall)"/>
    <rect width="1280" height="574" fill="url(#diamond)"/>
    <rect y="560" width="1280" height="14" fill="#241708"/>
    <path d="M0 574 L1280 574 L1280 644 L0 644 Z" fill="#3a2817"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i =>
      `<line x1="${i * 160 - 60}" y1="574" x2="${i * 160 - 130}" y2="644" stroke="#241708" stroke-width="4"/>`).join('')}
    <line x1="0" y1="606" x2="1280" y2="606" stroke="#241708" stroke-width="3"/>
    ${bookshelf(state)}
    ${windowAndMoon(state)}
    ${clockAndPortrait(state)}
    ${doorWithThreeLocks(state)}
    ${deskDrawerSafe(state)}
    ${rugAndCat(state)}
  </svg>`;
}
