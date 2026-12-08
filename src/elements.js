/* ===================== ATOM UNDERGROUND — ELEMENTS (categories, looks, Dex facts) ===================== */
/* Category groupings follow the common classroom periodic table. Elements 104 and up are too short-lived
   to study in bulk, so their category is the column they sit in, and their chemistry is labeled "predicted". */
const CATS = {
  alkali: { name: 'Alkali metal', pix: ['#9b6bff', '#e6dcff'], pattern: 'dart' },
  alkaline: { name: 'Alkaline earth metal', pix: ['#ff9a5c', '#ffe2cc'], pattern: 'bubbles' },
  transition: { name: 'Transition metal', pix: ['#8fa6c8', '#e2ebf7'], pattern: 'stamp' },
  post: { name: 'Post-transition metal', pix: ['#7fb3a8', '#d9f2ec'], pattern: 'beams' },
  metalloid: { name: 'Metalloid', pix: ['#b8a36a', '#f2e9cc'], pattern: 'flicker' },
  nonmetal: { name: 'Nonmetal', pix: ['#5fd0a0', '#d6fff0'], pattern: 'sparks' },
  halogen: { name: 'Halogen', pix: ['#c6e05a', '#f6ffd2'], pattern: 'reach' },
  noble: { name: 'Noble gas', pix: ['#ff7ab8', '#ffe0ef'], pattern: 'spot' },
  lanthanide: { name: 'Lanthanide', pix: ['#5ec8e8', '#dcf6ff'], pattern: 'orbit' },
  actinide: { name: 'Actinide', pix: ['#e86a6a', '#ffdada'], pattern: 'orbit' },
};
function elCat(n) {
  if ([3, 11, 19, 37, 55, 87].includes(n)) return 'alkali';
  if ([4, 12, 20, 38, 56, 88].includes(n)) return 'alkaline';
  if ([2, 10, 18, 36, 54, 86, 118].includes(n)) return 'noble';
  if ([9, 17, 35, 53, 85, 117].includes(n)) return 'halogen';
  if ([5, 14, 32, 33, 51, 52].includes(n)) return 'metalloid';
  if ([1, 6, 7, 8, 15, 16, 34].includes(n)) return 'nonmetal';
  if (n >= 57 && n <= 71) return 'lanthanide';
  if (n >= 89 && n <= 103) return 'actinide';
  if ([13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116].includes(n)) return 'post';
  return 'transition';
}
TABLE.forEach(e => { e.cat = elCat(e.n); });
/* made in laboratories (or present in nature only in tiny traces); shown as lab records / holograms */
const SYNTHETIC = n => n === 43 || n === 61 || n >= 93;
function catPix(sym) { return CATS[BYSYM[sym].cat].pix; }
function elSpec(sym) {
  const F = FRIENDS[sym]; if (F) return F.spec;
  const e = BYSYM[sym], c = CATS[e.cat];
  const feat = { alkali: ['spiral'], alkaline: ['sparkle'], transition: ['metal'], post: ['metal'], metalloid: ['grid'], nonmetal: ['bubbles'], halogen: ['swirl'], noble: ['halo'], lanthanide: ['orbit'], actinide: ['rays'] }[e.cat];
  const shape = ['round', 'tall', 'wide', 'small', 'big'][e.n % 5];
  return { shape, body: c.pix, eyes: ['happy', 'big', 'star', 'sleepy', 'lash'][e.n % 5], mouth: ['smile', 'o', 'w', 'open', 'flat'][(e.n >> 1) % 5], f: [...feat, 'label', ...(SYNTHETIC(e.n) ? ['ghost'] : [])], label: e.sym };
}
/* name, symbol, number, a short fact and the look for any element friend */
function friendInfo(sym) {
  const F = FRIENDS[sym], e = BYSYM[sym], D = (typeof ELFACTS !== 'undefined' && ELFACTS[sym]) || null;
  return { sym, name: e.name, n: e.n, fact: F ? F.fact : D ? D.fact : `${e.name} has atomic number ${e.n}.`, spec: elSpec(sym), cat: e.cat };
}

/* ---------- Dex facts. Source for every entry: the Royal Society of Chemistry periodic table page for that element
   (see srcFor). Verification status for each line is tracked in docs/SCIENCE.md. ---------- */
const ELFACTS = {
  H: { fact: 'Hydrogen is the most common element in the universe. Nearly all of it formed in the first few minutes after the Big Bang.' },
  He: { fact: 'Helium is lighter than air, so helium balloons float. On Earth it is collected from natural gas deposits deep underground.' },
  Li: { fact: 'Lithium is the lightest metal, light enough to float even on oil. Lithium compounds are used in rechargeable batteries.' },
  Be: { fact: 'Beryllium is a light, stiff metal. The mirrors of the James Webb Space Telescope are made of beryllium coated with gold.' },
  B: { fact: 'Boron is a metalloid. Glass containing boron (borosilicate glass) handles sudden temperature changes better, and plants need tiny amounts of boron.' },
  C: { fact: 'Graphite and diamond are both pure carbon. Their atoms are arranged differently, so graphite conducts electricity and diamond does not.' },
  N: { fact: 'Nitrogen gas makes up about 78 percent of the air. Nitrogen atoms are part of every protein and every strand of DNA in living things.' },
  O: { fact: 'Oxygen is about 21 percent of the air you breathe, and it is the most common element in Earth’s crust by mass.' },
  F: { fact: 'Fluorine is a highly reactive nonmetal. Fluoride compounds in toothpaste help protect teeth.' },
  Ne: { fact: 'Neon is a noble gas, generally unreactive under ordinary conditions. In a sign tube, neon gas glows red-orange when electricity passes through it.' },
  Na: { fact: 'Sodium is a soft, silvery metal that reacts quickly with air and water, so it is stored under oil. In table salt, sodium is there as sodium ions, not as the metal.' },
  Mg: { fact: 'Magnesium is a light metal that burns with a dazzling white light. A magnesium ion sits at the center of chlorophyll, the green pigment plants use to capture light.' },
  Al: { fact: 'Aluminium (aluminum) is the most common metal in Earth’s crust. It is light, and a thin oxide layer protects it from corrosion, so it’s used in cans, foil and airplanes.' },
  Si: { fact: 'Silicon is a metalloid and the second most common element in Earth’s crust, after oxygen. Computer chips are made from very pure silicon.' },
  P: { fact: 'Phosphorus is part of DNA, RNA and ATP, the molecule cells use to move energy around. Bones and teeth contain calcium phosphate.' },
  S: { fact: 'Sulfur is a yellow nonmetal. Burning fuels that contain sulfur releases sulfur dioxide, one of the main causes of acid rain.' },
  Cl: { fact: 'Chlorine is a pale yellow-green gas made of Cl₂ molecules, and the gas is toxic. In table salt, chlorine is there as chloride ions, which are not toxic in the same way.' },
  Ar: { fact: 'Argon makes up a little under 1 percent of the air. Because it generally doesn’t react, it is used to protect hot metal during welding and inside some light bulbs.' },
  K: { fact: 'Potassium is an alkali metal that reacts strongly with water. In your body, potassium ions help nerves send signals and muscles contract.' },
  Ca: { fact: 'Calcium is a metal, but you mostly meet it in compounds: calcium phosphate in bones and teeth, and calcium carbonate in seashells, chalk and limestone.' },
  Sc: { fact: 'Scandium is a light metal. Small amounts make aluminium alloys stronger, for parts like some bike frames.' },
  Ti: { fact: 'Titanium is strong, light and resists corrosion, so it’s used in airplanes and artificial joints. Titanium dioxide is the white pigment in many paints.' },
  V: { fact: 'Vanadium is added to steel to make tough tools. It is named after Vanadís, another name for the Norse goddess Freyja, because its compounds come in so many beautiful colors (Vanadís was a goddess of beauty).' },
  Cr: { fact: 'Chromium makes shiny chrome plating, and it’s the key ingredient that keeps stainless steel from rusting. Its name comes from the Greek word for color.' },
  Mn: { fact: 'Manganese makes steel stronger. People and many other living things need a tiny amount of it.' },
  Fe: { fact: 'Iron is the main ingredient in steel. It is one of the few elements a magnet strongly attracts, along with cobalt and nickel. Iron in your blood helps carry oxygen.' },
  Co: { fact: 'Cobalt is magnetic, like iron and nickel. Cobalt compounds make deep blue glass and pottery, and vitamin B12 contains cobalt.' },
  Ni: { fact: 'Nickel is a magnetic metal that resists corrosion. Many coins are made of nickel mixed with copper.' },
  Cu: { fact: 'Copper conducts electricity very well, so it is used in most electrical wiring. Old copper roofs turn green as their surface slowly reacts with air and water.' },
  Zn: { fact: 'A coat of zinc protects steel from rusting (this is called galvanizing). Your body needs a little zinc for many enzymes to work.' },
  Ga: { fact: 'Gallium melts at about 30 °C (86 °F), just above room temperature. Mendeleev predicted its properties in 1871, four years before it was discovered.' },
  Ge: { fact: 'Germanium is a metalloid. Mendeleev predicted it too, as “eka-silicon,” and it was found in 1886. Early transistors were made of germanium.' },
  As: { fact: 'Arsenic is a toxic metalloid. In some places it gets into groundwater, so drinking water is tested for it. Small amounts are used in some electronics.' },
  Se: { fact: 'Selenium conducts electricity better in light than in the dark, which made it useful in early light sensors. People need a tiny amount in their diet.' },
  Br: { fact: 'Bromine is one of only two elements that are liquid at normal room temperature (the other is mercury). It’s a dark red-brown liquid with a strong smell.' },
  Kr: { fact: 'Krypton is a noble gas that glows whitish in an electric discharge tube. From 1960 to 1983, the official length of a meter was defined using light from krypton atoms.' },
  Rb: { fact: 'Rubidium is a soft alkali metal that melts at about 39 °C, a little above body temperature. Rubidium atoms are used in some precise atomic clocks.' },
  Sr: { fact: 'Strontium compounds give fireworks their bright red color.' },
  Y: { fact: 'Yttrium compounds have been used to make red colors in old TV screens and in some superconductors. It is named after Ytterby, a village in Sweden.' },
  Zr: { fact: 'Zirconium resists corrosion and absorbs few neutrons, so it’s used in nuclear reactor parts. Cubic zirconia, a diamond look-alike, is made with zirconium.' },
  Nb: { fact: 'Niobium is used in strong steels and in the superconducting wires inside many MRI scanners.' },
  Mo: { fact: 'Molybdenum helps steel stay strong at high temperatures. Some enzymes in plants, bacteria and people need molybdenum.' },
  Tc: { fact: 'Technetium was the first element made artificially, in 1937. It has no stable isotopes, so nearly all of it on Earth is made by people. Doctors use one form of it for medical scans.' },
  Ru: { fact: 'Ruthenium is a hard, rare platinum-group metal. Small amounts make platinum and palladium harder and help some electrical contacts last.' },
  Rh: { fact: 'Rhodium is one of the rarest and most expensive metals. It is used in car catalytic converters to help break down harmful exhaust gases.' },
  Pd: { fact: 'Palladium is a platinum-group metal used in catalytic converters. It can soak up large amounts of hydrogen gas.' },
  Ag: { fact: 'Silver conducts electricity and heat better than any other metal. Its symbol, Ag, comes from argentum, the Latin word for silver.' },
  Cd: { fact: 'Cadmium is used in rechargeable nickel–cadmium batteries and some bright yellow artists’ paints. It’s toxic, so many countries now limit its use.' },
  In: { fact: 'Indium is soft enough to scratch with a fingernail. Indium tin oxide makes the clear, electrically conductive coating on many touch screens.' },
  Sn: { fact: 'Mixed with copper, tin makes bronze, used for thousands of years. Tin cans are actually steel coated with a thin layer of tin.' },
  Sb: { fact: 'Antimony is a metalloid. Its mineral stibnite was used in ancient eye makeup, and antimony compounds help some materials resist fire.' },
  Te: { fact: 'Tellurium is a rare metalloid used in some solar panels. Its name comes from tellus, Latin for Earth.' },
  I: { fact: 'Iodine is a halogen. Your body uses a tiny amount to make thyroid hormones, which is why iodine is added to some table salt.' },
  Xe: { fact: 'Xenon glows blue when electricity passes through it, and xenon lamps make bright camera flashes. In 1962, chemists made a xenon compound, showing that noble gases can react under the right conditions.' },
  Cs: { fact: 'Cesium is an alkali metal that melts at about 28 °C. Since 1967, the official second has been defined by counting the steady microwave “ticks” of cesium atoms.' },
  Ba: { fact: 'Barium compounds give fireworks a green color. Doctors use a barium drink to make the stomach show up clearly on X-rays.' },
  La: { fact: 'Lanthanum gives its name to the lanthanides. It is used in some camera lenses and in batteries for some hybrid cars.' },
  Ce: { fact: 'Cerium is the most common of the lanthanides. It is in the “flint” of lighters and in powders used to polish glass.' },
  Pr: { fact: 'Praseodymium is used in strong magnets and in yellow-tinted glass. Its name means “green twin” in Greek.' },
  Nd: { fact: 'Magnets made of neodymium, iron and boron are the strongest permanent magnets, used in headphones, electric motors and wind turbines.' },
  Pm: { fact: 'Promethium has no stable isotopes, so it’s extremely rare in nature. It was first identified in 1945 in material from a nuclear reactor, and it’s named after Prometheus.' },
  Sm: { fact: 'Samarium is used in magnets that keep working when hot. Named after the mineral samarskite, it was the first element named (indirectly) after a person.' },
  Eu: { fact: 'Europium compounds can glow red or blue. Red-glowing europium made the reds on older TV screens. It’s named after Europe.' },
  Gd: { fact: 'Gadolinium compounds can help some MRI scans show more detail. It’s named after the Finnish chemist Johan Gadolin.' },
  Tb: { fact: 'Terbium is used in green-glowing materials and in alloys that change shape in a magnetic field. Like yttrium, erbium and ytterbium, it is named after Ytterby, Sweden.' },
  Dy: { fact: 'Dysprosium is added to neodymium magnets so they keep working when hot, as in electric car motors. Its name means “hard to get at” in Greek.' },
  Ho: { fact: 'Holmium has very strong magnetic properties and is used in some medical lasers. It is named after Holmia, the Latin name for Stockholm.' },
  Er: { fact: 'Erbium boosts light signals traveling through fiber-optic cables. Erbium compounds can tint glass pink.' },
  Tm: { fact: 'Thulium is one of the least common lanthanides. It is used in some lasers and portable X-ray devices, and it’s named after Thule, an old name for the far north.' },
  Yb: { fact: 'Ytterbium atoms are used in some of the most precise experimental atomic clocks ever built.' },
  Lu: { fact: 'Lutetium is the densest of the lanthanides. It’s named after Lutetia, the old Latin name for Paris.' },
  Hf: { fact: 'Hafnium absorbs neutrons well, so it’s used in control rods for some nuclear reactors. It’s named after Hafnia, Latin for Copenhagen.' },
  Ta: { fact: 'Tantalum resists corrosion very well and is used in tiny capacitors in phones and computers. It’s named after Tantalus from Greek myths.' },
  W: { fact: 'Tungsten has the highest melting point of any metal, about 3,400 °C, which is why it was used for light bulb filaments. Its symbol W comes from its other name, wolfram.' },
  Re: { fact: 'Rhenium, found in 1925, was one of the last naturally occurring elements to be discovered. It’s used in jet engine parts that must survive extreme heat.' },
  Os: { fact: 'Osmium is the densest element found in nature: about 22.6 grams per cubic centimeter, nearly twice as dense as lead. Iridium is a very close second.' },
  Ir: { fact: 'Iridium is extremely resistant to corrosion. An iridium-rich clay layer found around the world helped scientists link a giant asteroid impact to the end of the dinosaurs.' },
  Pt: { fact: 'Platinum is a precious metal and a catalyst: it speeds up reactions without being used up. Catalytic converters use it to help clean car exhaust.' },
  Au: { fact: 'Gold doesn’t rust or tarnish, so ancient gold objects still shine. Some of the universe’s gold was probably made when neutron stars collided.' },
  Hg: { fact: 'Mercury is the only metal that is liquid at normal room temperature. It’s toxic, so old mercury thermometers have mostly been replaced.' },
  Tl: { fact: 'Thallium is a soft, toxic metal. It was discovered in 1861 by the bright green line in its light, and its name comes from the Greek for a green shoot.' },
  Pb: { fact: 'Lead is soft and dense. It was once used in water pipes and paint, but it’s toxic, so those uses have been phased out in many countries. Its symbol Pb comes from plumbum, Latin for lead.' },
  Bi: { fact: 'When melted bismuth cools, it can form stair-step crystals, and a very thin surface layer makes them shine with rainbow colors. It is very slightly radioactive, but its natural form decays so slowly that it lasts far longer than the age of the universe.' },
  Po: { fact: 'Polonium was discovered by Marie and Pierre Curie in 1898 and named after Poland, Marie’s home country. It is highly radioactive.' },
  At: { fact: 'Astatine is usually called the rarest naturally occurring element in Earth’s crust. Only invisible, tiny amounts have ever been made, and scientists think a visible piece would vaporize from the heat of its own radioactivity.' },
  Rn: { fact: 'Radon is a radioactive noble gas that can seep up from the ground into basements, so many homes are tested for it.' },
  Fr: { fact: 'Francium is so radioactive that its longest-lasting form has a half-life of about 22 minutes. Marguerite Perey discovered it in 1939, one of the last elements found in nature.' },
  Ra: { fact: 'Radium was discovered by Marie and Pierre Curie in 1898. It was once used to make glowing watch dials, and its radiation badly harmed many of the workers who painted them.' },
  Ac: { fact: 'Actinium gives its name to the actinides. In the dark, a sample glows pale blue: its radiation makes the air around it glow.' },
  Th: { fact: 'Thorium is radioactive but decays very slowly. It has been studied as a possible nuclear fuel, and it’s named after Thor, the Norse god of thunder.' },
  Pa: { fact: 'Protactinium is a rare radioactive element. Its name means “before actinium,” because it breaks down to form actinium.' },
  U: { fact: 'Uranium is the heaviest element found in large amounts in nature. Some uranium atoms can split (fission) in nuclear reactors, releasing heat used to make electricity.' },
  Np: { fact: 'Neptunium, made in 1940, was the first element heavier than uranium to be made. It’s named after the planet Neptune. Tiny traces also occur in uranium ores.' },
  Pu: { fact: 'Plutonium was first made in 1940. A form of it, plutonium-238, has powered spacecraft such as the Voyager probes. Tiny traces also occur in nature.' },
  Am: { fact: 'Americium is used in many household smoke detectors, in a tiny sealed amount.' },
  Cm: { fact: 'Curium is named after Marie and Pierre Curie. Some instruments that analyze rocks on Mars use curium-244 as their source of alpha particles.' },
  Bk: { fact: 'Berkelium was first made in 1949 at the University of California, Berkeley, and is named after the city.' },
  Cf: { fact: 'Californium gives off neutrons, which makes it useful for starting up some nuclear reactors. It’s named after the state of California and the University of California.' },
  Es: { fact: 'Einsteinium was first found in 1952 in the debris of the first hydrogen bomb test. It’s named after Albert Einstein.' },
  Fm: { fact: 'Fermium was also first found in the debris of the 1952 hydrogen bomb test. It’s named after physicist Enrico Fermi.' },
  Md: { fact: 'Mendelevium, named for Dmitri Mendeleev, was first made in 1955. The first experiments produced it about one atom at a time.' },
  No: { fact: 'Nobelium is named after Alfred Nobel, who founded the Nobel Prizes. Labs in different countries argued for years about who made it first.' },
  Lr: { fact: 'Lawrencium is named after Ernest Lawrence, who invented the cyclotron, a machine that speeds up particles and helped make new elements.' },
  Rf: { fact: 'Rutherfordium is named after Ernest Rutherford, who discovered the atomic nucleus. It’s made only a few atoms at a time.', pred: true },
  Db: { fact: 'Dubnium is named after Dubna, Russia, home of the laboratory where many superheavy elements were made.', pred: true },
  Sg: { fact: 'Seaborgium is named after Glenn Seaborg, who helped discover ten elements. It was named while he was still alive.', pred: true },
  Bh: { fact: 'Bohrium is named after Niels Bohr, who developed a famous model of the atom.', pred: true },
  Hs: { fact: 'Hassium is named after Hesse, the German state where it was first made.', pred: true },
  Mt: { fact: 'Meitnerium is named after Lise Meitner, who helped explain nuclear fission.', pred: true },
  Ds: { fact: 'Darmstadtium is named after Darmstadt, Germany, where it was first made in 1994.', pred: true },
  Rg: { fact: 'Roentgenium is named after Wilhelm Röntgen, who discovered X-rays.', pred: true },
  Cn: { fact: 'Copernicium is named after Nicolaus Copernicus, who argued that Earth orbits the Sun.', pred: true },
  Nh: { fact: 'Nihonium was the first element discovered in Asia, in Japan. Its name comes from Nihon, a Japanese name for Japan.', pred: true },
  Fl: { fact: 'Flerovium is named after the Flerov Laboratory in Dubna, Russia. Scientists are still testing predictions about how it behaves.', pred: true },
  Mc: { fact: 'Moscovium is named after the Moscow region of Russia.', pred: true },
  Lv: { fact: 'Livermorium is named after Lawrence Livermore National Laboratory in California, which helped discover it.', pred: true },
  Ts: { fact: 'Tennessine is named after Tennessee, home to labs and universities that helped make it. It sits in the halogen column, but its chemistry has only been predicted, never tested.', pred: true },
  Og: { fact: 'Oganesson is named after physicist Yuri Oganessian. Only a few atoms have ever been made. It sits with the noble gases, but calculations suggest it may not behave much like them.', pred: true },
};
const srcFor = sym => `https://periodic-table.rsc.org/element/${BYSYM[sym].n}/${BYSYM[sym].name.replace('Aluminum', 'Aluminium')}`;
