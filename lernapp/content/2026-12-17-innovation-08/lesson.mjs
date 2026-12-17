import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts', bc = '') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp ${bc}"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const chips = (items, y, l, c = '', d0 = 0.6) => items.map(([t, x, w], i) => `<g ${L(l, 'pop', { d: d0 + i * 1.2 })}><rect x="${x}" y="${y}" width="${w}" height="34" rx="10" class="fp"/><text x="${x + w / 2}" y="${y + 22}" class="mid ts ${c}">${t}</text></g>`).join('');
const row = (y, n, title, sub, l, o = {}, c = 'b') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="62" rx="14" class="fp"/>
  <text x="52" y="${y + 42}" class="mid tx tb f${c}">${n}</text>
  <text x="84" y="${y + 27}" class="tm tb">${title}</text>
  <text x="84" y="${y + 48}" class="ts fm">${sub}</text>
</g>`;
const card = (x, y, h, bc, c, t1, t2, t3 = '') => `
  <rect x="${x}" y="${y}" width="170" height="${h}" rx="14" class="fp s${bc}"/>
  <text x="${x + 85}" y="${y + 30}" class="mid tm tb f${c}">${t1}</text>
  <text x="${x + 85}" y="${y + 56}" class="mid ts">${t2}</text>
  ${t3 ? `<text x="${x + 85}" y="${y + 76}" class="mid ts">${t3}</text>` : ''}`;
const q = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fb">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const rbox = (x, y, w, t, c = 'i', h = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="fp s${c}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="mid ts">${t}</text>`;
const who = (y, what, by, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="40" rx="10" class="fp"/><text x="40" y="${y + 25}" class="ts">${what}</text><text x="360" y="${y + 25}" class="end ts tb f${c}">${by}</text></g>`;
const bar = (y, label, w, c, val = '', x0 = 130) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;

// ---------- 1 ----------
const yr = (x, t, c) => `<circle cx="${x}" cy="122" r="7" class="f${c}"/><text x="${x}" y="106" class="mid ts tb f${c}">${t}</text>`;
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the battery that is always three years away</text>
${chips([['2× range', 24, 100], ['full in 10 min', 132, 124], ['cannot burn', 264, 112]], 40, 0, 'fb', 2.5)}
<g ${L(1, 'up')}>
  <path d="M40 122 H360" class="fn sm s3"/>${yr(60, '2020', 'm')}${yr(150, '2022', 'm')}${yr(240, '2025', 'm')}${yr(340, '2027', 'b')}
  <text x="200" y="150" class="mid ts fm">the promised dates</text>
</g>
<g ${L(2, 'up')}>${rbox(24, 168, 352, 'China: a small car “with solid-state battery”', 'a')}</g>
<g ${L(3, 'up')}>
  <text x="200" y="244" class="mid tm tb">is it here, or not?</text>
  <text x="200" y="268" class="mid ts fm">both are a little bit true</text>
</g>
${chips([['the idea', 24, 80], ['why so hard', 110, 100], ['“semi”', 216, 70], ['your car', 292, 84]], 292, 4, 'fb')}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the battery you already own</text>
<g ${L(0, 'up', { d: 2.5 })}><rect x="40" y="46" width="320" height="140" rx="12" class="fp si"/></g>
<g ${L(1, 'up')}>
  <rect x="44" y="50" width="86" height="132" rx="8" class="fm" style="opacity:.35"/><text x="87" y="120" class="mid ts tb">graphite</text>
  <rect x="270" y="50" width="86" height="132" rx="8" class="fe" style="opacity:.35"/><text x="313" y="120" class="mid ts tb">metal oxide</text>
  <rect x="130" y="50" width="140" height="132" class="fa" style="opacity:.15"/><text x="200" y="74" class="mid ts tb fa">electrolyte</text>
</g>
<g ${L(2, 'up')}>
  ${[0, 1, 2].map((i) => `<circle cx="${246 - i * 32}" cy="${112 + i * 14}" r="6" class="fb"/>`).join('')}
  ${arrow(252, 166, 150, 166, 'b', { size: 7 })}
  <text x="200" y="212" class="mid ts fb">lithium ions swim across</text>
</g>
<text x="200" y="244" class="mid ts fm" ${L(3, 'up')}>cheap · works well · millions of cells a day</text>
<g ${L(4, 'up')}>
  <path d="M200 84 V156" class="fn si s1 dash"/>
  <text x="200" y="276" class="mid ts">a thin film keeps the two sides apart</text>
  <text x="200" y="300" class="mid ts fm">a design more than thirty years old</text>
</g>`;

// ---------- 3 ----------
const needles = [70, 110, 150, 190, 230, 270, 310].map((x, i) => `<path d="M${x} 338 L${x + 5} ${i % 2 ? 300 : 288} L${x + 10} 338 Z" class="fb"/>`).join('');
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two weaknesses of the liquid</text>
${row(40, '1', 'it can burn', 'an organic solvent', 0, { d: 3 }, 'c')}
${chips([['damage', 60, 110], ['overheating', 190, 150]], 110, 1)}
<text x="200" y="168" class="mid ts fm" ${L(2, 'up')}>rare: electric cars burn less often than petrol cars</text>
${row(184, '2', 'no lithium metal', 'the best electrode is forbidden', 3, {}, 'c')}
<g ${L(4, 'up')}>
  <text x="200" y="272" class="mid ts fc">dendrites → short circuit</text>
  <path d="M40 310 H360" class="fn si s1 dash"/>${needles}
  <path d="M40 338 H360" class="fn sb s3"/>
</g>`;

// ---------- 4 ----------
const seats = Array.from({ length: 10 }, (_, i) => `<circle cx="${74 + i * 28}" cy="146" r="9" class="${i === 3 ? 'fb' : 'fn sa'}"/>`).join('');
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the idea: take the liquid out</text>
<g ${L(0, 'up', { d: 2 })}>
  <rect x="60" y="42" width="80" height="64" rx="8" class="fm" style="opacity:.35"/>
  <rect x="140" y="42" width="120" height="64" class="fp sb s3"/><text x="200" y="79" class="mid ts tb fb">a solid</text>
  <rect x="260" y="42" width="80" height="64" rx="8" class="fe" style="opacity:.35"/>
</g>
<g ${L(1, 'up')}>
  ${seats}<path d="M160 132 q14 -18 26 -2" class="fn sb s3"/>
  <text x="200" y="182" class="mid ts fm">ions hop from gap to gap</text>
</g>
${chips([['ceramics', 24, 108], ['sulfides', 146, 108], ['polymers', 268, 108]], 198, 2, 'fb')}
<g ${L(2, 'up', { d: 4.5 })}>
  <text x="78" y="252" class="mid ts fm">like a plate</text><text x="200" y="252" class="mid ts fm">like chalk</text><text x="322" y="252" class="mid ts fm">a plastic</text>
</g>
<text x="200" y="288" class="mid ts fd" ${L(3, 'up')}>does not leak · burns less easily · a hard wall</text>
<g ${L(4, 'up')}>
  <text x="200" y="322" class="mid ts tb fb">the wall should stop the needles</text>
  <text x="200" y="346" class="mid ts fc">keep the word “should” in mind</text>
</g>`;

// ---------- 5 ----------
const hotel = [60, 160, 260].map((x) => `${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${x + (i % 3) * 15}" y="${66 + Math.floor(i / 3) * 15}" width="12" height="12" rx="2" class="fm"/>`).join('')}<circle cx="${x + 58}" cy="80" r="7" class="fb"/>`).join('');
const packed = Array.from({ length: 16 }, (_, i) => `<circle cx="${95 + i * 14}" cy="152" r="6" class="fb"/>`).join('');
const s5 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the real prize</text>
<text x="200" y="48" class="mid ts" ${L(0, 'up', { d: 2 })}>not safety, but what the wall allows</text>
<g ${L(1, 'up')}>${hotel}<text x="200" y="120" class="mid ts fm">graphite: 6 carbon atoms host 1 lithium</text></g>
<g ${L(2, 'up')}>${packed}<text x="200" y="182" class="mid ts fb">lithium metal: only the guests</text></g>
<text x="200" y="216" class="mid ts tb" ${L(3, 'up')}>more energy in the same weight</text>
<g ${L(4, 'up')}>
  ${bar(236, 'today', 120, 'm', '250–300 Wh/kg')}${bar(264, 'the aim', 180, 'b', '400–500')}
  <text x="200" y="310" class="mid ts fm">energy per kilogram of cell (rounded)</text>
</g>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>three promises</text>
${row(40, '1', 'more range', 'higher energy density', 0, { d: 2 })}
${box(106, 'or: the same range, smaller and lighter', 1)}
${row(152, '2', 'faster charging', 'more heat and current tolerated', 2)}
${row(218, '3', 'more safety', 'no flammable liquid', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="308" class="mid ts tb fc">safer: likely · perfectly safe: no</text>
  <text x="200" y="332" class="mid ts fm">lithium is reactive · some sulfides give off gas</text>
</g>`;

// ---------- 7 ----------
const grainsRow = (x0, y) => [0, 1, 2, 3, 4].map((i) => `<circle cx="${x0 + 22 + i * 30}" cy="${y}" r="14" class="fm"/>`).join('');
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>problem 1: contact</text>
<g ${L(1, 'up')}>
  <rect x="24" y="42" width="170" height="86" rx="10" class="fa" style="opacity:.22"/>${grainsRow(24, 94)}
  <text x="109" y="150" class="mid ts fa">liquid: full contact</text>
  <rect x="206" y="42" width="170" height="86" rx="10" class="fp si"/><rect x="214" y="50" width="154" height="30" rx="4" class="fb" style="opacity:.5"/>${grainsRow(206, 94)}
  <text x="291" y="150" class="mid ts fb">solid: only points</text>
</g>
<text x="200" y="182" class="mid ts" ${L(2, 'up')}>electrodes breathe: swell and shrink</text>
<g ${L(3, 'up')}>
  <text x="200" y="208" class="mid ts tb fc">gaps and cracks open · the road breaks up</text>
  <text x="200" y="230" class="mid ts fm">named by Toyota’s chief as the main obstacle</text>
</g>
<g ${L(4, 'up')}>
  <rect x="130" y="266" width="140" height="34" rx="6" class="fp si s3"/><text x="200" y="288" class="mid ts">cell</text>
  ${arrow(200, 244, 200, 262, 'c', { size: 8 })}${arrow(200, 322, 200, 304, 'c', { size: 8 })}
  <text x="200" y="346" class="mid ts tb fb">needs high pressure → heavy steel frames</text>
</g>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>problem 2: the needles come back</text>
<g ${L(0, 'up', { d: 2 })}>
  <rect x="40" y="44" width="320" height="110" class="fp si"/><text x="52" y="66" class="ts fm">the solid wall</text>
  <rect x="40" y="154" width="320" height="30" class="fb" style="opacity:.75"/><text x="200" y="174" class="mid ts tb fk">lithium metal</text>
</g>
<g ${L(1, 'up')}>
  <path d="M150 154 L158 120 L146 92 L156 44 M262 154 L254 110 L266 78 L258 44" class="fn sm s1"/>
  <text x="300" y="100" class="mid ts fm">fine cracks</text>
</g>
<g ${L(2, 'up')}><path d="M150 154 L158 120 L146 92" class="fn sb s3"/><text x="170" y="126" class="ts tb fb">a wedge</text></g>
<text x="200" y="220" class="mid ts fc" ${L(3, 'up')}>worst during fast charging</text>
${chips([['charge slowly', 24, 112], ['squeeze harder', 142, 116], ['shorter life', 264, 112]], 240, 4)}
<text x="200" y="304" class="mid ts fm" ${L(4, 'up', { d: 5 })}>a painful choice</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>problem 3: the factory</text>
${row(40, '1', 'drier than a desert', 'sulfides react with moist air', 1, {}, 'c')}
${row(108, '2', 'thinner than a hair', 'flawless over square metres · brittle', 2, {}, 'c')}
${who(186, 'laboratory', 'one coin cell', 'm', 3)}
${who(232, 'factory', 'millions, all identical', 'b', 3, { d: 4 })}
<g ${L(4, 'up')}>
  <text x="200" y="304" class="mid ts">one startup planned factories for 2024 and 2026</text>
  <text x="200" y="330" class="mid ts tb fc">today: still a pilot line</text>
</g>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>problem 4: the opponent keeps moving</text>
<g ${L(1, 'up')}>
  <path d="M50 76 V214 H352" class="fn sm s1"/><path d="M50 208 L350 108" class="fn sa s3"/>
  <text x="58" y="72" class="ts fm">performance per euro (a sketch)</text>
  <text x="58" y="156" class="ts fa">lithium-ion</text>
  <text x="50" y="234" class="ts fm">2016</text>
</g>
<g ${L(2, 'up')}>
  <circle cx="237" cy="146" r="7" class="fm"/><text x="237" y="234" class="mid ts fm">2026</text><text x="246" y="170" class="ts fm">today</text>
  <text x="200" y="262" class="mid ts">some new cars: 10 → 80 % in about ten minutes</text>
</g>
<text x="200" y="288" class="mid ts fm" ${L(3, 'up')}>solid-state cost today ≈ lithium-ion 10 years ago</text>
<g ${L(4, 'up')}>
  <circle cx="312" cy="121" r="7" class="fb"/><text x="312" y="234" class="mid ts tb fb">2030</text>
  <text x="298" y="104" class="end ts tb fb">the battery to beat</text>
  <text x="200" y="324" class="mid ts tb fb">it must beat the battery of 2030</text>
</g>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the trick: semi-solid</text>
<g ${L(1, 'up')}>
  <rect x="24" y="40" width="316" height="30" rx="6" class="fb"/><text x="182" y="60" class="mid ts tb fk">solid</text>
  <rect x="340" y="40" width="36" height="30" rx="6" class="fa"/>
  <text x="376" y="90" class="end ts fa">5 to 10 % liquid, as a gel</text>
</g>
${chips([['closes the gaps', 24, 130], ['fits existing factories', 162, 176]], 104, 2)}
<g ${L(2, 'up', { d: 3.5 })}>${rbox(24, 150, 352, 'on sale in China since December 2025', 'd')}</g>
<g ${L(3, 'up')}>
  ${card(24, 204, 70, 'd', 'd', 'safety', 'better')}${card(206, 204, 70, 'm', 'i', 'range', 'mostly ordinary')}
</g>
<g ${L(4, 'up')}>
  <text x="200" y="308" class="mid ts fm">official name in China since July 2026:</text>
  <text x="200" y="334" class="mid ts tb fb">“solid-liquid hybrid battery”</text>
</g>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the real thing, end of 2026</text>
${who(40, 'a large Korean maker', 'from late 2027', 'b', 1)}
${who(86, 'Toyota', '2027 or 2028 · moved before', 'b', 2)}
${who(132, 'two Chinese giants', 'small series in 2027', 'b', 2, { d: 5 })}
${box(190, 'first real cars: 2 to 3 years · few, expensive', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="270" class="mid ts">ordinary cars in large numbers:</text>
  <text x="200" y="298" class="mid tm tb fb">hardly before 2030</text>
  <text x="200" y="322" class="mid ts fm">and dates like this have moved before</text>
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>where it arrives first</text>
<text x="200" y="50" class="mid ts" ${L(1, 'up')}>where price matters least, and size most</text>
${who(62, 'watches · earphones · implants', 'first', 'd', 2)}
${who(108, 'drones · robots', 'then', 'd', 2, { d: 3 })}
${who(154, 'sports and luxury cars', 'later', 'b', 3)}
${who(200, 'the family car', 'last', 'c', 4)}
<text x="200" y="276" class="mid ts fm" ${L(4, 'up', { d: 4 })}>like flat screens, LED lamps, lithium-ion itself</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>four questions for every headline</text>
${q(40, '1', 'coin cell in a lab, or full-size car cell?', 1)}
${q(90, '2', 'how many cycles, under what conditions?', 2)}
${q(140, '3', 'semi-solid, or all solid?', 3)}
${q(190, '4', 'sample, pilot line, or factory?', 4)}
<text x="200" y="270" class="mid ts tb fb" ${L(4, 'up', { d: 5 })}>announced is not delivered</text>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>buying an electric car now?</text>
<text x="200" y="54" class="mid tm tb" ${L(0, 'up', { d: 2 })}>should you wait?</text>
${box(70, 'no: there is always a next battery', 1, {}, 'ts tb fb', 'sb')}
${who(126, 'typical warranty', '8 years · 160,000 km', 'd', 2)}
${who(172, 'first solid-state cars', 'costly · untried', 'c', 3)}
${who(218, 'solar storage at home', 'weight does not matter', 'm', 4)}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the bigger picture</text>
<g ${L(1, 'up')}>${card(24, 44, 96, 'd', 'd', 'if it works', 'lighter cars', 'short electric flights')}</g>
<g ${L(2, 'up')}>${card(206, 44, 96, 'm', 'i', 'if it stays hard', 'little changes', 'liquid keeps improving')}</g>
<text x="200" y="184" class="mid ts" ${L(3, 'up')}>today’s battery: good enough for most drivers</text>
${box(208, 'a bonus, not a requirement', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'solid instead of liquid → lithium metal anode', 0)}
${box(84, 'promise: energy, charging speed, safety', 1)}
${box(134, 'obstacles: contact, needles, the factory', 2)}
${box(184, 'semi-solid: on sale · all solid: 2027, few', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Understanding AI</text>
  <text x="200" y="306" class="mid tm tb">thinking models</text>
</g>`;

export default {
  id: '2026-12-17-innovation-08',
  date: '2026-12-17',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 8,
  title: 'Solid-state batteries: the promise, the delays and what is real',
  hook: 'Double range, full in ten minutes, cannot burn: the super battery has been three years away for fifteen years. What the idea is, why it is so hard to build, what “semi-solid” hides, and whether you should wait with buying an electric car.',
  level: 2,
  poster: 6,
  voice: 'female',
  scenes: [
    {
      title: 'Always three years away',
      svg: s1,
      lines: [
        'For fifteen years, one headline has returned again and again: the super battery is almost here. Double the range, full in ten minutes, and it cannot burn.',
        'It was promised for twenty twenty, then for twenty twenty-two, then for twenty twenty-five. Now the date is twenty twenty-seven.',
        'At the same time, you can already buy a small car in China that is advertised with a solid-state battery, at the price of a small car.',
        'So is it here, or is it not? Both answers are a little bit true, and that is what makes this topic so confusing.',
        'Today: what the idea is, why it is so hard to build, what the word semi hides, and what all of this means if you want to buy an electric car.',
      ],
    },
    {
      title: 'The battery you own',
      svg: s2,
      lines: [
        'First, the battery you already own. In your phone and in every electric car, it has three main parts.',
        { text: 'Two electrodes: one made of graphite, one made of metal oxides. And between them a liquid, the electrolyte.', de: [['electrolyte', 'Elektrolyt']] },
        'When you charge, lithium ions swim through the liquid from one side to the other, and settle in the graphite. When you use the battery, they swim back.',
        'The liquid is the road for the ions. It is cheap, it works well, and factories fill millions of cells with it every day.',
        'A thin plastic film in the middle keeps the two electrodes from touching. That is all. The design is more than thirty years old.',
      ],
    },
    {
      title: 'Two weaknesses',
      svg: s3,
      lines: [
        'This liquid has two weaknesses. The first one you know from the news: it can burn.',
        { text: 'It is an organic solvent, a relative of nail polish remover. If a cell is damaged or overheats, it can catch fire, and such a fire is hard to put out.', de: [['flammable', 'brennbar']] },
        'This is rare. The statistics so far suggest that electric cars burn less often than petrol cars. But when it happens, it is fierce.',
        'The second weakness is less known and more important. The liquid forbids the best possible electrode: pure lithium metal.',
        { text: 'On lithium metal, charging makes tiny needles grow. In a liquid, they grow straight through the film and cause a short circuit. These needles are called dendrites.', de: [['dendrite', 'Dendrit'], ['short circuit', 'Kurzschluss']] },
      ],
    },
    {
      title: 'The idea',
      svg: s4,
      lines: [
        { text: 'The idea of the solid-state battery is simple to say: take the liquid out, and put a solid in its place.', de: [['solid electrolyte', 'Festelektrolyt']] },
        'That sounds odd. How can ions move through something solid? In certain materials they can. They hop from gap to gap in the crystal, like people moving along a row of seats.',
        'Three families of such materials are in the race. Ceramics, hard like a plate. Sulfides, soft like chalk. And polymers, a kind of plastic.',
        'A solid does not leak, and it does not burn so easily. And a hard wall should stop the needles.',
        'That was the hope. Keep the word should in mind.',
      ],
    },
    {
      title: 'The real prize',
      svg: s5,
      quiz: {
        q: 'What does a solid-state battery replace, compared with today’s lithium-ion battery?',
        options: [
          { text: 'The liquid between the two electrodes', correct: true, why: 'The liquid electrolyte, the road for the lithium ions, is replaced by a solid material through which the ions can still move.' },
          { text: 'The lithium, by a cheaper kind of metal', why: 'Lithium stays. The plan is even to use more of it in pure form, as a metal anode. What goes is the liquid.' },
          { text: 'The plastic case, by a shell of ceramic', why: 'The case is not the point. The ceramic, or another solid, sits inside the cell, between the electrodes, where the liquid used to be.' },
          { text: 'The charging cable, by a wireless pad', why: 'How the car is connected has nothing to do with it. The change is inside each cell, in the layer between the electrodes.' },
        ],
        explain: 'Think of a river with a town on each bank. Small boats carry people from one side to the other all day. In a battery, the boats are lithium ions, the two towns are the electrodes, and the river is the liquid electrolyte. Now someone has an idea: drain the river and build a solid bridge instead. People still cross from town to town, but now they walk over something firm. A bridge cannot spill and cannot catch fire like a river of fuel. That is the whole idea of a solid-state battery. The towns stay. The travellers stay too: it is still lithium that moves. The case around everything stays, and so does the charging cable. Only the thing in the middle changes, from liquid to solid. Everything else that is promised follows from this one change.',
      },
      lines: [
        'But safety is not the real prize. The real prize is what the solid wall makes possible.',
        'In today\'s cells, graphite works like a hotel for lithium. It takes six carbon atoms to give a room to a single lithium atom. That is a lot of building for few guests.',
        'If the needles are stopped, the hotel can go. The lithium simply lies there as pure metal, tightly packed.',
        { text: 'The result is more energy in the same weight. The measure for this is called energy density.', de: [['energy density', 'Energiedichte']] },
        'Good cells today store around two hundred and fifty to three hundred watt-hours per kilogram. Solid-state developers aim at four to five hundred.',
      ],
    },
    {
      title: 'Three promises',
      svg: s6,
      lines: [
        'So there are three promises. The first is more range, because of the higher energy density.',
        'Or the same range with a smaller and lighter battery, which matters just as much, because a lighter car needs less of everything.',
        'The second promise is faster charging, because some solids tolerate heat and strong currents better.',
        'And the third is more safety, because the flammable liquid is gone.',
        'An honest footnote. Lithium metal is itself very reactive, and some sulfides release a toxic gas when they meet water. Safer is likely. Perfectly safe is not.',
      ],
    },
    {
      title: 'Problem one: contact',
      svg: s7,
      lines: [
        { text: 'So why can you not buy it? Problem number one is contact. Engineers call the place where two materials meet the interface.', de: [['interface', 'Grenzfläche']] },
        'A liquid flows into every pore and touches every grain. A solid cannot do that. Press two bricks together, and they touch only at a few points.',
        'And it gets worse. Electrodes breathe. They swell when they take up lithium, and shrink when they give it away, thousands of times.',
        'With every breath, tiny gaps and cracks open between the solids, and the road for the ions breaks up. The head of Toyota has named exactly this as the main obstacle.',
        'Many test cells only work when they are squeezed with enormous pressure. In a car, that means heavy steel frames, which eat up the weight that was saved.',
      ],
    },
    {
      title: 'Problem two: needles',
      svg: s8,
      lines: [
        'Problem number two: the needles come back.',
        'The hard wall was supposed to stop them. But lithium is soft and patient. It finds the finest crack, and the border between two crystal grains.',
        'There it creeps in, and then it acts like a wedge. The ceramic splits, and the needle grows on.',
        'This happens above all during fast charging, exactly when the new battery is meant to shine.',
        'So the developers face a painful choice: charge slowly, squeeze harder, or accept a shorter life.',
      ],
    },
    {
      title: 'Problem three: the factory',
      svg: s9,
      lines: [
        'Problem number three is the factory.',
        'Sulfides react with the moisture in ordinary air. So the whole production must run in rooms that are drier than a desert.',
        'Ceramic layers must be thinner than a hair and without a single flaw, over many square metres. And they are brittle like an eggshell.',
        { text: 'A cell the size of a coin in a laboratory proves little. A car needs hundreds of large cells, and a factory must make millions, all identical. This step is called scale-up.', de: [['scale-up', 'Hochskalierung']] },
        'One well-known American startup once planned large factories for twenty twenty-four and twenty twenty-six. Today, it still runs a pilot line.',
      ],
    },
    {
      title: 'Problem four: the opponent',
      svg: s10,
      quiz: {
        q: 'Why is contact such a big problem inside a solid-state cell?',
        options: [
          { text: 'Solids touch only at points and crack apart', correct: true, why: 'A liquid wets every grain. Two solids meet only at a few points, and because the electrodes swell and shrink, even these contacts break over time.' },
          { text: 'The solid electrolyte melts during fast charging', why: 'These materials stay solid far above the temperatures in a battery. The trouble is mechanical: gaps and cracks, not melting.' },
          { text: 'Lithium ions are too large for any solid material', why: 'In the right materials, the ions move well, in some sulfides even as fast as in a liquid. The weak spot is where two solids meet.' },
          { text: 'The cell only works far below freezing', why: 'Cold makes it worse, not better. Some solid cells even need to be warmed. The contact problem exists at every temperature.' },
        ],
        explain: 'Put a wet sponge on a table. The water fills every little dent in the wood, and the sponge touches the table everywhere. Now put a dry brick on the same table. It looks as if it lies flat, but under a magnifying glass it rests on a few tiny bumps. Between them there is air. In a battery, the ions can only cross where the materials truly touch. With a liquid, that is everywhere. With two solids, it is a few points. And now imagine that the table slowly rises and sinks a little, again and again, because the electrode swells and shrinks with every charge. The brick rocks, the few contact points wear away, and fine cracks appear. This is the daily life of a solid-state cell. Nothing melts, the ions are not too big, and cold does not help. The parts simply lose touch with each other.',
      },
      lines: [
        'And problem number four is the opponent. It does not stand still.',
        'The ordinary lithium-ion battery gets a little better and a little cheaper every year. Whole industries work on nothing else.',
        'According to their makers, some new cars with liquid cells already charge from ten to eighty percent in about ten minutes.',
        'And one industry expert says that solid-state cells cost today about what lithium-ion cells cost ten years ago.',
        'So the newcomer does not have to beat today\'s battery. It has to beat the battery of twenty thirty.',
      ],
    },
    {
      title: 'The trick: semi-solid',
      svg: s11,
      lines: [
        { text: 'Now the trick behind those cars from China. Their batteries are semi-solid.', de: [['semi-solid', 'halbfest']] },
        'They keep a small amount of liquid, around five to ten percent, mixed in as a kind of gel. Just enough to wet the contacts and to close the gaps.',
        'That eases the contact problem, and such cells can be built on existing production lines. A small car with this kind of battery has been delivered in China since last December.',
        'It promises more safety. But most of these cells still use a conventional anode, so the big jump in range is missing.',
        'Since this July, a Chinese standard has ended the confusion over names. Cells that contain some liquid are now officially called hybrid batteries.',
      ],
    },
    {
      title: 'The real thing',
      svg: s12,
      lines: [
        'And the real thing, with no liquid at all? Here is the state at the end of twenty twenty-six.',
        'A large Korean maker has announced mass production for the second half of twenty twenty-seven. It is its first public date, and it is untested.',
        'Toyota speaks of twenty twenty-seven or twenty twenty-eight, and has moved its date before. The two biggest Chinese makers plan small series in cars for twenty twenty-seven.',
        'So expect the first true solid-state cars in two or three years: in small numbers, and in expensive models.',
        'For ordinary cars in large numbers, hardly anyone expects them before twenty thirty. And dates like this have a history of moving.',
      ],
    },
    {
      title: 'Where it arrives first',
      svg: s13,
      quiz: {
        q: 'A car is advertised with a “semi-solid-state battery”. What does that usually mean?',
        options: [
          { text: 'It still contains some liquid electrolyte', correct: true, why: 'Semi-solid cells keep a few percent of liquid or gel to hold the contact between the parts. They are a step in between, not the all-solid cell.' },
          { text: 'Half of the cells in the pack are fully solid', why: 'The word describes each single cell, not the mix in the pack. Every cell contains mostly solid material and a little liquid.' },
          { text: 'It reaches half the range of a solid one', why: 'The word says nothing about range. Many semi-solid cells have about the same range as good ordinary cells.' },
          { text: 'It is a solid battery of half the size', why: 'Size has nothing to do with it. Semi refers to the electrolyte, which is partly solid and partly liquid.' },
        ],
        explain: 'Think of building a wall. One way is to stack dry stones on top of each other. That is elegant, but the stones must fit perfectly, or the wall wobbles. The other way is to use stones with a little mortar between them. The mortar fills the gaps, and suddenly ordinary stones are good enough. A semi-solid battery is the wall with mortar. Most of the electrolyte is solid, but a few percent of liquid or gel remain, and they fill the gaps between the parts. That is why these cells can already be built and sold. An all-solid cell is the dry stone wall: no mortar at all, and therefore much harder to build. So semi does not mean half the cells, half the range or half the size. It means: mostly solid, with a little liquid left to hold everything in contact.',
      },
      lines: [
        'Where will you meet this technology first? Probably not in a car.',
        'New technology almost always starts where price matters least, and where size and weight matter most.',
        'In watches, earphones and medical implants. In drones, where every gram counts. In robots.',
        'Then in sports cars and luxury models, whose buyers pay a lot for a hundred kilometres more.',
        'Only at the very end comes the family car. It was the same with flat screens, with LED lamps, and with lithium-ion itself, which began its career in video cameras.',
      ],
    },
    {
      title: 'Reading the headlines',
      svg: s14,
      lines: [
        'Until then, the headlines will keep coming. Four questions help you to read them.',
        'One: is it a coin cell in a laboratory, or a full-size cell for a car?',
        { text: 'Two: how many charge cycles did it survive, and under what conditions? A cell that only lives when it is squeezed and warmed is not a product.', de: [['charge cycle', 'Ladezyklus']] },
        'Three: is it semi-solid, or truly all solid? The headline rarely says.',
        { text: 'And four: is it a sample, a pilot line, or a running factory with a paying customer? Announced is not delivered.', de: [['pilot line', 'Pilotanlage']] },
      ],
    },
    {
      title: 'Should you wait?',
      svg: s15,
      lines: [
        'And what if you want to buy an electric car now? Should you wait for the solid-state battery?',
        'My clear answer is no. Whoever waits for the next battery waits forever, because there is always a next one.',
        { text: 'Today\'s batteries are better than their reputation. A warranty of eight years or a hundred and sixty thousand kilometres is common.', de: [['warranty', 'Garantie']] },
        'The first solid-state cars will be expensive. And they will be a first generation, with the teething troubles of every first generation.',
        'And for a battery in the cellar that stores solar power, weight does not matter at all. There, solid-state is simply the wrong tool.',
      ],
    },
    {
      title: 'The bigger picture',
      svg: s16,
      quiz: {
        q: 'A startup reports a battery breakthrough. Which question tells you most about how close it is to a real car?',
        options: [
          { text: 'Is it a full-size cell from a factory?', correct: true, why: 'The hard part is not the idea but making millions of large, identical cells. A full-size cell from a running line is real evidence.' },
          { text: 'How many kilometres of range are claimed?', why: 'A range figure is easy to calculate from a tiny laboratory cell. It says nothing about whether the cell can be built in large numbers.' },
          { text: 'How well known are the company’s investors?', why: 'Famous investors have backed battery companies that later missed their dates by many years. Money is not proof of a working factory.' },
          { text: 'Does the press release name a launch year?', why: 'Launch years in this field have slipped again and again. A date is an intention. A delivered cell is a fact.' },
        ],
        explain: 'Imagine a baker who shows you one perfect loaf of a completely new bread and says: next year, every supermarket in the country will sell it. One loaf proves that the recipe can work, once, in his own oven, with all his attention. It does not prove that a factory can bake a million loaves a day that all turn out the same. That step is where most new batteries fail. A coin-sized cell in a laboratory is the single loaf. So when you read about a breakthrough, do not look first at the promised range, the famous investors or the year in the press release. All three are cheap to state. Ask the baker’s question instead: is this a full-size cell, and does it come from a production line that runs every day? If the answer is yes, it is worth your attention.',
      },
      lines: [
        'Finally, the bigger picture. What if it works?',
        'Then cars get lighter and travel further, and electric flight over short distances becomes more realistic. That would be a real step.',
        'And what if it stays difficult? Then surprisingly little changes.',
        'Today\'s liquid battery is already good enough for most drivers, and it keeps improving. The switch to electric cars does not depend on a miracle.',
        'The solid-state battery is a bonus. It is not a requirement.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. A solid-state battery replaces the liquid in the cell with a solid, mainly to allow an anode of pure lithium.',
        'The promise is more energy per kilogram, faster charging, and less risk of fire.',
        'The obstacles are the contact between solids, the needles of lithium, and a very demanding factory.',
        'Semi-solid cells with a little liquid are on sale in China. Truly solid ones are announced for twenty twenty-seven, in small numbers.',
        'Tomorrow: thinking models. What happens when an AI reasons before it answers?',
      ],
    },
  ],
  takeaways: [
    'A solid-state battery replaces the flammable liquid electrolyte with a solid: a ceramic, a sulfide or a polymer.',
    'The real prize is an anode of pure lithium metal instead of graphite: roughly 400–500 Wh/kg as the aim, against 250–300 today.',
    'Three hard problems: solids lose contact as electrodes swell and shrink, lithium needles still creep through cracks, and production is very demanding.',
    'Ordinary lithium-ion keeps getting better and cheaper, so the new cell must beat the battery of 2030, not today’s.',
    'Semi-solid cells keep 5–10 % liquid and are already on sale in China. All-solid cells are announced for 2027–2028 in small numbers.',
    'Do not wait with buying an electric car. Judge headlines by cell size, cycle life, semi or all solid, and whether a factory is running.',
  ],
  sources: [
    'IEEE Spectrum, “Solid-State Batteries Could Face Production Hell”; MIT Technology Review (October 2026) on dendrites and the interface problem',
    'Industry roundups on production timelines (batterydesign.net, EE Power, Fraunhofer ISI): Samsung SDI from the second half of 2027, Toyota 2027–2028, QuantumScape on a pilot line after earlier 2024/2026 targets',
    'China: MG4 with a semi-solid battery delivered since December 2025 (about 5 % liquid); national standard from July 2026 naming cells with 5–10 % liquid “solid-liquid hybrid”; CATL and BYD aiming at small series in 2027 (China Daily, CarNewsChina, SCMP)',
    'Cost comparison with lithium-ion a decade ago: industry expert quoted in trade press; cost projections from a university review',
    'Energy density figures, fire statistics, the warranty figure, fast-charging claims and the history of lithium-ion: from general knowledge, not re-checked today',
    'The charts are sketches, not data',
  ],
};
