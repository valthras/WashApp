(() => {
  const $ = id => document.getElementById(id);
  const DIAL = ["Bavlna","Bavlna Eco","Syntetické","Jemné","Vlna/Ruční praní","Jeans","Máchání","Odstřeďování/Vypouštění","Spodní prádlo","Hedvábí","Záclony","Lůžkoviny","Osvěžení","Krátký"];
  const EN = ["Cotton","Cotton Eco","Synthetics","Delicates","Wool / Hand wash","Jeans","Rinse","Spin / Drain","Lingerie","Silk","Curtains","Duvet","Refresh","Quick"];
  const GROUPS = [["usual","Your usual loads"],["everyday","Everyday clothes"],["weekly","Weekly hot wash"],["delicate","Delicates"],["special","Big items & quick washes"]];

  /* what goes in: [dot, name, where, amount, small print under the amount] */
  const P = (ml, note = "") => ["persil", "Persil Sensitive", "Main wash, flap at B. " + note, ml];
  const V = (note = "") => ["vanish", "Vanish pink", "Main wash, with the Persil. " + note, "100 ml"];
  const VS = (note = "On stains before washing, 10 minutes at most.") => ["vanish", "Vanish pink", note, "2 ml", "per stain"];
  const H = note => ["denkmit", "Hygiene-Spüler", "Softener compartment ✿. " + note, "75 ml", "optional"];
  const GAP = (name, note) => ["gap", name, note, ""];
  const HALF = "30 ml for a half drum.";

  const LOADS = [
    {id:"mixdark",g:"usual",name:"Mixed darks",eg:"Dark tees (pima too), gym kit, joggers, dark underwear and socks",
     kw:"dark darks black navy mixed tshirt t-shirt tee tees pima gym gymshark workout training jogger joggers sweatpants trackpants tracksuit underwear boxers briefs trunks pants knickers socks leggings tmavé černé trička tričko tepláky spodní prádlo boxerky trenýrky slipy kalhotky ponožky legíny",
     p:5,alt:2,altNote:"for up to 3 kg",t:30,bars:0,spin:800,time:"2 h 20",timeNote:"That’s what your display added up to for this program in December. It starts higher and drops after about 15 minutes. Leave Time Manager alone: sweaty kit and underwear need the full wash.",
     put:[P("45 ml",HALF),H("Only for kit that still smells, athlete’s foot or illness."),VS()],
     swap:"<b>Better for black:</b> a colour gel, same place. Persil Sensitive has optical brighteners; colour gels leave them out.",
     load:"Up to 6 kg, loosely packed with a hand’s width free at the top. Syntetické takes 3 kg.",soft:"No. It coats the gym kit’s fibres.",softNo:true,
     dry:"Hang everything. Tumble drying shrinks pima, and Gymshark says it can damage the fabric, reduce stretch and fade logos.",
     prep:["Turn everything inside out: it helps get smells out and protects prints","Tie jogger drawstrings, close zips and empty pockets","Keep jeans and towels out: denim rubs the gym kit and towels shed lint onto it","Darks only: grey or light pieces go with whites & lights"],
     note:"Despite its name, the manual lists Jeans for denim, jersey and dark items. Tees, joggers and underwear are jersey-type knits. 30 °C follows Gymshark’s advice and keeps dark colours from fading."},
    {id:"pima",g:"usual",name:"White tees & socks",eg:"Pima and other fine cotton T-shirts, everyday socks",
     kw:"white pima supima fine cotton tee tees tshirt t-shirt socks ponožky trička tričko bílé",
     p:0,t:40,bars:0,spin:1000,tm:"minus",tmStep:"Only lightly worn? Press <b>Time Manager −</b> once or twice.",time:"3 h",timeNote:"Yours took just over 3 hours at default in November. Time Manager − brings it down.",
     put:[P("45 ml",HALF),V("It keeps whites white without more heat."),H("Only for athlete’s foot or very sweaty sports socks.")],
     swap:"<b>Or</b> universal powder instead of Persil and Vanish: flap at A.",
     load:"Any amount up to 6 kg.",soft:"No",softNo:true,
     dry:"Hang the tees. A hot dryer shrinks pima more than the wash does.",
     prep:["Turn the tees inside out","Put socks in a mesh bag so strays don’t end up in the door seal","Check the tee label: a crossed-out triangle means no Vanish"],
     note:"40 °C keeps fine cotton soft and true to size."},

    {id:"colours",g:"everyday",name:"Everyday colours",eg:"T-shirts, tops, pyjamas, chinos, kids’ clothes",
     kw:"tshirt t-shirt tee tees top tops pyjamas pajamas chinos trousers pants shorts polo skirt skirts hoodie sweatshirt cotton linen kids children baby bodysuit clothes everyday red blue green yellow orange bright coloured colored tablecloth socks underwear tričko trička pyžamo kalhoty kraťasy sukně mikina dětské barevné ponožky ubrus lněné závěsy",
     p:0,t:40,bars:0,spin:1200,tm:"minus",tmStep:"Only lightly worn? Press <b>Time Manager −</b> once or twice.",time:"2 h 55",timeNote:"For a full drum. Smaller loads finish sooner.",
     put:[P("45 ml",HALF),VS()],
     swap:"<b>Better for colours:</b> a colour gel (flap at B) or colour powder (flap at A). They leave out the brighteners in Persil Sensitive.",
     load:"Up to 6 kg, with a hand’s width free at the top.",soft:"Optional",
     dry:"Hang it out of strong sun.",
     prep:["Turn printed T-shirts inside out","Close zips and poppers, empty pockets"],
     note:"Lightly worn? 30 °C is enough. For a full 6 kg load, Bavlna Eco at 40 °C uses less energy.",
     watch:"New bright or dark items bleed. Wash them alone for the first 2–3 washes, or add a colour-catcher sheet."},
    {id:"darks",g:"everyday",name:"Jeans & heavy darks",eg:"Jeans and other denim, dark hoodies and sweatshirts",
     kw:"jeans denim black navy dark hoodie hoodies sweatshirt sweatshirts jersey rifle džíny mikina mikiny černé tmavé",
     p:5,t:30,bars:0,spin:1000,time:"2 h 20",timeNote:"That’s what your display added up to for this program at 30 °C in December.",
     put:[P("45 ml",HALF),VS()],
     swap:"<b>Better for dark denim:</b> a colour or black gel, same place. Powder can leave white marks.",
     load:"Up to 6 kg, about 8 pairs of jeans.",soft:"Optional",
     dry:"Hang jeans by the waistband, still inside out.",
     prep:["Turn everything inside out","Zip and button jeans, empty pockets"],
     note:"Use 40 °C for dirty work jeans. Dark tees, gym kit and underwear go in Mixed darks.",
     watch:"Indigo bleeds for the first few washes. Wash new jeans alone or with other dark denim."},
    {id:"whites",g:"everyday",name:"Whites & light cotton",eg:"Cotton underwear, socks, white shirts, light sweatshirts",
     kw:"white whites light pale cream grey gray beige socks underwear boxers briefs pants knickers vest undershirt shirt hoodie sweatshirt tee tshirt t-shirt tablecloth bílé bílá světlé šedé ponožky spodní prádlo boxerky trenýrky slipy kalhotky košile mikina ubrus",
     p:0,t:60,bars:0,spin:1200,time:"3 h 15",timeNote:"For a full drum at 60 °C. Don’t shorten a hygiene wash.",
     put:[P("45 ml",HALF),V("It stands in for the bleach in powder.")],
     swap:"<b>Or</b> universal powder instead of both: flap at A. It brings its own bleach.",
     load:"Up to 6 kg.",soft:"Optional",
     dry:"Hang it, or tumble dry if the label allows.",
     prep:["Empty pockets: one tissue shreds over the whole load","Close zips and poppers"],
     note:"60 °C for underwear, socks and anything smelly. Lightly worn whites are fine at 40 °C, and fine cotton tees have their own card above.",
     watch:"Keep every coloured item out. One red sock turns the load pink."},
    {id:"sport",g:"everyday",name:"Sportswear & synthetics",eg:"Gym tops, leggings, running kit, fleece, polyester",
     kw:"gym gymshark workout sport sports running run leggings fleece polyester nylon elastane lycra yoga cycling bike football training sports bra activewear sportovní legíny funkční fleecová dres",
     p:2,t:30,bars:1,spin:800,tm:"minus",tmStep:"Only lightly worn? Press <b>Time Manager −</b> once.",time:"2 h",timeNote:"For a full 3 kg. Leave Time Manager alone if the kit is properly sweaty.",
     put:[P("30 ml"),V("Only if the kit smells."),H("Only if it still smells after washing.")],
     swap:"<b>Or</b> a sport detergent or colour gel, same place.",
     load:"Half the drum, 3 kg at most.",soft:"Never. It coats the fibres that wick sweat and traps smell.",softNo:true,
     dry:"Hang it. A dryer reduces stretch and fades logos.",
     prep:["Turn inside out","Close zips and hook-and-loop tabs","Let sweaty kit dry before it goes in the hamper"],
     note:"Gymshark recommends 30 °C or below. Other brands can go to 40 °C if the label allows. Dark gym kit can also join Mixed darks."},
    {id:"shirts",g:"everyday",name:"Shirts & blouses",eg:"Work shirts in cotton or poly-cotton, blouses",
     kw:"shirt shirts blouse blouses white office work formal ironing collar linen košile halenka halenky bílá bílé lněná",
     p:2,alt:0,altNote:"at 40 °C for 100% cotton",t:40,bars:1,spin:800,iron:true,time:"2 h",timeNote:"For a full 3 kg. Snadné žehlení adjusts it.",
     put:[P("30 ml"),VS("On collar and cuff marks before washing, 10 minutes at most.")],
     swap:"<b>White shirts:</b> universal powder, flap at A. <b>Coloured shirts:</b> a colour gel.",
     load:"Half the drum, 3 kg at most, about 10 shirts.",soft:"Optional. It makes ironing a little easier.",
     dry:"Straight onto hangers when it ends. Creases set while shirts sit in the drum.",
     prep:["Treat collars and cuffs","Empty breast pockets"],
     note:"Snadné žehlení lowers the spin and adds water by itself."},

    {id:"towels",g:"weekly",name:"Towels & bed linen",eg:"Bath towels, bath mats, sheets, pillowcases, duvet covers",
     kw:"towel towels white bath mat mats sheet sheets bedding bed linen pillowcase pillowcases duvet cover covers bathrobe robe flannel ručník ručníky osuška osušky povlečení prostěradlo župan předložka",
     p:1,t:60,bars:0,spin:1200,tm:"plus",tmStep:"No rush? Press <b>Time Manager +</b> as far as it goes. It uses the least energy.",time:"3 h 40",timeNote:"For a full drum at default. In a hurry, use plain Bavlna at 60 °C rather than shortening Eco.",
     put:[P("45 ml"),V("For white sets."),H("When someone is ill.")],
     swap:"<b>Or</b> universal powder: flap at A. Use a colour powder or gel for dark or bright sets.",
     load:"Up to 6 kg. A double bedding set weighs about 1.5–2 kg.",soft:"Not on towels: they stop absorbing. Fine on sheets.",
     dry:"Shake towels out first. Moving air or a dryer keeps them soft; a hot radiator makes them stiff.",
     prep:["Button pillowcases and duvet covers closed","Hang damp towels to dry before they go in the basket","Bath mats with a rubber back: 40 °C at most, and no dryer"],
     note:"Eco uses about half the electricity of plain Bavlna at 60 °C and takes about 25 minutes longer. When someone has been ill, use plain Bavlna at 60 °C: Eco can run cooler than the number you set.",
     watch:"Lůžkoviny on the dial means duvets and blankets, not bed linen. Sheets and covers go here."},
    {id:"kitchen",g:"weekly",name:"Kitchen & cleaning cloths",eg:"Tea towels, dishcloths, cotton rags, microfibre cloths",
     kw:"tea towel teatowel dishcloth dish cloth rag rags microfibre microfiber apron cleaning cloths mop utěrka utěrky hadr hadry hadřík mikrovlákno zástěra",
     p:0,t:60,bars:0,spin:1200,time:"3 h 15",timeNote:"For a full drum. Don’t shorten a hygiene wash.",
     put:[P("45 ml",HALF),V("For stained cloths.")],
     swap:"<b>Or</b> universal powder: flap at A.",
     load:"On their own or with the towels. Never with clothes.",soft:"Never. It blocks absorbency and ruins microfibre.",softNo:true,
     dry:"Dry them fully before they go back in the drawer.",
     prep:["Shake out crumbs and grit","Let damp cloths dry before they go in the bag: they smell within a day"],
     note:"White cotton tea towels can go to 90 °C if the label allows. Microfibre: 40–60 °C."},

    {id:"delicates",g:"delicate",name:"Delicates",eg:"Viscose, acrylic and fine polyester: dresses, light tops",
     kw:"viscose rayon acrylic delicate dress dresses skirt skirts chiffon satin fine polyester modal light knit viskóza akryl šaty sukně jemné",
     p:3,t:30,bars:2,spin:800,time:"1 h 20",timeNote:"The manual’s figure at 40 °C.",
     put:[P("30 ml","Fine for viscose, acrylic and polyester.")],
     swap:"<b>Gentler:</b> a wool & delicates liquid, same place.",
     load:"Half the drum, 3 kg at most.",soft:"Optional",
     dry:"Take it out promptly, reshape and hang. Viscose creases and shrinks in heat.",
     prep:["Turn inside out","Anything with straps, sequins or beads goes in a mesh bag"],
     note:"This program goes up to 40 °C."},
    {id:"wool",g:"delicate",name:"Wool & cashmere",eg:"Jumpers, cardigans, merino, scarves, “hand wash” items",
     kw:"wool woollen woolen jumper jumpers sweater sweaters cardigan merino cashmere scarf beanie hat gloves mittens knit knitwear alpaca hand wash handwash vlna vlněné svetr svetry šála čepice rukavice kašmír ruční",
     p:4,t:30,bars:2,spin:800,time:"1 h 10",timeNote:"The drum barely turns on this program. That’s normal.",
     put:[GAP("Wool detergent: not on your shelf","Persil’s label rules out wool, so get one first. It goes in the main wash, flap at B.")],
     load:"1 kg at most, about 2–3 jumpers.",soft:"Not needed",
     dry:"Flat on a towel, reshaped. Never hang it wet.",
     prep:["Turn inside out","Button cardigans"],
     note:"The program is Woolmark-approved for wool labelled “hand wash”. Use cold for bright colours.",
     watch:"Never put wool on Bavlna or Syntetické. Heat and tumbling felt it for good."},
    {id:"lingerie",g:"delicate",name:"Bras, lingerie & swimwear",eg:"Underwired bras, lace, tights, swimsuits",
     kw:"bra bras lingerie lace tights stockings swimsuit swimwear bikini underwire nightie nightdress podprsenka podprsenky krajka krajkové punčocháče punčochy plavky",
     p:8,t:30,bars:2,spin:800,
     put:[P("15 ml","Not for silk pieces.")],
     swap:"<b>Gentler:</b> a wool & delicates liquid, same place.",
     load:"1 kg at most.",soft:"No",softNo:true,
     dry:"Hang bras by the centre, and never tumble dry them.",
     prep:["Hook bras closed","Put bras and tights in a mesh bag","Rinse swimwear in cold water after swimming"],
     note:"Everyday cotton underwear doesn’t need this program. Wash it with whites or darks."},
    {id:"silk",g:"delicate",name:"Silk",eg:"Silk blouses, scarves, pillowcases",
     kw:"silk satin scarf blouse pillowcase hedvábí hedvábné šátek",
     p:9,t:30,bars:2,spin:600,
     put:[GAP("Wool & silk detergent: not on your shelf","Persil’s label rules out silk, so get one first. It goes in the main wash, flap at B.")],
     load:"1 kg at most.",soft:"No",softNo:true,
     dry:"Roll it in a towel to press the water out, then hang it in the shade.",
     prep:["Check the label: “dry clean only” stays out","Turn inside out; scarves go in a mesh bag"],
     note:"This program runs at 30 °C, with 800 rpm at most."},

    {id:"jackets",g:"special",name:"Winter jackets",eg:"Padded and down jackets, ski wear, softshells",
     kw:"jacket jackets coat coats parka puffer down padded ski skiwear snowboard winter anorak softshell rain shell membrane zimní bunda bundy péřovka péřová kabát lyžařské oteplováky",
     p:3,t:30,bars:2,spin:800,time:"1 h 20",timeNote:"The manual’s figure at 40 °C.",
     put:[P("30 ml","For synthetic filling and softshells."),GAP("Down or wool detergent, for down","Not on your shelf. It goes in the main wash, flap at B.")],
     load:"One or two jackets, 3 kg at most. They must move freely.",soft:"No. It flattens the filling and ruins water repellency.",softNo:true,
     dry:"Slowly and completely. Shake it often so the filling doesn’t clump. Tumble dry only if the label shows it.",
     prep:["Read the label first: a crossed-out tub means dry cleaning","Empty every pocket and close all zips and tabs","Take off belts and fur trims"],
     watch:"Membrane jackets need a technical wash from an outdoor shop. Wool coats belong at the dry cleaner."},
    {id:"duvet",g:"special",name:"Duvet, blanket or pillow",eg:"One synthetic duvet, a blanket, a bedspread or a pillow",
     kw:"duvet quilt blanket throw bedspread pillow cushion down feather comforter sleeping bag peřina deka deky přikrývka polštář péřová spacák",
     p:11,t:40,bars:1,spin:800,
     put:[P("15 ml","A small dose rinses out better.")],
     load:"One item, 2 kg at most. It must sit loosely in the drum.",soft:"No. It flattens the filling.",softNo:true,
     dry:"Completely, before you use it. Turn and shake it often.",
     prep:["Shake the filling out evenly","Check the seams for holes"],
     note:"Up to 60 °C if the label allows. That helps against dust mites.",
     watch:"The manual lists this program for synthetic duvets and blankets. Take down duvets, and anything you’d have to force in, to a self-service laundry with bigger drums."},
    {id:"curtains",g:"special",name:"Net curtains",eg:"Voiles and net curtains",
     kw:"curtain curtains net voile voiles záclona záclony",
     p:10,t:30,bars:1,spin:600,
     put:[P("15 ml","Leave the prewash compartment empty: the automatic prewash is water only.")],
     load:"1 kg at most.",soft:"Optional",
     dry:"Rehang them damp. They drop straight and need no ironing.",
     prep:["Take off hooks and rings, or wash the curtain in a mesh bag or pillowcase"],
     note:"The program goes up to 40 °C and 800 rpm. Heavy fabric curtains go with Everyday colours if the label allows washing."},
    {id:"quick",g:"special",name:"A few lightly worn items",eg:"Up to 5 T-shirts, a top worn once",
     kw:"quick fast short hurry refresh lightly worn few items once rychlé rychlý krátký osvěžení",
     p:13,alt:12,altNote:"for up to 2 kg",t:30,bars:1,spin:800,
     put:[P("15 ml")],
     load:"Krátký 1 kg at most, about 5 T-shirts. Osvěžení 2 kg at most.",soft:"Optional",
     dry:"Hang it.",prep:[],
     note:"Both programs run at 30 °C and suit synthetics and mixed fabrics with light dirt.",
     watch:"A full load on Krátký comes out barely washed."}
  ];

  const STAINS = [
    ["blood","Blood","krev",["Rinse from the back with cold water.","Rub in a little Vanish or gall soap.","Wash at 30–40 °C."]],
    ["grease","Grease, oil, make-up","fat butter foundation lipstick mastnota olej tuk makeup",["Rub in a drop of washing-up liquid or gall soap.","Leave it for 15 minutes.","Wash at the warmest temperature the label allows."]],
    ["wine","Coffee, tea, wine, fruit","juice berry berries red wine káva čaj víno ovoce",["Rinse from the back with cold water.","Cover with Vanish, rub it in and wash within 10 minutes. Or soak: 100 ml in 4 litres of water at up to 40 °C, colours up to 1 hour, whites up to 6.","Wash with 100 ml of Vanish next to the Persil."]],
    ["grass","Grass and mud","dirt soil tráva bláto",["Let mud dry, then brush it off.","Rub in gall soap or Vanish.","Wash with Persil. Its enzymes break down grass."]],
    ["sweat","Sweat and collar rings","deodorant yellow armpit underarm pot límec",["Rub gall soap or Vanish into collars and underarms.","Soak whites in Vanish first, up to 6 hours.","Wash whites at 60 °C, pima at 40."]],
    ["tomato","Tomato, curry, turmeric","ketchup sauce rajče kečup kari kurkuma",["Scrape it off, then rinse cold from the back.","Gall soap, then Vanish for any colour left.","Dry in daylight: leftover yellow fades in the sun."]],
    ["ink","Ballpoint ink","pen inkoust propiska",["Put kitchen paper underneath.","Dab with rubbing alcohol (líh), from the edge inwards.","Rinse well, then wash."]],
    ["wax","Wax and chewing gum","candle vosk žvýkačka",["Harden it with an ice cube.","Scrape it off.","For wax traces, iron on low between sheets of kitchen paper, then wash."]]
  ];

  /* things people type that aren't laundry */
  const HELP = [
    ["cut","running","Stop or shorten a running wash","stop cancel pause shorten skip leave early hurry forgot add sock zrušit zastavit vypnout"],
    ["wrong","running","Door locked, error codes, buttons","door locked lock open error code e10 e20 e40 buttons child dveře chyba kód"],
    ["","running","Will it be done in time?","time long finish done how long countdown display icon blinking čas displej"],
    ["","products","Your bottles and doses","persil vanish denkmit hygiene detergent softener dose gel powder flap prášek aviváž dávka"],
    ["","care","Clean the machine","clean filter smell mould drawer descale maintenance čištění filtr zápach vodní kámen"]
  ];

  const PROGS = [
    ["cold–90","6","1200","White and coloured cotton, normal or light dirt."],
    ["40–60","6","1200","White and colourfast cotton, normal dirt. Uses less energy and runs longer."],
    ["cold–60","3","1200","Synthetic and mixed fabrics, normal dirt."],
    ["cold–40","3","1200","Acrylic, viscose and polyester delicates."],
    ["cold–40","1","1200","Machine-washable wool and “hand wash” items. The drum turns slowly."],
    ["cold–60","6","1200","Denim, jersey and dark items."],
    ["–","6","1200","Rinse and spin only."],
    ["–","6","1200","Spin and drain. Choose no spin to drain only."],
    ["cold–40","1","800","Bras, lingerie and delicate underwear."],
    ["30","1","800","Silk and mixed synthetics."],
    ["cold–40","1","800","Net curtains. A prewash runs automatically."],
    ["30–60","2","800","One synthetic duvet, blanket or bedspread."],
    ["30","2","800","Lightly worn synthetics and delicates."],
    ["30","1","800","Lightly soiled synthetics and mixed fabrics."]
  ];
  const ENERGY = [
    ["Bavlna","60 °C, 6 kg","1.49","69","3 h 14"],
    ["Bavlna Eco","60 °C, 6 kg","0.70","44","3 h 39"],
    ["Bavlna","40 °C, 6 kg","0.96","69","2 h 55"],
    ["Syntetické","40 °C, 3 kg","0.49","55","1 h 59"],
    ["Jemné","40 °C, 3 kg","0.46","58","1 h 20"],
    ["Vlna/Ruční praní","30 °C, 1 kg","0.40","59","1 h 09"]
  ];

  const wbr = s => s.replace("/", "/<wbr>");
  const tc = t => t <= 20 ? "cold" : t <= 30 ? "30" : t <= 40 ? "40" : t <= 60 ? "60" : "90";
  const amp = s => s.replace(/&(?!amp;)/g, "&amp;");

  /* ---------- drawing the machine ---------- */
  const CX = 150, CY = 90;
  const pt = (r, a) => { const t = a * Math.PI / 180; return [+(CX + r * Math.sin(t)).toFixed(1), +(CY - r * Math.cos(t)).toFixed(1)]; };
  const arc = (r, a, b) => `M${pt(r, a).join(" ")}A${r} ${r} 0 0 1 ${pt(r, b).join(" ")}`;
  const ang = i => (i < 7 ? i + 1 : i - 14) * 21.5;
  const sb = (x, y, n) => `<g class="sb"><circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${y}" dy=".36em" text-anchor="middle">${n}</text></g>`;

  function dial(on, alt) {
    let s = `<svg class="dial" viewBox="0 0 300 222"><path class="sg" d="${arc(60, -8.4, 8.4)}"/><path class="sg" d="${arc(60, 160.4, 199.6)}"/>`;
    DIAL.forEach((name, i) => {
      const a = ang(i), c = i === on ? " on" : i === alt ? " alt" : "", d = arc(60, a - 8.4, a + 8.4);
      if (i === on) s += `<path class="glow" d="${d}"/>`;
      s += `<path class="sg${c}" d="${d}"/>`;
      const [x, y] = pt(77, a), parts = name.replace("/", "/|").split("|"), top = parts.length < 2 ? y : i === 7 ? y - 1 : y - 7;
      parts.forEach((w, k) => { s += `<text class="dl${c}" x="${x}" y="${top + k * 13}" dy=".36em" text-anchor="${i < 7 ? "start" : "end"}">${w}</text>`; });
    });
    s += `<circle class="collar" cx="${CX}" cy="${CY}" r="49"/><circle cx="${CX}" cy="${CY}" r="41" fill="url(#cap)"/>`;
    s += sb(...pt(27, ang(on)), 2);
    s += `<g class="pw"><circle cx="150" cy="172" r="8.5"/><path d="M150 168v8"/></g><text class="pwt" x="150" y="193" dy=".1em" text-anchor="middle">Zap/Vyp</text>`;
    s += `<rect class="pbtn" x="120" y="203" width="60" height="12" rx="3"/>${sb(196, 209, 1)}`;
    return s + "</svg>";
  }

  /* seven-segment digits, like the real display */
  const SEG = {0:"abcdef",1:"bc",2:"abged",3:"abgcd",4:"fgbc",5:"afgcd",6:"afgedc",7:"abc",8:"abcdefg",9:"abcdfg"};
  const SP = {a:"M2 0H8",b:"M10 2V7",c:"M10 11V16",d:"M2 18H8",e:"M0 11V16",f:"M0 2V7",g:"M2 9H8"};
  function digits(str, x, y, cls = "") {
    let cx = 0, out = "";
    for (const ch of String(str)) {
      if (ch === ".") { out += `<circle class="dt" cx="${cx - 2.4}" cy="18" r="1.6"/>`; cx += 1.5; continue; }
      out += `<path transform="translate(${cx})" d="${[...SEG[ch]].map(k => SP[k]).join("")}"/>`;
      cx += 15;
    }
    return `<g class="dg ${cls}" transform="translate(${x} ${y}) skewX(-5)">${out}</g>`;
  }
  const WASH = `<path d="M0 0V15H17V0M6 3.5V11.5M11 3.5V11.5"/>`;
  const RINSE = `<path d="M0 0V15H17V0M0 3.5q2.1-2 4.25 0t4.25 0t4.25 0t4.25 0"/><path class="da" d="M3 8H14.5M3 11.5H14.5"/>`;
  const SPIN = `<path d="M8 8a1.5 1.5 0 0 1 3 0a3.4 3.4 0 0 1-6.8 0a5.3 5.3 0 0 1 10.6 0a7 7 0 0 1-13.6 1.7"/>`;
  const RING = `<circle r="7"/><path d="M0-4V0H-3.4"/><path class="ring" d="M0-11.4A11.4 11.4 0 1 1-11.4 0"/>`;
  const KEY = `<path d="M0 4H9M2.5 4V7.5M5.5 4V7.5"/><rect x="9" y="1" width="6" height="6" rx="1"/>`;
  const at = (x, y, inner, cls = "") => `<g class="sy ${cls}" transform="translate(${x} ${y})">${inner}</g>`;

  const lcd = L => `<svg class="lcd" viewBox="0 0 146 74">${digits(L.t, 8, 6)}${L.ring ? at(57, 16, RING) : ""}${digits("8.88", 86, 6, "gh")}${digits(L.spin, 8, 48)}${at(74, 50, WASH)}${at(98, 50, RINSE)}${at(121, 50, SPIN)}</svg>`;

  const ic = d => `<svg class="ic" viewBox="0 0 24 24">${d}</svg>`;
  const IC = {
    temp: ic(`<path d="M14 13.6V5a2 2 0 1 0-4 0v8.6a4.4 4.4 0 1 0 4 0ZM12 9v8"/>`),
    spin: ic(`<path d="M12 12a1.6 1.6 0 0 1 3.2 0a3.6 3.6 0 0 1-7.2 0a5.6 5.6 0 0 1 11.2 0a7.4 7.4 0 0 1-14.4 1.8"/>`),
    pre: ic(`<path d="M4.5 6v13h15V6M12 9.5v6"/>`),
    delay: ic(`<path d="M19.6 9.5A8 8 0 1 0 20 12M12 7.5V12H8.5M20.5 5v4.5H16"/>`),
    iron: ic(`<path d="M5.5 18.5H20.5L18.3 9.5H11C7.8 9.5 6 13 5.5 18.5ZM2.5 10.5H6.5M1.5 14H4.5"/>`),
    rinse: ic(`<path d="M4.5 9v11h15V9M4.5 11.5q1.9-1.8 3.75 0t3.75 0t3.75 0t3.75 0M12 1.5v5M9.5 4h5"/><path class="da" d="M7.5 15h9.5M7.5 17.6h9.5"/>`),
    clock: ic(`<circle cx="11" cy="11" r="8"/><path d="M11 6.5V11H7.5M15 14.5v6M15 16.5l5 1.5v3"/>`),
    play: ic(`<path d="M4 6V18L14 12ZM17.5 6V18M21 6V18"/>`)
  };
  const gb = (icon, label, n) => `<span class="gb${n ? " on" : ""}">${n ? `<b class="bd">${n}</b>` : ""}${icon}<em>${label}</em></span>`;

  function machine(L) {
    let k = 4;
    const nIron = L.iron ? ++k : 0, nTm = L.tm ? ++k : 0, nStart = ++k;
    const ring = [0, 1, 2, 5].includes(L.p);
    return `<figure class="machine" aria-hidden="true">${dial(L.p, L.alt)}
      <div class="side"><div class="glass">
        <div class="gcol">${gb(IC.temp, "Teplota", 3)}${gb(IC.spin, "Odstředění", 4)}</div>
        ${lcd({ t: L.t, spin: L.spin, ring })}
        <svg class="brk" viewBox="0 0 10 78"><path d="M9 6H4V27M4 51V72H9"/><rect x="1" y="35" width="8" height="8" rx="1"/><path d="M2.8 35v-2a2.2 2.2 0 0 1 4.4 0v2"/></svg>
        <div class="gopt">${gb(IC.pre, "Předpírka")}${gb(IC.delay, "Odložený<br>start")}${gb(IC.iron, "Snadné<br>žehlení", nIron)}${gb(IC.rinse, "Extra<br>máchání")}</div>
      </div>
      <div class="keys">
        <div class="key tmk">${nTm ? `<b class="bd">${nTm}</b>` : ""}<div class="row"><span class="pm${L.tm === "minus" ? " on" : ""}">−</span>${IC.clock}<span class="pm${L.tm === "plus" ? " on" : ""}">+</span></div><i class="rule"></i><em>Time Manager</em></div>
        <div class="key st"><b class="bd">${nStart}</b><i class="lamp"></i><div class="row">${IC.play}</div><i class="rule"></i><em>Start/Pauza</em></div>
      </div></div></figure>`;
  }

  function presses(L) {
    const s = [
      "Press <b>Zap/Vyp</b>, the button under the dial.",
      `Turn the dial until the light is at <b>${wbr(DIAL[L.p])}</b>${L.alt != null ? ` (or <b>${DIAL[L.alt]}</b> ${L.altNote})` : ""}.`,
      `Press <b>Teplota</b> until it shows <b>${L.t}</b>.`,
      `Press <b>Odstředění</b> until it shows <b>${L.spin}</b>.`
    ];
    if (L.iron) s.push("Press <b>Snadné žehlení</b>.");
    if (L.tm) s.push(L.tmStep);
    s.push("Press <b>Start/Pauza</b>.");
    return `<ol class="do two">${s.map(x => `<li><span>${x}</span></li>`).join("")}</ol>`;
  }

  function body(L) {
    let s = machine(L) + presses(L);
    s += `<div class="put"><h4>What goes in</h4><ul>${L.put.map(([k, n, w, ml, sm]) =>
      `<li class="${k === "gap" ? "gap" : ""}"><i class="pd dot-${k}"></i><div><b>${amp(n)}</b><span>${amp(w.trim())}</span></div>${ml ? `<div class="ml">${ml}${sm ? `<small>${sm}</small>` : ""}</div>` : ""}</li>`).join("")}</ul>${L.swap ? `<p class="swap">${amp(L.swap)}</p>` : ""}</div>`;
    s += `<dl class="facts"><div><dt>Load</dt><dd>${L.load}</dd></div>
      <div><dt>Time</dt><dd>${L.time ? `About ${L.time}<span class="sub">${L.timeNote}</span>` : "The display shows it once you pick the program."}</dd></div>
      <div><dt>Softener</dt><dd${L.softNo ? ' class="no"' : ""}>${L.soft}</dd></div>
      <div><dt>Drying</dt><dd>${L.dry}</dd></div></dl>`;
    if (L.prep.length) s += `<div class="sec"><h4>Before you load</h4><ul class="pts">${L.prep.map(x => `<li>${amp(x)}</li>`).join("")}</ul></div>`;
    if (L.note) s += `<div class="sec"><h4>Good to know</h4><p class="soft">${L.note}</p></div>`;
    if (L.watch) s += `<p class="watch"><b>Watch out</b>${L.watch}</p>`;
    return s;
  }

  const tub = (t, bars) => `<svg class="tub tc-${tc(t)}" viewBox="0 0 48 40" aria-hidden="true"><path d="M4 11q4-4 8 0t8 0t8 0t8 0t8 0M5 11L10 30H38L43 11${bars > 0 ? "M10 34H38" : ""}${bars > 1 ? "M10 38H38" : ""}"/><text x="24" y="21.5" text-anchor="middle" dominant-baseline="middle">${t}</text></svg>`;

  const root = $("loads");
  root.innerHTML = GROUPS.map(([g, label]) => `<section class="group"><h3 class="grp">${amp(label)}</h3><div class="box">${LOADS.filter(L => L.g === g).map(L => `<article class="load" data-id="${L.id}">
      <button class="lh" type="button" id="lh-${L.id}" aria-expanded="false" aria-controls="lb-${L.id}">${tub(L.t, L.bars)}
        <span><span class="ln-name">${amp(L.name)}</span><span class="ln-eg">${L.eg}</span><span class="ln-set"><span class="prog">${wbr(DIAL[L.p])}</span><span class="nums">${L.t}° · ${L.spin}${L.time ? ` · ~${L.time}` : ""}</span></span></span>
        <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="lb" id="lb-${L.id}" role="region" aria-labelledby="lh-${L.id}" hidden></div></article>`).join("")}</div></section>`).join("");

  /* ---------- tables, drums, labels, stains ---------- */
  $("progs").innerHTML = `<div class="crow hd"><span>Program</span><span class="n">°C</span><span class="n">kg</span><span class="n">rpm</span></div>` +
    PROGS.map(([t, kg, rpm, d], i) => `<div class="crow${+kg <= 2 ? " small" : ""}"><span class="cname"><span class="prog">${wbr(DIAL[i])}</span> <span class="en">${EN[i]}</span></span><span class="n">${t}</span><span class="n kg">${kg}</span><span class="n">${rpm}</span><span class="d">${d}</span></div>`).join("");
  $("energy").innerHTML = `<div class="erow hd"><span>Full load</span><span class="n">kWh</span><span class="n">litres</span><span class="n">time</span></div>` +
    ENERGY.map(([p, sub, kwh, l, tm], i) => `<div class="erow${i === 1 ? " best" : ""}"><span class="cname"><span class="prog">${wbr(p)}</span> <span class="en">${sub}</span></span><span class="n">${kwh}</span><span class="n">${l}</span><span class="n">${tm}</span></div>`).join("");

  $("drums").innerHTML = [
    [0.8, "Loosely full", "6 kg", "Bavlna, Bavlna Eco, Jeans. A hand’s width free at the top."],
    [0.5, "Half", "3 kg", "Syntetické, Jemné"],
    [0.3, "A third", "1–2 kg", "Vlna, Spodní prádlo, Hedvábí, Záclony, Krátký (1 kg); Lůžkoviny, Osvěžení (2 kg)"]
  ].map(([lvl, t, kg, p], i) => { const y = (85 - lvl * 70).toFixed(1);
    return `<div class="drum"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="dc${i}"><circle cx="50" cy="50" r="35"/></clipPath></defs><circle class="dr-frame" cx="50" cy="50" r="44"/><circle class="dr-glass" cx="50" cy="50" r="35"/><path class="dr-fill" clip-path="url(#dc${i})" d="M6 ${y}q5-6 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0V96H6Z"/><circle class="dr-rim" cx="50" cy="50" r="35"/></svg><b>${t}</b><span class="kg">${kg}</span><small>${p}</small></div>`; }).join("");

  function sym(kind, o = {}) {
    let s = `<svg class="sym" viewBox="0 0 48 40" aria-hidden="true">`;
    const dots = y => (o.dots || []).map(x => `<circle class="dot" cx="${x}" cy="${y}" r="1.9"/>`).join("");
    if (kind === "tub") {
      s += `<path d="M4 11q4-4 8 0t8 0t8 0t8 0t8 0M5 11L10 30H38L43 11${o.bars > 0 ? "M10 34H38" : ""}${o.bars > 1 ? "M10 38H38" : ""}"/>`;
      if (o.hand) s += `<path d="M19.5 14v6M22.5 13v7M25.5 13.5v6.5M28.5 15v5M18 19.5c0 4 2.6 6.5 6.4 6.5s6.1-2.4 6.1-6.2V18M30.5 18l2.6-2.6"/>`;
      else if (o.t) s += `<text x="24" y="21.5" text-anchor="middle" dominant-baseline="middle">${o.t}</text>`;
    } else if (kind === "tri") s += `<path d="M24 5L43 35H5Z${o.lines ? "M17 32l6-11M23 32l6-11" : ""}"/>`;
    else if (kind === "tumble") s += `<rect x="7" y="4" width="34" height="32" rx="2"/><circle cx="24" cy="20" r="11"/>${dots(20)}`;
    else if (kind === "flat") s += `<rect x="7" y="4" width="34" height="32" rx="2"/><path d="M14 20H34"/>`;
    else if (kind === "iron") s += `<path d="M42 31H6Q6.5 21 14 17H33Q37.5 17 38.5 22ZM33 17V12.5H17V17"/>${dots(25)}`;
    if (o.cross) s += `<path d="M7 5L41 36M41 5L7 36"/>`;
    return s + "</svg>";
  }
  $("labels").innerHTML = [
    ["Washing", [
      [sym("tub", {t:40}), "Normal wash, up to 40 °C", "Bavlna, Bavlna Eco or Jeans at that temperature or lower."],
      [sym("tub", {t:40, bars:1}), "Gentle wash, up to 40 °C", "Syntetické. Half drum, lower spin."],
      [sym("tub", {t:30, bars:2}), "Very gentle, up to 30 °C", "Jemné, Vlna/Ruční praní or Hedvábí."],
      [sym("tub", {hand:true}), "Hand wash, up to 40 °C", "Vlna/Ruční praní. It is Woolmark-approved for hand-wash wool."],
      [sym("tub", {cross:true}), "Do not wash", "Keep it out of the machine. Dry clean or spot clean."]
    ], "Dots instead of a number mean the same thing: one dot 30 °C, two 40 °C, three 50 °C, four 60 °C."],
    ["Bleach", [
      [sym("tri"), "Any bleach allowed", "Vanish and universal powder are fine."],
      [sym("tri", {lines:true}), "Oxygen bleach only", "Vanish and universal powder are fine. No chlorine bleach such as Savo."],
      [sym("tri", {cross:true}), "Do not bleach", "Detergent only, such as your Persil. No Vanish and no universal powder."]
    ]],
    ["Drying", [
      [sym("tumble", {dots:[24]}), "Tumble dry, low heat", "One dot is low heat, two dots normal heat."],
      [sym("tumble", {cross:true}), "Do not tumble dry", "Hang it or lay it flat."],
      [sym("flat"), "Dry flat", "Wool and knits: lay it on a towel and reshape it."]
    ]],
    ["Ironing", [
      [sym("iron", {dots:[21.5, 28.5]}), "Iron, medium heat", "One dot 110 °C, two dots 150 °C, three dots 200 °C for cotton and linen."]
    ]]
  ].map(([h, items, foot]) => `<div class="labgrp"><h3 class="grp">${h}</h3><div class="box rows">${items.map(([s, b, t]) => `<div class="lab">${s}<div><b>${b}</b><span>${t}</span></div></div>`).join("")}</div>${foot ? `<p class="fine">${foot}</p>` : ""}</div>`).join("");

  $("stains").innerHTML = STAINS.map(([id, name, , steps]) => `<div class="card" id="st-${id}"><h3>${name}</h3><ol class="steps">${steps.map(x => `<li><span>${x}</span></li>`).join("")}</ol></div>`).join("");

  /* ---------- running: the display, explained ---------- */
  const lead = (x1, y1, x2, y2) => `<path class="lead" d="M${x1} ${y1}L${x2} ${y2}"/>`;
  $("runfig").innerHTML = `<div class="runlcd"><svg class="lcd" viewBox="0 0 214 112">${digits("30", 14, 10)}${at(82, 20, RING)}${digits("1.49", 126, 10)}${at(12, 38, KEY)}${digits("800", 14, 62)}${at(84, 64, WASH, "blink")}${at(110, 64, RINSE)}${at(134, 64, SPIN)}
    ${lead(92, 82, 92, 92)}${sb(92, 100, "A")}${lead(174, 19, 188, 19)}${sb(198, 19, "B")}${lead(30, 42, 40, 42)}${sb(50, 42, "C")}${lead(90, 32, 98, 40)}${sb(105, 46, "D")}</svg></div>
    <div class="runkey"><b class="bd">E</b><i class="lamp"></i>${IC.play}<span>Start/Pauza</span></div>`;

  /* ---------- open and close loads ---------- */
  const bar = document.querySelector(".tabbar");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let openId = null;
  function setOpen(id, scroll) {
    openId = id;
    root.querySelectorAll(".load").forEach(el => {
      const me = el.dataset.id === id, lb = el.querySelector(".lb");
      if (me && !lb.firstChild) lb.innerHTML = body(LOADS.find(L => L.id === id));
      el.querySelector(".lh").setAttribute("aria-expanded", String(me));
      lb.hidden = !me;
    });
    if (id && scroll) {
      const top = root.querySelector(`.load[data-id="${id}"]`).getBoundingClientRect().top, b = bar.getBoundingClientRect().bottom;
      if (top < b + 4 || top > innerHeight * .4) scrollTo({ top: scrollY + top - b - 8, behavior: calm ? "auto" : "smooth" });
    }
  }
  root.addEventListener("click", e => {
    const h = e.target.closest(".lh");
    if (!h) return;
    const id = h.closest(".load").dataset.id;
    setOpen(openId === id ? null : id, openId !== id);
  });

  /* ---------- search: whole words first, then parts of words, then word stems ---------- */
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&amp;|[,.:()“”"&/]/g, " ").replace(/\bt[- ]shirt/g, "tshirt");
  LOADS.forEach(L => { L.words = norm([L.name, L.eg, L.kw, ...(L.id === "mixdark" ? [] : [DIAL[L.p], EN[L.p]])].join(" ")).split(/\s+/); });
  STAINS.forEach(s => { s.words = norm("stain skvrna " + s[1] + " " + s[2]).split(/\s+/); });
  HELP.forEach(h => { h.words = norm(h[2] + " " + h[3]).split(/\s+/); });
  const stem = w => w.length > 6 ? w.slice(0, -2) : w.length > 4 ? w.slice(0, -1) : w;
  const MATCH = [(w, x) => x.startsWith(w), (w, x) => w.length > 2 && x.includes(w), (w, x) => w.length > 4 && x.startsWith(stem(w))];
  function best(list, ws, some) {
    for (const m of MATCH) {
      const n = list.map(o => ws.filter(w => o.words.some(x => m(w, x))).length), top = Math.max(...n);
      if (top === ws.length || (some && m === MATCH[2] && top > 0)) return list.filter((o, i) => n[i] === top);
    }
    return [];
  }
  function lookup(q) {
    const ws = norm(q).split(/\s+/).filter(Boolean);
    return ws.length ? { loads: best(LOADS, ws, true), stains: best(STAINS, ws), help: best(HELP, ws) } : null;
  }
  const find = $("find"), also = $("also"), nomatch = $("nomatch");
  function filter() {
    const r = lookup(find.value);
    const ids = r ? r.loads.map(L => L.id) : LOADS.map(L => L.id);
    root.querySelectorAll(".load").forEach(el => { el.hidden = !ids.includes(el.dataset.id); });
    root.querySelectorAll(".group").forEach(g => { g.hidden = !g.querySelector(".load:not([hidden])"); });
    const extra = !r || find.value.trim().length < 3 ? [] : [
      ...r.stains.slice(0, 3).map(s => ["stains", "st-" + s[0], s[1], "Stains"]),
      ...r.help.slice(0, 2).map(h => [h[1], h[0], h[2], h[1][0].toUpperCase() + h[1].slice(1)])];
    also.innerHTML = extra.map(([tab, id, label, where]) => `<button type="button" data-go="${tab}" data-id="${id}">${label}<span>${where} tab →</span></button>`).join("");
    also.hidden = !extra.length;
    nomatch.hidden = !r || ids.length > 0 || extra.length > 0;
    if (r && ids.length === 1) setOpen(ids[0], false);
  }
  find.addEventListener("input", filter);
  find.addEventListener("keydown", e => {
    if (e.key === "Escape") { find.value = ""; filter(); }
    if (e.key === "Enter") find.blur();
  });
  also.addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(b.dataset.go, b.dataset.id); });

  /* ---------- done in time? ---------- */
  const KEY_ = "laundry-run";
  const run = (() => { try { return JSON.parse(localStorage.getItem(KEY_)) || {}; } catch { return {}; } })();
  const saveRun = () => { try { localStorage.setItem(KEY_, JSON.stringify(run)); } catch {} };
  const left = $("left"), leave = $("leave"), verdict = $("verdict");
  function mins(s) {
    s = s.trim();
    let m = s.match(/^(\d{1,2})[.,: h](\d{2})$/) || s.match(/^(\d)(\d{2})$/);
    if (m) return +m[2] < 60 ? m[1] * 60 + +m[2] : null;
    return /^\d{1,2}$/.test(s) ? +s : null;
  }
  const hm = d => `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
  const span = n => n < 60 ? `${n} minute${n === 1 ? "" : "s"}` : `${Math.floor(n / 60)} h ${String(n % 60).padStart(2, "0")}`;
  function plan(leftText, stamp, leaveText, now) {
    const n = mins(leftText);
    if (!n) return null;
    const end = new Date(Math.floor(stamp / 60000 + n) * 60000), out = { end, over: end <= now, rest: Math.floor((end - now) / 60000) };
    if (/^\d\d:\d\d/.test(leaveText || "")) {
      const [h, m] = leaveText.split(":").map(Number), go = new Date(now);
      go.setHours(h, m, 0, 0);
      if (now - go > 3 * 3600000) go.setDate(go.getDate() + 1);
      out.go = go;
      out.spare = Math.floor((go - end) / 60000);
      out.toGo = Math.floor((go - now) / 60000);
      out.cut = new Date(go - 60 * 60000);
    }
    return out;
  }
  let shown = "";
  const say = html => { if (html !== shown) verdict.innerHTML = shown = html; };
  function showPlan() {
    const now = new Date(), p = plan(left.value, run.stamp || +now, leave.value, now);
    if (!p) {
      say(left.value.trim()
        ? `<p>Type the time as the display shows it: <b>1.49</b> for 1 h 49, or <b>26</b> for 26 minutes.</p>`
        : `<p>Type the time from the display, with the dot. Example from 19 December: at 16:02 it showed 1.49, so it was due at 17:51. That was 6 minutes too late to leave at 17:45.</p>`);
      return;
    }
    let s = `<p class="big">${p.over ? "Due" : "Done"} at ${hm(p.end)}</p>`;
    if (p.over) s += `<p>That time has passed. Check the display and type the new number.</p>`;
    else if (!p.go) s += `<p>Add when you need to leave to see if it fits.</p>`;
    else if (p.spare >= 10) s += `<p class="fine2">${span(p.spare)} to spare. Let it finish.</p>`;
    else {
      s += `<p class="late">${p.spare < 0 ? `${span(-p.spare)} too late.` : p.spare === 0 ? "Exactly when you leave, with no time to unload." : `Only ${span(p.spare)} to unload.`}</p>`;
      const late = p.rest > 30;
      s += `<p class="act">${!late ? "It’s nearly done, so stopping it now would save very little."
        : p.cut > now ? `To be out by ${hm(p.go)}, switch to <b>Máchání at ${hm(p.cut)}</b>. An hour leaves room for the rinse, the spin and unloading.`
        : p.toGo >= 35 ? `Switch to <b>Máchání now</b> and check that the time it shows fits.`
        : `There’s no time left for a rinse. Run <b>Odstřeďování/Vypouštění</b> to drain and spin, and rinse the clothes later.`}</p>`;
      if (late) s += `<button type="button" class="linkbtn" data-cut>How to do that</button>`;
    }
    if (!p.over && p.rest >= 60) s += `<p class="fine">Started less than 15 minutes ago? Check again later: the time usually drops once the machine has sized up the load.</p>`;
    say(s);
  }
  left.addEventListener("input", () => { run.left = left.value; run.stamp = Date.now(); saveRun(); showPlan(); });
  leave.addEventListener("input", () => { run.leave = leave.value; saveRun(); showPlan(); });
  verdict.addEventListener("click", e => { if (e.target.closest("[data-cut]")) $("cut").scrollIntoView({ behavior: calm ? "auto" : "smooth" }); });
  setInterval(showPlan, 20000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) showPlan(); });
  {
    const n = mins(run.left || "");
    if (n && Date.now() < run.stamp + (n + 60) * 60000) { left.value = run.left; leave.value = run.leave || ""; }
    else { delete run.left; delete run.stamp; }
    showPlan();
  }

  /* ---------- tabs, routed on the hash ---------- */
  const TABS = ["wash", "running", "sort", "products", "stains", "care"], header = document.querySelector(".top");
  let tab = "wash";
  function showTab(id, jump) {
    tab = TABS.includes(id) ? id : "wash";
    TABS.forEach(t => {
      const on = t === tab, b = $("tab-" + t);
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      $("p-" + t).hidden = !on;
    });
    if (jump) {
      const y = header.getBoundingClientRect().bottom + scrollY - (parseFloat(getComputedStyle(bar).top) || 0);
      if (scrollY > y) scrollTo({ top: y, behavior: "auto" });
    }
  }
  function go(id, spot) {
    showTab(id, true);
    if (location.hash !== "#" + id) { try { location.hash = id; } catch {} }
    const el = spot && $(spot);
    if (el) setTimeout(() => {
      el.scrollIntoView({ block: "start", behavior: "auto" });
      if (el.classList.contains("card")) { el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 1800); }
    }, 60);
  }
  document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => go(b.dataset.tab)));
  document.querySelector(".tabs").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = TABS[(TABS.indexOf(tab) + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
    go(next);
    $("tab-" + next).focus();
  });
  addEventListener("hashchange", () => { if (location.hash.slice(1) !== tab) showTab(location.hash.slice(1), true); });
  showTab(location.hash.slice(1), false);

  // iOS uses the Share menu. Other browsers can offer a native install prompt.
  const install = $("install");
  if (navigator.standalone === false) {
    const help = $("install-help");
    install.hidden = false;
    install.setAttribute("aria-controls", help.id);
    install.setAttribute("aria-expanded", "false");
    install.onclick = () => {
      help.hidden = !help.hidden;
      install.setAttribute("aria-expanded", String(!help.hidden));
    };
  }
  addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    install.hidden = false;
    install.onclick = () => {
      install.hidden = true;
      install.onclick = null;
      event.prompt();
    };
  });
  addEventListener("appinstalled", () => { install.hidden = true; });
})();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => {
    console.warn('WashApp could not enable offline use', error);
  });
}
