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

// ---------- 1 ----------
const s1 = `
<g ${L(0, 'up')}>${card(24, 36, 76, 'm', 'i', 'one giant', '1,000+ MW · on site')}${card(206, 36, 76, 'a', 'a', 'many small', '≤ 300 MW · factory')}</g>
${box(130, 'USA, latest two: 7 years late · cost × 2', 1, {}, 'ts tb fc')}
<g ${L(2, 'up')}>
  <text x="200" y="210" class="mid tm tb fa">small modular reactor</text>
  <text x="200" y="234" class="mid ts fm">SMR · build small, build many</text>
</g>
<text x="200" y="268" class="mid ts" ${L(3, 'up')}>new: the first projects show real numbers</text>
${chips([['the promise', 24, 104], ['the costs', 136, 90], ['real projects', 234, 116]], 288, 4, 'fb', 0.4, 1.5)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>small · modular</text>
<g ${L(0, 'up', { d: 1.5 })}>${bar(44, 'large reactor', 150, 'm', '1,000+ MW')}${bar(72, 'SMR', 45, 'a', '≤ 300 MW')}</g>
<text x="200" y="120" class="mid ts" ${L(1, 'up')}>300 MW ≈ power for about 300,000 homes</text>
<g ${L(2, 'up')}>
  ${rbox(24, 140, 88, 'factory', 'a')}${arrow(116, 160, 136, 160, 'm', { size: 7 })}${rbox(142, 140, 88, 'transport', 'm')}${arrow(234, 160, 254, 160, 'm', { size: 7 })}${rbox(260, 140, 116, 'put together', 'd')}
  <text x="200" y="208" class="mid tm tb fa">modular</text>
</g>
${chips([['unit 1', 24, 80], ['+ unit 2', 112, 90], ['+ unit 3', 210, 90]], 228, 3, 'fb', 1, 1.5)}
<text x="330" y="250" class="mid ts fm" ${L(3, 'up', { d: 5 })}>in steps</text>
<text x="200" y="320" class="mid ts fm" ${L(4, 'up')}>microreactors: even smaller · not today</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why reactors grew</text>
${chips([['steel vessel', 24, 108], ['control room', 140, 112], ['guards', 260, 70]], 44, 1, '', 0.5, 1)}
${chips([['inspectors', 24, 96], ['safety file: 1000s of pages', 128, 210]], 86, 1, '', 3.5, 1)}
<text x="200" y="146" class="mid ts fm" ${L(1, 'up', { d: 5 })}>needed by every reactor, big or small</text>
<g ${L(2, 'up')}>
  <text x="24" y="176" class="ts">fixed costs carried by each unit of electricity</text>
  ${bar(188, 'small', 150, 'c', '', 90)}${bar(212, 'large', 55, 'd', '', 90)}
  <text x="376" y="225" class="end ts fm">a sketch</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="266" class="mid tm tb fa">economies of scale</text>
  <text x="200" y="288" class="mid ts fm">60 years: bigger and bigger</text>
</g>
${box(306, 'small starts with a handicap', 4, {}, 'ts tb fc')}`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why the giants failed</text>
${chips([['one site', 24, 80], ['1000s of workers', 112, 134], ['10+ years', 254, 86]], 40, 0, '', 1.5, 1.2)}
${box(88, 'every plant a one-off · lessons get lost', 1)}
${who(142, 'money is borrowed', 'at the start', 'b', 2)}
${who(186, 'income begins', '10+ years later', 'c', 2, { d: 2.5 })}
<text x="200" y="248" class="mid ts fm" ${L(2, 'up', { d: 5 })}>interest runs the whole time</text>
${chips([['Georgia, USA', 24, 110], ['France', 142, 70], ['Finland', 220, 74]], 264, 3, 'fc', 3, 1)}
<text x="200" y="322" class="mid ts" ${L(3, 'up')}>cost overrun: years late → the bill doubles</text>
<text x="200" y="350" class="mid ts tb fb" ${L(4, 'up')}>in the West: experience made them dearer</text>`;

// ---------- 5 ----------
const s5 = `
<g ${L(0, 'up')}>${card(24, 30, 70, 'c', 'c', 'given up', 'size')}${card(206, 30, 70, 'd', 'd', 'won instead', 'repetition')}</g>
<g ${L(1, 'up')}>${[0, 1, 2, 3, 4].map(i => rbox(24 + i * 72, 114, 64, 'unit', 'a', 30)).join('')}</g>
<g ${L(2, 'up')}>
  <path d="M60 176 V300 H350" class="fn sm s1"/>
  <path d="M70 190 C 100 262, 200 284, 340 290" class="fn sb s3"/>
  <text x="66" y="170" class="ts fm">cost per unit</text>
  <text x="350" y="318" class="end ts fm">units built →</text>
  <text x="240" y="216" class="mid tm tb fa">learning curve</text>
  <text x="240" y="238" class="mid ts fm">a sketch</text>
</g>
<g ${L(3, 'up')}><circle cx="70" cy="190" r="6" class="fc"/><text x="84" y="194" class="ts tb fc">no. 1: the most expensive</text></g>
<g ${L(4, 'up')}>
  <circle cx="340" cy="290" r="6" class="fd"/><text x="340" y="276" class="end ts tb fd">no. 20</text>
  <text x="200" y="350" class="mid tm tb fb">the promise: the 20th one is cheap</text>
</g>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>promise 2: money and time</text>
${who(40, 'the bill', 'a few billion, not 30', 'b', 0, { d: 1.5 })}
${who(86, 'building time (plan)', '3–4 years, not 10+', 'b', 1)}
<text x="200" y="148" class="mid ts fm" ${L(1, 'up', { d: 3 })}>less interest · income starts earlier</text>
${chips([['small grids', 24, 100], ['industry', 132, 80], ['old coal sites', 220, 124]], 164, 2, 'fa', 2, 2)}
<g ${L(3, 'up')}>
  ${rbox(24, 222, 88, 'build one', 'a')}${arrow(116, 242, 136, 242, 'm', { size: 7 })}${rbox(142, 222, 88, 'earn', 'd')}${arrow(234, 242, 254, 242, 'm', { size: 7 })}${rbox(260, 222, 116, 'build the next', 'a')}
</g>
${box(288, 'no more betting the company on one site', 4, {}, 'ts tb fb')}`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>promise 3: safety by physics</text>
${box(40, 'switched off ≠ cold · decay heat for days', 0, { d: 2 })}
<g ${L(1, 'up')}>
  <circle cx="110" cy="124" r="12" class="fb"/><circle cx="290" cy="124" r="28" class="fp sc"/>
  <text x="110" y="172" class="mid ts">small core</text><text x="290" y="172" class="mid ts">large core</text>
  <text x="200" y="194" class="mid ts fm">less heat · more surface for its size</text>
</g>
<g ${L(2, 'up')}>
  <path d="M160 210 H240 M160 258 H240" class="fn sm s1"/>
  ${arrow(160, 256, 160, 214, 'c', { size: 7 })}${arrow(240, 212, 240, 254, 'a', { size: 7 })}
  <text x="148" y="238" class="end ts fc">warm rises</text><text x="252" y="238" class="ts fa">cool sinks</text>
  <text x="200" y="240" class="mid ts fm">no pumps</text>
  <text x="200" y="288" class="mid tm tb fa">passive safety</text>
</g>
<text x="200" y="316" class="mid ts" ${L(3, 'up')}>days without power or operators (say the makers)</text>
<text x="200" y="344" class="mid ts tb fb" ${L(4, 'up')}>plausible · not yet proven by decades of use</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a size class, not one technology</text>
<g ${L(1, 'up')}>${card(24, 44, 100, 'a', 'a', 'water-cooled', 'known technology', 'BWRX-300 · Linglong')}</g>
<g ${L(2, 'up')}>${card(206, 44, 100, 'e', 'e', 'advanced', 'sodium · gas · salt', 'hotter · new fuel')}</g>
${who(162, 'advanced', 'more promise · less experience', 'b', 3)}
${who(222, 'familiar technology', 'built sooner', 'd', 4)}
${who(268, 'exotic technology', 'a longer road', 'c', 4, { d: 2.5 })}`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reality check: what runs today?</text>
${who(42, 'Russia · floating plant', '2 × 35 MW · 2020', 'd', 1)}
${who(88, 'China · gas-cooled plant', '210 MW · 2023', 'd', 2)}
${who(134, 'China · Linglong One', '125 MW · in tests', 'b', 3)}
<text x="200" y="196" class="mid ts fm" ${L(3, 'up', { d: 4 })}>commercial start: I could not confirm it</text>
<text x="200" y="238" class="mid ts" ${L(4, 'up')}>both running plants: far later than planned</text>
${box(258, 'Europe + North America: none running', 4, { d: 3 }, 'ts tb fc')}`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the first US project</text>
${chips([['Utah towns', 24, 96], ['plant in Idaho', 128, 120], ['NuScale', 256, 76]], 40, 0, '', 1.5, 1.5)}
<g ${L(1, 'up')}><text x="110" y="136" class="mid tx tb fm">$58</text><text x="110" y="160" class="mid ts fm">promised</text></g>
<g ${L(2, 'up')}>
  ${arrow(162, 126, 228, 126, 'c', { size: 8 })}
  <text x="290" y="136" class="mid tx tb fc">$89</text><text x="290" y="160" class="mid ts fc">+53 %</text>
  <text x="200" y="192" class="mid ts fm">per megawatt-hour · before anything was built</text>
</g>
${box(212, 'November 2023: cancelled', 3, {}, 'tm tb fc')}
${box(278, 'missing: customers who pay for number one', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>Darlington · Ontario, Canada</text>
<g ${L(0, 'up', { d: 1.5 })}>${[0, 1, 2, 3].map(i => rbox(24 + i * 90, 40, 82, '300 MW', 'a', 36)).join('')}</g>
<g ${L(1, 'up')}>
  <text x="200" y="104" class="mid ts">approved May 2025 · unit 1 under construction</text>
  <text x="200" y="126" class="mid ts fm">would be the first in the Western world</text>
</g>
${who(142, 'budget, all four', 'C$ 20.9 billion', 'b', 2)}
${who(188, 'unit 1 alone', 'C$ 7.7 billion', 'b', 2, { d: 3 })}
${box(242, 'Nov 2026: not by 2030 · not on budget', 3, {}, 'ts tb fc')}
<text x="200" y="306" class="mid ts fm" ${L(3, 'up', { d: 4 })}>new numbers: mid-2027</text>
<text x="200" y="338" class="mid ts tb" ${L(4, 'up')}>reason: the design is still being finished</text>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the cost for each kilowatt</text>
<g ${L(1, 'up')}>
  ${bar(46, 'large, built well', 90, 'm', '1×', 150)}${bar(74, 'first SMRs', 180, 'c', '≈ 2×', 150)}
  <text x="200" y="114" class="mid ts fm">assumption of the International Energy Agency</text>
</g>
${chips([['advantage of size: gone', 24, 180], ['series: not yet', 212, 126]], 130, 2, 'fc', 1, 2.5)}
<g ${L(3, 'up')}>
  <text x="24" y="190" class="ts">Darlington: where the cost arises</text>
  <rect x="24" y="200" width="352" height="26" rx="6" class="fp sm s1"/><rect x="24" y="200" width="35" height="26" rx="6" class="fb"/>
  <text x="24" y="246" class="ts tb fb">factory ≈ 10 %</text><text x="376" y="246" class="end ts fm">work on site ≈ 90 %</text>
</g>
<g ${L(4, 'up')}>
  ${rbox(24, 270, 150, 'many orders', 'a')}${rbox(226, 270, 150, 'low prices', 'd')}
  ${arrow(180, 282, 220, 282, 'm', { size: 6 })}${arrow(220, 298, 180, 298, 'm', { size: 6 })}
  <text x="200" y="340" class="mid ts tb fb">each waits for the other</text>
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>who pays for number one?</text>
<g ${L(1, 'up')}>${card(24, 40, 76, 'm', 'i', 'governments', 'money · guarantees')}</g>
<g ${L(2, 'up')}>${card(206, 40, 76, 'a', 'a', 'tech companies', 'data centers · 24 h')}</g>
<g ${L(3, 'up')}>
  <text x="200" y="168" class="mid tx tb fb">6.6 GW</text>
  <text x="200" y="192" class="mid ts fm">Meta · agreements up to 2035 (Jan 2026)</text>
</g>
${chips([['Google', 110, 80], ['Amazon', 200, 86]], 206, 3, '', 4, 1)}
${box(272, 'an agreement is not a reactor', 4, {}, 'tm tb fb', 'sb')}`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the hidden obstacle: fuel</text>
<g ${L(1, 'up')}>
  ${bar(44, 'today', 40, 'm', '≈ 5 %', 110)}${bar(70, 'advanced', 160, 'e', 'up to 20 %', 110)}
  <text x="200" y="114" class="mid tm tb fa">enrichment</text>
  <text x="200" y="134" class="mid ts fm">share of the uranium that can be split</text>
</g>
${who(148, 'commercial supplier', 'only Russia', 'c', 2)}
${who(194, 'imports into the US', 'banned', 'c', 2, { d: 3 })}
<g ${L(3, 'up')}>
  <text x="200" y="258" class="mid ts">US production: starting up</text>
  <text x="200" y="280" class="mid ts fm">audit office, 2026: may not meet demand</text>
</g>
${box(300, 'Wyoming: permit March 2026 · goal 2030', 4)}`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>open questions</text>
${q(44, '1', 'waste: still there · per unit, maybe more?', 1)}
${q(98, '2', 'security: many sites to guard and inspect', 2)}
${q(152, '3', 'rivals: solar, wind, batteries get cheaper', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="242" class="mid ts">none of this decides the matter</text>
  <text x="200" y="268" class="mid ts tb fb">it explains why experts disagree</text>
</g>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reading the next headline</text>
${q(44, '1', 'agreement, permit, or concrete poured?', 1)}
${q(98, '2', 'which unit: the first or the twentieth?', 2)}
${q(152, '3', 'who pays when it gets more expensive?', 3)}
<g ${L(4, 'up')}>
  ${card(24, 218, 76, 'd', 'd', 'the idea', 'sound')}${card(206, 218, 76, 'c', 'c', 'the proof', 'still missing')}
  <text x="200" y="330" class="mid ts fm">next five years: Canada and China</text>
</g>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'give up size · bet on repetition', 0)}
${box(84, 'smaller bill · faster · cools itself', 1)}
${box(134, 'running: few · late: Canada · cancelled: Utah', 2)}
${box(184, 'no. 1 costs more · no. 20: unknown', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Growing a company</text>
  <text x="200" y="306" class="mid tm tb">delegating</text>
</g>`;

export default {
  id: '2026-12-25-innovation-10',
  date: '2026-12-25',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 10,
  title: 'Small modular reactors: the promise, the costs and the first real projects',
  hook: 'Big nuclear plants come years late and at twice the price. The new idea: build small reactors, and build many. They give up size and bet on repetition. What that promises, what the first real projects in Utah, Canada and China show, and how to read the next headline.',
  level: 2,
  poster: 4,
  voice: 'female',
  scenes: [
    {
      title: 'Build small, build many',
      svg: s1,
      lines: [
        'Nuclear power has a strange problem. The reactors work well for decades. But building a new one has become painfully slow and expensive.',
        'The last two that were built in the United States came seven years late, and cost more than twice the planned price.',
        { text: 'So the industry has a new idea: stop building giants. Build small reactors, and build many of them. They are called small modular reactors.', de: [['small modular reactor', 'kleiner modularer Reaktor (SMR)']] },
        'The idea itself is more than ten years old. What is new: the first real projects now deliver real numbers.',
        'Today: what small reactors promise, what they cost, and what the first projects tell us.',
      ],
    },
    {
      title: 'Small and modular',
      svg: s2,
      lines: [
        'Two words matter here. Small means: up to about three hundred megawatts of electricity. A classic large reactor delivers a thousand or more.',
        'Three hundred megawatts is still a lot: enough electricity for roughly three hundred thousand homes.',
        { text: 'Modular means: the reactor is not built piece by piece on a muddy site. Large parts come finished from a factory, and are only put together on site.', de: [['modular', 'modular (aus fertigen Bauteilen)']] },
        'And modular has a second meaning. A power station can start with one unit, and add a second and a third one later.',
        { text: 'Even smaller ones exist, called microreactors. Today we stay with those meant for the power grid.', de: [['power grid', 'Stromnetz']] },
      ],
    },
    {
      title: 'Why reactors grew',
      svg: s3,
      lines: [
        'To judge this idea, you have to know why reactors became so big in the first place.',
        'A reactor needs a thick steel vessel, a control room, guards, inspectors, and a safety file with thousands of pages. Big or small.',
        'If the reactor is three times as large, these costs do not triple. So every unit of electricity has to carry a smaller share of them.',
        { text: 'This effect is called economies of scale. For sixty years, it pushed reactors to grow, and grow again.', de: [['economies of scale', 'Größenvorteile (Skaleneffekte)']] },
        'So a small reactor starts with a handicap. It gives up the very thing that was meant to make nuclear power cheap.',
      ],
    },
    {
      title: 'Why the giants failed',
      svg: s4,
      lines: [
        'But the giants hit a wall of their own. Each one is a single, huge building site, with thousands of workers, for ten years or more.',
        'Hardly any two plants are alike. The design changes, the crews change, and the lessons of one project are lost before the next begins.',
        { text: 'And time is money in the hardest way. The billions are borrowed, and interest runs in every year in which the plant earns nothing.', de: [['interest', 'Zinsen']] },
        { text: 'The result is a cost overrun. A delay of a few years can double the final bill. It happened in Georgia, in France, and in Finland.', de: [['cost overrun', 'Kostenüberschreitung']] },
        'In the West, building large reactors has not become cheaper with experience. It has become more expensive.',
      ],
    },
    {
      title: 'The bet: repetition',
      svg: s5,
      lines: [
        'Here is the bet of the small reactor. Give up size, and win something else instead: repetition.',
        'A factory that builds the same reactor again and again gets better at it. Workers learn, tools improve, and mistakes are not made twice.',
        { text: 'This is the learning curve. It made solar panels, batteries and aircraft cheaper, year after year.', de: [['learning curve', 'Lernkurve']] },
        { text: 'But notice the catch. The learning curve says nothing good about the first unit. The first of a kind is always the most expensive one.', de: [['first of a kind', 'Erstanlage (erste ihrer Art)']] },
        'So the promise is not: small is cheap. The promise is: the twentieth small one is cheap. Keep this in mind.',
      ],
    },
    {
      title: 'Money and time',
      svg: s6,
      lines: [
        'The second promise is about money and time. A small reactor costs a few billion, not twenty or thirty. More companies can carry that.',
        'It is supposed to be built in three or four years instead of ten. Less time means less interest, and the income starts earlier.',
        'And it fits where a giant does not: a smaller power grid, an industrial site, or an old coal plant, where the power lines already exist.',
        'An owner can also grow in steps. Build one unit, earn money with it, and then build the next.',
        'On paper, this removes the biggest danger of nuclear projects: betting the whole company on one building site.',
      ],
    },
    {
      title: 'Safety by physics',
      svg: s7,
      quiz: {
        q: 'Small reactors lose the advantage of size. What is supposed to make them cheap in the end?',
        options: [
          { text: 'Building the same unit many times', correct: true, why: 'That is the bet: repetition instead of size. A factory that builds the same unit again and again learns, and each further unit should cost less.' },
          { text: 'Each single reactor simply being smaller', why: 'Being small alone makes power more expensive: the control room, the guards and the licence cost almost the same, but fewer units of electricity share them.' },
          { text: 'Needing no licence from a safety authority', why: 'Every reactor needs a licence, big or small. This fixed effort is one reason why a small reactor starts with a handicap.' },
          { text: 'Running without any uranium fuel', why: 'Small reactors split uranium like large ones. The fuel is not where the saving is supposed to come from.' },
        ],
        explain: 'Think of a carpenter who builds one kitchen by hand. The first one takes weeks: measuring, thinking, correcting mistakes. If the same carpenter builds the same kitchen fifty times, with the same parts, the fiftieth is done in days and costs far less. Nothing about the kitchen became smaller. It became cheaper because it was repeated. With reactors, it is the same idea. A small reactor alone is not cheap. On the contrary: it still needs a control room, guards, inspectors and a licence, and it still runs on uranium, but it has less electricity to spread these costs over. That is the handicap. The whole bet is to make up for it through repetition: the same unit, built again and again, largely in a factory, so that workers learn and mistakes are not made twice. This is why the honest promise is not “small is cheap”, but “the twentieth small one is cheap”.',
      },
      lines: [
        { text: 'The third promise is safety. A reactor that is switched off still produces heat for days. This decay heat caused the meltdowns in Fukushima.', de: [['decay heat', 'Nachzerfallswärme']] },
        'A small core produces less of this heat. And it has more surface for its size, so it gets rid of the heat more easily.',
        { text: 'So many designs cool themselves without pumps. Warm water rises, cool water sinks, and gravity keeps it moving. This is called passive safety.', de: [['passive safety', 'passive Sicherheit']] },
        'The makers say: such a plant stays safe for days, without electricity and without anyone touching it.',
        'That is plausible physics. But for most new designs, it is shown in tests and calculations, not in decades of operation.',
      ],
    },
    {
      title: 'Not one technology',
      svg: s8,
      lines: [
        'One thing causes confusion. Small modular reactor is not one technology. It is a size class, with very different machines inside.',
        { text: 'The first group is cooled with water, like almost all reactors today. Just smaller and simpler. The parts and the fuel are well known.', de: [['coolant', 'Kühlmittel']] },
        'The second group uses other coolants: liquid sodium metal, helium gas, or molten salt. They run hotter, which also suits heat for industry.',
        'These advanced designs promise more. But there is less experience with them, and some need a new kind of fuel.',
        'A rule of thumb: the more familiar the technology, the sooner it can be built. The more exotic, the longer the road.',
      ],
    },
    {
      title: 'What runs today',
      svg: s9,
      lines: [
        'Now the reality check. How many of these reactors deliver electricity today? Very few.',
        'Russia has run two small reactors on a ship since twenty twenty. It lies in the Arctic, and supplies a remote town with power and heat.',
        'China has run a gas-cooled plant with two small reactors in commercial operation since the end of twenty twenty-three.',
        'A third, the Chinese Linglong One, was in final tests, with a start planned for this year. I could not confirm that it delivers power yet.',
        'Both running plants took much longer to build than planned. And in Europe and North America, none is in operation.',
      ],
    },
    {
      title: 'The lesson from Utah',
      svg: s10,
      lines: [
        'In the United States, the first project came from small-town utilities in Utah. The plant was planned in Idaho, with reactors from the company NuScale.',
        'The promised price for the electricity was fifty-eight dollars per megawatt-hour. Then steel, labour and interest became more expensive.',
        'The new price was eighty-nine dollars. Over fifty percent more, before a single part had been built.',
        'The towns had the right to walk away, and many did. In November twenty twenty-three, the project was cancelled.',
        'The lesson: the technology was not the problem. What was missing were customers willing to pay for number one.',
      ],
    },
    {
      title: 'Canada builds',
      svg: s11,
      quiz: {
        q: 'Why was the first small-reactor project in the United States cancelled in November 2023?',
        options: [
          { text: 'The price rose and customers left', correct: true, why: 'The promised price went from 58 to 89 dollars per megawatt-hour. Many towns used their right to walk away, and too few buyers remained.' },
          { text: 'A test reactor had an accident', why: 'Nothing had been built yet, so there was no reactor that could have had an accident. The project failed on paper, because of its price.' },
          { text: 'The safety authority banned the design', why: 'There was no ban. The technology was not the problem: the customers were not willing to carry the rising costs of a first plant.' },
          { text: 'There was no site to build it on', why: 'A site in Idaho was planned. What was missing was not land, but enough customers at the new, higher price.' },
        ],
        explain: 'Imagine a group of neighbours who want to order a shared heating system. The supplier promises a price, and everybody signs up, with the right to leave if the price changes. A year later, before anything is installed, the supplier says: it will cost half as much again. One neighbour after the other steps out. In the end, too few remain, and the order is cancelled. That is what happened to the first small-reactor project in the United States. A group of small-town utilities in Utah wanted to buy the electricity. The promised price was 58 dollars per megawatt-hour, and it rose to 89 dollars, because steel, labour and interest had become more expensive. The towns could walk away, and many did. So no reactor had an accident, because none had been built. No authority banned the design. And a site in Idaho was foreseen. The project failed for a simpler reason: nobody wanted to carry the cost and the risk of number one.',
      },
      lines: [
        'The most important project now stands in Canada, at Darlington in Ontario. Four water-cooled units, with three hundred megawatts each.',
        'It was approved in May twenty twenty-five, and the first unit is really under construction. It would be the first of its kind in the Western world.',
        'The budget: about twenty-one billion Canadian dollars for all four units. Almost eight of them for the first unit alone.',
        'In November twenty twenty-six, the owner said: the first unit will not be ready in twenty thirty, and it will cost more. New numbers come in mid twenty twenty-seven.',
        'The stated reason is telling. The engineering of this first-of-a-kind design is still not finished, and that slows down the building site.',
      ],
    },
    {
      title: 'The cost math',
      svg: s12,
      lines: [
        'What does all this mean for the price? To compare fairly, look at the cost for each kilowatt of power, not at the total bill.',
        'By this measure, the first small reactors are not cheaper. The International Energy Agency assumes about twice the cost of a well-built large reactor.',
        'The reason is the handicap from the beginning. The advantage of size is gone, and the advantage of series is not there yet.',
        'And the factory is still more wish than fact. At Darlington, only about a tenth of the cost comes from a factory. The rest is classic work on site.',
        'So it is a chicken-and-egg problem. Prices only fall with many orders. And many orders only come when prices fall.',
      ],
    },
    {
      title: 'Who pays for number one',
      svg: s13,
      lines: [
        'Who breaks this circle? Somebody has to pay for the first, expensive units. Two groups are trying.',
        'The first are governments. Canada, the United States, Britain and China support the first plants with money and guarantees.',
        { text: 'The second are tech companies. Their data centers for artificial intelligence need huge amounts of electricity, around the clock.', de: [['data center', 'Rechenzentrum']] },
        { text: 'In January twenty twenty-six, Meta signed agreements for up to six point six gigawatts of nuclear power by twenty thirty-five. Google and Amazon have their own deals.', de: [['power purchase deal', 'Stromabnahmevertrag']] },
        'But read such headlines carefully. Most are agreements about the twenty thirties. And an agreement is not a reactor.',
      ],
    },
    {
      title: 'The fuel problem',
      svg: s14,
      lines: [
        'For the advanced designs, there is one more obstacle, and it rarely makes the headlines: the fuel.',
        { text: 'Today’s reactors use uranium enriched to about five percent. Many advanced designs need up to twenty. Enrichment means raising the share of the uranium that can be split.', de: [['enrichment', 'Anreicherung']] },
        'For this stronger fuel, there has been only one commercial supplier in the world: Russia. And the United States has banned those imports.',
        'American plants are being built up. But in twenty twenty-six, the national audit office warned that supply may not meet demand.',
        'A sodium-cooled project in Wyoming got its building permit in March twenty twenty-six, the first of its kind. Its goal is twenty thirty.',
      ],
    },
    {
      title: 'Open questions',
      svg: s15,
      quiz: {
        q: 'Why do the first small reactors cost more per kilowatt than a well-built large one?',
        options: [
          { text: 'Size advantage is lost, series not yet there', correct: true, why: 'They give up economies of scale, and the learning from building many units has not happened yet. For now they have the worst of both worlds.' },
          { text: 'Small reactors need far more expensive uranium ore', why: 'The ore is the same. Some advanced designs need more strongly enriched fuel, but that is not why the first units cost about twice as much per kilowatt.' },
          { text: 'They are ordered by tech companies, not by utilities', why: 'Who orders does not set the building cost. Tech companies are welcome buyers precisely because someone must pay for the costly first units.' },
          { text: 'Small cores cannot be cooled without pumps', why: 'It is the other way round: small cores are easier to cool, and many designs manage without pumps. Cooling is not what makes them expensive.' },
        ],
        explain: 'Picture a small village bakery with one oven. It needs a shop, a licence, a cash register and a baker, just like a large bakery. But it sells far fewer loaves, so each loaf has to carry a bigger share of these fixed costs. The bread is more expensive. There is one way out: a chain. If two hundred identical small bakeries are set up, with the same oven and the same routine, each new one gets cheaper to open, because everything has been done before. But the chain does not exist on day one. The first shop has the small size and none of the routine. That is where small reactors stand today. They have given up the advantage of size, and the advantage of series, the learning curve, has not started yet. This is why the International Energy Agency assumes roughly twice the cost per kilowatt for the first ones. It is not the uranium ore, it is not who orders them, and it is not the cooling, which is actually easier in a small core.',
      },
      lines: [
        'Three questions remain open, and honest supporters name them too.',
        'Waste. Small reactors also leave radioactive waste. Some studies even expect more of it per unit of electricity. The makers dispute that.',
        'Security. Many small plants in many places also mean many sites that have to be guarded and inspected.',
        'And competition. While the first small reactors are built, solar power, wind and batteries keep getting cheaper. The target is moving.',
        'None of this decides the matter. But it explains why serious experts arrive at very different conclusions.',
      ],
    },
    {
      title: 'Reading the next headline',
      svg: s16,
      lines: [
        'So how do you read the next headline about a nuclear breakthrough? Three questions help.',
        'One: is it an agreement, a permit, or concrete being poured? Only the last one is a real project.',
        'Two: which number is this unit? The cost of a first one says little about the twentieth, and the other way round.',
        'Three: who pays when it gets more expensive? The maker, the electricity customers, or the taxpayer? That shows who really believes in the numbers.',
        'My honest summary: the idea is sound, but the proof is missing. The next five years, above all in Canada and China, will deliver it.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Small modular reactors give up size and bet on repetition: the same unit, built many times, largely in a factory.',
        'They promise smaller bills, shorter building times, and cooling that works without pumps.',
        'The reality so far: a handful running in Russia and China, one cancelled project in the United States, and a late one in Canada.',
        'The first units cost more per kilowatt than large reactors. Whether the twentieth will be cheap, nobody knows yet.',
        'Tomorrow, in Growing a company: delegating. How a founder stops being the bottleneck.',
      ],
    },
  ],
  takeaways: [
    'Small modular reactors (SMRs) deliver up to about 300 megawatts and are meant to come largely from a factory instead of being built piece by piece on site.',
    'They give up economies of scale and bet on the learning curve: not “small is cheap”, but “the twentieth small one is cheap”.',
    'Further promises: a smaller bill, shorter building time, sites where giants do not fit, and passive cooling without pumps.',
    'Reality so far: a few units running in Russia and China; the first US project was cancelled in 2023 after its price rose from 58 to 89 dollars per megawatt-hour.',
    'Canada’s Darlington project (four units, C$ 20.9 billion) is under construction; in November 2026 the owner said unit 1 will miss 2030 and its budget.',
    'For any headline ask: agreement, permit or concrete? Which number is the unit? And who pays if it gets more expensive?',
  ],
  sources: [
    'NuScale and UAMPS, Carbon Free Power Project: target price from 58 to 89 dollars per megawatt-hour, too few subscribers, cancelled in November 2023 (checked today via search summaries of press reports)',
    'Ontario Power Generation, Darlington: go-ahead in May 2025, budget C$ 20.9 billion for four BWRX-300 units and C$ 7.7 billion for unit 1; statement of November 2026 that unit 1 will miss October 2030 and its budget, new estimate by mid-2027; only about 10 percent of the cost from factory production (search summaries of trade press)',
    'Running plants: Akademik Lomonosov, Russia (two units of 35 megawatts, since 2020) and HTR-PM, China (210 megawatts, commercial since December 2023); Linglong One was in tests with a start planned for 2026, a commercial start could not be confirmed (search summaries)',
    'Costs: International Energy Agency assumption from 2025 that first-of-a-kind SMRs cost roughly twice as much per unit of capacity as an efficiently built large reactor (search summary of a secondary analysis)',
    'TerraPower, Kemmerer (Wyoming): construction permit from the US regulator in March 2026, target 2030; Meta agreements of January 2026 for up to 6.6 gigawatts; fuel: commercial supply of higher-enriched uranium only from Russia, US import ban, warning of the Government Accountability Office in 2026 (search summaries)',
    'From memory, not re-checked today: the delay and cost of the two latest US reactors (Vogtle), the overruns in France and Finland, 300 megawatts for about 300,000 homes, the planned building times, the role of decay heat in Fukushima, the studies on waste, and state support in Britain',
    'The bars for fixed costs and the learning curve are sketches, not measured data.',
  ],
};
