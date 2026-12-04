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
const wave = (x, y, w, c) => { let d = `M${x} ${y}`; for (let i = 0; i < w / 12; i++) d += ` q3 ${i % 2 ? 7 : -7} 6 0 t6 0`; return `<path d="${d}" class="fn s${c} s3"/>`; };
const bubble = (cx, cy, r = 22, c = 'b') => `<circle cx="${cx}" cy="${cy}" r="${r}" class="fn s${c} s3"/><circle cx="${cx}" cy="${cy}" r="${r - 6}" class="fn s${c} s1"/>${wave(cx - r + 10, cy, 2 * r - 20, 'a')}`;
const stat = (y, t, s, c, l, o = {}) => `<g ${L(l, 'up', o)}><text x="24" y="${y}" class="ts">${t}</text><rect x="236" y="${y - 18}" width="140" height="28" rx="9" class="fp s${c}"/><text x="306" y="${y}" class="mid ts tb f${c}">${s}</text></g>`;

// ---------- 1: More than a vaccine ----------
const s1 = `
<g ${L(0, 'up')}>
  ${wave(110, 70, 180, 'a')}
  <text x="200" y="106" class="mid ts fm">known from one thing: the COVID vaccines</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="152" class="mid tm tb fb">any protein, for a short time, on order</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="178" width="352" height="66" rx="14" class="fp sd"/>
  <text x="200" y="206" class="mid ts tb fd">2026: a personal cancer vaccine</text><text x="200" y="228" class="mid ts">passes its first large trial</text>
</g>
${chips([['how it works', 24, 110], ['what is real', 142, 106], ['the hard limits', 256, 120]], 272, 3)}`;

// ---------- 2: DNA, mRNA, protein ----------
const s2 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>a cell, pictured as a restaurant</text>
<g ${L(1, 'up')}>
  <rect x="24" y="52" width="112" height="120" rx="14" class="fp sm"/>
  <rect x="56" y="72" width="48" height="56" rx="5" class="fk si"/><path d="M64 88 H96 M64 100 H96 M64 112 H88" class="fn sm s1"/>
  <text x="80" y="150" class="mid ts tb">DNA</text><text x="80" y="194" class="mid ts fm">the cookbook</text><text x="80" y="212" class="mid ts fm">stays in the office</text>
</g>
<g ${L(2, 'up')}>
  ${arrow(142, 110, 176, 110, 'a', { size: 7 })}
  <rect x="182" y="90" width="38" height="44" rx="4" class="fk sa"/><path d="M190 104 H212 M190 114 H212" class="fn sa s1"/>
  <text x="201" y="150" class="mid ts tb fa">mRNA</text><text x="201" y="194" class="mid ts fa">a copy of</text><text x="201" y="212" class="mid ts fa">one recipe</text>
</g>
<g ${L(3, 'up')}>
  ${arrow(226, 110, 258, 110, 'a', { size: 7 })}
  <rect x="264" y="52" width="112" height="120" rx="14" class="fp sd"/>
  <circle cx="320" cy="102" r="20" class="fd"/>
  <text x="320" y="150" class="mid ts tb fd">protein</text><text x="320" y="194" class="mid ts fm">the dish:</text><text x="320" y="212" class="mid ts fm">does the work</text>
</g>
${box(250, 'after hours or days, the copy is torn up', 4)}`;

// ---------- 3: The idea ----------
const s3 = `
<g ${L(0, 'up')}>
  <text x="24" y="44" class="ts fm">a protein medicine today</text>
</g>
${chips([['steel tanks', 24, 104], ['purifying', 140, 96], ['injection', 248, 128]], 54, 0, '', 2)}
<g ${L(1, 'up')}>
  <text x="24" y="130" class="ts fb tb">mRNA medicine</text>
  <rect x="24" y="140" width="352" height="56" rx="14" class="fp sb"/>
  <text x="200" y="164" class="mid ts">hand over the recipe</text><text x="200" y="184" class="mid ts tb">your own cells do the cooking</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="236" class="mid ts">a different medicine = a different text</text>
  <text x="200" y="258" class="mid ts fm">the production line stays the same</text>
</g>
<text x="200" y="312" class="mid tl tb fb" ${L(3, 'up')}>the drug is information</text>`;

// ---------- 4: Two problems ----------
const s4 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>simple idea, thirty years of work</text>
<g ${L(1, 'up')}>
  <rect x="24" y="48" width="352" height="46" rx="12" class="fp sc"/><text x="48" y="77" class="mid tm tb fc">1</text><text x="72" y="76" class="ts">the body takes it for a virus: alarm</text>
</g>
<g ${L(2, 'up')}>
  ${arrow(200, 98, 200, 112, 'd', { size: 6 })}
  <rect x="24" y="116" width="352" height="46" rx="12" class="fp sd"/><text x="200" y="144" class="mid ts fd tb">2005: one altered building block</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="184" width="352" height="46" rx="12" class="fp sc"/><text x="48" y="213" class="mid tm tb fc">2</text><text x="72" y="212" class="ts">fragile, and cannot enter a cell</text>
  ${arrow(200, 234, 200, 248, 'd', { size: 6 })}
  ${bubble(110, 290, 26, 'b')}
  <text x="150" y="284" class="ts fb tb">a tiny bubble of fat</text><text x="150" y="304" class="ts fm">a lipid nanoparticle</text>
</g>
<text x="200" y="352" class="mid ts fd" ${L(4, 'up')}>protects the recipe, slips in, releases it</text>`;

// ---------- 5: Why vaccines came first ----------
const dem = (y, t, a, b, l, o = {}) => `<g ${L(l, 'up', o)}><text x="24" y="${y}" class="ts fm">${t}</text><text x="210" y="${y}" class="mid ts fd tb">${a}</text><text x="322" y="${y}" class="mid ts fc tb">${b}</text><path d="M24 ${y + 12} H376" class="fn sm s1"/></g>`;
const s5 = `
<g ${L(0, 'up')}>
  <text x="200" y="36" class="mid ts fm">vaccines: the easiest case</text>
  <text x="210" y="70" class="mid ts tb">a vaccine</text><text x="322" y="70" class="mid ts tb">other uses</text>
  <path d="M24 82 H376" class="fn sm s1"/>
</g>
${dem(110, 'how much protein', 'a little', 'a lot', 1)}
${dem(150, 'for how long', 'briefly', 'much longer', 1, { d: 3 })}
${dem(190, 'where', 'a muscle', 'one organ', 1, { d: 6 })}
${dem(230, 'the alarm', 'welcome', 'unwanted', 2)}
<text x="200" y="296" class="mid tm tb fb" ${L(3, 'up')}>every other use asks for more</text>`;

// ---------- 6: Cancer vaccines ----------
const s6 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>use 2: a cancer vaccine for one patient</text>
${row(44, '1', 'every tumour has its own marks', 'mutations, like a wrong uniform', 1)}
${row(112, '2', 'read out, pick up to 34', 'in the lab, after surgery', 2)}
${row(180, '3', 'one mRNA, made within weeks', 'the recipes of all the marks', 3)}
${row(248, '4', 'the immune system hunts', 'the cells the surgeon could not see', 4, {}, 'd')}`;

// ---------- 7: The 2026 result ----------
const s7 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>2026: more than 1,100 patients, after surgery</text>
<g ${L(1, 'up')}>
  <text x="24" y="66" class="ts">risk of relapse or death, standard therapy</text><rect x="24" y="74" width="330" height="16" rx="5" class="fm"/>
  <text x="24" y="116" class="ts fd tb">with the personal vaccine added</text><rect x="24" y="124" width="191" height="16" rx="5" class="fd"/>
  <text x="226" y="138" class="tm tb fd">42% lower</text>
</g>
${chips([['on top, not instead', 24, 142], ['about 2 years so far', 174, 202]], 164, 2, 'fc')}
<g ${L(3, 'up')}>
  <text x="200" y="232" class="mid ts fc">one type of cancer</text>
  <text x="200" y="254" class="mid ts fm">pancreatic cancer: so far 16 patients only</text>
</g>
${box(280, 'the first large proof that the idea works', 4, {}, 'ts tb fd', 'sd')}`;

// ---------- 8: The missing protein ----------
const s8 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>use 3: replacing a missing protein</text>
<g ${L(0, 'up', { d: 3 })}>
  <rect x="60" y="50" width="280" height="50" rx="14" class="fp"/><text x="200" y="72" class="mid ts">an inherited disease:</text><text x="200" y="90" class="mid ts tb">one enzyme cannot be made</text>
</g>
<text x="200" y="132" class="mid ts fc" ${L(1, 'up')}>here the weak points show</text>
<g ${L(2, 'up')}>
  <path d="M30 180 H370" class="fn sm"/>
  ${Array.from({ length: 9 }, (_, i) => `<circle cx="${44 + i * 39}" cy="180" r="7" class="fb"/>`).join('')}
  <text x="200" y="210" class="mid ts">an infusion every two to three weeks</text>
  <text x="200" y="234" class="mid tm tb fc">for life</text>
</g>
<g ${L(3, 'up')}>
  ${bubble(70, 300, 18)}${bubble(120, 300, 18)}${bubble(170, 300, 18)}
  ${arrow(200, 300, 236, 300, 'm')}
  <text x="250" y="296" class="ts">most end up in</text><text x="250" y="316" class="ts tb fb">one organ</text>
</g>`;

// ---------- 9: The liver problem ----------
const ldots = [[150, 120], [176, 108], [204, 114], [232, 110], [168, 136], [196, 140], [224, 134], [250, 126], [184, 124], [214, 124]];
const s9 = `
<g ${L(0, 'up')}>
  <path d="M120 126 C120 86 200 82 270 96 C296 102 288 136 250 150 C210 164 150 166 130 150 C122 144 120 136 120 126 Z" class="fp sb s3"/>
  ${ldots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" class="fb"/>`).join('')}
  <text x="200" y="60" class="mid tm tb fb">the liver</text>
  <text x="200" y="190" class="mid ts fm">it filters the blood and swallows the bubbles</text>
</g>
<text x="200" y="222" class="mid ts fd tb" ${L(1, 'up')}>disease in the liver: perfect</text>
<g ${L(2, 'up')}>
  ${[['muscle', 40], ['lung', 152], ['brain', 264]].map(([t, x]) => `<rect x="${x}" y="240" width="96" height="36" rx="10" class="fp sc"/><text x="${x + 48}" y="263" class="mid ts fc">${t}</text>`).join('')}
  <text x="200" y="304" class="mid ts fc tb">a wall: the central problem of the field</text>
</g>
<text x="200" y="344" class="mid ts fm" ${L(3, 'up')}>new fats, address labels: only starting in patients</text>`;

// ---------- 10: Gene editing ----------
const s10 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>use 4: gene editing</text>
<g ${L(1, 'up')}>
  ${bubble(60, 86, 22)}${arrow(90, 86, 124, 86, 'm')}
  <rect x="130" y="66" width="110" height="40" rx="12" class="fp sa"/><text x="185" y="91" class="mid ts">the repair tool</text>
</g>
<g ${L(2, 'up')}>
  ${arrow(246, 86, 276, 86, 'm')}
  <text x="330" y="80" class="mid tm tb">A T <tspan class="fd">G</tspan> C</text><text x="330" y="100" class="mid ts fd">DNA corrected</text>
  <text x="200" y="144" class="mid ts">the tool vanishes after days</text>
  <text x="200" y="168" class="mid tm tb fd">the correction stays</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="194" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="222" class="mid ts tb fb">2025: one baby, one deadly enzyme defect</text>
  <text x="200" y="246" class="mid ts">a tool designed for this child, in about six months</text>
</g>
<text x="200" y="310" class="mid ts fm" ${L(4, 'up')}>one patient, and the liver again. But it is possible</text>`;

// ---------- 11: Immune cells reprogrammed in the body ----------
const s11 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>use 5: immune cells, rebuilt in the body</text>
<g ${L(0, 'up', { d: 3 })}>
  <rect x="24" y="48" width="352" height="64" rx="14" class="fp"/>
  <text x="40" y="74" class="ts fm">today</text><text x="40" y="96" class="ts">cells out, rebuilt in a lab, put back</text>
</g>
${chips([['weeks', 40, 84], ['hundreds of thousands of dollars', 134, 242]], 124, 1, 'fc')}
<g ${L(2, 'up')}>
  <rect x="24" y="180" width="352" height="64" rx="14" class="fp sd"/>
  <text x="40" y="206" class="ts fd tb">the new idea</text><text x="40" y="228" class="ts">bubbles with an address bring the recipe to them</text>
</g>
<g ${L(3, 'up')}>
  ${Array.from({ length: 5 }, (_, i) => `<circle cx="${140 + i * 30}" cy="284" r="10" class="fb"/>`).join('')}
  <text x="200" y="322" class="mid ts">2025: five patients, good early signs</text>
  <text x="200" y="346" class="mid ts fc tb">a beginning, not a proof</text>
</g>`;

// ---------- 12: A scoreboard ----------
const s12 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>where each use stands</text>
${stat(74, 'vaccines against infections', 'approved', 'd', 1)}
${stat(114, 'personal cancer vaccines', 'large trial passed', 'd', 1, { d: 4 })}
${stat(154, 'gene repair in the liver', 'first patients', 'b', 2)}
${stat(194, 'immune cells in the body', 'first patients', 'b', 2, { d: 3 })}
${stat(234, 'replacing a missing protein', 'in trials', 'b', 2, { d: 5 })}
${stat(274, 'beyond liver and muscle', 'mostly the lab', 'c', 3)}`;

// ---------- 13: Is it safe? ----------
const s13 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>is it safe?</text>
<text x="200" y="62" class="mid ts fd" ${L(0, 'up', { d: 2.5 })}>vaccines: billions of doses, a huge amount of data</text>
<g ${L(1, 'up')}>
  <rect x="24" y="82" width="352" height="64" rx="14" class="fp sc"/>
  <text x="200" y="108" class="mid ts tb fc">rare: inflammation of the heart muscle</text><text x="200" y="130" class="mid ts">mostly young men, mostly mild</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="158" width="352" height="64" rx="14" class="fp sd"/>
  <text x="200" y="184" class="mid ts tb fd">it does not change your DNA</text><text x="200" y="206" class="mid ts">the copy never enters the office, and is torn up</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="262" class="mid ts">high doses, again and again: a different thing</text>
  <text x="200" y="288" class="mid ts fb tb">safety must be shown afresh for each use</text>
</g>`;

// ---------- 14: The limits, and politics ----------
const s14 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the limits, in one place</text>
${chips([['short effect', 24, 108], ['mostly the liver', 140, 124], ['alarm returns', 272, 104]], 48, 0, 'fc', 2)}
${chips([['one drug per person: slow and expensive', 40, 320]], 92, 1, 'fc')}
<g ${L(2, 'up')}>
  <rect x="24" y="150" width="352" height="74" rx="14" class="fp"/>
  <text x="200" y="178" class="mid ts fm">politics, 2025: the US government stops</text>
  <text x="200" y="204" class="mid tm tb fc">about $500 million</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="262" class="mid ts">research goes on elsewhere</text>
  <text x="200" y="290" class="mid ts fb tb">the pace depends on trust and money too</text>
</g>`;

// ---------- 15: Three questions ----------
const s15 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>for the next mRNA headline</text>
${row(44, '1', 'where must it go?', 'muscle and liver are open. The rest is hard', 1)}
${row(112, '2', 'how long must it work?', 'once fits well. For life means for life', 2)}
${row(180, '3', 'how many, against what?', '5 patients, 1,000 patients, or mice', 3)}`;

// ---------- 16: What to expect ----------
const s16 = `
<text x="200" y="36" class="mid tm tb fb" ${L(0, 'up')}>my estimate, not a fact</text>
<g ${L(1, 'up')}>
  <rect x="24" y="52" width="352" height="64" rx="14" class="fp sd"/>
  <text x="40" y="78" class="ts fd tb">in the next few years</text><text x="40" y="100" class="ts">more vaccines, personal ones for a few cancers</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="126" width="352" height="64" rx="14" class="fp sb"/>
  <text x="40" y="152" class="ts fb tb">in the liver</text><text x="40" y="174" class="ts">one-time gene repairs for rare diseases</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="200" width="352" height="64" rx="14" class="fp sc"/>
  <text x="40" y="226" class="ts fc tb">not in sight</text><text x="40" y="248" class="ts">a cure for cancer, common heart or brain diseases</text>
</g>
<text x="200" y="310" class="mid ts" ${L(3, 'up', { d: 5 })}>the bottleneck is not the recipe</text>
<text x="200" y="336" class="mid tm tb fb" ${L(3, 'up', { d: 7 })}>it is the delivery</text>`;

// ---------- 17: The short version ----------
const s17 = `
${box(36, 'a recipe: your cells make a protein for days', 0)}
${box(88, 'vaccines first. A cancer vaccine has passed', 1)}
${box(140, 'limits: short effect, mostly the liver', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="236" class="mid ts fm">tomorrow: ADHD</text>
  <text x="200" y="264" class="mid tm tb">money, impulse buys and late fees</text>
</g>`;

export default {
  id: '2026-12-04-innovation-04',
  date: '2026-12-04',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 4,
  title: 'mRNA beyond vaccines: what the technology can and cannot do',
  hook: 'mRNA is a recipe that makes your own cells produce a protein for a few days. A personal cancer vaccine has now passed a large trial. And one organ decides almost everything else.',
  level: 2,
  poster: 11,
  voice: 'male',
  scenes: [
    {
      title: 'More than a vaccine',
      svg: s1,
      lines: [
        'Most people know mRNA from one thing: the COVID vaccines. But the idea behind it is much bigger than a vaccine.',
        'It is a way to make your own body produce almost any protein, for a short time, on order.',
        { text: 'In 2026, a cancer vaccine that is made for each single patient passed its first large trial. Other uses are being tested in the first patients.', say: 'In twenty twenty-six, a cancer vaccine that is made for each single patient passed its first large trial. Other uses are being tested in the first patients.' },
        'Today: how mRNA works, what it can really do by now, and where its hard limits are.',
      ],
    },
    {
      title: 'DNA, mRNA, protein',
      svg: s2,
      lines: [
        'First the basics, in one picture. Think of a cell as a restaurant.',
        'In the back office, there is a huge cookbook with every recipe the body knows. That is the DNA. It never leaves the office.',
        { text: 'When a dish is needed, a copy of one recipe is made and carried into the kitchen. That copy is the messenger RNA, or mRNA for short.', say: 'When a dish is needed, a copy of one recipe is made and carried into the kitchen. That copy is the messenger RNA, or m RNA for short.', de: [['messenger RNA', 'Boten-RNA']] },
        { text: 'In the kitchen, the cooks read the copy and make the dish: a protein. Proteins do nearly all the work in the body.', de: [['protein', 'Eiweiß (Protein)']] },
        'After a few hours or days, the copy is torn up. No more of that dish, until a new copy arrives.',
        'Remember two things from this picture. The copy is short-lived. And it never changes the cookbook.',
      ],
    },
    {
      title: 'The idea',
      svg: s3,
      lines: [
        'Now the idea. Many modern medicines are proteins. They are grown in big steel tanks, purified at great cost, and then injected.',
        'An mRNA medicine skips the factory. It hands the recipe to your own cells, and they do the cooking.',
        'And to make a different medicine, you only change the text of the recipe. The production line stays the same.',
        'That is why people compare it with software. The drug is information.',
        'It also explains the speed. The first COVID vaccine was designed within days of the virus being read out. The year after that went into testing, not into design.',
      ],
    },
    {
      title: 'Two problems, thirty years',
      svg: s4,
      lines: [
        'It sounds simple. It took thirty years, because of two problems.',
        'Problem one: the body takes foreign mRNA for a virus. It sounds the alarm and destroys the recipe before it has been read.',
        { text: 'In 2005, two researchers found the fix: swap one of the four building blocks for a slightly altered one. The alarm stays quiet. In 2023, they received the Nobel Prize for it.', say: 'In two thousand five, two researchers found the fix: swap one of the four building blocks for a slightly altered one. The alarm stays quiet. In twenty twenty-three, they received the Nobel Prize for it.' },
        { text: 'Problem two: bare mRNA is fragile and cannot get into a cell. So it is packed into a tiny bubble of fat, called a lipid nanoparticle.', de: [['lipid nanoparticle', 'Lipid-Nanopartikel']] },
        'The bubble protects the recipe, slips into the cell, and releases it there.',
      ],
    },
    {
      title: 'Why vaccines came first',
      svg: s5,
      quiz: {
        q: 'Why were vaccines the first successful use of mRNA?',
        options: [
          { text: 'A little protein, made briefly in a muscle, is enough', correct: true, why: 'A vaccine only has to show the immune system a sample. A small amount, for a few days, from any cells, does the job. That matches what mRNA does anyway.' },
          { text: 'Vaccines need less testing than other medicines', why: 'They are tested very strictly, because they are given to healthy people. The reason lies in what a vaccine demands from the technology, not in the rules.' },
          { text: 'mRNA stays in the body for years, as a vaccine must', why: 'It is the other way round. The mRNA is gone within days. What lasts for years is the memory of the immune system, not the recipe.' },
          { text: 'A recipe for a piece of a virus is the only one mRNA can carry', why: 'mRNA can carry the recipe for almost any protein. That is exactly why the other uses in this episode are being tried at all.' },
        ],
        explain: 'Think of a perfume shop. To let a customer know a scent, the seller sprays a tiny amount on a paper strip. It does not matter which strip, the scent fades within hours, and that is fine, because the customer remembers it. A vaccine is that paper strip. The immune system needs only a short look at a small sample, and it keeps the memory. Now imagine the job were to make a whole house smell of that perfume for years, and only the bedroom. Suddenly you need far more of it, a constant supply, and a way to keep it in one room. That is the position of every other use of mRNA: more protein, for longer, in one particular place.',
      },
      lines: [
        'Why did vaccines come first? Because they are the easiest case.',
        { text: 'A vaccine needs only a little protein, for a short time, and it hardly matters which cells make it. A muscle in the arm is fine.', de: [['immune system', 'Immunsystem']] },
        'Even the last bit of alarm helps, because waking up the immune system is the whole point.',
        'Every other use asks for more. More protein, for longer, in one particular organ, and without any alarm. Keep these four demands in mind.',
      ],
    },
    {
      title: 'A cancer vaccine for one patient',
      svg: s6,
      lines: [
        'Use number two brings the biggest news: vaccines against cancer, made for one single patient.',
        { text: 'Every tumour carries its own mutations. They show up on the surface of the cancer cells, like a wrong uniform.', de: [['tumour', 'Tumor']] },
        'After surgery, the tumour is read out in the lab. A computer picks up to thirty-four of these marks.',
        'Their recipes are written into one mRNA, which is made within weeks, and injected.',
        'The immune system learns the marks, and hunts down the cancer cells that the surgeon could not see.',
        'No two patients get the same vaccine. Each one is a drug of its own, made exactly once.',
      ],
    },
    {
      title: 'The result of 2026',
      svg: s7,
      quiz: {
        q: 'Patients who got the vaccine on top of standard therapy had a 42% lower risk of relapse or death than those on standard therapy alone. Which conclusion holds?',
        options: [
          { text: 'The vaccine adds a clear benefit to the standard therapy', correct: true, why: 'Both groups got the standard therapy. The only difference was the vaccine. So the lower risk can be put down to what the vaccine adds.' },
          { text: 'The vaccine cures 42% of all patients with this cancer', why: 'The number compares two risks. It says that relapses became rarer, not that a fixed share of patients is cured. Many would have stayed healthy anyway.' },
          { text: 'The vaccine can now replace the standard therapy', why: 'The vaccine was never tested alone. Every vaccinated patient also got the standard therapy, so the trial says nothing about leaving it out.' },
          { text: 'The same result can be expected for most other cancers', why: 'This was one type of skin cancer, which the immune system sees unusually well. Other tumours hide better, and each needs its own trial.' },
        ],
        explain: 'Picture two groups of cyclists riding the same mountain road in the rain. Both groups wear helmets. One group also has new tyres with better grip. At the end, the group with the new tyres has had clearly fewer falls. What have you learned? That the tyres help, in addition to the helmet. You have not learned that tyres make a helmet unnecessary, because nobody rode without one. You have not learned that a fixed share of riders is now safe for ever. And you have not learned how the tyres do on ice or on sand. A trial answers exactly the question it asked: this addition, for these patients, compared with this standard.',
      },
      lines: [
        { text: 'For years, this was a hope. In 2026 came the test: a trial with more than 1,100 patients after surgery for skin cancer.', say: 'For years, this was a hope. In twenty twenty-six came the test: a trial with more than eleven hundred patients after surgery for skin cancer.', de: [['clinical trial', 'klinische Studie']] },
        { text: 'One group got the standard immune therapy. The other got the same therapy plus the personal vaccine. With the vaccine, the risk of relapse or death was 42% lower.', say: 'One group got the standard immune therapy. The other got the same therapy plus the personal vaccine. With the vaccine, the risk of relapse or death was forty-two percent lower.', de: [['relapse', 'Rückfall']] },
        'Three cautions. It works on top of the standard therapy, not instead of it. And the patients have been followed for about two years, so long-term survival is still open.',
        'And it is one type of cancer. For cancer of the pancreas, there is so far only a small study with sixteen patients, though an encouraging one.',
        'Still, this is the first large proof that the idea works.',
      ],
    },
    {
      title: 'Replacing a missing protein',
      svg: s8,
      lines: [
        { text: 'Use number three: replacing a missing protein. In some inherited diseases, the body cannot make one particular enzyme.', de: [['enzyme', 'Enzym']] },
        'mRNA could deliver the recipe. And here, the weak points of the technology show.',
        'The copy is torn up after days. So the patient needs an infusion every two or three weeks, for life.',
        'And the bubbles do not go where you want. Injected into the blood, most of them end up in one organ.',
      ],
    },
    {
      title: 'The liver problem',
      svg: s9,
      quiz: {
        q: 'A disease is caused by a protein that is missing in muscle cells. A treatment has to work for life. Why is today\'s mRNA technology a poor fit?',
        options: [
          { text: 'It mainly reaches the liver, and lasts only days', correct: true, why: 'Both limits strike at once. The bubbles would mostly miss the muscles, and even where they arrive, the recipe is gone within days.' },
          { text: 'mRNA cannot carry the recipe for a human protein', why: 'It can carry almost any recipe, human proteins included. Writing the recipe is the easy part. Getting it to the right cells is the hard one.' },
          { text: 'Muscle cells are not able to read an mRNA recipe', why: 'They read it very well. Vaccines are injected into a muscle for that reason. But an injection reaches one spot, not all muscles of the body.' },
          { text: 'The treatment would change the patient\'s DNA for good', why: 'mRNA does not touch the DNA at all. Here that is even a drawback: nothing lasting is changed, so the treatment would have to be repeated for ever.' },
        ],
        explain: 'Imagine a parcel service with two odd habits. Whatever address you write on the box, nine out of ten parcels are delivered to the same big warehouse at the edge of town. And every parcel falls apart after three days. If your customer happens to be that warehouse, and needs the goods only once, this service is excellent. If your customer lives in a village, and needs a fresh delivery every few days for the rest of his life, it is the wrong service. Nothing is wrong with the goods in the box. The problem is the route and the shelf life. For a disease in the muscles, today\'s mRNA is that parcel service.',
      },
      lines: [
        { text: 'That organ is the liver. It filters the blood, and its cells swallow the fat bubbles eagerly.', de: [['liver', 'Leber']] },
        'If the disease sits in the liver, that is perfect. Many inherited diseases of the metabolism do.',
        'If the target is muscle, lung or brain, it is a wall. Getting the bubbles to other organs is the central research problem of the whole field.',
        'Teams are trying new fats, and address labels on the surface of the bubbles. In animals, some of this works. In patients, it is only starting.',
        'The vaccines avoid the problem, because they are simply injected into a muscle and are meant to stay there.',
      ],
    },
    {
      title: 'Gene editing',
      svg: s10,
      lines: [
        { text: 'Use number four turns a weakness into a strength: gene editing.', de: [['gene editing', 'Genom-Editierung']] },
        'The tools that correct a gene are proteins themselves. So their recipe can be delivered as mRNA.',
        'The tool is made, corrects the DNA, and vanishes after a few days. The correction stays. Here, a short life is exactly what you want.',
        { text: 'In 2025, doctors treated a baby with a deadly defect in a liver enzyme. The repair tool was designed for this one child, in about six months.', say: 'In twenty twenty-five, doctors treated a baby with a deadly defect in a liver enzyme. The repair tool was designed for this one child, in about six months.' },
        'It was one patient, and the liver again. But it showed that a tailor-made repair is possible.',
      ],
    },
    {
      title: 'Immune cells, rebuilt in the body',
      svg: s11,
      lines: [
        'Use number five is the newest. Today, some blood cancers are treated by taking immune cells out of the body and rebuilding them in a lab.',
        'That takes weeks, and costs hundreds of thousands of dollars per patient.',
        'The new idea: bubbles with an address label for these immune cells bring the recipe to them, inside the body. For a few days, the cells become hunters.',
        { text: 'In 2025, a first report described 5 patients with a severe immune disease. The early signs were good. But five patients are a beginning, not a proof.', say: 'In twenty twenty-five, a first report described five patients with a severe immune disease. The early signs were good. But five patients are a beginning, not a proof.' },
        'If this works, a treatment that needs a special factory today could become an injection.',
      ],
    },
    {
      title: 'A scoreboard',
      svg: s12,
      lines: [
        'So where does each use stand? A short scoreboard.',
        'Vaccines against infections: approved, and given billions of times. Personal cancer vaccines: one large trial passed, approval still pending.',
        'Gene repair in the liver, and immune cells rebuilt in the body: first patients. Replacing a missing protein: in trials.',
        'And anything beyond the liver and the muscle: mostly still in the laboratory.',
      ],
    },
    {
      title: 'Is it safe?',
      svg: s13,
      lines: [
        { text: 'Is it safe? For the vaccines, there is more data than for almost any other medicine in history.', de: [['side effect', 'Nebenwirkung']] },
        { text: 'One rare side effect is known: an inflammation of the heart muscle, mostly in young men, and mostly mild.', de: [['myocarditis', 'Herzmuskelentzündung']] },
        'One worry can be put aside. mRNA does not change your DNA. The copy never enters the back office, and it is torn up within days.',
        'But a therapy that is given in high doses, again and again, is a different thing from two injections. For each new use, safety has to be shown afresh.',
        'And like any vaccine, it can bring a day or two of fever and tiredness. That is the alarm doing its work.',
      ],
    },
    {
      title: 'The limits, and politics',
      svg: s14,
      lines: [
        'So here are the limits in one place. The effect is short. The bubbles mostly reach the liver. And repeated doses can set off the alarm after all.',
        'And a medicine that is made for one single person is slow and expensive to produce.',
        { text: 'There is politics too. In 2025, the government of the United States stopped about 500 million dollars of funding for new mRNA vaccines.', say: 'There is politics too. In twenty twenty-five, the government of the United States stopped about five hundred million dollars of funding for new mRNA vaccines.' },
        'Research goes on, in companies and in other countries. But how fast a technology moves depends on trust and money, and not only on science.',
      ],
    },
    {
      title: 'Three questions',
      svg: s15,
      quiz: {
        q: 'A headline says: “mRNA therapy reverses a brain disease in mice.” Which question shows best how far this still is from patients?',
        options: [
          { text: 'Can the bubbles reach the human brain at all?', correct: true, why: 'This is question one, and for the brain it is the wall. In a mouse, the therapy can be injected in ways and doses that are not possible in people.' },
          { text: 'Was the mRNA made with the altered building block?', why: 'That has been standard for years and is no longer an open problem. Whether it was used tells you nothing about the distance to patients.' },
          { text: 'Will the therapy be cheaper than a normal tablet?', why: 'Cost matters once something works in people. Here it is not even known whether the recipe can get to the right place.' },
          { text: 'Did the mice run a fever after the injection?', why: 'Safety is a fair question. But a brain therapy first has to arrive in the brain. If it cannot, its side effects are of no interest.' },
        ],
        explain: 'Go through the three questions. Where must it go? Into the brain, which is neither liver nor muscle, and is guarded by a barrier of its own. That is the hardest address there is. How long must it work? For a brain disease, probably for years, while the recipe lasts days. How many, and compared with what? Mice, not patients. So all three questions give a sobering answer, and the first one weighs most. Think of a new medicine for fish in a deep lake. In the bucket in your kitchen, it works wonderfully. The real question was never whether it works in the bucket. It is how you get it to the bottom of the lake.',
      },
      lines: [
        'For the next headline about mRNA, three questions help.',
        'One: where in the body does it have to go? Muscle and liver are open. Everything else is hard.',
        'Two: how long must it work? Once, or for a short time, fits well. For life means infusions for life.',
        'Three: how many patients, and compared with what? Five patients, a thousand patients and a study in mice are three very different things.',
      ],
    },
    {
      title: 'What to expect',
      svg: s16,
      lines: [
        'What can you expect? This is my estimate, not a fact.',
        'In the next few years: more vaccines, and personal cancer vaccines for a few types of cancer, as an addition to existing therapy.',
        'In the liver: more one-time gene repairs for rare diseases. Each of them helps a small number of patients, and for those it changes everything.',
        'A general cure for cancer, or mRNA for common diseases of the heart or the brain, is not in sight. The bottleneck is not the recipe. It is the delivery.',
        'That is less than the headlines promise, and far more than anyone expected ten years ago.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. mRNA is a recipe that makes your own cells produce a protein for a few days.',
        'Vaccines came first, because they need little protein, briefly, in a muscle. A personal cancer vaccine has now passed a large trial.',
        'The limits: a short effect, and bubbles that mostly reach the liver. That is why gene repairs in the liver are the next real field.',
        'Tomorrow, an ADHD episode: money, impulse buys and late fees.',
      ],
    },
  ],
  takeaways: [
    'mRNA is a copy of one recipe. It makes your own cells produce a protein for a few days, then it is destroyed. It does not change your DNA.',
    'Two inventions made it usable: an altered building block that keeps the body’s alarm quiet, and a bubble of fat that carries the recipe into cells.',
    'Vaccines came first because they are the easiest case: a little protein, briefly, in a muscle, and the alarm even helps.',
    'In 2026, a personal cancer vaccine cut the risk of relapse or death by 42% in a large skin cancer trial, on top of standard therapy.',
    'The main limits: the effect lasts days, and the bubbles mostly end up in the liver. Reaching other organs is the central open problem.',
    'For any headline, ask: where must it go, how long must it work, and how many patients, compared with what?',
  ],
  sources: [
    'Merck and Moderna (2026): phase 3 trial INTerpath-001 of intismeran autogene plus pembrolizumab in melanoma (1,137 patients, hazard ratio 0.58), presented at ESMO 2026',
    'Rojas et al. (2023), Nature, and three-year follow-up (2024): personalized mRNA vaccine in pancreatic cancer, 16 patients',
    'Karikó & Weissman (2005), Immunity; Nobel Prize in Physiology or Medicine 2023',
    'Musunuru et al. (2025), New England Journal of Medicine: patient-specific base editing for CPS1 deficiency',
    'Wang et al. (2025), New England Journal of Medicine: in vivo CAR T cells in five patients with lupus',
    'Reviews on delivery beyond the liver (2025/2026); US Department of Health and Human Services (August 2025) on ending mRNA vaccine projects',
    'The outlook in the last part is our own estimate, not a measured fact',
  ],
};
