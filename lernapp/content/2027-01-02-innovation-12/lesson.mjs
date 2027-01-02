import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts', bc = '') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp ${bc}"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const chips = (items, y, l, c = '', d0 = 0.6, step = 1.2) => items.map(([t, x, w], i) => `<g ${L(l, 'pop', { d: d0 + i * step })}><rect x="${x}" y="${y}" width="${w}" height="34" rx="10" class="fp"/><text x="${x + w / 2}" y="${y + 22}" class="mid ts ${c}">${t}</text></g>`).join('');
const card = (x, y, h, bc, c, t1, t2, t3 = '') => `
  <rect x="${x}" y="${y}" width="170" height="${h}" rx="14" class="fp s${bc}"/>
  <text x="${x + 85}" y="${y + 30}" class="mid tm tb f${c}">${t1}</text>
  <text x="${x + 85}" y="${y + 56}" class="mid ts">${t2}</text>
  ${t3 ? `<text x="${x + 85}" y="${y + 76}" class="mid ts">${t3}</text>` : ''}`;
const q = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fb">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const rbox = (x, y, w, t, c = 'i', h = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="fp s${c}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="mid ts">${t}</text>`;
const who = (y, what, by, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="40" rx="10" class="fp"/><text x="40" y="${y + 25}" class="ts">${what}</text><text x="360" y="${y + 25}" class="end ts tb f${c}">${by}</text></g>`;
const bar = (y, label, w, c, val = '', x0 = 130) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;

const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a steel tank with liquid, a stirrer and cells
const tank = (x, y, w, h, c = 'a', n = 0, seed = 7) => {
  const r = mul(seed); let dots = '';
  for (let i = 0; i < n; i++) dots += `<circle cx="${(x + 12 + r() * (w - 24)).toFixed(1)}" cy="${(y + h * 0.36 + r() * (h * 0.56)).toFixed(1)}" r="${(2.5 + r() * 2).toFixed(1)}" class="fc"/>`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(18, w / 4)}" class="fp s${c}"/>
<rect x="${x + 4}" y="${y + h * 0.3}" width="${w - 8}" height="${h * 0.7 - 4}" rx="${Math.min(14, w / 5)}" class="f${c}" opacity="0.2"/>
<line x1="${x + w / 2}" y1="${y - 10}" x2="${x + w / 2}" y2="${y + h * 0.74}" class="sm s1"/>
<line x1="${x + w * 0.28}" y1="${y + h * 0.74}" x2="${x + w * 0.72}" y2="${y + h * 0.74}" class="sm s3"/>${dots}`;
};
const POS = { 1: [[0, 0]], 2: [[-8, 0], [8, 0]], 4: [[-8, -8], [8, -8], [-8, 8], [8, 8]], 8: [[-24, -8], [-8, -8], [8, -8], [24, -8], [-24, 8], [-8, 8], [8, 8], [24, 8]] };
const dots = (cx, cy, n) => POS[n].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="6" class="fc"/>`).join('');
const scaffold = (() => { const r = mul(11); let s = ''; for (let i = 0; i < 5; i++) { const y = 240 + i * 12; s += `<line x1="70" y1="${y}" x2="330" y2="${y}" class="sm s1"/>`; for (let k = 0; k < 9; k++) s += `<circle cx="${(80 + k * 28 + r() * 16).toFixed(1)}" cy="${y}" r="4.5" class="fc"/>`; } return s; })();

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>London · summer 2013</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <path d="M166 78a34 24 0 0 1 68 0z" class="fb"/><rect x="162" y="81" width="76" height="9" rx="4" class="fc"/><rect x="166" y="93" width="68" height="10" rx="5" class="fb"/>
  <text x="200" y="126" class="mid ts">the first burger grown from cells</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="168" class="mid tx tb fb">≈ €250,000</text>
  <text x="200" y="190" class="mid ts fm">for one burger (as reported)</text>
</g>
${who(206, 'its makers', 'in shops in 10–20 years', 'a', 2)}
${who(252, 'approvals today', 'close to a dozen', 'd', 3)}
${who(298, 'sold at scale', 'nowhere', 'c', 3, { d: 4.5 })}
<text x="200" y="362" class="mid ts tb fb" ${L(4, 'up')}>what happened?</text>`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what it is · and what it is not</text>
<g ${L(1, 'up')}>${card(24, 44, 92, 'm', 'm', 'plant-based', 'soy · peas · wheat', 'shaped like meat')}</g>
<g ${L(2, 'up')}>${card(206, 44, 92, 'd', 'd', 'cultivated', 'real animal cells', 'grown in a tank')}</g>
${who(158, 'the animal', 'gives only the first cells', 'a', 3)}
<text x="200" y="228" class="mid ts tb fb" ${L(3, 'up', { d: 4 })}>after that, it is no longer needed</text>
${chips([['cultivated', 40, 96], ['lab-grown', 146, 92], ['cell-based', 248, 96]], 262, 4, 'fm', 1.5, 1)}
<text x="200" y="326" class="mid ts" ${L(4, 'up', { d: 5 })}>three names · one thing</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>step 1: the cells</text>
${who(40, 'a small tissue sample', 'from a living animal', 'a', 1)}
<g ${L(2, 'up')}>
  ${dots(60, 126, 1)}${arrow(76, 126, 118, 126, 'm', { size: 7 })}${dots(140, 126, 2)}${arrow(162, 126, 206, 126, 'm', { size: 7 })}${dots(228, 126, 4)}${arrow(250, 126, 288, 126, 'm', { size: 7 })}${dots(326, 126, 8)}
  <text x="200" y="174" class="mid ts fm">doubling · again and again</text>
</g>
${who(194, 'normal cells', 'stop after a while', 'c', 3)}
${who(240, 'a cell line', 'keeps dividing', 'd', 4)}
<text x="200" y="314" class="mid ts tb fb" ${L(4, 'up', { d: 5 })}>the seed stock of the factory</text>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>step 2: the tank</text>
<g ${L(0, 'up', { d: 2 })}>${tank(44, 62, 110, 170, 'a', 26)}</g>
<g ${L(1, 'up')}>
  <text x="99" y="258" class="mid ts tb fa">a bioreactor</text>
  <text x="99" y="278" class="mid ts fm">body-warm · stirred</text>
</g>
<g ${L(2, 'up')}>
  <text x="283" y="70" class="mid ts fm">the broth (growth medium)</text>
  ${rbox(196, 82, 174, 'sugar', 'i', 32)}${rbox(196, 120, 174, 'amino acids', 'i', 32)}${rbox(196, 158, 174, 'salts · vitamins', 'i', 32)}
</g>
<g ${L(3, 'up')}>
  ${rbox(196, 204, 174, 'growth factors', 'b', 36)}
  <text x="283" y="262" class="mid ts fb">the signal: divide now</text>
</g>
<text x="200" y="324" class="mid ts tb" ${L(4, 'up')}>like brewing · but with animal cells</text>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>step 3: the structure</text>
<g ${L(0, 'up', { d: 2 })}>
  <ellipse cx="200" cy="74" rx="62" ry="22" class="fc" opacity="0.85"/>
  <text x="200" y="120" class="mid ts">out of the tank: a soft paste of cells</text>
</g>
${who(136, 'enough for', 'nuggets · mince · pâté', 'd', 1)}
${who(182, 'a steak needs', 'fibres · fat · fine vessels', 'c', 2)}
<g ${L(3, 'up')}>
  ${scaffold}
  <text x="200" y="318" class="mid ts tb fa">a scaffold: an edible frame</text>
</g>
<text x="200" y="352" class="mid ts tb fb" ${L(4, 'up')}>still mostly research</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why all this trouble?</text>
<text x="200" y="64" class="mid tm tb fb" ${L(0, 'up', { d: 2 })}>the promise is enormous</text>
${who(86, 'animals', 'a few cells · no slaughter', 'd', 1)}
${who(132, 'land', 'far less pasture and feed', 'd', 2)}
${who(178, 'hygiene', 'a closed tank · not a barn', 'd', 3)}
${who(224, 'climate', 'less clear than you think', 'b', 4)}`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>where is it allowed?</text>
${who(40, 'Singapore', 'first in the world · 2020', 'd', 0, { d: 2 })}
${who(86, 'USA', 'chicken · since 2023', 'd', 1)}
${who(132, 'Singapore, 2026', 'also beef and duck', 'd', 1, { d: 4 })}
${who(178, 'worldwide', '7 companies with a clearance', 'a', 2)}
${who(224, 'Britain', 'only as pet food', 'b', 3)}
${who(270, 'European Union', 'nothing approved', 'c', 4)}`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>approved is not available</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${rbox(24, 42, 100, 'application', 'a')}${rbox(150, 42, 100, 'safety check', 'a')}${rbox(276, 42, 100, 'the vote', 'a')}
  ${arrow(127, 62, 147, 62, 'm', { size: 7 })}${arrow(253, 62, 273, 62, 'm', { size: 7 })}
  <text x="200" y="100" class="mid ts fm">food authority</text><text x="326" y="100" class="mid ts fm">member states</text>
</g>
${who(114, 'first application', 'July 2024 · foie gras', 'm', 1)}
${who(158, 'first opinion', 'perhaps early 2027', 'b', 1, { d: 5 })}
${who(202, 'Italy', 'banned it in 2023', 'c', 2)}
<text x="200" y="272" class="mid tm tb fb" ${L(3, 'up')}>approved ≠ available</text>
<g ${L(4, 'up')}>
  <text x="200" y="314" class="mid tm tb fc">sold at commercial scale: nowhere</text>
  <text x="200" y="342" class="mid ts fm">a few restaurants · tastings · no supermarket</text>
</g>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>problem 1: the price</text>
<text x="200" y="52" class="mid ts fm" ${L(0, 'up', { d: 2 })}>production cost per kilogram · models</text>
<g ${L(1, 'up')}>${bar(70, 'tanks: 42,000 L', 189, 'c', '$31.5', 136)}</g>
<g ${L(2, 'up')}>${bar(98, '210,000 L', 131, 'c', '$21.9', 136)}${bar(126, '260,000 L', 84, 'b', '$14', 136)}</g>
<g ${L(3, 'up')}>${bar(166, 'to compete', 57, 'd', 'below $9–10', 136)}</g>
${who(206, 'a model for 2030', '$6.43 · optimistic', 'm', 4, { d: 4 })}
<text x="200" y="290" class="mid ts tb fb" ${L(4, 'up')}>calculations on paper · not invoices</text>
<text x="200" y="322" class="mid ts fm" ${L(4, 'up', { d: 2 })}>for plants that mostly do not exist</text>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why so expensive? the broth</text>
<g ${L(1, 'up')}>
  <text x="200" y="76" class="mid tx tb fb">55–95 %</text>
  <text x="200" y="100" class="mid ts fm">of the cost: the growth medium (early estimate)</text>
</g>
${who(118, 'growth factors', 'made like medicines', 'c', 2)}
${who(164, 'early years', 'serum from unborn calves', 'c', 3)}
${who(210, 'today', 'serum-free · much cheaper', 'd', 3, { d: 4.5 })}
${box(274, 'food prices need food-grade ingredients', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>problem 2: the size</text>
${who(40, 'yeast in a brewery', 'robust · fast', 'd', 1)}
${who(86, 'animal cells', 'fragile · slow', 'c', 2)}
${who(132, 'one single germ', 'the whole batch is lost', 'c', 3)}
<g ${L(4, 'up')}>
  ${tank(82, 298, 16, 22, 'a')}${tank(220, 200, 120, 120, 'b', 40, 5)}
  <text x="90" y="344" class="mid ts fa">research: 50 L +</text>
  <text x="280" y="344" class="mid ts fb">the models: 40,000 L +</text>
  <text x="156" y="262" class="mid tm tb fc">≈ 1,000 ×</text>
</g>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the climate question</text>
${who(40, 'no cow stomach', 'no methane', 'd', 0, { d: 1.5 })}
${who(86, 'heating · stirring · sterile', 'much energy', 'c', 1)}
<g ${L(2, 'up')}>${card(24, 140, 88, 'd', 'd', 'green power', 'below beef and pork', 'near chicken')}<text x="109" y="248" class="mid ts fm">a study, 2023</text></g>
<g ${L(3, 'up')}>${card(206, 140, 88, 'c', 'c', 'purified broth', '4–25 × worse', 'than beef')}<text x="291" y="248" class="mid ts fm">a study, California</text></g>
<text x="200" y="300" class="mid tm tb fb" ${L(4, 'up')}>it depends: energy and ingredients</text>
<text x="200" y="330" class="mid ts" ${L(4, 'up', { d: 4 })}>possible · but not automatic</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the money</text>
<text x="200" y="52" class="mid ts fm" ${L(0, 'up', { d: 2 })}>investment per year · million dollars</text>
<g ${L(1, 'up')}>${bar(68, '2021', 198, 'd', '989', 80)}${bar(94, '2022', 161, 'd', '807', 80)}</g>
<g ${L(2, 'up')}>${bar(120, '2023', 35, 'c', '177', 80)}${bar(146, '2024', 11, 'c', '55', 80)}${bar(172, '2025', 17, 'c', '83', 80)}</g>
${who(208, 'companies', '155 → 140 in a year', 'c', 3)}
${who(254, 'closed', 'Believer Meats · Meatable', 'c', 4)}
<text x="200" y="326" class="mid ts fm" ${L(4, 'up', { d: 4 })}>one left behind a newly built factory</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the politics</text>
${who(40, 'Florida, 2024', 'first US state to ban it', 'c', 0, { d: 2 })}
${who(86, 'by 2026', '7 states', 'c', 1)}
${who(132, 'Texas', 'banned until Sept 2027', 'm', 1, { d: 3 })}
${who(178, 'Italy', 'fines up to €60,000', 'c', 2)}
<text x="200" y="252" class="mid ts tb" ${L(3, 'up')}>banned: a product almost nobody can buy</text>
<g ${L(4, 'up')}>
  <text x="200" y="298" class="mid tm tb fb">farmers · tradition · “real food”</text>
  <text x="200" y="326" class="mid ts fm">less about a danger on the plate</text>
</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what the survivors do</text>
${who(40, 'beating cheap chicken', 'given up for now', 'c', 0, { d: 3 })}
${q(94, '1', 'luxury first: foie gras · quail · salmon', 1)}
${q(146, '2', 'only the fat: flavour for plant burgers', 2)}
${q(198, '3', 'hybrids: mostly plants + a few cells', 3)}
${q(250, '4', 'pet food: lighter rules', 4)}
<text x="200" y="332" class="mid ts tb fb" ${L(4, 'up', { d: 6 })}>start where small amounts are worth a lot</text>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the next five years · my assessment</text>
${who(40, 'cheap chicken from a tank', 'not soon', 'c', 1)}
${who(86, 'a share in mixed products', 'more likely', 'd', 2)}
${who(132, 'Europe: first opinion', 'perhaps 2027', 'b', 3)}
${box(196, 'watch for: real prices from real plants', 4, {}, 'ts tb fb', 'sb')}
<text x="200" y="272" class="mid ts fm" ${L(4, 'up', { d: 5 })}>until then, every forecast is paper</text>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'real animal cells · grown in a tank', 0)}
${box(84, 'approved in a few countries · at scale in none', 1)}
${box(134, 'the hurdles: the broth · huge tanks · energy', 2)}
${box(184, 'survivors start small: luxury · fat · hybrids', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Growing a company</text>
  <text x="200" y="306" class="mid tm tb">funding growth</text>
</g>`;

export default {
  id: '2027-01-02-innovation-12',
  date: '2027-01-02',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 12,
  title: 'Lab-grown meat: where cultivated meat really stands',
  hook: 'In 2013, the first burger grown from cells was fried in London. It was supposed to reach the supermarket within ten to twenty years. Today there are close to a dozen approvals worldwide, and nothing is sold at scale. Why real meat without an animal is so hard to make cheaply.',
  level: 2,
  poster: 3,
  voice: 'female',
  scenes: [
    {
      title: 'The first burger',
      svg: s1,
      lines: [
        'London, in the summer of twenty thirteen. In front of cameras, a cook fries a burger. It is the first one ever grown from cells, and not cut from an animal.',
        'It is reported to have cost about a quarter of a million euros. For one burger.',
        'Its makers were confident. In ten to twenty years, they said, this could lie in the supermarket.',
        'More than thirteen years later, close to a dozen approvals have been granted around the world. And nowhere is such meat sold at commercial scale.',
        'So what happened? Today: how meat without an animal is made, why it is so hard, and where it really stands.',
      ],
    },
    {
      title: 'What it is',
      svg: s2,
      lines: [
        'First, what it is. And what it is not.',
        'It is not a plant burger. Those are made from soy, peas or wheat, shaped and flavoured to resemble meat.',
        { text: 'Cultivated meat is real animal tissue. Muscle and fat cells from a cow, a chicken or a fish. Only, they did not grow inside the animal, but in a tank.', de: [['cultivated meat', 'Kulturfleisch (Laborfleisch)']] },
        'The animal only gives the starting cells. After that, it is no longer needed. That is the whole idea.',
        'You will hear several names: cultivated meat, lab-grown meat, cell-based meat. They all mean the same thing.',
      ],
    },
    {
      title: 'The cells',
      svg: s3,
      lines: [
        'How is it made? There are three steps. Step one: the cells.',
        'You take a small tissue sample from a living animal. In it, you look for cells that can still divide and turn into muscle or fat.',
        'One cell becomes two, two become four, four become eight. After a few weeks of doubling, a tiny sample could in theory become tonnes.',
        'In practice, normal cells get tired. After a number of divisions, they stop.',
        { text: 'So most companies work with a cell line: cells that were selected or changed so that they keep dividing. It is the seed stock of the factory.', de: [['cell line', 'Zelllinie']] },
      ],
    },
    {
      title: 'The tank',
      svg: s4,
      lines: [
        { text: 'Step two: the tank. The cells go into a steel vessel called a bioreactor. It looks much like a tank in a brewery.', de: [['bioreactor', 'Bioreaktor']] },
        'Inside, it is as warm as a body. A stirrer keeps everything moving, and oxygen is bubbled in.',
        { text: 'The cells swim in a nutrient broth, the growth medium. It contains sugar, amino acids, salts and vitamins. That is what blood would deliver in an animal.', de: [['growth medium', 'Nährmedium']] },
        { text: 'And it contains growth factors. These are signal proteins that tell a cell: divide now. Without them, nothing happens.', de: [['growth factor', 'Wachstumsfaktor']] },
        'So the principle is like brewing beer. Only with animal cells instead of yeast. Remember this comparison. It will become a problem.',
      ],
    },
    {
      title: 'The structure',
      svg: s5,
      lines: [
        'Step three: the structure. What comes out of the tank is a soft paste of cells.',
        'For a nugget, a sausage or minced meat, that is enough. You press it into shape, often mixed with plant protein.',
        'A steak is a different matter. It has long muscle fibres, streaks of fat, and fine vessels that feed every cell.',
        { text: 'To copy that, cells have to grow on a scaffold, an edible frame that gives them direction. And thick pieces need a way to feed the cells in the middle.', de: [['scaffold', 'Gerüst']] },
        'This is still mostly research. It is why nearly all products so far are mince, nuggets or pâté, and not a steak.',
      ],
    },
    {
      title: 'The promise',
      svg: s6,
      lines: [
        'Why go to all this trouble? Because the promise is enormous.',
        'No slaughter. A few cells, taken once, instead of billions of animals every year.',
        'Far less land. Today, a large part of the world’s farmland is used for pasture and animal feed.',
        'A closed, clean tank instead of a crowded barn. That could mean fewer antibiotics, and fewer germs that jump from animals to people.',
        'And, many hope, less damage to the climate. Keep that one in mind. The answer is less clear than you might think.',
      ],
    },
    {
      title: 'Where it is allowed',
      svg: s7,
      quiz: {
        q: 'What exactly is cultivated meat?',
        options: [
          { text: 'Animal cells grown in a tank', correct: true, why: 'A few cells are taken from an animal and multiplied in a bioreactor with a nutrient broth. The result is real muscle and fat tissue.' },
          { text: 'Plant protein shaped and flavoured like meat', why: 'That describes a plant burger made from soy, peas or wheat. Cultivated meat consists of real animal cells.' },
          { text: 'Meat from animals raised in a clean laboratory', why: 'No animal is raised at all. The animal only gives the first cells; the tissue then grows outside the body.' },
          { text: 'Protein built chemically and printed into shape', why: 'Nothing is built chemically. Living cells divide and grow by themselves, as they would in a body; the tank only feeds them.' },
        ],
        explain: 'Think of baking bread with sourdough. You do not build the dough from chemicals, and you do not need a whole field in your kitchen. You take a small spoon of living starter, give it flour, water and warmth, and it multiplies by itself. Cultivated meat works in the same spirit, but with animal cells. A small tissue sample is taken from a cow, a chicken or a fish. From it come cells that can keep dividing. They go into a steel tank, the bioreactor, which is kept at body temperature. There they swim in a nutrient broth with sugar, amino acids, salts, vitamins and growth factors, and they divide again and again. What you harvest is real animal tissue: muscle and fat cells. That is the difference to a plant burger, which is made from soy, peas or wheat and only resembles meat. No animal is raised in a laboratory, because after the first sample the animal is no longer needed. And nothing is built chemically or printed from a powder: the cells grow on their own. The hard part comes afterwards, when the soft paste should become something with the structure of a steak.',
      },
      lines: [
        'Where is it allowed? The first country was Singapore, in twenty twenty. A restaurant there served cultivated chicken.',
        'The United States followed in twenty twenty-three, also with chicken. In twenty twenty-six, Singapore cleared beef and duck as well.',
        'In total, seven companies hold a clearance somewhere in the world, according to an industry organisation.',
        'In Britain, one product is approved so far, and only as pet food.',
        'And in the European Union? Nothing yet. Not one product is approved for sale.',
      ],
    },
    {
      title: 'Not available',
      svg: s8,
      lines: [
        { text: 'In the EU, cultivated meat counts as a novel food. That means: a safety check by the European food authority, and then a vote of the member states.', de: [['novel food', 'neuartiges Lebensmittel'], ['approval', 'Zulassung']] },
        'The first application was filed in July twenty twenty-four, for a cultivated foie gras. A first opinion of the authority is expected perhaps in early twenty twenty-seven.',
        'Italy did not wait. It banned production and sale in twenty twenty-three.',
        'But here is the point that headlines miss. Approved does not mean available.',
        'A trade analysis at the end of twenty twenty-six found: nowhere is cultivated meat sold at commercial scale. There are a few restaurants and tastings. No supermarkets.',
      ],
    },
    {
      title: 'The price',
      svg: s9,
      lines: [
        'Why not? Problem number one is the price.',
        'Researchers have calculated what a kilogram would cost to produce in a large plant. With tanks of forty-two thousand litres: about thirty-one dollars.',
        'With much larger tanks, the figure falls to twenty-two, and in one design to fourteen dollars.',
        'To compete with ordinary meat, the production cost would have to drop below nine or ten dollars per kilogram.',
        'And note: these are calculations on paper, for plants that mostly do not exist. One optimistic model gets to six dollars, for an imagined factory in twenty thirty.',
      ],
    },
    {
      title: 'The broth',
      svg: s10,
      lines: [
        'Where does the cost come from? Above all from the broth.',
        'According to an early estimate, the growth medium makes up between fifty-five and ninety-five percent of the production cost.',
        'The most expensive part are the growth factors. They were developed for medical research, and are made and purified like medicines.',
        { text: 'In the early years, there was another problem: serum from the blood of unborn calves. Today, serum-free recipes exist, and their price has fallen a lot.', de: [['serum-free', 'serumfrei']] },
        'But the core task remains. Food at food prices needs ingredients at food prices. Not at pharmacy prices.',
      ],
    },
    {
      title: 'The size',
      svg: s11,
      quiz: {
        q: 'What makes cultivated meat so expensive to produce today?',
        options: [
          { text: 'Above all the nutrient broth', correct: true, why: 'The growth medium makes up most of the cost, according to an early estimate 55 to 95 %. Its growth factors are made and purified like medicines.' },
          { text: 'The tissue samples taken from the animals', why: 'A sample is tiny and is taken once. After that, the cells multiply by themselves; the animal is hardly a cost factor.' },
          { text: 'The fees for the approval procedures', why: 'Approvals take time and money, but they are paid once. The broth is needed again for every single kilogram.' },
          { text: 'Cooling and transport of the finished meat', why: 'That costs about the same as for ordinary meat. The difference arises earlier, inside the tank.' },
        ],
        explain: 'Imagine a bakery that had to buy its flour in a pharmacy, in small sterile bottles. The oven could be as modern as you like, and the bakers as quick as you like. The bread would still be far too expensive, because the main ingredient is priced like a medicine. This is the situation of cultivated meat. The cells need a nutrient broth, the growth medium, with sugar, amino acids, salts and vitamins. And they need growth factors, signal proteins that tell the cells to divide. These substances were developed for medical research, where a few grams are enough and purity is everything. According to an early estimate, the broth makes up between 55 and 95 % of the production cost. The tissue sample from the animal is not the problem: it is taken once, and then the cells multiply by themselves. Approval fees are paid once, not per kilogram. And cooling and transport cost about as much as for ordinary meat. Prices for the broth have already fallen a lot, and recipes without calf serum exist. But the task stays the same: food at food prices needs ingredients at food prices.',
      },
      lines: [
        'Problem number two is size. And here, the brewery comparison breaks down.',
        'Yeast is robust. It has a tough cell wall, grows fast, and makes alcohol that kills its rivals.',
        'Animal cells are fragile. They have no wall, so hard stirring tears them apart. They grow slowly. And they expect the protection of an immune system.',
        { text: 'In a warm, sugary broth, one single germ can overgrow everything. Then the whole batch is lost. So the tank must be kept sterile, like in a drug factory.', de: [['contamination', 'Verunreinigung (Kontamination)']] },
        'Published research reports runs beyond fifty litres, and companies speak of a few thousand. The cost models assume forty thousand litres and more. That gap is the real challenge.',
      ],
    },
    {
      title: 'The climate',
      svg: s12,
      lines: [
        'Now the climate. A tank has no stomach, so it produces no methane. That is the good part.',
        'But the tank has to be heated, stirred, cooled and kept sterile, and the broth has to be produced. All of that needs a lot of energy.',
        { text: 'One study calculated: with renewable electricity, the carbon footprint would be lower than that of beef and pork, and close to that of chicken.', de: [['carbon footprint', 'CO2-Fußabdruck']] },
        'Another study, from California, looked at today’s methods with highly purified broth. Result: between four and twenty-five times worse than beef.',
        'So the honest answer is: it depends. On the energy, and on the ingredients. Better for the climate is possible, but not automatic.',
      ],
    },
    {
      title: 'The money',
      svg: s13,
      lines: [
        'All of this takes money and patience. And the money has run away.',
        'In twenty twenty-one, investors put nearly a billion dollars into the field. In twenty twenty-two, it was still about eight hundred million.',
        'Then came the crash. In twenty twenty-four, only about fifty-five million. In twenty twenty-five, about eighty million.',
        'The number of companies fell from a hundred and fifty-five to a hundred and forty within a year.',
        'Well-known names are gone. One of them, already approved in the United States, closed and left behind a newly built factory.',
      ],
    },
    {
      title: 'The politics',
      svg: s14,
      lines: [
        'And then there is politics. In twenty twenty-four, Florida became the first American state to ban the sale of cultivated meat.',
        'By twenty twenty-six, there were seven such states. Texas passed a ban for two years. A federal court confirmed that Florida may do this.',
        'In Italy, breaking the ban can cost up to sixty thousand euros.',
        'Think about it. A product that almost nobody can buy is being banned.',
        'That suggests the fight is less about a danger on the plate, and more about farmers, tradition, and the question of what real food is.',
      ],
    },
    {
      title: 'The survivors',
      svg: s15,
      quiz: {
        q: 'Is cultivated meat better for the climate than beef?',
        options: [
          { text: 'It depends on the energy and the ingredients', correct: true, why: 'With green power, one study sees it below beef and pork. With highly purified broth, another study sees it 4 to 25 times worse than beef.' },
          { text: 'Yes, always: without animals there are no emissions', why: 'The tank makes no methane, but heating, stirring, sterility and the broth need much energy. That causes emissions too.' },
          { text: 'No, it is always worse than beef', why: 'Only under unfavourable assumptions. With renewable electricity and simpler ingredients, studies see a clear advantage over beef.' },
          { text: 'Nobody has calculated this yet', why: 'There are several studies. They come to different results because they assume different energy sources and ingredients.' },
        ],
        explain: 'Think of an electric car. Is it cleaner than a petrol car? The car itself has no exhaust pipe, but that is only half of the answer. If its electricity comes from coal, much of the advantage is gone. If it comes from wind and sun, the advantage is large. The answer lies in the socket, not in the car. Cultivated meat is similar. The tank has no stomach and produces no methane, which is the big climate problem of cattle. But the tank must be heated, stirred, cooled and kept sterile, and the nutrient broth must be produced. All of this needs a lot of energy. One study calculated that with renewable electricity, the carbon footprint would be lower than that of beef and pork, and close to that of chicken. Another study, from California, assumed today’s methods with highly purified, medicine-like broth, and came to a footprint 4 to 25 times worse than beef. So it is not true that it is always better, and not true that it is always worse. And it has been calculated, several times. The results differ because the assumptions differ. Whenever you read a climate claim about this meat, ask two questions: which energy, and which ingredients?',
      },
      lines: [
        'What do the companies that survive do? They stop trying to beat cheap chicken. Four strategies.',
        'One: luxury first. Foie gras, quail, salmon for sushi. Where a kilogram is expensive anyway, a high cost hurts less.',
        'Two: only the fat. Fat carries the flavour. A little cultivated fat could make a plant burger taste much more like meat.',
        { text: 'Three: hybrid products. Mostly plants, plus a small share of animal cells.', de: [['hybrid product', 'Hybridprodukt (Mischprodukt)']] },
        'And four: pet food. The rules are lighter, and dogs do not ask for the structure of a steak. The pattern is always the same: start where small amounts are worth a lot.',
      ],
    },
    {
      title: 'What to expect',
      svg: s16,
      lines: [
        'What should you expect? For the next five years, here is my assessment.',
        'A cheap chicken breast from the tank in your supermarket: not soon. Nothing in the numbers points to that.',
        'More likely, cultivated cells arrive as an ingredient. A few percent in a mixed product, at a higher price, at first in restaurants.',
        'In Europe, the next real signal is the first opinion of the food authority, and then the vote of the countries.',
        'And one thing to watch everywhere: real prices from real plants. Until those exist, every forecast is a calculation on paper. The optimistic ones, and the gloomy ones.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Cultivated meat is real animal cells, grown in a tank with a nutrient broth.',
        'It is approved in a few countries, but sold at scale in none. In the EU, nothing is approved yet.',
        'The two big problems are the expensive broth, and fragile cells in very large tanks. The climate benefit depends on energy and ingredients.',
        'The money has shrunk, and the survivors start small: luxury, fat, hybrids, pet food.',
        'Tomorrow, in Growing a company: funding growth. Your own profit, a bank loan, or investors.',
      ],
    },
  ],
  takeaways: [
    'Cultivated meat is real animal tissue: a few cells from an animal are multiplied in a steel tank (bioreactor) with a nutrient broth. It is not a plant-based substitute.',
    'Three steps: cells that keep dividing (a cell line), growth in the tank, and structure. Paste for nuggets and mince is feasible; a real steak with fibres and fat is still mostly research.',
    'Approved in a few countries (Singapore since 2020, USA since 2023), in Britain only as pet food, in the EU not at all so far. Nowhere is it sold at commercial scale.',
    'Problem 1 is the price: models give about 14 to 31 dollars per kilogram in very large plants, against a target below 9 to 10. The nutrient broth makes up most of the cost.',
    'Problem 2 is size: animal cells are fragile, slow and easily overgrown by germs. The climate balance depends on the energy source and on how purified the ingredients must be.',
    'Investment fell from almost a billion dollars (2021) to well under 100 million a year. The remaining companies start with luxury products, fat, hybrid products and pet food.',
  ],
  sources: [
    'Good Food Institute, State of the Industry report 2026 and “Where cultivated meat can be sold”: seven companies with a clearance, number of companies down from 155 to 140; trade press (FoodNavigator, vegconomist, Just Food) on approvals, Singapore’s clearances for beef and duck in 2026, and the finding that no product is sold at commercial scale (checked today via search summaries)',
    'EU and Britain: first EU application in July 2024 (foie gras), first opinion of the food authority EFSA possible in early 2027, then a vote of the member states; pet food approval in Britain in 2024; Italy’s ban of 2023 with fines of 10,000 to 60,000 euros (search summaries of trade press and law commentary)',
    'Cost models: a University of California, Davis thesis with 31.5, 21.9 and 14 dollars per kilogram for different tank sizes and a target below 9 dollars; an industry-funded study with 6.43 dollars for a hypothetical plant in 2030; a 2026 preprint with a 55 to 95 % share of the growth medium, which its authors call preliminary (search summaries; mostly not peer-reviewed)',
    'Climate: a 2023 study in the International Journal of Life Cycle Assessment (with renewable energy below beef and pork, near chicken) and a University of California, Davis study (4 to 25 times the footprint of beef with highly purified media) (search summaries)',
    'Money and politics: AgFunder figures of 989, 807, 177, 55 and 82.6 million dollars for 2021 to 2025 (another organisation counts somewhat differently); closures of Believer Meats and Meatable; bans in seven US states, Texas until September 2027, and the appeals court ruling on Florida in 2026 (search summaries)',
    'A 2025 research review on cell sources, scaffolds, serum-free media and runs beyond 50 litres (search summaries)',
    'From memory, not re-checked today: the 2013 burger, its reported cost and the forecast of its makers; the first approvals in Singapore (2020) and the USA (2023); the basics of cell biology and of yeast; the share of farmland used for animals; the tank sizes companies report; quail and salmon as products; hybrid products and cultivated fat as strategies',
    'The outlook for the next five years is my own assessment, not a study result. The sourdough, the bakery with flour from the pharmacy and the electric car are invented illustrations. The bars for tank sizes and the drawing of the two tanks are not to scale.',
  ],
};
