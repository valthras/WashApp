import { t, back, link } from './common.js';
import { icon } from './art.js';
import { chapters } from './lessons.js';

export const learnTitle = () => t('How washing works', 'Jak funguje praní');
export const simulatorTitle = () => t('Settings simulator', 'Simulátor nastavení');

// Same drum at three stages of the wash. Each drawing is paired with visible text.
function drum(phase) {
  const spin = phase === 'spin',
    wash = phase === 'wash';
  const tee = `<path d="M32 29l8-5q4 8 10 0l8 5 6 9-7 5-3-4v19H36V39l-3 4-7-5Z" fill="#fff" stroke="#3262bd" stroke-width="1.8" stroke-linejoin="round"/>`;
  return `<svg class="cycle-drum" viewBox="0 0 90 84" fill="none" aria-hidden="true">
    <ellipse cx="45" cy="78" rx="29" ry="3" fill="#2551a5" opacity=".12"/>
    <circle cx="45" cy="42" r="36" fill="#789af0"/><circle cx="45" cy="40" r="36" fill="#f3f8ff" stroke="#94b7fc" stroke-width="1.5"/>
    <circle cx="45" cy="40" r="29" fill="#bedfff" stroke="#3766d2" stroke-width="4"/>
    <path d="M18 37q4-23 27-23" stroke="#fff" opacity=".6" stroke-width="3" stroke-linecap="round"/>
    <g transform="rotate(${wash ? -21 : spin ? 29 : 9} 45 40)">${tee}</g>
    ${
      spin
        ? `<g stroke-linecap="round" stroke-width="3"><path d="M21 45a24 24 0 0 1 36-26m12 16a24 24 0 0 1-36 26" stroke="#3568df"/><path d="M26 40a19 19 0 0 1 10-17m28 17a19 19 0 0 1-10 17" stroke="#fff"/></g>`
        : `
    <path d="M18 43Q29 36 45 43T72 43a27.2 27.2 0 0 1-54 0" fill="#438aff" opacity=".85"/>
    <path d="M19 48q13 6 26 0t26 0a27.2 27.2 0 0 1-52 0" fill="#21c8db" opacity=".8"/>
    ${wash ? `<g fill="#fff" stroke="#7ab5fa" stroke-width=".8"><circle cx="29" cy="43" r="5"/><circle cx="38" cy="46" r="3"/><circle cx="25" cy="33" r="2"/><circle cx="56" cy="47" r="5"/><circle cx="64" cy="43" r="3"/><circle cx="61" cy="27" r="2"/></g>` : `<path d="M25 35v-8m19-8v10m19 4v-7" stroke="#3498e6" stroke-width="3" stroke-linecap="round"/>`}`
    }
    </svg>`;
}

const symbols = {
  fabrics: ['#315acf', '#dfeaff', 'M3 7l6-3q3 5 6 0l6 3-2 5-3-1v9H8v-9l-3 1zM9 15h6m-6 3h6'],
  temperature: ['#b4481d', '#ffead6', 'M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0M12 9v8m5-12h3m-3 4h2'],
  spin: [
    '#6948c1',
    '#eee7ff',
    'M4 13a8 8 0 1 1 13 5M3 17q5 7 11 2c5-4 3-12-2-12a5 5 0 0 0-5 5c0 4 5 5 6 2 1-2-2-4-2-2',
  ],
  duration: ['#096d6e', '#d1f6ed', 'M12 3a9 9 0 1 1-9 9M12 7v5l4 2M2 5h5M2 8h3'],
  detergent: ['#375bcc', '#e1eaff', 'M8 3h6v4H8zM8 7l-3 6v8h14v-9l-5-5M9 15h6M9 18h3M17 4h4m-2-2v4'],
  colours: ['#b83564', '#ffe0ec', 'M4 4h6v14a3 3 0 1 1-6 0zM10 10l5-5 4 4-10 11M5 10h4M7 17v.4M15 14h6v7H7'],
  mixing: ['#8555c3', '#eee3ff', 'M2 9h20l-3 11H5zM5 9l4-6m10 6-4-6M9 13v3m6-3v3'],
  water: ['#136caa', '#d7efff', 'M12 2C10 6 5 10 5 14a7 7 0 1 0 14 0c0-4-5-8-7-12zM9 14q0 3 3 3'],
  hygiene: ['#05755d', '#d5f7e6', 'M12 2q4 3 8 3v7q0 5-8 10-8-5-8-10V5q4 0 8-3ZM8 12l3 3 5-6'],
  drying: ['#975004', '#fff1c8', 'M3 8q0-5 5-5t5 5q0 5-5 5M2 16h15q5 0 4-4t-4-1M7 20h8M17 3l2-1M3 1l.5 1'],
  myths: ['#6948c1', '#eee7ff', 'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18ZM9 10a3 3 0 1 1 5 2l-2 2M12 17v.2'],
  longevity: ['#b33c52', '#ffe1e7', 'M12 21 3.8 13C-2 6 6 0 12 6.5 18 0 26 6 20.2 13ZM9 10l5 5m1-5-5 5'],
};
function badge(id) {
  const [ink, bg, line] = symbols[id];
  return `<svg class="lesson-icon" viewBox="-7 -7 38 38" aria-hidden="true"><rect x="-7" y="-7" width="38" height="38" rx="11" fill="${bg}"/><path d="${line}" stroke="${ink}" stroke-width="1.85" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

export function learnCard() {
  return `<a href="#learn" class="tile row guide-link learn-link">${drum('wash')}<div><h2>${learnTitle()}</h2><p>${t('12 short chapters', '12 krátkých kapitol')} · ${simulatorTitle()}</p></div>${icon('right')}</a>`;
}

export function learning() {
  const stages = [
    ['wash', t('Wash', 'Praní')],
    ['rinse', t('Rinse', 'Máchání')],
    ['spin', t('Spin', 'Odstředění')],
  ];
  return `<div class="spread">${back('guide', t('Laundry guide', 'Rádce praním'))}</div>
    <h1>${learnTitle()}</h1>
    <section class="cycle-intro">
      <div class="cycle-steps">${stages.map(([id, label]) => `<div>${drum(id)}<b>${label}</b></div>`).join(icon('arrow'))}</div>
      <p>${t(
        'Detergent and drum movement loosen dirt. Fresh water rinses it away. The final spin removes water so clothes dry sooner.',
        'Prací prostředek a pohyb bubnu uvolní nečistoty. Čistá voda je vypláchne. Odstředění zbaví prádlo části vody, aby rychleji uschlo.',
      )}</p>
      ${link('simulator', simulatorTitle(), 'sliders', 'primary')}
    </section>
    <div class="chapters">${chapters()
      .map(
        ({ id, title, question, rows, href, more }) => `
      <details class="tile lesson" id="learn-${id}">
        <summary>${badge(id)}<span>${title}<small>${question}</small></span>${icon('right')}</summary>
        <div class="lesson-copy">${rows.map(([label, body]) => `<div><h3>${label}</h3><p>${body}</p></div>`).join('')}
          ${link(href, more, 'arrow', 'text')}
        </div>
      </details>`,
      )
      .join('')}
    </div>`;
}
