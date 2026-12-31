const paths = {
  energy: 'M14 2 4 14h7l-1 8 10-13h-7z',
  sliders:
    'M3 5h3m5 0h10M3 19h4m5 0h9M3 12h10m5 0h3M11 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M18 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M12 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
  info: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18M12 11v6m0-10v.4',
  wash: 'M3 10 12 3l9 7v10H15v-7H9v7H3z',
  washer: 'M4 2h16v20H4zM4 7h16M7 4.5h3m6 0h1M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0M7 14q2-2 5 0t5 0',
  build: 'M2 10h20l-3 10H5zM6 10l4-7m8 7-4-7M9 14v2m6-2v2',
  running: 'M10 2h4m-2 0v3m6 2 2-2m-8 4v5l3 2M21 14a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
  guide: 'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  care: 'M10 2Q9 11 2 12q7 1 8 10 1-9 8-10-7-1-8-10Zm9 0v6m-3-3h6m-3 12v5m-2.5-2.5h5',
  settings:
    'M9 2h6l.6 3 2 1.2 2.8-1 2.1 4.1-2.5 2v2l2.5 2-2.1 4-2.9-1.1-2 1.1L15 22H9l-.6-2.7-2-1.1-2.9 1.1-2.1-4 2.5-2v-2l-2.5-2 2.1-4.1 2.9 1 2-1.2zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
  cloud: 'M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9m-10-3 3 3 5-6',
  heart: 'M12 21 3.8 13C-2 6 6 0 12 6.5 18 0 26 6 20.2 13Z',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0m-2 5.5 5 5',
  time: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  spin: 'M20 17a9 9 0 1 1 1-7C23 21 8 23 7 13c-1-8 10-8 10-1q0 5-5 2',
  temp: 'M9 13V5a3 3 0 0 1 6 0v8a5 5 0 1 1-6 0M12 9v8m6-11h3m-3 4h2',
  right: 'm9 6 6 6-6 6',
  back: 'M21 12H3m8-8-8 8 8 8',
  arrow: 'M3 12h18m-8-8 8 8-8 8',
  plus: 'M4 12h16M12 4v16',
  close: 'M5 5l14 14m0-14L5 19',
  check: 'M4 12l5 5L20 6',
  zoom: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  clothes: 'm8 3-6 4 3 5 2-1v10h10V11l2 1 3-5-6-4q-4 6-8 0Z',
  drop: 'M12 2C10 6 5 10 5 14a7 7 0 1 0 14 0c0-4-5-8-7-12z',
  list: 'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
  calendar: 'M4 5h16v16H4zm0 5h16M8 3v4m8-4v4',
  alert: 'M12 3 2 21h20L12 3zm0 6v5m0 3v.2',
  coin: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9m3-10v2m0 8v2',
};
export const icon = (key) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;

const palettes = {
  mixdark: ['e2ebff', '233562', '405b9d'],
  pima: ['d9f1fb', 'f8fcff', '9bc4de'],
  blackTee: ['e7ebf3', '202639', '525f7c'],
  whiteTee: ['e1edff', 'fff', 'abc5e8'],
  colours: ['ffeadb', 'ff805b', 'ffb36b'],
  darks: ['dcecff', '3562b2', '5886dc'],
  whites: ['dcf2ef', 'fff', '83cccc'],
  sockWash: ['e1f3fc', 'ffffff', '5785bf'],
  sport: ['e4e6ff', '6547ba', '9070ea'],
  shirts: ['e2f0ff', '78aff5', '3a79d8'],
  towels: ['d2f3ee', '28a59d', '72daca'],
  kitchen: ['fff2d6', 'efa33f', 'ffcf60'],
  delicates: ['ffe1ed', 'e96b9f', 'ffadbe'],
  wool: ['eee8ff', '9675cd', 'c4a4ef'],
  lingerie: ['ffe5ef', 'ce6089', 'f793b9'],
  silk: ['ffe9d9', 'ed8c66', 'ffbc8f'],
  jackets: ['def4e5', '307c67', '64b693'],
  duvet: ['e9eaff', '9d99dc', 'c5bfff'],
  curtains: ['f4e3fa', 'a475be', 'dfb1ec'],
  quick: ['d9f1fa', '3e98c6', '84cbe3'],
};
export function garment(id) {
  const [bg, a, b] = palettes[id].map((c) => '#' + c);
  const tee = `<path d="M22 10 15 12 3 25l10 9 5-5v24h28V29l5 5 10-9-12-13-7-2Q32 24 22 10Z"/>
 <path d="m18 29-1-8-6 11 2 2zM46 29v24H18v-5q25 1 28-27Z" fill="#192963" opacity=".13"/>
 <path d="M23 11q9 14 18 0M6 22l10 9m32 0 10-9" fill="none" stroke="${b}" stroke-width="3"/>`;
  const stack = `<rect x="7" y="36" width="50" height="15" rx="7"/><rect x="6" y="24" width="48" height="14" rx="7" fill="#fff"/><rect x="11" y="11" width="46" height="14" rx="7" fill="${b}"/><path d="M20 12v12m5-12v12m13 14v12" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`;
  const art = {
    sockWash: `<g stroke="${b}" stroke-width="2.4" stroke-linejoin="round"><path d="M29 10h16v24l-13 9q-10 5-13-3-2-5 4-9l6-4z" fill="#bdd8fa"/><path d="M38 18h16v22q0 4-4 7l-14 8q-8 4-12-3-3-6 4-10l10-6z"/><path d="M29 16h16M38 24h16M38 28h16M46 47q-2-9 8-9M28 42q7 2 8 13" fill="none"/></g>`,
    darks: `<path d="M16 8h32l6 46H36l-4-26-5 26H10z"/><path d="M16 12h32m-16 0v12M14 23q10 0 10-10m16 0q0 10 10 10M10 50h17m9 0h17" fill="none" stroke="${b}" stroke-width="3"/>`,
    sport: `<path d="M19 8h7q6 20 12 0h7q-2 14 5 17v29H14V25q7-3 5-17Z"/><path d="M14 34 50 24v10L14 44z" fill="${b}"/><path d="M14 46 50 36v3L14 49z" fill="white"/>`,
    wool: `<path d="M23 8h18v5l9 4 10 29-9 4-7-19v24H20V31l-7 19-9-4 10-29 9-4z"/><path d="M22 11h20M20 51h24M16 20l5 5 5-5 6 5 6-5 5 5 5-5" fill="none" stroke="${b}" stroke-width="5"/>`,
    shirts:
      tee +
      `<path fill="white" d="m22 9 10 8 10-8 1 9-6 5-5-6-5 6-6-5Z"/><path d="M32 17v36" stroke="#fff" stroke-width="2"/>`,
    jackets: tee + `<path d="M18 25h28M18 35h28M18 45h28M32 17v36" stroke="${b}" stroke-width="3"/>`,
    curtains: `<path d="M8 10h48v45L32 46 8 55z"/><path d="M8 10h48M18 11 13 48m19-37v36m12-36 6 38" stroke="${b}" stroke-width="5"/>`,
    delicates: `<path d="M22 7h6q4 9 8 0h6l-3 18 14 26q-21 9-42 0l14-26z"/><path d="M24 25h16m-26 22q18 8 36 0" stroke="${b}" stroke-width="4" fill="none"/>`,
    lingerie: `<path d="M6 20h52q-4 8-10 14T37 49H27q-4-9-10-15Z"/><path d="M8 24h48" stroke="${b}" stroke-width="6"/>`,
    quick: tee + `<path d="m35 20-11 16h7l-3 10 13-16h-8z" fill="white"/>`,
    colours: tee + `<path d="M18 28h28v6H18z" fill="#fff2b3"/><path d="M18 34h28v6H18z" fill="#ffb132"/>`,
    whites: stack,
    towels: stack,
    duvet: stack,
    kitchen: stack,
    silk: stack,
  };
  return `<span class="garment" style="background:${bg}"><svg viewBox="0 0 64 64" aria-hidden="true" fill="${a}">${art[id] || tee}</svg></span>`;
}
