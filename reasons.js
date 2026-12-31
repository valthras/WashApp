import { t, link } from './common.js';
import { DIAL } from './library.js';
import { icon } from './art.js';
import { hasTeeSocks } from './logic.js';

// The numbers and program names always come from the actual wash profile.
function reasons() {
  return {
    mixdark: [
      t(
        'The Jeans program also handles dark jersey. A cool wash slows fading and suits fine cotton mixed with compatible dark sportswear.',
        'Jeans zvládne i tmavý žerzej. Nižší teplota zpomaluje blednutí a vyhovuje jemné bavlně i vhodnému tmavému sportovnímu prádlu.',
      ),
      t(
        'Turn dark tees inside out to protect their surface. Skip softener on wicking fabrics and dry in shade to limit fading.',
        'Tmavá trička obraťte naruby, abyste ochránili povrch. U funkčních látek vynechte aviváž a sušte ve stínu proti vyblednutí.',
      ),
    ],
    pima: [
      t(
        'A cool cotton wash helps fine knits keep their shape and finish. Regular white tees can share it. The knit and care label matter more than the Pima name alone.',
        'Nižší teplota pomáhá jemným úpletům zachovat tvar i povrch. Běžná bílá trička se mohou přidat. Rozhoduje úplet a štítek, samotné označení Pima nestačí.',
      ),
      t(
        'Turn tees inside out to reduce rubbing. Skip softener to preserve absorbency. Reshape and air dry in shade to limit heat shrinkage.',
        'Trička obraťte naruby proti odírání. Vynechte aviváž pro zachování savosti. Upravte tvar a sušte volně ve stínu, aby se teplem nesrazila.',
      ),
    ],
    blackTee: [
      t(
        'Jeans is also for dark jersey. Lower heat helps black cotton hold its colour through repeated washing.',
        'Jeans se hodí i na tmavý žerzej. Nižší teplota pomáhá černé bavlně udržet odstín při opakovaném praní.',
      ),
      t(
        'Wash inside out to limit rubbing on the visible surface. Dry away from strong sunlight, which can fade dark dyes.',
        'Praní naruby omezuje tření na líci. Sušte mimo přímé slunce, které může tmavé barvy vyšisovat.',
      ),
    ],
    whiteTee: [
      t(
        'Warm water helps detergent lift body oils from everyday cotton. Add fine Pima tees in Builder to choose the cooler shared cycle.',
        'Teplejší voda usnadní odstranění kožního mazu z běžné bavlny. Po přidání jemných triček Pima v návrhu praní se teplota pro společné praní sníží.',
      ),
      t(
        'Separate unstable colours to keep whites bright. Smooth seams while damp to help tees keep their shape.',
        'Oddělte nestálé barvy, aby bílá zůstala zářivá. Za vlhka vyrovnejte švy, aby trička držela tvar.',
      ),
    ],
    colours: [
      t(
        'Warm water helps remove everyday grime from colourfast cotton. If a print or dye needs cooler care, follow its label.',
        'Teplejší voda pomáhá odstranit běžnou špínu ze stálobarevné bavlny. Pokud potisk nebo barva vyžaduje nižší teplotu, řiďte se štítkem.',
      ),
      t(
        'Turn prints inwards to reduce wear. Keep new bright colours separate until you know the dye is stable.',
        'Potisky obraťte dovnitř proti odírání. Nové syté odstíny nejdřív perte zvlášť, dokud si neověříte stálost barvy.',
      ),
    ],
    darks: [
      t(
        'The denim cycle suits heavier fabrics. Cooler water helps preserve indigo, though new denim may still release dye.',
        'Program na džíny se hodí pro těžší látky. Chladnější voda pomáhá chránit indigo, i tak mohou nové džíny pustit barvu.',
      ),
      t(
        'Fasten zips and wash inside out to reduce scuffing. Keep heavy wet denim away from softer knits.',
        'Zapněte zipy a perte naruby, aby se látka méně odírala. Těžkou mokrou džínovinu oddělte od jemných úpletů.',
      ),
    ],
    whites: [
      t(
        'A full warm-to-hot wash helps remove body oils from sturdy cotton. Use this heat only if every label allows it. Fine white tees have a cooler profile.',
        'Celý program s vyšší teplotou pomáhá odstranit kožní maz z odolné bavlny. Musí ji povolovat všechny štítky. Jemná bílá trička mají vlastní šetrnější volbu.',
      ),
      t(
        'Loose dye can dull whites even in small amounts. Leave out anything that might bleed, including dark trims.',
        'I málo uvolněné barvy může zaprat bílé prádlo. Vynechte kusy, které mohou pouštět, včetně tmavého lemování.',
      ),
    ],
    sockWash: [
      t(
        'A full cycle gives detergent time to work on heavy soil. Use this heat only if every sock label allows it. A brief hot prewash cannot ensure disinfection.',
        'Celý program dá prostředku čas na silnou špínu. Teplotu musí dovolit každý štítek. Krátká horká předpírka nezaručí dezinfekci.',
      ),
      t(
        'Keep fine tees out of the hot cycle. Skip softener so socks stay absorbent and dry them completely before wearing.',
        'Jemná trička do horké náplně nepatří. Bez aviváže zůstanou ponožky savé. Před nošením je nechte úplně uschnout.',
      ),
    ],
    sport: [
      t(
        'Less heat helps protect stretch fibres and printed logos. The synthetic program leaves space for lighter fabrics to move.',
        'Nižší teplota chrání pružná vlákna a potisky. Program na syntetiku ponechává prostor pro pohyb lehkých látek.',
      ),
      t(
        'Turn the sweaty side out so it faces the wash water. Softener can coat fibres and reduce moisture transport.',
        'Propocenou stranu obraťte ven, aby byla v kontaktu s vodou. Povlak z aviváže může zhoršit odvod vlhkosti.',
      ),
    ],
    shirts: [
      t(
        'Warm water helps lift oil from collars. A smaller synthetic load gives shirts room to unfold and helps limit creases.',
        'Teplejší voda pomáhá odstranit maz z límců. Menší náplň na syntetiku nechává košilím prostor a omezuje mačkání.',
      ),
      t(
        'Treat collars and cuffs before washing. Hang up shirts promptly while damp so creases have less time to set.',
        'Límce a manžety ošetřete předem. Vlhké košile hned pověste, aby se záhyby nezafixovaly.',
      ),
    ],
    towels: [
      t(
        'Eco uses more time to reduce energy use on suitable cotton. Choose this setting only for towels and sheets rated for it. Keep rubber-backed mats out.',
        'Eco využívá delší čas k úspoře energie u vhodné bavlny. Teplotu musí povolit štítky ručníků i povlečení. Předložky s pryžovým spodkem vynechte.',
      ),
      t(
        'Skip softener because a coating on the cotton loops reduces absorbency. Fasten duvet covers so smaller pieces stay free.',
        'Povlak z aviváže snižuje savost bavlněných smyček. Povlaky na peřiny zapněte, aby se dovnitř nedostaly menší kusy.',
      ),
    ],
    kitchen: [
      t(
        'A full cotton wash helps lift grease and food residue from heat-tolerant cloths. Check microfibre labels separately and lower the heat if needed.',
        'Celý bavlněný program pomáhá odstranit mastnotu a zbytky jídla z odolných utěrek. Zkontrolujte štítky mikrovlákna a podle potřeby snižte teplotu.',
      ),
      t(
        'Softener can reduce absorbency. Dry the cloths completely before storing them so they do not stay damp and develop odours.',
        'Aviváž snižuje savost. Před uložením nechte hadříky úplně uschnout, aby nezůstaly vlhké a nezapáchaly.',
      ),
    ],
    delicates: [
      t(
        'A cool, gentle cycle reduces rubbing on fine fabrics. Many viscose garments are particularly vulnerable to pulling while wet.',
        'Šetrný program s nízkou teplotou omezuje odírání jemných látek. Mokrá viskóza bývá zvlášť citlivá na natažení.',
      ),
      t(
        'Bag straps and embellishments to avoid snags. Support wet garments as you lift them out and reshape before drying.',
        'Ramínka a ozdoby chraňte síťkou proti zatržení. Mokré kusy při vyjímání podepřete a před sušením vytvarujte.',
      ),
    ],
    wool: [
      t(
        'The slow drum action is crucial. Heat and rubbing can make wool scales lock together, shrinking the knit. Check that the garment permits this cycle.',
        'Důležitý je pomalý pohyb bubnu. Teplo a tření mohou spojit šupinky vlny, takže se úplet srazí. Ověřte, zda štítek dovolí tento program.',
      ),
      t(
        'Use wool detergent to protect protein fibres. Reshape and dry flat because the weight of wet wool can stretch it on a hanger.',
        'Pro ochranu bílkovinných vláken použijte prostředek na vlnu. Vytvarujte a sušte naležato, na ramínku se mokrá vlna vlastní vahou vytahuje.',
      ),
    ],
    lingerie: [
      t(
        'The small, cool load limits friction on lace and heat stress on elastic. Check whether structured bras require hand washing.',
        'Malá náplň při nižší teplotě chrání krajku před odřením a gumičky před teplem. Vyztužené podprsenky mohou vyžadovat ruční praní.',
      ),
      t(
        'Fasten hooks and use a mesh bag to prevent snagging. Air drying protects elastic from dryer heat.',
        'Zapněte háčky a použijte síťku proti zatržení. Sušení na vzduchu chrání pružná vlákna před horkem v sušičce.',
      ),
    ],
    silk: [
      t(
        'This program uses a small load and gentle movement to limit friction on silk. Only use it when the label permits machine washing.',
        'Malá náplň a jemný pohyb omezují tření hedvábí. Použijte jen tehdy, pokud štítek povoluje praní v pračce.',
      ),
      t(
        'Silk is a protein fibre. Use a detergent marked safe for silk, press out water gently in a towel and keep out of direct sun.',
        'Hedvábí je bílkovinné vlákno. Použijte prostředek na hedvábí, vodu jemně vytlačte do ručníku a sušte mimo přímé slunce.',
      ),
    ],
    jackets: [
      t(
        'A cool, gentle wash helps protect a synthetic shell and filling. Down and waterproof membranes need the specific care on their labels.',
        'Šetrné praní při nižší teplotě chrání syntetický povrch i výplň. U peří a nepromokavých membrán dodržte zvláštní pokyny na štítku.',
      ),
      t(
        'Skip softener to protect water-repellent finishes. Redistribute the filling while drying so damp clumps do not stay hidden inside.',
        'Vynechte aviváž kvůli vodoodpudivé úpravě. Během sušení výplň načechrávejte, aby uvnitř nezůstaly vlhké hrudky.',
      ),
    ],
    duvet: [
      t(
        'The bedding cycle makes room for one washable synthetic quilt. Moderate heat helps cleaning without exposing the filling to a hot cotton cycle.',
        'Program Lůžkoviny počítá s jednou pratelnou syntetickou přikrývkou. Mírná teplota pomáhá prát a chrání výplň před horkem bavlněného programu.',
      ),
      t(
        'A tightly packed duvet cannot rinse evenly. Allow room for movement, then turn and fluff it as it dries to release trapped moisture.',
        'Natěsnaná přikrývka se nevymáchá rovnoměrně. Nechte jí prostor, při sušení ji obracejte a načechrávejte, aby unikla vlhkost.',
      ),
    ],
    curtains: [
      t(
        'The automatic water prewash flushes out dust before the gentle main wash. Cool water helps protect lightweight netting.',
        'Automatická předpírka vodou vypláchne prach před jemným hlavním praním. Nižší teplota pomáhá chránit lehkou síťovinu.',
      ),
      t(
        'Remove hooks that could tear the netting. Rehang damp if the label allows so the fabric can straighten as it dries.',
        'Sejměte háčky, aby neprotrhly síťovinu. Pokud to štítek dovoluje, pověste záclony vlhké, aby se při schnutí narovnaly.',
      ),
    ],
    quick: [
      t(
        'A short cool wash can refresh a small, lightly worn load. It gives detergent little time to work on stains or body oils.',
        'Krátké praní při nízké teplotě osvěží malou, lehce nošenou náplň. Na skvrny a kožní maz má prostředek málo času.',
      ),
      t(
        'Stay within 1 kg so water can circulate and rinse the load in time. Choose a full cycle for sweaty or dirty clothing.',
        'Dodržte limit 1 kg, aby voda mohla cirkulovat a prádlo se stihlo vymáchat. Propocené nebo špinavé prádlo vyžaduje celý program.',
      ),
    ],
  };
}

function spinWhy(L) {
  if (L.id === 'duvet' || L.id === 'jackets')
    return t(
      'A moderate spin removes water from the filling while limiting compression. If it bunches on one side, the machine may slow down.',
      'Střední otáčky odvádějí vodu z výplně a omezují její stlačení. Při nerovnoměrném rozložení může pračka zpomalit.',
    );
  if (L.id === 'wool')
    return t(
      'Use the wool program’s spin to shed water without wringing. Lower it if the label calls for gentler care.',
      'Odstředění programu Vlna odstraní vodu bez kroucení. Pro zvlášť šetrnou péči podle štítku otáčky snižte.',
    );
  if (L.spin === 600)
    return t(
      'A slow spin reduces tight folds in delicate fabric. Expect more water left for air drying.',
      'Pomalé odstřeďování omezí ostré záhyby v jemné látce. Při sušení bude třeba odpařit více vody.',
    );
  if (L.spin === 800)
    return t(
      'A moderate spin removes water while limiting creases and stress on the fabric. It may take longer to dry.',
      'Střední otáčky odvedou vodu a omezí mačkání i namáhání látky. Sušení může trvat déle.',
    );
  if (L.spin === 1000)
    return t(
      'A brisk spin leaves less water to air dry than 800 rpm, with less compression than a full-speed spin.',
      'Vyšší otáčky zanechají méně vody než 800 ot/min a stlačí prádlo méně než maximální rychlost.',
    );
  return t(
    'A fast spin cuts drying time for sturdy laundry. Lower the speed if a piece creases easily or needs gentle handling.',
    'Rychlé odstředění zkrátí sušení odolného prádla. U snadno mačkavých nebo jemnějších kusů otáčky snižte.',
  );
}
export function whySettings(L, plan, fromBuilder = false) {
  const [heat, care] = reasons()[L.id];
  const rows = [
    ['temp', DIAL[L.p] + ' · ' + L.t + '°C', heat],
    ['spin', L.spin + ' ' + t('rpm', 'ot/min'), spinWhy(L)],
    ['care', t('Fabric care', 'Péče o látku'), care],
  ];
  if (plan.gymCondition)
    rows.push([
      'drop',
      t('Sweat odour', 'Zápach potu'),
      plan.gymCondition === 'separate'
        ? t(
            'A small separate load gives water and detergent room to reach the sweaty areas. A full wash gives the detergent more time to lift body oils.',
            'Menší samostatná náplň umožní vodě a prostředku proniknout k propoceným místům. Celý program dá prostředku více času na odstranění mazu.',
          )
        : t(
            'Rinsing sweaty pieces first helps remove sweat while keeping the main wash cool enough for fine cotton. A full cycle helps lift body oils.',
            'Předběžné propláchnutí odplaví pot a pro hlavní praní zůstane nízká teplota vhodná i pro jemnou bavlnu. Celý program pomáhá odstranit maz.',
          ),
    ]);
  if (hasTeeSocks(plan.parts || []))
    rows.push([
      'drop',
      t('Light socks', 'Světlé ponožky'),
      plan.sockCondition === 'soak'
        ? t(
            'Soaking the socks first loosens dirt without heating the tees. Rinse well to keep loose dirt and extra detergent out of the main wash.',
            'Namočením ponožek uvolníte nečistoty bez ohřevu triček. Dobře je vymáchejte, aby se špína a zbytky prostředku nedostaly do praní.',
          )
        : t(
            'Light wear and stable dyes make a shared wash possible. A mesh bag limits rubbing but lets dye through.',
            'Lehce nošené stálobarevné ponožky lze přidat k tričkům. Síťka omezí tření, ale nezastaví barvu.',
          ),
    ]);
  return `<details class="reason">
    <summary>${icon('info')}${t('Why these settings?', 'Proč toto nastavení?')}${icon('right')}</summary>
    <div class="explanation">${rows.map(([key, label, copy]) => `<div>${icon(key)}<div><b>${label}</b><p>${copy}</p></div></div>`).join('')}
      <div class="actions">${link('simulator/' + L.id + (fromBuilder ? '/build' : ''), t('Try other settings', 'Zkusit jiné nastavení'), 'sliders')}${link('learn', t('How washing works', 'Jak funguje praní'), 'guide', 'text')}</div>
    </div>
  </details>`;
}
