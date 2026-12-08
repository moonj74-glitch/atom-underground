/* ===================== ATOM UNDERGROUND — DATA ===================== */

/* ---- All 118 elements (number order). Positions are computed for the periodic table. ---- */
const EL_RAW = 'H Hydrogen|He Helium|Li Lithium|Be Beryllium|B Boron|C Carbon|N Nitrogen|O Oxygen|F Fluorine|Ne Neon|Na Sodium|Mg Magnesium|Al Aluminum|Si Silicon|P Phosphorus|S Sulfur|Cl Chlorine|Ar Argon|K Potassium|Ca Calcium|Sc Scandium|Ti Titanium|V Vanadium|Cr Chromium|Mn Manganese|Fe Iron|Co Cobalt|Ni Nickel|Cu Copper|Zn Zinc|Ga Gallium|Ge Germanium|As Arsenic|Se Selenium|Br Bromine|Kr Krypton|Rb Rubidium|Sr Strontium|Y Yttrium|Zr Zirconium|Nb Niobium|Mo Molybdenum|Tc Technetium|Ru Ruthenium|Rh Rhodium|Pd Palladium|Ag Silver|Cd Cadmium|In Indium|Sn Tin|Sb Antimony|Te Tellurium|I Iodine|Xe Xenon|Cs Cesium|Ba Barium|La Lanthanum|Ce Cerium|Pr Praseodymium|Nd Neodymium|Pm Promethium|Sm Samarium|Eu Europium|Gd Gadolinium|Tb Terbium|Dy Dysprosium|Ho Holmium|Er Erbium|Tm Thulium|Yb Ytterbium|Lu Lutetium|Hf Hafnium|Ta Tantalum|W Tungsten|Re Rhenium|Os Osmium|Ir Iridium|Pt Platinum|Au Gold|Hg Mercury|Tl Thallium|Pb Lead|Bi Bismuth|Po Polonium|At Astatine|Rn Radon|Fr Francium|Ra Radium|Ac Actinium|Th Thorium|Pa Protactinium|U Uranium|Np Neptunium|Pu Plutonium|Am Americium|Cm Curium|Bk Berkelium|Cf Californium|Es Einsteinium|Fm Fermium|Md Mendelevium|No Nobelium|Lr Lawrencium|Rf Rutherfordium|Db Dubnium|Sg Seaborgium|Bh Bohrium|Hs Hassium|Mt Meitnerium|Ds Darmstadtium|Rg Roentgenium|Cn Copernicium|Nh Nihonium|Fl Flerovium|Mc Moscovium|Lv Livermorium|Ts Tennessine|Og Oganesson';

const TABLE = EL_RAW.split('|').map((x, i) => {
  const sp = x.indexOf(' '), n = i + 1;
  return { n, sym: x.slice(0, sp), name: x.slice(sp + 1), ...tablePos(n) };
});
const BYSYM = {}; TABLE.forEach(e => BYSYM[e.sym] = e);

/* row/col on a standard 18-column table; lanthanides and actinides sit in rows 9 and 10 */
function tablePos(n) {
  if (n === 1) return { row: 1, col: 1 };
  if (n === 2) return { row: 1, col: 18 };
  if (n <= 10) return { row: 2, col: n <= 4 ? n - 2 : n + 8 };
  if (n <= 18) return { row: 3, col: n <= 12 ? n - 10 : n };
  if (n <= 36) return { row: 4, col: n - 18 };
  if (n <= 54) return { row: 5, col: n - 36 };
  if (n <= 56) return { row: 6, col: n - 54 };
  if (n <= 71) return { row: 9, col: n - 54 };     // La–Lu  -> cols 3–17
  if (n <= 86) return { row: 6, col: n - 68 };     // Hf–Rn  -> cols 4–18
  if (n <= 88) return { row: 7, col: n - 86 };
  if (n <= 103) return { row: 10, col: n - 86 };   // Ac–Lr  -> cols 3–17
  return { row: 7, col: n - 100 };                 // Rf–Og  -> cols 4–18
}

/* ---- The six element friends in this mission ---- */
const FRIENDS = {
  H: { sym: 'H', name: 'Hydrogen', n: 1, group: 'Group 1, but not a metal like the rest of that column. It is a nonmetal gas.',
    personality: 'Tiny, cheerful and older than almost anything. Hydrogen loves telling you it was there at the very beginning.',
    fact: 'Hydrogen is the most common element in the universe. Nearly all of it formed in the first few minutes after the Big Bang.',
    spec: { shape: 'round', body: ['#5fd0ff', '#e9fbff'], eyes: 'star', mouth: 'w', f: ['label', 'sparkle'], label: 'H', glow: '#c9f1ff' },
    pix: ['#5fd0ff', '#c9f1ff'], pattern: 'bubbles' },
  C: { sym: 'C', name: 'Carbon', n: 6, group: 'Group 14. A nonmetal.',
    personality: 'A builder who can link up in more ways than almost any other element. Calm, clever and a little smug about it.',
    fact: 'Graphite and diamond are both pure carbon. Their atoms are arranged differently, so they behave differently: graphite conducts electricity, diamond does not.',
    spec: { shape: 'tall', body: ['#4a4d66', '#a9acc8'], eyes: 'happy', mouth: 'smile', f: ['rectglasses', 'label'], label: 'C', glassCol: '#e9ecff', glassW: 2 },
    pix: ['#4a4d66', '#a9acc8'], pattern: 'sparks' },
  O: { sym: 'O', name: 'Oxygen', n: 8, group: 'Group 16. A nonmetal.',
    personality: 'Sulky until someone actually explains things. Then bubbly and impossible to stop.',
    fact: 'Oxygen is about 21 percent of the air you breathe, and it is the most common element in Earth’s crust by mass.',
    spec: { shape: 'round', body: ['#ff5d6c', '#ffd9de'], eyes: 'sleepy', mouth: 'flat', f: ['bubbles', 'label'], label: 'O' },
    pix: ['#ff5d6c', '#ffd2d8'], pattern: 'rings' },
  Ne: { sym: 'Ne', name: 'Neon', n: 10, group: 'Group 18, the noble gases.',
    personality: 'Runs the theater. A star of the stage who refuses to join anybody’s argument.',
    fact: 'Neon is a noble gas, generally unreactive under ordinary conditions. In a sign tube, neon gas glows red-orange when electricity passes through it.',
    spec: { shape: 'wide', body: ['#ff6a2e', '#ffd8bf'], eyes: 'lash', mouth: 'open', f: ['halo', 'label'], label: 'Ne', glow: '#ffb38a' },
    pix: ['#ff6a2e', '#ffc4a1'], pattern: 'spot' },
  Na: { sym: 'Na', name: 'Sodium', n: 11, group: 'Group 1, the alkali metals.',
    personality: 'Jittery and can’t sit still. Always offering to give something away.',
    fact: 'Sodium is a soft, silvery metal that reacts quickly with air and water, so it is stored under oil. In table salt, sodium is there as sodium ions, not as the metal.',
    spec: { shape: 'round', body: ['#9b6bff', '#ece2ff'], eyes: 'big', mouth: 'o', f: ['spiral', 'label'], label: 'Na' },
    pix: ['#9b6bff', '#dccbff'], pattern: 'dart' },
  Cl: { sym: 'Cl', name: 'Chlorine', n: 17, group: 'Group 17, the halogens.',
    personality: 'Has opinions about everything. Reaches for whatever it wants.',
    fact: 'Chlorine is a pale yellow-green gas made of Cl₂ molecules, and the gas is toxic. In table salt, chlorine is there as chloride ions, which are not toxic in the same way.',
    spec: { shape: 'round', body: ['#9fd640', '#f1ffd2'], eyes: 'grumpy', mouth: 'flat', f: ['swirl', 'label'], label: 'Cl' },
    pix: ['#9fd640', '#e6ffb0'], pattern: 'reach' },
};

const FOX = { id: 'cuddlefox', name: 'Cuddle Fox', shape: 'round', body: ['#ff9a5c', '#ffeadb'], eyes: 'star', mouth: 'w', f: ['halo', 'foxtail', 'foxears', 'muzzle', 'forestar', 'sparkle'], glow: '#ffc6ec' };
const CAPTAIN_SQUISH = { id: 'captain-blob', name: 'Captain', shape: 'round', body: 'captain', eyes: 'star', mouth: 'smile', f: ['helmet', 'headphones'] };

/* ---- Friend chats (Dex). Character dialogue, not chemistry claims. ---- */
const CHATS = [
  ['H', 'O', 'We should hang out more.', 'Two of you plus one of me makes a water molecule. I’m counting on it.'],
  ['Na', 'Cl', 'Hey, want my outer electron? I’m not even using it.', '…I’m not saying yes. I’m not saying no. Ask me again in the Reaction Wastes.'],
  ['Ne', 'C', 'Your graphite lit up my whole stage, darling.', 'Same carbon as a diamond, different arrangement. I contain multitudes.'],
  ['Na', 'Ne', 'Can I be in your show?! Please please please?', 'I don’t join things, sweetie. Noble gas. But you may sit in the front row.'],
  ['H', 'Ne', 'I’m from the Big Bang, you know.', 'And I was made inside a star. We both have origin stories.'],
  ['C', 'O', 'Want to make carbon dioxide sometime?', 'Only if I bring a friend. It takes two of me for one of you.'],
  // the story friends met after Phase Zero (Oct 31): character dialogue; any science in them is listed in docs/SCIENCE.md
  ['He', 'H', 'We’re the oldest ones here, you know.', 'Big Bang buddies! Everyone else showed up later.'],
  ['He', 'Ar', 'Want to react with something today?', 'No. Calmly, no.'],
  ['He', 'Ne', 'Race you to the ceiling!', 'You always win, sweetie. You’re lighter. I prefer to glow.'],
  ['Ar', 'Ne', 'Your theater is very bright.', 'You could glow too, darling. Just add a little electricity.'],
  ['Ga', 'Na', 'Someone PREDICTED me before anyone found me!', 'Someone predicted you?! Can someone predict ME?'],
  ['Mg', 'Na', 'Remember: losing electrons doesn’t change who you are.', 'Eleven protons. Still me. Got it!'],
  ['Mg', 'Ca', 'Hey, neighbor! Same column!', 'Two outer electrons each. Family resemblance.'],
  ['Cu', 'Fe', 'Back at the market, we finally got the jobs we’re good at.', 'Wire for you. Magnet latch for me. Strong. Steady. Correct.'],
  ['Cu', 'C', 'Graphite conducts? I thought conducting was MY job.', 'We can share the stage. Ask Neon how that went.'],
  ['N', 'O', 'Most of the air is me, you know.', 'And the part you breathe in to stay alive? That’s me.'],
  ['S', 'O', 'Every time fuel burns, they blame me for the smog.', 'I’m in that sulfur dioxide too. Smog framed us both.'],
  ['S', 'Cl', 'You think I smell bad, don’t you.', 'It’s your compounds, not you. Besides, people know me from swimming pools.'],
  ['Ca', 'Cl', 'Want to be calcium chloride sometime?', '…Fine. But I’m not sharing the spotlight.'],
  ['Pt', 'H', 'I speed reactions up and come out exactly the same.', 'Must be nice. I just get used up.'],
  ['P', 'K', 'Every ATP has my phosphate groups in it.', 'And every cell keeps pumping me back inside. We’re basically celebrities.'],
  ['P', 'C', 'DNA backbone: phosphates and sugars, holding hands.', 'Sugars have carbon in them, so that’s me too. Partners!'],
  ['K', 'Na', 'In! Out! In! Out!', 'Hey, that’s my dance too! Just the other direction.'],
  ['Fe', 'O', 'In your blood, I help carry you around.', 'And I make sure you end up somewhere useful.'],
];

/* ---- Luminaries unlocked in this mission ---- */
const LUMS = [
  { id: 'payne', name: 'Cecilia Payne-Gaposchkin', years: '1900–1979', where: 'Stardust',
    who: 'Astronomer',
    story: 'In her 1925 doctoral thesis, Cecilia Payne showed that stars are made mostly of hydrogen and helium. Many astronomers doubted it at first, including a leading expert who urged her to play it down, but her evidence held up. Today it is a basic fact about stars.',
    link: 'https://en.wikipedia.org/wiki/Cecilia_Payne-Gaposchkin',
    unlock: 'Finish the Stardust lesson' },
  { id: 'mendeleev', name: 'Dmitri Mendeleev', years: '1834–1907', where: 'Element Underground',
    who: 'Chemist',
    story: 'In 1869 Dmitri Mendeleev arranged the known elements into a periodic table. He left gaps for elements nobody had found yet and predicted their properties. When gallium, scandium and germanium were discovered, they fit his predictions. Later, Henry Moseley’s experiments in 1913 showed that the table is really ordered by atomic number: the number of protons.',
    link: 'https://en.wikipedia.org/wiki/Dmitri_Mendeleev',
    unlock: 'Unmask your first fake tag' },
  { id: 'daly', name: 'Marie Maynard Daly', years: '1921–2003', where: 'Element Underground',
    who: 'Biochemist',
    story: 'In 1947 Marie Maynard Daly earned a PhD in chemistry at Columbia University. She is believed to be the first Black American woman to do so. She studied the chemistry inside living things, including proteins in the cell nucleus, and her research helped show how high cholesterol is linked to clogged arteries.',
    link: 'https://en.wikipedia.org/wiki/Marie_Maynard_Daly',
    unlock: 'Build a model at the Bond Bench' },
  { id: 'curie', name: 'Marie Curie', years: '1867–1934', where: 'Element Underground', who: 'Physicist and chemist',
    story: 'With Pierre Curie, Marie Curie discovered two new elements, polonium and radium, in 1898, and helped show that radioactivity comes from inside atoms. She shared the 1903 Nobel Prize in Physics with Pierre Curie and Henri Becquerel, and won the 1911 Nobel Prize in Chemistry. She is the only person to win Nobel Prizes in two different sciences.',
    link: 'https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/', unlock: 'Read the radioactivity exhibit in the Nucleus Mines' },
  { id: 'meitner', name: 'Lise Meitner', years: '1878–1968', where: 'Element Underground', who: 'Physicist',
    story: 'Lise Meitner studied radioactivity for decades, much of it with the chemist Otto Hahn. In 1938 she had to flee Nazi Germany. When Hahn and Fritz Strassmann found barium in their uranium experiments, Meitner and her nephew Otto Frisch explained what had happened: the uranium nucleus had split in two. They named it fission. Hahn alone received the 1944 Nobel Prize in Chemistry. Element 109, meitnerium, is named in her honor.',
    link: 'https://en.wikipedia.org/wiki/Lise_Meitner', unlock: 'Visit the Hologram Lab in the Nucleus Mines' },
  { id: 'lavoisier', name: 'Antoine & Marie-Anne Lavoisier', short: 'the Lavoisiers', years: '1743–1794 • 1758–1836', where: 'Reaction Wastes', who: 'Chemists',
    story: 'Through careful weighing, Antoine Lavoisier showed that in a chemical reaction the total mass stays the same: matter is rearranged, not created or destroyed. He named oxygen and hydrogen and helped build a new system of chemical names. Marie-Anne Paulze Lavoisier recorded experiments in their laboratory notebooks, drew and engraved the precise illustrations of their equipment for his 1789 textbook, and translated chemistry writing from English into French.',
    link: 'https://en.wikipedia.org/wiki/Marie-Anne_Paulze_Lavoisier', unlock: 'Balance your first equation in the Rearrangement Works' },
  { id: 'molina', name: 'Mario Molina', years: '1943–2020', where: 'Reaction Wastes', who: 'Chemist',
    story: 'In 1974, Mario Molina and F. Sherwood Rowland showed that CFC gases from spray cans and refrigerators could drift up into the stratosphere and destroy ozone there. That high-up ozone layer shields Earth from ultraviolet light (it’s different from the ground-level ozone in smog). Their warning helped lead to the Montreal Protocol, which phased out CFCs. Molina shared the 1995 Nobel Prize in Chemistry and later studied air pollution in Mexico City.',
    link: 'https://en.wikipedia.org/wiki/Mario_Molina', unlock: 'Use the air monitor at Smog’s Refinery' },
  { id: 'julian', name: 'Percy Julian', years: '1899–1975', where: 'Reaction Wastes', who: 'Chemist',
    story: 'In 1935, Percy Julian completed the first laboratory synthesis of physostigmine, a medicine for the eye disease glaucoma. Later he found ways to turn sterols from soybeans into hormones such as progesterone, and a cheaper route toward cortisone-type medicines. In 1973 he became the first Black chemist elected to the US National Academy of Sciences.',
    link: 'https://en.wikipedia.org/wiki/Percy_Lavon_Julian', unlock: 'Read the notebook on the soybean bench in the Rearrangement Works' },
  { id: 'ball', name: 'Alice Ball', years: '1892–1916', where: 'Reaction Wastes', who: 'Chemist',
    story: 'At the College of Hawaii (now the University of Hawaiʻi), Alice Ball found a way to turn oil from the chaulmoogra tree into a form that could be injected, making it a far more useful treatment for Hansen’s disease (leprosy). She died at just 24, before she could publish. Others took the credit at first, until her colleague Harry Hollmann made sure it was known as the Ball Method.',
    link: 'https://en.wikipedia.org/wiki/Alice_Ball', unlock: 'Visit the field clinic at Acid Springs' },
  { id: 'bertozzi', name: 'Carolyn Bertozzi', years: 'born 1966', where: 'Reaction Wastes', who: 'Chemist',
    story: 'Carolyn Bertozzi created bioorthogonal chemistry: reactions that can run inside living cells without disturbing the cell’s own chemistry. Scientists use them to tag and track molecules such as glycans, the sugar chains on the surface of cells. She shared the 2022 Nobel Prize in Chemistry with Morten Meldal and K. Barry Sharpless.',
    link: 'https://www.nobelprize.org/prizes/chemistry/2022/bertozzi/facts/', unlock: 'Read the exhibit at the Carbon Gate' },
  { id: 'franklin', name: 'Rosalind Franklin', years: '1920–1958', where: 'Living Layer', who: 'Chemist and X-ray crystallographer',
    story: 'At King’s College London, Rosalind Franklin and her student Raymond Gosling made sharp X-ray pictures of DNA, including the famous Photo 51. Her measurements gave crucial evidence about the size and shape of DNA’s double helix, evidence James Watson and Francis Crick used in their 1953 model. No single photo solved the structure: careful data and analysis did. She also studied coal, graphite and viruses.',
    link: 'https://en.wikipedia.org/wiki/Rosalind_Franklin', unlock: 'Copy the instructions in the Nucleus Library' },
  { id: 'just', name: 'Ernest Everett Just', years: '1883–1941', where: 'Living Layer', who: 'Biologist',
    story: 'Working with the eggs of sea animals at the Marine Biological Laboratory in Woods Hole, Ernest Everett Just showed how important the cell surface is in fertilization and early development. In 1915 he received the NAACP’s first Spingarn Medal. His 1939 book, The Biology of the Cell Surface, brought his discoveries together.',
    link: 'https://en.wikipedia.org/wiki/Ernest_Everett_Just', unlock: 'Clear Fog away from the cell membrane' },
  { id: 'margulis', name: 'Lynn Margulis', years: '1938–2011', where: 'Living Layer', who: 'Biologist',
    story: 'In 1967, Lynn Margulis argued that mitochondria and chloroplasts began as free-living bacteria that came to live inside other cells. This is called endosymbiosis. Scientists such as Konstantin Mereschkowski and Ivan Wallin had suggested parts of the idea decades earlier, but Margulis gathered the evidence that made biologists take it seriously, and later DNA studies supported it.',
    link: 'https://en.wikipedia.org/wiki/Lynn_Margulis', unlock: 'Restart the Powerhouse' },
  { id: 'hodgkin', name: 'Dorothy Crowfoot Hodgkin', years: '1910–1994', where: 'Living Layer', who: 'Chemist',
    story: 'Dorothy Crowfoot Hodgkin used X-ray crystallography to work out the 3D shapes of important molecules: penicillin, vitamin B12 and, after more than 30 years of work, insulin in 1969. She won the 1964 Nobel Prize in Chemistry.',
    link: 'https://en.wikipedia.org/wiki/Dorothy_Hodgkin', unlock: 'Build a protein at Ribosome Row' },
  { id: 'tu', name: 'Tu Youyou', short: 'Tu Youyou', years: 'born 1930', where: 'Living Layer', who: 'Pharmaceutical chemist',
    story: 'Searching old Chinese medical texts for a malaria treatment, Tu Youyou’s team studied sweet wormwood (Artemisia annua). A recipe written about 1,700 years ago just soaked the herb in water and squeezed out the juice. That made her think heat was harming the medicine, so she extracted it at a low temperature. That led to artemisinin, now a key malaria medicine. She shared the 2015 Nobel Prize in Physiology or Medicine.',
    link: 'https://www.nobelprize.org/prizes/medicine/2015/tu/biographical/', unlock: 'Find the sweet wormwood exhibit on the plant cell expedition' },
  { id: 'barres', name: 'Ben Barres', years: '1954–2017', where: 'Living Layer', who: 'Neuroscientist',
    story: 'Ben Barres showed that glial cells such as astrocytes, long thought to be just “support” cells in the brain, help neurons build and remove their connections (synapses). He was transgender, spoke out against bias in science, and in 2013 became the first openly transgender member of the US National Academy of Sciences.',
    link: 'https://en.wikipedia.org/wiki/Ben_Barres', unlock: 'Look through the Neighbor Window in the Living Layer' },
  { id: 'turing', name: 'Alan Turing', years: '1912–1954', where: 'Living Layer', who: 'Mathematician',
    story: 'Alan Turing helped found computer science and broke codes in World War II. In 1952 he also proposed that two chemicals reacting and spreading at different speeds could form patterns such as spots and stripes, and suggested this might explain things like whorled leaves. Biologists have since found mechanisms like this behind some patterns, though not all. Turing was gay; he was prosecuted in 1952 under laws against gay men, and the UK government apologized in 2009.',
    link: 'https://en.wikipedia.org/wiki/Alan_Turing', unlock: 'Find the pattern screen on the plant cell expedition' },
];

/* ---- Journal notes (model limits, always available) ---- */
const MODEL_NOTES = [
  ['Elements as characters', 'In this game, elements are characters with feelings. Real atoms don’t want anything. When a squish says it “wants an electron,” that’s a way to remember how electrons can rearrange, not a real desire.'],
  ['Attack styles', 'Each squish’s attack style is character flavor and game difficulty. It is not a measurement of how reactive the real element is.'],
  ['Shiny squishes', 'A shiny is a rare color variant for collecting. It is not an isotope and says nothing about neutrons.'],
  ['The Underground is a model', 'Real atoms are tiny, roughly a tenth of a nanometer across, and they don’t have towns. The Underground is a map of ideas you can walk around in.'],
  ['The Shrink Drive is make-believe', 'Nothing can really shrink a person to the size of a cell or an atom. The sizes the Shrink Drive and the grow pad tell you are real; the trip is not.'],
  ['Rarity is a game setting', 'How rare a squish is in this game is a game choice. It is not a measurement of how common the element is in nature.'],
  ['Lab records', 'Elements past uranium are made by nuclear reactions in reactors and particle accelerators (neptunium and plutonium also occur in tiny natural traces). Some, like plutonium, are made in large amounts; the heaviest only a few atoms at a time. The game keeps holograms of them. Some of their properties are predictions, and the Dex says which.'],
  ['Villains and pollution', 'Smog’s refinery mixes several real kinds of pollution into one place so you can compare them. Real cleanup depends on testing what is actually there.'],
  ['The Living Layer is a model too', 'Real cells are packed tight with molecules and always moving. The game spreads things out so you can walk between them, and it shows only a few of each part.'],
  ['Talking cells', 'Cells, proteins and molecules don’t talk or think. When they speak in the game, it is a way to show what their job is.'],
  ['Shortened genes', 'The gene you copy is 12 bases long and the protein has 3 amino acids. Real genes and proteins are usually far longer.'],
];

/* ---- Lessons ---- */
const LESSONS = {
  stardust: { title: 'Stardust: where elements come from', tokens: 5, lum: 'payne' },
  atomic:   { title: 'Atomic number: who you really are', tokens: 5, lum: null },
  conduct:  { title: 'Conductors: a path for electricity', tokens: 5, lum: null },
  water:    { title: 'The Bond Bench: a water model', tokens: 5, lum: 'daly' },
};

/* ---- Inventory items (KIT). Never includes friends. ---- */
const ITEMS = {
  scanner:  { name: 'Proton Scanner', desc: 'Reads how many protons are in an atom’s nucleus. Use SCAN in encounters.' },
  tester:   { name: 'Circuit Tester', desc: 'A battery, a bulb and two clips. Put a sample between the clips: if the bulb lights, the sample conducts.' },
  graphite: { name: 'Graphite rod', desc: 'A rod of graphite, the same stuff in pencil “lead.” Graphite is a form of carbon.', conducts: true },
  rubber:   { name: 'Rubber band', desc: 'Stretchy rubber.', conducts: false },
  glass:    { name: 'Glass marble', desc: 'A smooth glass marble.', conducts: false },
  wood:     { name: 'Dry stick', desc: 'A dry wooden stick.', conducts: false },
};
const SAMPLES = ['graphite', 'rubber', 'glass', 'wood'];

/* ---- Badges (shown next to the player's name), outfits (cosmetic only) and event-only finds ---- */
const BADGES = {
  cosmos: { icon: '★', name: 'Squish Cosmos crew' },
  stamp: { icon: '✖', name: 'Drab’s broken stamp' },
};
const OUTFITS = {};
const EVENT_FINDS = {};

/* ---- Classical music (public domain), arranged for the game synth ---- */
function seq(str, q, oct, w, v) { // 'E4 E4 G4- ...' ; '-' = long (2 beats), '_' = 3 beats, '.' = half beat, 'r' = rest
  const ev = []; let t = 0;
  str.trim().split(/\s+/).forEach(tok => {
    let d = 1;
    if (tok.endsWith('_')) { d = 3; tok = tok.slice(0, -1); }
    else if (tok.endsWith('.')) { d = .5; tok = tok.slice(0, -1); }
    else while (tok.endsWith('-')) { d += 1; tok = tok.slice(0, -1); }
    if (tok !== 'r') ev.push({ t, f: NF(tok) * (oct || 1), d: d * q * .92, w: w || 'triangle', v: v || .4, a: .02 });
    t += d * q;
  });
  return { ev, len: t };
}
const AU_TRACKS = {
  lullaby: { name: 'Lullaby (Wiegenlied)', by: 'Johannes Brahms (1868)', build() {
    const q = .42;
    const m = seq('E4. E4. G4_ E4. E4. G4_ E4. G4. C5- B4- A4- A4. G4. G4_ D4. E4. F4- D4- D4. E4. F4_ D4. F4. B4. A4. G4- B4- C5_ ' +
      'C4. C4. C5_ A4. F4. G4_ E4. C4. F4- G4- A4- G4_ C4. C4. C5_ A4. F4. G4_ E4. C4. F4. E4. D4. C4_', q, 1, 'triangle', .38);
    const bass = 'C3 G2 C3 G2 G2 C3 G2 C3 F2 C3 C3 G2 C3 F2 G2 C3'.split(' ');
    const step = m.len / bass.length;
    bass.forEach((n, i) => m.ev.push({ t: i * step, f: NF(n), d: step * .95, w: 'sine', v: .32, a: .08 }));
    return m;
  } },
  turca: { name: 'Rondo alla Turca (theme)', by: 'W. A. Mozart (about 1783)', build() {
    const q = .2;
    const m = seq('B4. A4. G#4. A4. C5- r D5. C5. B4. C5. E5- r F5. E5. D#5. E5. B5. A5. G#5. A5. B5. A5. G#5. A5. C6-- ' +
      'A5 C6 B5 A5 G5 A5 B5 A5 G5 A5 B5 A5 G5 F#5 E5-', q, 1, 'square', .16);
    const bass = 'A2 E3 A2 E3 A2 E3 A2 E3 A2 E3 C3 G3 A2 E3 B2 E3 E2 E3'.split(' ');
    const step = m.len / bass.length;
    bass.forEach((n, i) => m.ev.push({ t: i * step, f: NF(n), d: step * .6, w: 'triangle', v: .3, a: .01 }));
    return m;
  } },
  mountain: { name: 'In the Hall of the Mountain King', by: 'Edvard Grieg (1875)', build() {
    const q = .26;
    const phrase = 'B3 C#4 D4 E4 F#4 D4 F#4- F4 C#4 F4- E4 C4 E4- B3 C#4 D4 E4 F#4 D4 F#4 B4 A4 F#4 D4 F#4 A4--';
    const a = seq(phrase, q, 1, 'square', .15), b = seq(phrase, q * .85, 2, 'square', .13);
    const ev = a.ev.concat(b.ev.map(e => ({ ...e, t: e.t + a.len })));
    const len = a.len + b.len, bass = [];
    for (let t = 0; t < len; t += q * 2) bass.push({ t, f: NF(t < a.len ? 'B2' : 'F#2'), d: q * 1.2, w: 'triangle', v: .3, a: .01 });
    return { ev: ev.concat(bass), len };
  } },
};
