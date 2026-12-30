import { t, btn, title } from './common.js';
import { DIAL } from './library.js';
import { load, hasTeeSocks } from './logic.js';
import { icon } from './art.js';

export function sockQuestion(selected) {
  const options = [
    ['light', 'clothes', t('Lightly worn', 'Lehce nošené'), t('Wash with the tees', 'Prát s tričky')],
    [
      'soak',
      'drop',
      t('Sweaty or visibly dirty', 'Propocené nebo špinavé'),
      t('Soak just the socks for 30 min', 'Namočit jen ponožky na 30 min'),
    ],
    [
      'separate',
      'washer',
      t('Heavy soil or hygiene concerns', 'Silně špinavé nebo zvýšená hygiena'),
      t('Separate full wash · 60°C if allowed', 'Samostatný celý program · 60 °C dle štítku'),
    ],
  ];
  return `<section class="tile sock-care" aria-labelledby="sock-heading">
    <h2 id="sock-heading">${t('How are the light socks?', 'Jak jsou světlé ponožky špinavé?')}</h2>
    <div role="radiogroup" aria-labelledby="sock-heading">${options
      .map(
        ([value, symbol, label, action]) =>
          `<label>${icon(symbol)}<span>${label}<small>${action}</small></span>
       <input type="radio" name="sockCondition" value="${value}" ${value === selected ? 'checked' : ''}></label>`,
      )
      .join('')}</div>
  </section>`;
}

export function soakDirections(plan) {
  const L = load(plan.id);
  const steps = [
    t(
      'Check the sock label. Press a damp white cloth against dark logos. If colour transfers, wash those socks separately.',
      'Zkontrolujte štítek ponožek. Přitiskněte na tmavá loga vlhký bílý hadřík. Pokud se obarví, perte tyto ponožky zvlášť.',
    ),
    t(
      'Soak only the socks in lukewarm water for 20–30 minutes. Use detergent only if its label gives a soaking dose for that much water.',
      'Namočte jen ponožky na 20–30 minut do vlažné vody. Prací prostředek přidejte jen podle dávkování pro namáčení v daném množství vody.',
    ),
    t(
      'After soaking, gently rub the heels and soles, rinse well and put the socks in a mesh bag. Wash separately if the water picks up dye.',
      'Po namočení jemně promněte paty a chodidla, dobře vymáchejte a dejte ponožky do síťky. Pokud pustí barvu, perte je zvlášť.',
    ),
  ];
  return `<div class="stack soak-prep"><h2>${t('Pre-soak the socks', 'Namáčení ponožek')}</h2>
    <ol class="do">${steps.map((step) => `<li><span>${step}</span></li>`).join('')}</ol>
    <div class="callout"><b>${t('Then wash together', 'Potom perte společně')}</b><p>${title(L)} · ${DIAL[L.p]} · ${L.t}°C · ${L.spin} ${t('rpm', 'ot/min')}</p></div>
    ${btn('startSoak', t('Start 30 min soak', 'Spustit namáčení na 30 min'), 'running', 'primary')}
    ${btn('skipSoak', t('Already rinsed · open wash', 'Už vymácháno · otevřít praní'), 'arrow', 'text')}
  </div>`;
}

export function lightSockTip(parts = [], condition) {
  if (!hasTeeSocks(parts)) return '';
  if (condition === 'soak')
    return t(
      'Rinse the socks well and use a mesh bag. If any dye came out, keep the socks away from the white tees.',
      'Ponožky dobře vymáchejte a dejte do síťky. Pokud pustily barvu, neperte je s bílými tričky.',
    );
  return t(
    'Put lightly worn, colourfast socks in a mesh bag. Wash heavily soiled socks or socks that bleed dye separately.',
    'Lehce nošené stálobarevné ponožky dejte do síťky. Silně znečištěné ponožky nebo ty, které pouštějí barvu, perte zvlášť.',
  );
}

// Show the most relevant preparation step before opening the full checklist.
export function prepTip({ id, parts, sockCondition }) {
  if (sockCondition === 'separate')
    return t(
      'Use 60°C only if every pair allows it. Otherwise lower the temperature to match the care labels. Run a full cycle without the tees.',
      '60 °C použijte jen tehdy, pokud to dovolují všechny štítky. Jinak teplotu podle nich snižte. Spusťte celý program bez triček.',
    );
  if (sockCondition === 'soak')
    return t(
      'Soak and rinse only the socks first. Use the dry weight of the whole load for the main wash.',
      'Nejprve namočte a vymáchejte jen ponožky. Pro hlavní praní použijte hmotnost celé suché náplně.',
    );
  if (hasTeeSocks(parts)) return lightSockTip(parts);
  if (parts.includes('gym') || id === 'sport')
    return t(
      'Turn sweaty gear inside out. Skip softener to keep moisture-wicking fibres working.',
      'Propocené oblečení obraťte naruby. Vynechte aviváž, aby materiál dobře odváděl pot.',
    );
  if (parts.includes('linen'))
    return t(
      'Fasten duvet covers and pillowcases so smaller items don’t get trapped inside.',
      'Zapněte povlaky na peřiny a polštáře, aby v nich neuvízly menší kusy.',
    );
  if (parts.includes('towel'))
    return t(
      'Skip softener to keep towels absorbent. Shake them out before drying.',
      'Vynechte aviváž, aby ručníky zůstaly savé. Před sušením je protřepejte.',
    );
  if (parts.includes('jeans'))
    return t(
      'Wash new denim separately until the dye stops running. Fasten the zip and turn each pair inside out.',
      'Nové džíny perte odděleně, dokud nepřestanou pouštět barvu. Zapněte zip a obraťte je naruby.',
    );
  if (parts.includes('blackPima') || parts.includes('pima'))
    return t(
      'Turn Pima tees inside out. Keep rough denim and lint-shedding towels out of this load.',
      'Trička Pima obraťte naruby. Hrubou džínovinu a ručníky pouštějící vlákna perte zvlášť.',
    );
  if (id === 'whiteTee')
    return t(
      'For bright whites, sort beige and light grey tees with other lights. Wash dark grey with darks.',
      'Pro zářivou bílou perte béžová a světle šedá trička s ostatním světlým prádlem. Tmavě šedá patří k tmavému.',
    );
  if (id === 'blackTee' || id === 'mixdark')
    return t(
      'Wash dark grey with black once the dye is stable. Turn dark tees inside out and dry in the shade to limit fading.',
      'Stálobarevnou tmavě šedou můžete prát s černou. Tmavá trička obraťte naruby a sušte ve stínu, aby nevybledla.',
    );
  if (id === 'shirts')
    return t(
      'Check collars and cuffs before washing. Treat marks with a fabric-safe product according to its label.',
      'Před praním zkontrolujte límce a manžety. Skvrny ošetřete vhodným přípravkem podle návodu.',
    );
  if (id === 'lingerie')
    return t(
      'Rinse swimwear in cool water. Fasten bra hooks and use a mesh bag to prevent snags.',
      'Plavky vymáchejte ve studené vodě. Zapněte háčky podprsenek a použijte síťku.',
    );
  if (id === 'silk' || id === 'wool')
    return t(
      'Check that machine washing is allowed. Use a detergent labelled for this fibre and avoid rubbing or wringing.',
      'Ověřte, že štítek povoluje praní v pračce. Použijte prostředek na tento materiál. Netřete ani nekruťte.',
    );
  if (id === 'colours')
    return t(
      'Wash new bright colours separately until they stop bleeding. Turn prints inside out.',
      'Nové syté barvy perte zvlášť, dokud nepřestanou pouštět. Potisky obraťte dovnitř.',
    );
  return '';
}
