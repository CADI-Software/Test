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
const q = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fb">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const col = (x, y, h, bc, head, items) => `
  <rect x="${x}" y="${y}" width="170" height="${h}" rx="14" class="fp s${bc}"/>
  <text x="${x + 85}" y="${y + 26}" class="mid ts tb f${bc}">${head}</text>
  ${items.map((t, i) => `<text x="${x + 85}" y="${y + 54 + i * 26}" class="mid ts">${t}</text>`).join('')}`;
const three = (y) => [['hot rock', 24, 'c'], ['water', 146, 'a'], ['cracks', 268, 'b']].map(([t, x, c]) => `<rect x="${x}" y="${y}" width="108" height="44" rx="12" class="fp s${c}"/><text x="${x + 54}" y="${y + 28}" class="mid tm tb f${c}">${t}</text>`).join('');

// ---------- 1: Under your feet ----------
const s1 = `
<g ${L(0, 'up')}>
  <path d="M24 70 H376" class="fn sm s3"/><path d="M52 70 V52 L66 42 L80 52 V70" class="fn si s3"/>
  <text x="96" y="60" class="ts fm">wherever you are</text>
  ${[0, 1, 2, 3].map((i) => `<rect x="24" y="${72 + i * 28}" width="352" height="28" class="fc" style="opacity:${0.08 + i * 0.12}"/>`).join('')}
  <text x="200" y="150" class="mid ts tb">a few kilometres down: hot enough to boil water</text>
</g>
${chips([['Iceland', 24, 80], ['Berlin', 112, 74], ['Texas', 194, 70], ['the Sahara', 272, 104]], 196, 1)}
<text x="200" y="256" class="mid ts" ${L(2, 'up')}>far more than humanity could ever use</text>
<g ${L(3, 'up')}><text x="200" y="294" class="mid tx tb fb">&lt; 1 %</text><text x="200" y="316" class="mid ts">of the world’s electricity</text></g>
<text x="200" y="348" class="mid ts fm" ${L(4, 'up')}>why? And what changed in Utah this September</text>`;

// ---------- 2: The deeper, the hotter ----------
const dr = (d, t) => { const y = 58 + d * 38; return `<path d="M96 ${y} H104" class="fn sm s1"/><text x="90" y="${y + 5}" class="end ts fm">${d} km</text><rect x="106" y="${y - 7}" width="${t * 1.3}" height="14" rx="4" class="fc" style="opacity:${0.35 + d * 0.13}"/><text x="${114 + t * 1.3}" y="${y + 5}" class="ts tb">${t} °C</text>`; };
const s2 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>the deeper, the hotter</text>
<g ${L(0, 'up', { d: 2 })}><path d="M60 48 H340" class="fn sm s3"/><path d="M100 48 V256" class="fn sm s1"/>${dr(0, 10)}</g>
<g ${L(1, 'up')}>${dr(1, 40)}${dr(3, 100)}${dr(5, 160)}<text x="200" y="139" class="ts fb">about +30 °C per km</text></g>
<text x="200" y="286" class="mid ts fb" ${L(2, 'up')}>near volcanoes: much faster</text>
<text x="200" y="312" class="mid ts" ${L(3, 'up')}>source: old heat + natural radioactivity</text>
<text x="200" y="342" class="mid ts tb fb" ${L(4, 'up')}>the only question: how to bring it up</text>`;

// ---------- 3: The classic way ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the classic way</text>
<text x="200" y="50" class="mid ts" ${L(0, 'up', { d: 2 })}>Tuscany: power from steam for 100+ years</text>
<g ${L(1, 'up')}>${three(64)}<text x="200" y="128" class="mid ts fm">all three, in the same spot</text></g>
<g ${L(2, 'up')}>
  <rect x="90" y="140" width="220" height="36" rx="10" class="fp sd"/><text x="200" y="163" class="mid ts fd">steam comes up by itself</text>
</g>
${chips([['Iceland', 24, 80], ['Kenya', 112, 70], ['Indonesia', 190, 92], ['Italy', 290, 62]], 190, 3)}
${chips([['New Zealand', 70, 110], ['California', 190, 100]], 230, 3, '', 5.4)}
<g ${L(4, 'up')}>
  <text x="200" y="298" class="mid ts tb fc">elsewhere: hot, but dry or tight</text>
  <text x="200" y="324" class="mid ts fm">that is the reason for the 1 %</text>
</g>`;

// ---------- 4: The new idea ----------
const s4 = `
<g ${L(0, 'up')}>${three(36)}</g>
<text x="78" y="102" class="mid ts tb fc" ${L(1, 'up')}>is everywhere</text>
<g ${L(2, 'up')}>
  <text x="200" y="102" class="mid ts tb fa">bring it</text><text x="322" y="102" class="mid ts tb fb">make them</text>
  <text x="200" y="138" class="mid ts">stop searching for lucky places</text>
  <text x="200" y="162" class="mid ts tb fb">engineer the missing parts</text>
</g>
<text x="200" y="198" class="mid ts fm" ${L(3, 'up')}>three ways to do it</text>
${q(210, '1', 'make cracks in the rock', 4)}
${q(260, '2', 'build a sealed loop of pipes', 4, { d: 2.5 })}
${q(310, '3', 'drill deeper, into far hotter rock', 4, { d: 5 })}`;

// ---------- 5: Shallow and deep ----------
const s5 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>two things with the same name</text>
<g ${L(0, 'up', { d: 2 })}>${col(24, 44, 144, 'a', 'in the garden', ['100 metres deep', '10 to 12 °C', 'needs a heat pump'])}</g>
<text x="109" y="212" class="mid ts tb fa" ${L(2, 'up')}>uses electricity</text>
<g ${L(3, 'up')}>${col(206, 44, 144, 'c', 'deep geothermal', ['2 to 5 kilometres', '100 to 200 °C', 'heats a town directly'])}<text x="291" y="212" class="mid ts tb fc">can make electricity</text></g>
${box(242, 'today: the deep kind', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 6: Make the cracks ----------
const s6 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>way 1: make the cracks yourself</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M24 64 H376" class="fn sm s3"/>
  <rect x="110" y="40" width="64" height="24" rx="4" class="fp si"/><text x="142" y="57" class="mid ts">plant</text>
  <rect x="24" y="152" width="352" height="100" class="fc" style="opacity:.12"/>
  <text x="366" y="146" class="end ts fm">2 to 3 km down</text>
</g>
<g ${L(1, 'up')}><path d="M120 64 V226 H340" class="fn sa s3"/><path d="M164 64 V178 H340" class="fn sc s3"/></g>
<g ${L(2, 'up')}>
  ${[200, 235, 270, 305].map((x) => `<path d="M${x} 180 q-6 11 0 22 q6 11 0 22" class="fn sb"/>`).join('')}
  <text x="270" y="246" class="mid ts fb">thousands of fine cracks</text>
</g>
<g ${L(3, 'up')}><text x="112" y="118" class="end ts tb fa">cold down</text><text x="172" y="118" class="ts tb fc">hot up: nearly 200 °C</text></g>
<text x="200" y="292" class="mid ts tb fb" ${L(4, 'up')}>the rock is the boiler, the water the carrier</text>`;

// ---------- 7: Rescued by another industry ----------
const s7 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>an old idea, rescued by another industry</text>
<text x="200" y="54" class="mid ts fc" ${L(0, 'up', { d: 2 })}>1970s to 2010s: mostly failed</text>
<g ${L(1, 'up')}>
  <rect x="24" y="70" width="150" height="44" rx="12" class="fp sm"/><text x="99" y="97" class="mid ts">shale oil and gas</text>
  ${arrow(180, 92, 220, 92, 'm', { size: 7 })}
  <rect x="226" y="70" width="150" height="44" rx="12" class="fp sd"/><text x="301" y="97" class="mid ts tb fd">geothermal</text>
</g>
${chips([['drilling sideways', 24, 150], ['cracks in stages', 182, 140]], 130, 2)}
${chips([['hard-rock drill bits', 24, 160], ['sensors', 192, 80]], 172, 2, '', 3)}
<text x="200" y="234" class="mid ts fm" ${L(3, 'up')}>tested in tens of thousands of wells</text>
<g ${L(4, 'up')}>
  <text x="24" y="270" class="ts">first wells</text><rect x="150" y="258" width="210" height="16" rx="4" class="fm"/>
  <text x="24" y="298" class="ts">a few years later</text><rect x="150" y="286" width="90" height="16" rx="4" class="fd"/>
  <text x="200" y="330" class="mid ts fm">drilling time, as one company reports (a sketch)</text>
</g>`;

// ---------- 8: Utah ----------
const s8 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>Cape Station, Utah · September 2026</text>
<text x="200" y="56" class="mid ts tb fd" ${L(0, 'up', { d: 2.5 })}>on the grid</text>
<g ${L(1, 'up')}><text x="200" y="104" class="mid tx tb fb">33 MW</text><text x="200" y="128" class="mid ts">first unit: enough for a small town</text></g>
<g ${L(2, 'up')}>
  <text x="24" y="167" class="ts">early 2027</text><rect x="130" y="154" width="40" height="16" rx="4" class="fb"/><text x="178" y="167" class="ts tb fb">100 MW</text>
  <text x="24" y="197" class="ts">2028, planned</text><rect x="130" y="184" width="200" height="16" rx="4" class="fb" style="opacity:.5"/><text x="338" y="197" class="ts tb">+400</text>
</g>
${chips([['buyers: utilities', 40, 150], ['and Google', 206, 154]], 220, 3)}
<g ${L(4, 'up')}>
  <text x="200" y="294" class="mid ts tb fd">does it work? Yes</text>
  <text x="200" y="320" class="mid ts tb fc">is it cheap? Still open</text>
</g>`;

// ---------- 9: A sealed loop ----------
const s9 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>way 2: a sealed loop</text>
<g ${L(0, 'up', { d: 2 })}><path d="M24 56 H376" class="fn sm s3"/><rect x="24" y="150" width="352" height="86" class="fc" style="opacity:.12"/></g>
<g ${L(1, 'up')}>
  <path d="M110 56 V218" class="fn sa s3"/><path d="M300 218 V56" class="fn sc s3"/>
  <path d="M110 168 H300 M110 193 H300 M110 218 H300" class="fn sb s3"/>
  <text x="205" y="118" class="mid ts fm">the fluid never</text><text x="205" y="138" class="mid ts fm">touches the rock</text>
</g>
${chips([['no cracks', 24, 90], ['no water lost', 122, 110], ['any rock', 240, 84]], 248, 2, 'fd')}
<text x="200" y="310" class="mid ts fc" ${L(3, 'up')}>weak point: heat enters only through the pipe wall</text>
<text x="200" y="338" class="mid ts fm" ${L(4, 'up')}>Bavaria: first power 2025, targets not yet reached</text>`;

// ---------- 10: Superhot ----------
const s10 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>way 3: superhot rock</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M60 44 H340" class="fn sm s3"/><path d="M70 44 V244" class="fn sm s1"/>
  <rect x="76" y="76" width="14" height="60" rx="4" class="fb"/><text x="102" y="110" class="ts fb">today: 2 to 5 km · 100 to 200 °C</text>
  <rect x="76" y="160" width="14" height="80" rx="4" class="fc"/><text x="102" y="194" class="ts tb fc">deeper: 400 °C and more</text>
</g>
<text x="102" y="220" class="ts fm" ${L(1, 'up')}>above 374 °C, water enters a special state</text>
<text x="200" y="276" class="mid ts tb fb" ${L(2, 'up')}>1 superhot well ≈ 5 to 10 normal ones</text>
<text x="200" y="306" class="mid ts" ${L(3, 'up')}>deepest hole ever: 12 km, about 20 years</text>
<text x="200" y="336" class="mid ts fc" ${L(4, 'up')}>drilling with radio waves: 100 m so far</text>`;

// ---------- 11: Always on ----------
const s11 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>power over one week (a sketch)</text>
<g ${L(0, 'up', { d: 2 })}><path d="M40 56 V200 H304" class="fn sm s1"/></g>
<g ${L(1, 'up')}>
  <path d="M48 198 ${'q18 -150 36 0 '.repeat(7)}" class="fn sb s3"/><text x="310" y="196" class="ts fb">sun</text>
  <path d="M48 150 C80 96 104 188 140 168 S196 104 232 140 S276 186 300 118" class="fn sa s3"/><text x="310" y="122" class="ts fa">wind</text>
</g>
<g ${L(2, 'up')}><path d="M48 74 H300" class="fn sd s3"/><text x="308" y="78" class="ts tb fd">geothermal</text></g>
${chips([['day and night', 24, 116], ['little land', 148, 100], ['no fuel', 256, 80]], 220, 3, 'fd')}
<text x="200" y="298" class="mid ts tb fb" ${L(4, 'up')}>the partner that sun and wind need</text>`;

// ---------- 12: Heat ----------
const s12 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the second prize: heat</text>
<g ${L(1, 'up')}>
  <rect x="24" y="42" width="176" height="30" rx="6" class="fc"/><text x="112" y="62" class="mid ts tb fk">heat: about half</text>
  <rect x="200" y="42" width="176" height="30" rx="6" class="fm" style="opacity:.5"/><text x="288" y="62" class="mid ts">power, transport</text>
  <text x="200" y="94" class="mid ts fm">of all the energy people use</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="128" class="mid ts tb fb">for heating, 90 °C is plenty</text>
  <text x="200" y="150" class="mid ts">shallower wells, many more places</text>
</g>
${chips([['Munich', 70, 110], ['Paris', 220, 110]], 166, 3)}
<g ${L(4, 'up')}>
  <text x="24" y="241" class="ts">heat → electricity</text><rect x="176" y="228" width="30" height="16" rx="4" class="fc"/><text x="214" y="241" class="ts fc">most is lost</text>
  <text x="24" y="273" class="ts">heat → heating</text><rect x="176" y="260" width="190" height="16" rx="4" class="fd"/><text x="271" y="273" class="mid ts tb fk">nearly all is used</text>
  <text x="200" y="318" class="mid ts tb fb">in Germany, maybe the bigger half of the story</text>
</g>`;

// ---------- 13: Earthquakes ----------
const s13 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>risk 1: earthquakes</text>
<g ${L(1, 'up')}>
  <rect x="24" y="38" width="352" height="86" rx="12" class="fp"/>
  <path d="M190 46 L270 116" class="fn sc s3"/><text x="282" y="110" class="ts fc">an old fault</text>
  <text x="40" y="70" class="ts fa">water pressure</text>${arrow(60, 84, 200, 84, 'a', { size: 7 })}
</g>
<g ${L(2, 'up')}><rect x="24" y="134" width="352" height="40" rx="10" class="fp"/><text x="40" y="159" class="ts tb">Basel, 2006</text><text x="360" y="159" class="end ts fm">small quake · project stopped</text></g>
<g ${L(3, 'up')}><rect x="24" y="180" width="352" height="40" rx="10" class="fp sc"/><text x="40" y="205" class="ts tb">Pohang, 2017</text><text x="360" y="205" class="end ts fc">strong quake · people injured</text></g>
<g ${L(4, 'up')}>
  <circle cx="60" cy="254" r="8" class="fd"/><circle cx="84" cy="254" r="8" class="fb"/><circle cx="108" cy="254" r="8" class="fc"/>
  <text x="128" y="259" class="ts">map faults, small steps, listen</text>
  <text x="200" y="302" class="mid ts tb fb">a smaller risk. Not zero</text>
</g>`;

// ---------- 14: Money ----------
const s14 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>risk 2: money</text>
<g ${L(1, 'up')}>
  <rect x="24" y="42" width="230" height="30" rx="6" class="fc"/><text x="139" y="62" class="mid ts tb fk">drilling</text>
  <rect x="254" y="42" width="122" height="30" rx="6" class="fm" style="opacity:.5"/><text x="315" y="62" class="mid ts">the rest</text>
  <text x="200" y="94" class="mid ts fm">paid before the first kilowatt-hour is sold</text>
</g>
<g ${L(2, 'up')}><text x="200" y="134" class="mid tl tb fb">?</text><text x="200" y="158" class="mid ts">the rock shows itself only after drilling</text></g>
<g ${L(3, 'up')}>
  <path d="M60 178 V250 H340" class="fn sm s1"/><path d="M64 190 C150 194 250 212 336 232" class="fn sc s3"/>
  <text x="200" y="272" class="mid ts fm">heat output over 30 years (a sketch)</text>
</g>
${box(292, 'will the cost per well fall fast enough?', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 15: The scoreboard ----------
const s15 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>where the three ways stand, end of 2026</text>
${row(40, '1', 'made cracks', 'first commercial plant · front runner', 1, {}, 'd')}
${row(108, '2', 'closed loop', 'works · cost not yet convincing', 2, {}, 'b')}
${row(176, '3', 'superhot rock', 'experiments · a decade or more', 2, { d: 4 }, 'c')}
<g ${L(3, 'up')}>
  <text x="24" y="269" class="ts">all geothermal</text><rect x="176" y="256" width="8" height="16" rx="3" class="fd"/><text x="192" y="269" class="ts tb fd">about 17 GW</text>
  <text x="24" y="297" class="ts">solar, added per year</text><rect x="176" y="284" width="190" height="16" rx="4" class="fb"/><text x="271" y="297" class="mid ts tb fk">hundreds of GW</text>
</g>
<text x="200" y="340" class="mid ts tb fb" ${L(4, 'up')}>its job: fill the gaps of sun and wind</text>`;

// ---------- 16: In Germany ----------
const s16 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>and in Germany?</text>
${chips([['around Munich', 24, 116], ['Upper Rhine', 148, 104], ['northern plain', 260, 116]], 42, 1, 'fd')}
<text x="200" y="100" class="mid ts fm" ${L(1, 'up', { d: 4 })}>natural hot water at depth</text>
<g ${L(2, 'up')}>
  <rect x="180" y="114" width="40" height="50" rx="4" class="fn si s3"/><path d="M188 128 H212 M188 138 H212 M188 148 H204" class="fn si"/>
  <text x="200" y="190" class="mid ts tb fb">every town needs a heat plan</text>
</g>
<g ${L(3, 'up')}><text x="200" y="220" class="mid ts">large cities: by mid 2026</text><text x="200" y="242" class="mid ts">smaller towns: by mid 2028</text></g>
${box(266, 'read it before you buy a new heating system', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 17: The short version ----------
const s17 = `
${box(34, 'hot rock is everywhere', 0)}
${box(84, 'new: make cracks, seal a loop, or go deeper', 1)}
${box(134, 'first commercial plant: 2026. Cost: open', 2)}
${box(184, 'always-on power and heat · quakes and cost', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: AI risk, part 3</text>
  <text x="200" y="306" class="mid tm tb">who controls AI?</text>
</g>`;

export default {
  id: '2026-12-13-innovation-07',
  date: '2026-12-13',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 7,
  title: 'Deep geothermal: drilling for heat almost anywhere',
  hook: 'Hot rock lies under every country, yet geothermal power works in only a few lucky places. Three new ways to change that, the first commercial plant of September 2026, and the two risks that remain.',
  level: 2,
  poster: 5,
  voice: 'female',
  scenes: [
    {
      title: 'Under your feet',
      svg: s1,
      lines: [
        'Wherever you are right now, there is a power source under your feet. A few kilometres down, the rock is hot enough to boil water.',
        'This is true in Iceland, and it is true under Berlin, under Texas and under the Sahara. The heat is there day and night, in every season.',
        'There is far more of it than humanity could ever use.',
        { text: 'And yet geothermal energy delivers less than one percent of the world\'s electricity.', de: [['geothermal energy', 'Erdwärme (Geothermie)']] },
        'Today: why that is so, three new ways to change it, and what happened in a desert in Utah this September.',
      ],
    },
    {
      title: 'The deeper, the hotter',
      svg: s2,
      lines: [
        'First the basics. The deeper you go into the Earth, the hotter it gets. Miners have known this for centuries.',
        'As a rule of thumb, the temperature rises by about thirty degrees Celsius with every kilometre. At three kilometres, that makes roughly a hundred degrees.',
        'In some regions it rises much faster. Near volcanoes, you find two hundred degrees quite close to the surface.',
        'Where does the heat come from? Partly it is left over from the birth of the planet. Partly it is made fresh, all the time, by natural radioactive elements in the rock.',
        'Nobody has to mine it or ship it. It is simply there. The only question is how to bring it up.',
      ],
    },
    {
      title: 'The classic way',
      svg: s3,
      lines: [
        'Geothermal power itself is old. In Tuscany, in Italy, steam from the ground has been making electricity for more than a hundred years.',
        { text: 'But the classic method needs three things in the same spot. Hot rock. Water in that rock. And cracks, so that the water can flow.', de: [['permeable', 'durchlässig']] },
        'Then you drill a hole, hot water or steam comes up by itself, and you run a turbine with it.',
        'Nature offers this combination only in a few lucky places: Iceland, Kenya, Indonesia, New Zealand, parts of Italy and California.',
        'Everywhere else, the heat is there, but the rock is dry or tight. That is the whole reason for the one percent.',
      ],
    },
    {
      title: 'The new idea',
      svg: s4,
      lines: [
        'Now look at that list of three again. Heat, water, cracks.',
        'The heat is everywhere. It is the one thing we cannot make, and the one thing we do not have to make.',
        'Water can be brought. Cracks can be made. So the new idea is simple: stop searching for lucky places, and engineer the missing parts.',
        'There are three ways to do it. They differ in how bold they are, and in how far along they are.',
        'Make cracks in the rock. Build a sealed loop of pipes. Or drill much deeper, into rock that is far hotter.',
      ],
    },
    {
      title: 'Shallow and deep',
      svg: s5,
      quiz: {
        q: 'Why does classic geothermal power work in only a few places on Earth?',
        options: [
          { text: 'It needs heat, water and cracks together', correct: true, why: 'Hot rock alone is not enough. The classic method also needs water in the rock and cracks for it to flow through, and nature offers all three together only rarely.' },
          { text: 'The Earth is hot only close to volcanoes', why: 'The rock is hot everywhere, if you go deep enough. Near volcanoes the heat is just closer to the surface, which makes drilling cheaper.' },
          { text: 'Most countries have forbidden deep drilling', why: 'Deep drilling is allowed and common, for example for oil and gas. The limit was geology, not law.' },
          { text: 'The heat in most places is already used up', why: 'Hardly any of it has been touched. The heat is there. What was missing in most places is water and cracked rock.' },
        ],
        explain: 'Think of making tea. You need three things: a hot stove, water, and a kettle that lets the water touch the heat. A hot stove alone gives you no tea. Under the ground, the stove is on everywhere: the rock is hot in every country. But in most places the stove is dry, and the rock is as tight as a block of steel. There is no water, and no way for water to get through. Only in a few places, such as Iceland, has nature put a full kettle on the stove: hot rock, with water in it, and cracks that let the water move. There you drill a hole and steam comes out. Everywhere else, the stove is just as hot. It is simply missing the water and the kettle. The new methods in this episode bring those two along.',
      },
      lines: [
        { text: 'Before we go on, one thing that is often mixed up. Many houses have a geothermal heat pump in the garden. That is a different thing.', de: [['heat pump', 'Wärmepumpe']] },
        'Such a probe goes down about a hundred metres. The ground there has ten or twelve degrees. A heat pump uses electricity to lift that to heating temperature.',
        'It is a very good way to heat a house. But it consumes electricity. It cannot produce any.',
        'Deep geothermal goes down several kilometres, to a hundred or two hundred degrees. That is hot enough to heat a whole town directly, or to drive a turbine.',
        'Today is about the deep kind.',
      ],
    },
    {
      title: 'Way one: make the cracks',
      svg: s6,
      lines: [
        { text: 'Way number one is called an enhanced geothermal system. You pick a place with hot rock that is dry and tight.', de: [['enhanced geothermal system', 'petrothermale Geothermie (EGS)']] },
        { text: 'You drill two wells, two or three kilometres down. At the bottom, the drill turns and continues sideways, for a kilometre or more.', de: [['well', 'Bohrung']] },
        { text: 'Then water is pressed into the rock between the two wells, at high pressure, until thousands of fine cracks open.', de: [['crack', 'Riss']] },
        'Now cold water goes down one well. It seeps through the hot cracks, and comes up the other well at close to two hundred degrees.',
        'At the surface, the heat drives a turbine, and the cooled water goes straight back down. The rock is the boiler. The water only carries the heat.',
      ],
    },
    {
      title: 'Rescued by another industry',
      svg: s7,
      lines: [
        'The idea is fifty years old. For decades, it mostly failed. The cracks went the wrong way, too little water came back, and the wells cost a fortune.',
        'What changed? Another industry solved the same problems for a different purpose: oil and gas from shale rock.',
        'Drilling sideways for kilometres. Opening cracks in many small stages, exactly where you want them. Drill bits that survive hard rock. Sensors that show where the cracks run.',
        'All of this was tested in tens of thousands of wells. The new geothermal companies simply took it over, together with many of the engineers.',
        'And with every well, the crews got faster. One company reports that it cut its drilling time by more than half within a few years.',
      ],
    },
    {
      title: 'Utah, September 2026',
      svg: s8,
      quiz: {
        q: 'What is new about an enhanced geothermal system, compared with the classic kind?',
        options: [
          { text: 'Engineers add the cracks and the water', correct: true, why: 'The classic kind needs nature to supply hot rock, water and cracks. The enhanced kind needs only the hot rock. The cracks are made, and the water is brought.' },
          { text: 'It uses the heat of the sun stored in the soil', why: 'That describes the shallow heat pump in a garden. Deep geothermal uses heat from inside the Earth, kilometres down, which has nothing to do with the sun.' },
          { text: 'It works without drilling any deep wells', why: 'On the contrary. It needs at least two wells, each several kilometres long. Drilling is the largest part of the cost.' },
          { text: 'It takes its heat from volcanoes far away', why: 'It needs no volcano at all. That is the point: it works in ordinary hot rock, which exists under every country.' },
        ],
        explain: 'Go back to the tea. In Iceland, nature has put a full kettle on a hot stove, and people only have to pour. In most other places there is a hot stove and nothing else. For a hundred years, the answer was: then you cannot make tea here. The enhanced method says something different. The stove is the hard part, and the stove is already there. So let us bring our own kettle and our own water. In the rock, the kettle is a web of fine cracks between two wells, opened with water pressure. The water is pumped in from above, and it goes round and round. It still needs deep wells, and it has nothing to do with the sun or with distant volcanoes. What is new is only this: two of the three ingredients are no longer a gift of nature. They are built.',
      },
      lines: [
        'This September, the method passed its first real test. In the desert of Utah, a plant called Cape Station began to feed electricity into the grid.',
        'It is the first enhanced geothermal plant of commercial size anywhere in the world. The first unit delivers about thirty megawatts. That is enough for a small town.',
        'By early next year, the first phase should reach a hundred megawatts. A second phase, four times that size, is under construction.',
        'And buyers are waiting. One of them is Google, which wants power for its data centres that is clean and never switches off.',
        'One plant proves that it works. It does not yet prove that it is cheap. That will be decided in the next two or three years.',
      ],
    },
    {
      title: 'Way two: a sealed loop',
      svg: s9,
      lines: [
        { text: 'Way number two avoids cracks altogether. It is called a closed loop.', de: [['closed loop', 'geschlossener Kreislauf']] },
        'Picture a radiator, upside down and kilometres deep. Sealed pipes run down, sideways through the hot rock, and up again. The fluid inside never touches the rock.',
        'The advantages: no water is pressed into the ground, there is almost no earthquake risk, no water is lost, and it works in any rock.',
        'The weakness: heat only gets in through the pipe wall, and rock conducts heat slowly. So you need many kilometres of pipe for little power.',
        'A first plant of this kind, south of Munich, delivered electricity last December. But this year the company reported problems in building it. So far, it has not reached its targets.',
      ],
    },
    {
      title: 'Way three: superhot rock',
      svg: s10,
      lines: [
        'Way number three is the boldest: go much deeper, to rock of four hundred degrees and more.',
        { text: 'Above about 374 degrees, and under high pressure, water enters a special state: neither liquid nor steam. It then carries far more energy.', say: 'Above about three hundred and seventy-four degrees, and under high pressure, water enters a special state: neither liquid nor steam. It then carries far more energy.', de: [['supercritical', 'überkritisch']] },
        'A single well in such rock could deliver about as much as five to ten normal ones.',
        'The problem is getting there. Normal drill bits wear out quickly in hot, hard rock. The deepest hole ever drilled, in Russia, reached twelve kilometres, and took about twenty years.',
        'So some teams try to drill without a bit. They vaporise the rock with powerful radio waves, a tool borrowed from fusion research. Their record so far: one hundred metres.',
      ],
    },
    {
      title: 'Always on',
      svg: s11,
      quiz: {
        q: 'Why is deep geothermal energy a useful partner for solar and wind power?',
        options: [
          { text: 'It delivers day and night, in any weather', correct: true, why: 'Sun and wind depend on the weather. A geothermal plant runs nearly all the time, so it can cover the hours and weeks when the other two deliver little.' },
          { text: 'It is already cheaper than any other source', why: 'Not yet. Solar and wind are much cheaper per kilowatt-hour today. Geothermal is valuable because of when it delivers, not because of its price.' },
          { text: 'It can be installed quickly on every rooftop', why: 'That is solar power. A deep geothermal plant needs wells several kilometres deep and takes years to plan and build.' },
          { text: 'It stores the surplus power from sunny days', why: 'That is what batteries do. A geothermal plant does not store electricity. It produces its own, steadily, from the heat of the rock.' },
        ],
        explain: 'Think of a football team. Solar and wind are two brilliant strikers. On a good day, they score more cheaply than anyone else. But they have a habit: one of them does not turn up when it is dark, and the other stays at home when the air is still. Sometimes both are missing for a week in winter. A battery is a substitute who can cover for a few hours. What the team also needs is a steady defender who plays every minute of every match, whatever the weather. He is not the cheapest player and not the most spectacular one. But the strikers can shine because he is there. Geothermal is that defender. Its strength is not the price and not the speed of building. Its strength is that it is always on the pitch.',
      },
      lines: [
        'Why go to all this trouble, when solar panels have become so cheap?',
        'Because sun and wind deliver when the weather allows. Batteries can shift power by a few hours. A dark week without wind in January is a different problem.',
        { text: 'A geothermal plant runs day and night, in every season, usually more than ninety percent of the time. Engineers call this firm power.', de: [['firm power', 'gesicherte Leistung']] },
        'It also needs very little land, and no fuel has to be delivered.',
        'An electricity system built on sun and wind needs some partner of this kind. Geothermal is one of the few clean candidates.',
      ],
    },
    {
      title: 'The second prize: heat',
      svg: s12,
      lines: [
        'And there is a second prize, which gets less attention: heat.',
        'About half of all the energy people use is not electricity at all. It is heat: for rooms, for hot water, for factories.',
        { text: 'For heating, you do not need two hundred degrees. Ninety is plenty. So the wells can be shallower, and many more places qualify.', de: [['district heating', 'Fernwärme']] },
        'Munich sits on a natural layer of hot water, and plans to supply most of its district heating from it. Paris has been doing this for decades.',
        'Turning heat into electricity wastes most of it. Using heat as heat wastes almost nothing. In a country like Germany, this may be the bigger half of the story.',
      ],
    },
    {
      title: 'Risk one: earthquakes',
      svg: s13,
      quiz: {
        q: 'Why can an enhanced geothermal project trigger an earthquake?',
        options: [
          { text: 'Water pressure can make a stressed fault slip', correct: true, why: 'Pressing water into deep rock changes the forces there. If an old fault nearby is already under tension, the extra pressure can let it move.' },
          { text: 'The drill makes the whole region vibrate', why: 'Drilling causes only tiny vibrations right at the bit. The quakes that worried people came later, when water was pressed into the rock.' },
          { text: 'Removing heat makes the Earth shrink underneath', why: 'The amount of heat taken out is far too small to change the shape of anything. The cause is pressure on existing faults, not cooling.' },
          { text: 'Hot steam explodes when it reaches the surface', why: 'The hot water comes up inside steel pipes, under control. The risk lies kilometres below, where pressure meets a fault.' },
        ],
        explain: 'Imagine a heavy wardrobe standing on a slightly sloping floor. It does not move, because friction holds it. It has stood there for a hundred years. Now someone pours soapy water under its feet. Nothing pushed the wardrobe. But the friction is gone, and it slides. A fault deep in the rock is like that wardrobe. Two blocks of rock press against each other, and the tension has been building for thousands of years. Friction keeps them in place. When water is pressed in at high pressure, it gets into the fault and pushes the two sides a little apart. The grip weakens, and the fault can slip. The water did not create the energy of the quake. It only released what was already stored. That is why projects now look for such faults first, and stay away from them.',
      },
      lines: [
        { text: 'Now the risks. The first one has a name: earthquakes.', de: [['induced earthquake', 'ausgelöstes Erdbeben']] },
        'Pressing water into deep rock changes the forces there. If an old fault is nearby and already under stress, it can slip.',
        'In Basel in two thousand and six, a project shook the city with a small quake. Nobody was hurt, but the project was stopped for good.',
        'In Pohang in South Korea, in twenty seventeen, a much stronger quake injured dozens of people. Investigators linked it to a geothermal project nearby.',
        'Today, projects map the faults first, press in many small steps, and listen with sensors. If the ground gets restless, they slow down or stop. The risk is smaller. It is not zero.',
      ],
    },
    {
      title: 'Risk two: money',
      svg: s14,
      lines: [
        'The second risk is money.',
        'Most of the cost of a geothermal plant is the drilling. And all of it must be paid before the first kilowatt-hour is sold. Remember the cash valley from the episode on cash flow.',
        'Worse: you only know what the rock is really like once you have drilled. A well that delivers half the expected flow can sink a project.',
        'And the rock around a well slowly cools. A field is designed for twenty or thirty years. After that, it needs a long rest, or new wells nearby.',
        'So the open question for the next few years is not: does it work? It is: does the cost per well fall fast enough?',
      ],
    },
    {
      title: 'The scoreboard',
      svg: s15,
      lines: [
        'So where does each of the three ways stand at the end of twenty twenty-six?',
        'Made cracks: the first commercial plant is running, and several hundred megawatts are under contract. This is the front runner.',
        'Closed loops: shown to work, but not yet at a convincing cost. Superhot rock: still in the experimental stage, and probably a decade or more away.',
        'And keep the scale in mind. All geothermal power plants in the world together have about seventeen gigawatts. Solar power adds many times that in a single year.',
        'Geothermal will not replace sun and wind. Its job is to fill the gaps they leave.',
      ],
    },
    {
      title: 'And in Germany?',
      svg: s16,
      lines: [
        'What does this mean for you, in Germany?',
        'Three regions have naturally hot water at depth: the area around Munich, the Upper Rhine valley, and the north German plain. Most projects are there.',
        { text: 'And here is something practical. Every German town must now draw up a heat plan: how will the buildings here be heated without gas and oil?', de: [['heat plan', 'kommunale Wärmeplanung']] },
        'Large cities had to finish theirs by the middle of this year. Smaller towns have until twenty twenty-eight.',
        'If you own a building, look at that plan before you invest in a new heating system. It shows whether district heating is planned for your street, and from which source.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Hot rock is everywhere. Classic geothermal needed water and cracks as well, and so it worked only in a few lucky places.',
        'The new approach adds what is missing: cracks made by engineers, a sealed loop of pipes, or one day much deeper and hotter wells.',
        'The first commercial plant with made cracks started this September. Whether it becomes cheap is the open question.',
        'Its value is power and heat that are always there. Its risks are earthquakes and the cost of drilling.',
        'Tomorrow, back to artificial intelligence: who actually controls it? Rules, labs and governments.',
      ],
    },
  ],
  takeaways: [
    'The rock gets about 30 °C hotter per kilometre of depth, everywhere. Classic geothermal also needs water and cracked rock, which is rare.',
    'Enhanced geothermal makes the cracks and brings the water: two wells, drilled sideways, with fractured hot rock in between.',
    'Cape Station in Utah went on the grid in September 2026 as the first commercial-size plant of this kind. Whether it gets cheap is still open.',
    'Closed loops avoid cracks and quakes but collect heat slowly. Superhot rock promises much more energy per well but needs new drilling methods.',
    'The value: power around the clock as a partner for sun and wind, and heat for district heating, where 90 °C is enough.',
    'The risks: triggered earthquakes (Basel 2006, Pohang 2017) and high drilling costs that must be paid up front.',
  ],
  sources: [
    'Fervo Energy, Cape Station: first power 24 September 2026, commercial operation 30 September 2026 (reports by ThinkGeoEnergy, Power Engineering, IEEE Spectrum)',
    'Eavor, Geretsried (Bavaria): first grid power December 2025; 2026 reports on execution problems (Eavor technical update, ThinkGeoEnergy, POWER Magazine)',
    'Quaise Energy (2025): 100 metres drilled in granite with millimetre waves; Kola Superdeep Borehole: 12.2 km',
    'Basel 2006 and Pohang 2017: Korean government commission report (2019) linking the Pohang earthquake to the geothermal project',
    'German Heat Planning Act (Wärmeplanungsgesetz): municipal heat plans by 30 June 2026 for large cities, by 30 June 2028 for smaller towns',
    'The charts on drilling time, weekly power and heat output are sketches, not data. World geothermal capacity and energy shares are rounded',
  ],
};
