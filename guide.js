import { DIAL, EN, PROGS, ENERGY, STAINS } from './library.js';
import { sym, displayGuide } from './machine.js';
export function fillGuide() {
  const $ = (id) => document.getElementById(id);
  const wbr = (s) => s.replace('/', '/<wbr>');
  /* ---------- tables, drums, labels, stains ---------- */
  $('progs').innerHTML =
    `<div class="crow hd"><span>Program</span><span class="n">°C</span><span class="n">kg</span><span class="n">rpm</span></div>` +
    PROGS.map(
      ([t, kg, rpm, d], i) =>
        `<div class="crow${+kg <= 2 ? ' small' : ''}"><span class="cname"><span class="prog">${wbr(DIAL[i])}</span> <span class="en">${EN[i]}</span></span><span class="n">${t}</span><span class="n kg">${kg}</span><span class="n">${rpm}</span><span class="d">${d}</span></div>`,
    ).join('');
  $('energy').innerHTML =
    `<div class="erow hd"><span>Full load</span><span class="n">kWh</span><span class="n">litres</span><span class="n">time</span></div>` +
    ENERGY.map(
      ([p, sub, kwh, l, tm], i) =>
        `<div class="erow${i === 1 ? ' best' : ''}"><span class="cname"><span class="prog">${wbr(p)}</span> <span class="en">${sub}</span></span><span class="n">${kwh}</span><span class="n">${l}</span><span class="n">${tm}</span></div>`,
    ).join('');

  $('drums').innerHTML = [
    [0.8, 'Loosely full', '6 kg', 'Bavlna, Bavlna Eco, Jeans. A hand’s width free at the top.'],
    [0.5, 'Half', '3 kg', 'Syntetické, Jemné'],
    [
      0.3,
      'A third',
      '1–2 kg',
      'Vlna, Spodní prádlo, Hedvábí, Záclony, Krátký (1 kg); Lůžkoviny, Osvěžení (2 kg)',
    ],
  ]
    .map(([lvl, t, kg, p], i) => {
      const y = (85 - lvl * 70).toFixed(1);
      return `<div class="drum"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="dc${i}"><circle cx="50" cy="50" r="35"/></clipPath></defs><circle class="dr-frame" cx="50" cy="50" r="44"/><circle class="dr-glass" cx="50" cy="50" r="35"/><path class="dr-fill" clip-path="url(#dc${i})" d="M6 ${y}q5-6 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0V96H6Z"/><circle class="dr-rim" cx="50" cy="50" r="35"/></svg><b>${t}</b><span class="kg">${kg}</span><small>${p}</small></div>`;
    })
    .join('');
  $('labels').innerHTML = [
    [
      'Washing',
      [
        [
          sym('tub', { t: 40 }),
          'Normal wash, up to 40 °C',
          'Bavlna, Bavlna Eco or Jeans at that temperature or lower.',
        ],
        [sym('tub', { t: 40, bars: 1 }), 'Gentle wash, up to 40 °C', 'Syntetické. Half drum, lower spin.'],
        [sym('tub', { t: 30, bars: 2 }), 'Very gentle, up to 30 °C', 'Jemné, Vlna/Ruční praní or Hedvábí.'],
        [
          sym('tub', { hand: true }),
          'Hand wash, up to 40 °C',
          'Vlna/Ruční praní. It is Woolmark-approved for hand-wash wool.',
        ],
        [sym('tub', { cross: true }), 'Do not wash', 'Keep it out of the machine. Dry clean or spot clean.'],
      ],
      'Dots instead of a number mean the same thing: one dot 30 °C, two 40 °C, three 50 °C, four 60 °C.',
    ],
    [
      'Bleach',
      [
        [sym('tri'), 'Any bleach allowed', 'Vanish and universal powder are fine.'],
        [
          sym('tri', { lines: true }),
          'Oxygen bleach only',
          'Vanish and universal powder are fine. No chlorine bleach such as Savo.',
        ],
        [
          sym('tri', { cross: true }),
          'Do not bleach',
          'Detergent only, such as your Persil. No Vanish and no universal powder.',
        ],
      ],
    ],
    [
      'Drying',
      [
        [sym('tumble', { dots: [24] }), 'Tumble dry, low heat', 'One dot is low heat, two dots normal heat.'],
        [sym('tumble', { cross: true }), 'Do not tumble dry', 'Hang it or lay it flat.'],
        [sym('flat'), 'Dry flat', 'Wool and knits: lay it on a towel and reshape it.'],
      ],
    ],
    [
      'Ironing',
      [
        [
          sym('iron', { dots: [21.5, 28.5] }),
          'Iron, medium heat',
          'One dot 110 °C, two dots 150 °C, three dots 200 °C for cotton and linen.',
        ],
      ],
    ],
  ]
    .map(
      ([h, items, foot]) =>
        `<div class="labgrp"><h3 class="grp">${h}</h3><div class="box rows">${items.map(([s, b, t]) => `<div class="lab">${s}<div><b>${b}</b><span>${t}</span></div></div>`).join('')}</div>${foot ? `<p class="fine">${foot}</p>` : ''}</div>`,
    )
    .join('');

  $('stains').innerHTML = STAINS.map(
    ([id, name, , steps]) =>
      `<div class="card" id="st-${id}"><h3>${name}</h3><ol class="steps">${steps.map((x) => `<li><span>${x}</span></li>`).join('')}</ol></div>`,
  ).join('');
  $('runfig').innerHTML = displayGuide();
}
