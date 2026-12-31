import { $, t, link, back, btn, select, title } from './common.js';
import { DIAL, PROGS } from './library.js';
import { load } from './logic.js';
import { icon, garment } from './art.js';
import { learnTitle, simulatorTitle } from './learning.js';

// Each example starts with an existing wash, so comparisons track its settings.
export const fabrics = {
  pima: ['Pima cotton tee', 'Tričko z bavlny Pima'],
  whiteTee: ['Regular cotton tee', 'Běžné bavlněné tričko'],
  blackTee: ['Black cotton tee', 'Černé bavlněné tričko'],
  mixdark: ['Dark cotton & Pima', 'Tmavá bavlna a Pima'],
  colours: ['Colourfast cotton', 'Stálobarevná bavlna'],
  whites: ['Sturdy white cotton', 'Pevná bílá bavlna'],
  darks: ['Dark denim', 'Tmavá džínovina'],
  towels: ['Cotton towels', 'Bavlněné ručníky'],
  kitchen: ['Cotton dishcloths', 'Bavlněné utěrky'],
  sockWash: ['Cotton socks', 'Bavlněné ponožky'],
  shirts: ['Cotton & polyester shirt', 'Košile z bavlny a polyesteru'],
  sport: ['Polyester sportswear', 'Sportovní polyester'],
  lingerie: ['Elastane swimwear', 'Plavky s elastanem'],
  delicates: ['Viscose', 'Viskóza'],
  wool: ['Washable wool', 'Pratelná vlna'],
  silk: ['Washable silk', 'Pratelné hedvábí'],
  jackets: ['Synthetic jacket', 'Syntetická bunda'],
  duvet: ['Synthetic duvet', 'Syntetická přikrývka'],
  curtains: ['Net curtains', 'Záclony'],
  quick: ['Light synthetic blend', 'Lehká syntetická směs'],
};
export const temperatures = [20, 30, 40, 60, 90];
export const speeds = [400, 600, 800, 1000, 1200];
const rpm = () => t('rpm', 'ot/min');
const unit = () => t('°C', ' °C');

// The simulator explores hypothetical values, including ones a dial may not offer.
// Distinguish machine limits from the gentler reference chosen for a garment.
export function compareSettings(id, heat, spin) {
  const L = load(id);
  if (!L || !temperatures.includes(heat) || !speeds.includes(spin))
    throw new RangeError('Unknown wash settings');
  const [range, , maxSpin] = PROGS[L.p];
  const ends = range.split('–');
  const minHeat = ends[0] === 'cold' ? 0 : Number(ends[0]);
  const maxHeat = Number(ends.at(-1));
  const outsideProgram = heat < minHeat || heat > maxHeat || spin > Number(maxSpin);
  const hotter = heat > L.t,
    faster = spin > L.spin;
  const heavy = ['towels', 'darks', 'kitchen', 'duvet', 'jackets'].includes(id);
  const fine = ['silk', 'lingerie', 'wool', 'delicates', 'curtains'].includes(id);
  const dark = ['blackTee', 'mixdark', 'darks', 'colours'].includes(id);
  const wear =
    heat === 90 || (hotter && (fine || heat >= 60)) || (faster && fine)
      ? 'high'
      : hotter || faster || spin === 1200
        ? 'raised'
        : 'low';
  return { outsideProgram, hotter, faster, wear, heavy, dark };
}

function riskText(id) {
  if (id === 'wool')
    return t(
      'Heat and rubbing can felt wool. Use the wool cycle only if the label allows.',
      'Teplo a tření mohou vlnu zplstnat. Program na vlnu použijte jen podle štítku.',
    );
  if (id === 'silk')
    return t(
      'Silk can lose its sheen. Only machine wash if the label permits it.',
      'Hedvábí může ztratit lesk. V pračce perte jen se souhlasem výrobce na štítku.',
    );
  if (id === 'lingerie' || id === 'sport')
    return t(
      'Excess heat can damage stretch fibres and printed details.',
      'Nadměrné teplo může poškodit pružná vlákna a potisky.',
    );
  if (id === 'delicates')
    return t(
      'Wet viscose is easy to stretch. Choose gentle movement and support it while wet.',
      'Mokrá viskóza se snadno vytáhne. Zvolte šetrný pohyb a mokrou látku podepřete.',
    );
  if (id === 'pima' || id === 'mixdark')
    return t(
      'Fine knits can shrink with heat and crease under a fast spin.',
      'Jemný úplet se může teplem srazit a při rychlém odstředění pomačkat.',
    );
  if (id === 'duvet' || id === 'jackets')
    return t(
      'High heat and compression can affect the filling. Follow the drying instructions too.',
      'Teplo a stlačení mohou poškodit výplň. Dbejte také na pokyny pro sušení.',
    );
  return t(
    'Heat can shrink fabric. High spin speeds can press in creases.',
    'Teplo může látku srazit. Vysoké otáčky mohou vytvořit výrazné záhyby.',
  );
}

function effects(id, heat, spin, info) {
  const { heavy, dark, wear } = info;
  const heatIndex = temperatures.indexOf(heat);
  const cleaning = [
    t('Light wear', 'Lehké nošení'),
    t('Everyday soil', 'Běžná špína'),
    t('Body oils', 'Kožní maz'),
    t('Stubborn grease', 'Odolná mastnota'),
    t('Exceptional use', 'Jen výjimečně'),
  ];
  const heating = [
    t('Very low', 'Velmi nízká'),
    t('Low', 'Nízká'),
    t('Moderate', 'Střední'),
    t('High', 'Vysoká'),
    t('Very high', 'Velmi vysoká'),
  ];
  const fade =
    heat >= 60
      ? t('Higher risk', 'Vyšší riziko')
      : heat === 40
        ? t('Moderate risk', 'Střední riziko')
        : t('Lower risk', 'Nižší riziko');
  const drying = [
    t('Longest', 'Nejdelší'),
    t('Longer', 'Delší'),
    t('Moderate', 'Střední'),
    t('Shorter', 'Kratší'),
    t('Shortest', 'Nejkratší'),
  ];
  const stress =
    wear === 'high'
      ? t('High stress', 'Velká zátěž')
      : wear === 'raised'
        ? t('More stress', 'Větší zátěž')
        : t('Gentler', 'Šetrnější');
  return [
    [
      'washer',
      'temperature',
      t('Cleaning', 'Praní'),
      cleaning[heatIndex],
      heat === 90
        ? t(
            'Only for explicitly rated fabrics. High heat can set some stains.',
            'Pouze podle štítku. Vysoká teplota může některé skvrny zafixovat.',
          )
        : heat >= 40
          ? t(
              'Warmth helps lift oils. Rinse blood in cold water first.',
              'Teplejší voda pomáhá uvolnit mastnotu. Krev nejdřív vypláchněte studenou vodou.',
            )
          : t(
              'Use a detergent that works at this temperature. Pretreat oily spots.',
              'Použijte prostředek pro tuto teplotu. Mastné skvrny předem ošetřete.',
            ),
    ],
    [
      'time',
      'drying',
      t('Drying time', 'Doba sušení'),
      drying[speeds.indexOf(spin)],
      heavy
        ? t(
            'Thick items retain moisture. More spin extracts more water from the same load.',
            'Silné kusy drží vlhkost. Vyšší otáčky odstraní ze stejné náplně více vody.',
          )
        : spin <= 600
          ? t(
              'Compared with a faster spin, more water stays in the fabric. Support it as you lift it out.',
              'Oproti vyšším otáčkám zůstane v látce více vody. Při vyjímání ji podepřete.',
            )
          : t(
              'For the same load, a faster spin leaves less water to evaporate. Airflow also matters.',
              'Při vyšších otáčkách zbude ve stejné náplni méně vody. Záleží i na proudění vzduchu.',
            ),
    ],
    [
      'energy',
      'duration',
      t('Heating energy', 'Energie na ohřev'),
      heating[heatIndex],
      t(
        'Energy needed to heat the same amount of water. Actual use varies by cycle.',
        'Spotřeba energie na ohřev stejného množství vody. Skutečná spotřeba závisí na programu.',
      ),
    ],
    [
      'drop',
      'colours',
      t('Fading', 'Blednutí'),
      fade,
      dark
        ? t(
            'Dark dyes can fade from heat and rubbing. Wash inside out.',
            'Tmavé barvy blednou teplem a třením. Perte naruby.',
          )
        : t(
            'For dyed fabric or trim. Even cool water can carry loose dye.',
            'Platí pro barvenou látku a lemování. I chladná voda může přenášet barvu.',
          ),
    ],
    [
      'clothes',
      'longevity',
      t('Fabric wear', 'Opotřebení'),
      stress,
      info.hotter || info.faster
        ? t(
            'Return to the example for a gentler setting. Check the label for limits on heat and drum movement.',
            'Pro šetrnější nastavení se vraťte k příkladu. Na štítku ověřte povolenou teplotu a pohyb bubnu.',
          )
        : riskText(id),
    ],
  ];
}

function results(id, heat, spin) {
  const L = load(id);
  const info = compareSettings(id, heat, spin);
  const { outsideProgram, hotter, faster } = info;
  const elevated = hotter || faster;
  const caution = outsideProgram || elevated;
  const difference =
    hotter && faster
      ? t('Hotter and faster than the example.', 'Vyšší teplota i otáčky než v příkladu.')
      : hotter
        ? t('Hotter than the example.', 'Vyšší teplota než v příkladu.')
        : t('Faster spin than the example.', 'Vyšší otáčky než v příkladu.');
  const msg = outsideProgram
    ? t('Outside the program limits.', 'Mimo rozsah programu.')
    : elevated
      ? difference
      : t('Check the garment label first.', 'Nejdřív ověřte štítek.');
  const warning = elevated
    ? riskText(id)
    : outsideProgram
      ? t('This temperature is below the program range.', 'Teplota je pod rozsahem programu.')
      : spin < L.spin
        ? t(
            'A slower spin leaves clothes wetter but can limit creases.',
            'Nižší otáčky zanechají prádlo vlhčí, ale mohou omezit mačkání.',
          )
        : heat < L.t
          ? t('Cooler water can leave heavy soil behind.', 'Chladnější voda nemusí odstranit silnou špínu.')
          : heat >= 60
            ? t(
                'Use this temperature only if every item allows it.',
                'Tuto teplotu zvolte jen tehdy, pokud ji povolují všechny štítky.',
              )
            : t(
                'It sets the maximum temperature and wash action.',
                'Určuje nejvyšší teplotu a šetrnost praní.',
              );
  return `<div class="sim-feedback ${caution ? 'caution' : ''}">${icon(caution ? 'alert' : 'info')}<div><b>${msg}</b> ${warning}</div></div>
    <div class="effects">${effects(id, heat, spin, info)
      .map(
        ([key, lesson, label, outcome, why]) =>
          `<a href="#learn/learn-${lesson}">${icon(key)}<div><div class="effect-label"><b>${label}</b><strong>${outcome}</strong></div><p>${why}</p></div>${icon('right')}</a>`,
      )
      .join('')}</div>`;
}

function scale(key, legend, opts, value) {
  return `<fieldset class="sim-scale">
    <legend>${icon(key)}${legend}</legend>
    <div>${opts.map((v) => `<label><input type="radio" name="${key}" value="${v}" ${value === v ? 'checked' : ''}><span>${v}</span></label>`).join('')}</div>
  </fieldset>`;
}
function example(L) {
  return `${garment(L.id)}<div><b>${DIAL[L.p]}</b> <span>${L.t}${unit()} · ${L.spin} ${rpm()}</span></div>`;
}

export function simulator(origin, fromBuilder = false, trial) {
  const source = load(origin);
  const restore = load(trial?.id) && temperatures.includes(trial.heat) && speeds.includes(trial.spin);
  const L = restore ? load(trial.id) : source || load('pima');
  const heat = restore ? trial.heat : L.t;
  const spin = restore ? trial.spin : L.spin;
  const goBack = !source
    ? back('learn', learnTitle())
    : fromBuilder
      ? back('build', t('Builder', 'Sestavit'))
      : back('load/' + source.id, title(source));
  return `<div class="spread">${goBack}</div>
    <div class="page-head"><h1>${simulatorTitle()}</h1><p>${t('Compare likely effects. Your wash plan stays unchanged.', 'Porovnejte možné účinky. Váš plán praní zůstane beze změny.')}</p></div>
    <form class="tile stack" id="sim">
    ${select(
      'fabric',
      t('Fabric & garment', 'Materiál a oděv'),
      Object.entries(fabrics).map(([key, names]) => [key, t(...names)]),
      L.id,
    )}
    <div class="sim-defaults"><div id="example">${example(L)}</div>${btn('useExample', t('Use example', 'Použít příklad'), '', 'soft', heat === L.t && spin === L.spin ? 'disabled' : '')}</div>
    ${scale('temp', t('Temperature · °C', 'Teplota · °C'), temperatures, heat)}
    ${scale('spin', t('Spin speed · rpm', 'Odstřeďování · ot/min'), speeds, spin)}
    </form>
    <div id="effects" aria-live="polite">${results(L.id, heat, spin)}</div>
    ${link('learn', learnTitle(), 'guide')}`;
}

export function updateSimulator(reset = false) {
  const { fabric, temp, spin } = $('sim').elements;
  const L = load(fabric.value);
  if (reset) {
    temp.value = String(L.t);
    spin.value = String(L.spin);
  }
  $('example').innerHTML = example(L);
  $('sim').querySelector('[data-action="useExample"]').disabled =
    +temp.value === L.t && +spin.value === L.spin;
  $('effects').innerHTML = results(L.id, +temp.value, +spin.value);
  // Return from a chapter to the same experiment without altering the wash or its preset.
  history.replaceState({ ...history.state, trial: { id: L.id, heat: +temp.value, spin: +spin.value } }, '');
}
