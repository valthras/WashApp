import { DIAL } from './library.js';
const wbr = (s) => s.replace('/', '/<wbr>');

/* ---------- drawing the machine ---------- */
const CX = 150,
  CY = 90;
const pt = (r, a) => {
  const t = (a * Math.PI) / 180;
  return [+(CX + r * Math.sin(t)).toFixed(1), +(CY - r * Math.cos(t)).toFixed(1)];
};
const arc = (r, a, b) => `M${pt(r, a).join(' ')}A${r} ${r} 0 0 1 ${pt(r, b).join(' ')}`;
const ang = (i) => (i < 7 ? i + 1 : i - 14) * 21.5;
const sb = (x, y, n) =>
  `<g class="sb"><circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${y}" dy=".36em" text-anchor="middle">${n}</text></g>`;

function dial(on, alt) {
  let s = `<svg class="dial" viewBox="0 0 300 222"><path class="sg" d="${arc(60, -8.4, 8.4)}"/><path class="sg" d="${arc(60, 160.4, 199.6)}"/>`;
  DIAL.forEach((name, i) => {
    const a = ang(i),
      c = i === on ? ' on' : i === alt ? ' alt' : '',
      d = arc(60, a - 8.4, a + 8.4);
    if (i === on) s += `<path class="glow" d="${d}"/>`;
    s += `<path class="sg${c}" d="${d}"/>`;
    const [x, y] = pt(77, a),
      parts = name.replace('/', '/|').split('|'),
      top = parts.length < 2 ? y : i === 7 ? y - 1 : y - 7;
    parts.forEach((w, k) => {
      s += `<text class="dl${c}" x="${x}" y="${top + k * 13}" dy=".36em" text-anchor="${i < 7 ? 'start' : 'end'}">${w}</text>`;
    });
  });
  s += `<circle class="collar" cx="${CX}" cy="${CY}" r="49"/><circle cx="${CX}" cy="${CY}" r="41" fill="url(#cap)"/>`;
  s += sb(...pt(27, ang(on)), 2);
  s += `<g class="pw"><circle cx="150" cy="172" r="8.5"/><path d="M150 168v8"/></g><text class="pwt" x="150" y="193" dy=".1em" text-anchor="middle">Zap/Vyp</text>`;
  s += `<rect class="pbtn" x="120" y="203" width="60" height="12" rx="3"/>${sb(196, 209, 1)}`;
  return s + '</svg>';
}

/* seven-segment digits, like the real display */
const SEG = {
  0: 'abcdef',
  1: 'bc',
  2: 'abged',
  3: 'abgcd',
  4: 'fgbc',
  5: 'afgcd',
  6: 'afgedc',
  7: 'abc',
  8: 'abcdefg',
  9: 'abcdfg',
};
const SP = {
  a: 'M2 0H8',
  b: 'M10 2V7',
  c: 'M10 11V16',
  d: 'M2 18H8',
  e: 'M0 11V16',
  f: 'M0 2V7',
  g: 'M2 9H8',
};
function digits(str, x, y, cls = '') {
  let cx = 0,
    out = '';
  for (const ch of String(str)) {
    if (ch === '.') {
      out += `<circle class="dt" cx="${cx - 2.4}" cy="18" r="1.6"/>`;
      cx += 1.5;
      continue;
    }
    out += `<path transform="translate(${cx})" d="${[...SEG[ch]].map((k) => SP[k]).join('')}"/>`;
    cx += 15;
  }
  return `<g class="dg ${cls}" transform="translate(${x} ${y}) skewX(-5)">${out}</g>`;
}
const WASH = `<path d="M0 0V15H17V0M6 3.5V11.5M11 3.5V11.5"/>`;
const RINSE = `<path d="M0 0V15H17V0M0 3.5q2.1-2 4.25 0t4.25 0t4.25 0t4.25 0"/><path class="da" d="M3 8H14.5M3 11.5H14.5"/>`;
const SPIN = `<path d="M8 8a1.5 1.5 0 0 1 3 0a3.4 3.4 0 0 1-6.8 0a5.3 5.3 0 0 1 10.6 0a7 7 0 0 1-13.6 1.7"/>`;
const RING = `<circle r="7"/><path d="M0-4V0H-3.4"/><path class="ring" d="M0-11.4A11.4 11.4 0 1 1-11.4 0"/>`;
const KEY = `<path d="M0 4H9M2.5 4V7.5M5.5 4V7.5"/><rect x="9" y="1" width="6" height="6" rx="1"/>`;
const at = (x, y, inner, cls = '') => `<g class="sy ${cls}" transform="translate(${x} ${y})">${inner}</g>`;

const lcd = (L) =>
  `<svg class="lcd" viewBox="0 0 146 74">${digits(L.t, 8, 6)}${L.ring ? at(57, 16, RING) : ''}${digits('8.88', 86, 6, 'gh')}${digits(L.spin, 8, 48)}${at(74, 50, WASH)}${at(98, 50, RINSE)}${at(121, 50, SPIN)}</svg>`;

const ic = (d) => `<svg class="ic" viewBox="0 0 24 24">${d}</svg>`;
const IC = {
  temp: ic(`<path d="M14 13.6V5a2 2 0 1 0-4 0v8.6a4.4 4.4 0 1 0 4 0ZM12 9v8"/>`),
  spin: ic(
    `<path d="M12 12a1.6 1.6 0 0 1 3.2 0a3.6 3.6 0 0 1-7.2 0a5.6 5.6 0 0 1 11.2 0a7.4 7.4 0 0 1-14.4 1.8"/>`,
  ),
  pre: ic(`<path d="M4.5 6v13h15V6M12 9.5v6"/>`),
  delay: ic(`<path d="M19.6 9.5A8 8 0 1 0 20 12M12 7.5V12H8.5M20.5 5v4.5H16"/>`),
  iron: ic(`<path d="M5.5 18.5H20.5L18.3 9.5H11C7.8 9.5 6 13 5.5 18.5ZM2.5 10.5H6.5M1.5 14H4.5"/>`),
  rinse: ic(
    `<path d="M4.5 9v11h15V9M4.5 11.5q1.9-1.8 3.75 0t3.75 0t3.75 0t3.75 0M12 1.5v5M9.5 4h5"/><path class="da" d="M7.5 15h9.5M7.5 17.6h9.5"/>`,
  ),
  clock: ic(`<circle cx="11" cy="11" r="8"/><path d="M11 6.5V11H7.5M15 14.5v6M15 16.5l5 1.5v3"/>`),
  play: ic(`<path d="M4 6V18L14 12ZM17.5 6V18M21 6V18"/>`),
};
const gb = (icon, label, n) =>
  `<span class="gb${n ? ' on' : ''}">${n ? `<b class="bd">${n}</b>` : ''}${icon}<em>${label}</em></span>`;

export function machine(L) {
  let k = 4;
  const nIron = L.iron ? ++k : 0,
    nTm = L.tm ? ++k : 0,
    nStart = ++k;
  const ring = [0, 1, 2, 5].includes(L.p);
  return `<figure class="machine" aria-hidden="true">${dial(L.p, L.alt)}
    <div class="side"><div class="glass">
      <div class="gcol">${gb(IC.temp, 'Teplota', 3)}${gb(IC.spin, 'Odstředění', 4)}</div>
      ${lcd({ t: L.t, spin: L.spin, ring })}
      <svg class="brk" viewBox="0 0 10 78"><path d="M9 6H4V27M4 51V72H9"/><rect x="1" y="35" width="8" height="8" rx="1"/><path d="M2.8 35v-2a2.2 2.2 0 0 1 4.4 0v2"/></svg>
      <div class="gopt">${gb(IC.pre, 'Předpírka')}${gb(IC.delay, 'Odložený<br>start')}${gb(IC.iron, 'Snadné<br>žehlení', nIron)}${gb(IC.rinse, 'Extra<br>máchání')}</div>
    </div>
    <div class="keys">
      <div class="key tmk">${nTm ? `<b class="bd">${nTm}</b>` : ''}<div class="row"><span class="pm${L.tm === 'minus' ? ' on' : ''}">−</span>${IC.clock}<span class="pm${L.tm === 'plus' ? ' on' : ''}">+</span></div><i class="rule"></i><em>Time Manager</em></div>
      <div class="key st"><b class="bd">${nStart}</b><i class="lamp"></i><div class="row">${IC.play}</div><i class="rule"></i><em>Start/Pauza</em></div>
    </div></div></figure>`;
}
export function sym(kind, o = {}) {
  let s = `<svg class="sym" viewBox="0 0 48 40" aria-hidden="true">`;
  const dots = (y) => (o.dots || []).map((x) => `<circle class="dot" cx="${x}" cy="${y}" r="1.9"/>`).join('');
  if (kind === 'tub') {
    s += `<path d="M4 11q4-4 8 0t8 0t8 0t8 0t8 0M5 11L10 30H38L43 11${o.bars > 0 ? 'M10 34H38' : ''}${o.bars > 1 ? 'M10 38H38' : ''}"/>`;
    if (o.hand)
      s += `<path d="M19.5 14v6M22.5 13v7M25.5 13.5v6.5M28.5 15v5M18 19.5c0 4 2.6 6.5 6.4 6.5s6.1-2.4 6.1-6.2V18M30.5 18l2.6-2.6"/>`;
    else if (o.t) s += `<text x="24" y="21.5" text-anchor="middle" dominant-baseline="middle">${o.t}</text>`;
  } else if (kind === 'tri') s += `<path d="M24 5L43 35H5Z${o.lines ? 'M17 32l6-11M23 32l6-11' : ''}"/>`;
  else if (kind === 'tumble')
    s += `<rect x="7" y="4" width="34" height="32" rx="2"/><circle cx="24" cy="20" r="11"/>${dots(20)}`;
  else if (kind === 'flat') s += `<rect x="7" y="4" width="34" height="32" rx="2"/><path d="M14 20H34"/>`;
  else if (kind === 'iron')
    s += `<path d="M42 31H6Q6.5 21 14 17H33Q37.5 17 38.5 22ZM33 17V12.5H17V17"/>${dots(25)}`;
  if (o.cross) s += `<path d="M7 5L41 36M41 5L7 36"/>`;
  return s + '</svg>';
}
export function displayGuide() {
  const lead = (x1, y1, x2, y2) => `<path class="lead" d="M${x1} ${y1}L${x2} ${y2}"/>`;
  return `<div class="runlcd"><svg class="lcd" viewBox="0 0 214 112">${digits('30', 14, 10)}${at(82, 20, RING)}${digits('1.49', 126, 10)}${at(12, 38, KEY)}${digits('800', 14, 62)}${at(84, 64, WASH, 'blink')}${at(110, 64, RINSE)}${at(134, 64, SPIN)}
  ${lead(92, 82, 92, 92)}${sb(92, 100, 'A')}${lead(174, 19, 188, 19)}${sb(198, 19, 'B')}${lead(30, 42, 40, 42)}${sb(50, 42, 'C')}${lead(90, 32, 98, 40)}${sb(105, 46, 'D')}</svg></div>
  <div class="runkey"><b class="bd">E</b><i class="lamp"></i>${IC.play}<span>Start/Pauza</span></div>`;
}
