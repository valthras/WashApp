import { DIAL, PROGS, ENERGY } from './library.js';
import { displayGuide, sym } from './machine.js';
export const washCs = {
  mixdark: [
    'Černá trička z běžné bavlny a bavlny Pima můžete prát společně. Podle štítku lze přidat i tmavé sportovní prádlo a ponožky.',
    'Obraťte naruby, zapněte zipy a zavažte šňůrky. Tmavě šedá patří k tmavému prádlu. Džíny a ručníky perte zvlášť.',
    'Sušte naruby ve stínu.',
    'Bez aviváže. Pro stálost barev volte gel na tmavé prádlo.',
  ],
  pima: [
    'Bílá trička z bavlny Pima perte samostatně nebo společně s bílými tričky z běžné bavlny.',
    'Trička obraťte naruby. Pro zářivou bílou perte béžové a světle šedé kusy s ostatním světlým prádlem. Tmavě šedé patří k tmavému. Džíny a ručníky perte zvlášť.',
    'Sušte volně ve stínu.',
    'Bez aviváže.',
  ],
  blackTee: [
    'Černá trička z běžné bavlny. Pokud přidáte bavlnu Pima, zvolte 800 ot/min.',
    'Obraťte naruby, nové kousky perte samostatně. Na tmavé prádlo volte gel na barvy.',
    'Sušte naruby ve stínu.',
    'Aviváž podle štítku.',
  ],
  whiteTee: [
    'Bílá trička z běžné bavlny. S bavlnou Pima volte 30 °C a 800 ot/min.',
    'Trička obraťte naruby. Přeškrtnutý trojúhelník zakazuje bělení. Pro zářivou bílou perte béžové a světle šedé kusy s ostatním světlým prádlem. Tmavě šedé patří k tmavému.',
    'Upravte tvar a pověste.',
    'Aviváž podle štítku.',
  ],
  colours: [
    'Trička, pyžama, dětské oblečení',
    'Zapněte zipy a obraťte potisky dovnitř. Nové barvy perte zvlášť.',
    'Sušte mimo přímé slunce.',
    'Aviváž podle štítku.',
  ],
  darks: [
    'Džíny a silné tmavé oblečení',
    'Zapněte zipy a knoflíky, obraťte naruby. Nové džíny perte zvlášť.',
    'Pověste naruby za pas.',
    'Aviváž podle štítku.',
  ],
  whites: [
    'Bavlněné prádlo, ponožky, bílá trička',
    'Perte jen s bílým. Zkontrolujte, zda štítek povoluje 60 °C.',
    'Pověste nebo použijte sušičku podle štítku.',
    'Aviváž podle štítku.',
  ],
  sockWash: [
    'Celý program pro silně znečištěné bavlněné ponožky nebo zvýšené nároky na hygienu.',
    'Trička vynechte. Pokud štítek povoluje méně než 60 °C, snižte teplotu. Program nezkracujte.',
    'Nechte zcela uschnout. S tričky je už znovu prát nemusíte.',
    'Bez aviváže pro zachování savosti.',
  ],
  sport: [
    'Funkční trička, legíny, flís',
    'Obraťte naruby a zapněte zipy i suché zipy.',
    'Sušte volně, mimo sušičku.',
    'Bez aviváže. Zhoršuje odvod potu.',
  ],
  shirts: [
    'Košile a halenky ze směsí',
    'Předem ošetřete límec a manžety. Vyprázdněte kapsy.',
    'Hned pověste na ramínka.',
    'Aviváž podle štítku.',
  ],
  towels: [
    'Osušky, ručníky, prostěradla',
    'Zapněte povlaky. Předložky s gumovou spodní stranou perte zvlášť do 40 °C.',
    'Protřepejte a nechte volně schnout.',
    'Ručníky bez aviváže. Při nemoci zvolte raději běžnou Bavlnu na 60 °C, pokud to štítek dovolí.',
  ],
  kitchen: [
    'Utěrky a úklidové hadříky',
    'Vyklepejte drobky. Perte odděleně od oblečení.',
    'Před uložením důkladně usušte.',
    'Bez aviváže.',
  ],
  delicates: [
    'Viskóza, akryl, jemný polyester',
    'Použijte síťku. Pračku naplňte nejvýše do poloviny.',
    'Sušte podle štítku.',
    'Na hedvábí a vlnu zvolte samostatný program.',
  ],
  wool: [
    'Vlněné svetry, merino, kašmír',
    'Obraťte naruby, zapněte knoflíky. Perte jen podle štítku.',
    'Vytvarujte a sušte naležato na ručníku.',
    'Bez aviváže. Pouze přípravek na vlnu.',
  ],
  lingerie: [
    'Podprsenky, krajky a plavky',
    'Zapněte háčky a použijte síťku. Plavky nejprve vymáchejte.',
    'Sušte volně, mimo sušičku.',
    'Bez aviváže. Hedvábí perte odděleně.',
  ],
  silk: [
    'Hedvábné halenky, šátky, povlaky',
    'Zkontrolujte štítek. Perte naruby v síťce, pokud je praní povoleno.',
    'Zabalte do ručníku a pověste ve stínu.',
    'Bez aviváže. Pouze přípravek na hedvábí.',
  ],
  jackets: [
    'Zimní bundy se syntetickou výplní',
    'Zkontrolujte štítek a zapněte zipy. Péřové a membránové bundy vyžadují speciální přípravek.',
    'Často protřepávejte, usušte úplně.',
    'Bez aviváže.',
  ],
  duvet: [
    'Jedna syntetická přikrývka nebo polštář',
    'Zkontrolujte švy a rozložte výplň. Péřové nebo příliš velké kusy sem nepatří.',
    'Průběžně protřepávejte, usušte úplně.',
    'Bez aviváže.',
  ],
  curtains: [
    'Záclony, voály',
    'Sundejte háčky nebo použijte síťku. Nechte přihrádku předpírky prázdnou.',
    'Pověste ještě vlhké.',
    'Aviváž podle štítku.',
  ],
  quick: [
    'Několik lehce nošených kousků',
    'Vložte maximálně 1 kg mírně znečištěného prádla.',
    'Pověste.',
    'Aviváž podle štítku.',
  ],
};
export const stainsCs = {
  blood: [
    'Krev',
    'Propláchněte z rubu studenou vodou. Použijte žlučové mýdlo, pokud to štítek umožňuje. Perte na 30–40 °C.',
  ],
  grease: [
    'Mastnota, olej a make-up',
    'Vetřete žlučové mýdlo, nechte 15 minut působit a vyperte podle štítku.',
  ],
  wine: [
    'Káva, čaj, víno, ovoce',
    'Propláchněte studenou vodou z rubu. Vhodný odstraňovač naneste podle návodu a vyperte.',
  ],
  grass: ['Tráva a bláto', 'Bláto nechte zaschnout a vykartáčujte. Ošetřete mýdlem a vyperte.'],
  sweat: ['Pot a límce', 'Před praním ošetřete límce a podpaží žlučovým mýdlem.'],
  tomato: ['Rajče, kari, kurkuma', 'Odstraňte zbytky, propláchněte z rubu studenou vodou a ošetřete mýdlem.'],
  ink: ['Inkoust', 'Podložte papírem, opatrně čistěte od okraje ke středu a důkladně vymáchejte.'],
  wax: ['Vosk a žvýkačka', 'Zchlaďte kostkou ledu a ztuhlou hmotu jemně seškrábněte.'],
};
const rows = {
  sort: [
    [
      'Rozdělení prádla',
      'Oddělte bílé, barevné a tmavé, jemné a silně znečištěné prádlo. Nové barvy perte zvlášť.',
    ],
    [
      'Před praním',
      'Vyprázdněte kapsy, zapněte zipy, látky s potiskem obraťte naruby. Na jemné kousky použijte síťku.',
    ],
    [
      'Plnění bubnu',
      'Bavlna a Jeans do 6 kg, volně s prostorem na dlaň. Syntetické a Jemné do 3 kg. Speciální programy 1–2 kg.',
    ],
  ],
  products: [
    [
      'Hlavní praní',
      'Dávku zkontrolujte na obalu podle hmotnosti, tvrdosti a znečištění. Klapku pro gel dejte do polohy B, pro prášek do A. Nepřekračujte MAX.',
    ],
    [
      'Předpírka a odložený start',
      'Nepoužívejte s tekutým prostředkem v klapce. Pro předpírku dejte prášek do obou přihrádek.',
    ],
    ['Aviváž ✿', 'Nalijte před zapnutím pračky pod rysku MAX. Na sportovní prádlo a ručníky ji vynechte.'],
    [
      'Tvrdost vody',
      'Měkká do 1,5 mmol/l, střední 1,5–2,5 a tvrdá nad 2,5. Hodnotu zjistíte u dodavatele vody.',
    ],
  ],
  trouble: [
    [
      'Displej',
      'A – fáze praní, máchání nebo odstředění. B – zbývající čas. C – zamčená dvířka. D – Time Manager. E – kontrolka Start/Pauza.',
    ],
    [
      'Ukončení praní',
      'Podržte Zap/Vyp, pak znovu zapněte. Podle fáze zvolte Máchání nebo Odstřeďování/Vypouštění. Nastavte otáčky a stiskněte Start/Pauza. Po samotném vypuštění prádlo ještě vymáchejte. Nikdy neotvírejte dvířka násilím.',
    ],
    ['E10 · Nenapouští', 'Zkontrolujte kohoutek a přívodní hadici.'],
    [
      'E20 · Nevypouští',
      'Zkontrolujte odtokovou hadici a filtr čerpadla. Před čištěním pračku odpojte a nechte vodu vychladnout.',
    ],
    ['E40 · Dvířka', 'Zkontrolujte těsnění a dvířka pevně zavřete.'],
    ['Dětská pojistka', 'Podržte současně Předpírka a Snadné žehlení, dokud symbol zámku nezmizí.'],
  ],
  programs: [
    [
      'Time Manager',
      'Před spuštěním zkraťte program tlačítkem − pro mírně znečištěné prádlo. Pro delší praní použijte +. U programů bez symbolu hodin změna není možná.',
    ],
    [
      'Další možnosti',
      'Extra máchání přidá máchání. Snadné žehlení sníží otáčky a přidá vodu. Možnosti závisí na programu.',
    ],
  ],
  care: [
    [
      'Po každém praní',
      'Vyjměte prádlo, zavřete kohoutek, otřete těsnění a nechte dvířka i zásuvku pootevřené.',
    ],
    [
      'Před čištěním',
      'Odpojte spotřebič. Před manipulací s filtrem nechte vodu vychladnout a postupujte podle návodu.',
    ],
  ],
};
export function csGuide(page) {
  const card = (h, p, id = '') =>
    `<div class="tile" ${id ? 'id="cs-' + id + '"' : ''}><h3>${h}</h3><p>${p}</p></div>`;
  let html = (rows[page] || [])
    .map(([h, p], i) => card(h, p, page === 'trouble' ? (i === 1 ? 'cut' : i === 2 ? 'wrong' : '') : ''))
    .join('');
  if (page === 'trouble') html += displayGuide();
  if (page === 'stains')
    html =
      'Nejdříve vyzkoušejte na skrytém místě. Řiďte se štítkem oděvu. Pro vlnu a hedvábí jen vhodné přípravky.' +
      Object.entries(stainsCs)
        .map(([id, [h, p]]) => card(h, p, 'st-' + id))
        .join('');
  if (page === 'programs')
    html +=
      PROGS.map(([temp, kg, rpm], i) =>
        card(
          DIAL[i],
          (temp === '–' ? '' : temp.replace('cold', 'studená') + ' °C · ') + kg + ' kg · ' + rpm + ' ot/min',
        ),
      ).join('') +
      ENERGY.map(([name, sub, k, l, time]) =>
        card(name + ' · ' + sub, k + ' kWh · ' + l + ' l · ' + time),
      ).join('');
  if (page === 'sort')
    html += [
      ['tub', { t: 40 }, 'Běžné praní do 40 °C'],
      ['tub', { t: 30, bars: 1 }, 'Šetrné praní do 30 °C'],
      ['tub', { t: 30, bars: 2 }, 'Velmi šetrné praní'],
      ['tub', { hand: true }, 'Ruční praní'],
      ['tub', { cross: true }, 'Neprat'],
      ['tri', { cross: true }, 'Nebělit'],
      ['tri', { lines: true }, 'Pouze kyslíkové bělení'],
      ['tumble', { cross: true }, 'Nesušit v sušičce'],
      ['flat', {}, 'Sušit naležato'],
      ['iron', { dots: [21, 28] }, 'Žehlit na střední teplotu'],
    ]
      .map(([k, o, text]) => `<div class="row">${sym(k, o)}${text}</div>`)
      .join('');
  return html;
}

export const warningsCs = {
  colours: 'Nové výrazné nebo tmavé barvy mohou pouštět. První dvě až tři praní je perte samostatně.',
  darks: 'Nové džíny perte samostatně nebo s jinou tmavou džínovinou.',
  whites: 'Do bílé náplně nepřidávejte žádné barevné kusy.',
  sockWash:
    'Na 60 °C perte jen tehdy, když to dovolují všechny štítky. Řiďte se nejnižší povolenou teplotou. Horké praní nezaručuje dezinfekci.',
  towels: 'Program Lůžkoviny patří přikrývkám. Prostěradla a povlečení perte podle tohoto návodu.',
  wool: 'Vlnu neperte na program Bavlna ani Syntetické. Teplo a tření způsobují plstnatění.',
  silk: 'Používejte jen prostředek na hedvábí. Oděvy určené výhradně k chemickému čištění do pračky nepatří.',
  jackets:
    'Uvedená dávka platí pro syntetickou výplň. Na peří a membrány použijte speciální prostředek podle štítku. Vlněné kabáty svěřte čistírně.',
  duvet: 'Program je určen pro syntetické přikrývky. Péřové přikrývky a příliš velké kusy svěřte prádelně.',
  quick: 'Krátký program je pouze pro několik lehce nošených kousků.',
};
export function optionalCs(kind, perStain, id) {
  if (kind === 'denkmit') return 'Do přihrádky na aviváž ✿ jen při přetrvávajícím zápachu nebo při nemoci.';
  if (perStain) return 'Na jednu skvrnu před praním. Nejvýše 10 minut, nenechte zaschnout.';
  const conditions = {
    towels: 'Jen na bílé prádlo.',
    sport: 'Jen při zápachu.',
    kitchen: 'Na skvrny na utěrkách.',
  };
  return 'Do přihrádky na hlavní praní. ' + (conditions[id] || '');
}
