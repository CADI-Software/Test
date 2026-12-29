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
const rbox = (x, y, w, t, c = 'i', h = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="fp s${c}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="mid ts">${t}</text>`;
const who = (y, what, by, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="40" rx="10" class="fp"/><text x="40" y="${y + 25}" class="ts">${what}</text><text x="360" y="${y + 25}" class="end ts tb f${c}">${by}</text></g>`;
const bar = (y, label, w, c, val = '', x0 = 130) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;

const sat = (x, y, c = 'i') => `<rect x="${x - 17}" y="${y - 2}" width="10" height="4" class="fa"/><rect x="${x + 7}" y="${y - 2}" width="10" height="4" class="fa"/><rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="2" class="f${c}"/>`;
const dish = (x, y) => `<rect x="${x - 2}" y="${y + 3}" width="4" height="10" class="fm"/><rect x="${x - 22}" y="${y - 4}" width="44" height="7" rx="3" class="fi"/>`;
const station = (x, y) => `<rect x="${x - 2}" y="${y + 1}" width="4" height="12" class="fm"/><path d="M${x - 14} ${y - 10} Q${x} ${y + 12} ${x + 14} ${y - 10} Z" class="fa"/>`;
const earth = `<circle cx="64" cy="110" r="40" class="fp sa"/><text x="64" y="115" class="mid ts">Earth</text>`;

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>internet from the sky</text>
${chips([['a farm', 60, 84], ['a ship', 158, 84], ['a plane', 256, 84]], 40, 0, '', 0.8, 2.2)}
<g ${L(1, 'up')}>
  ${sat(200, 106)}
  <line x1="200" y1="114" x2="200" y2="172" class="sb s1 dash"/>
  ${dish(200, 180)}
  <text x="200" y="212" class="mid ts">a flat dish · the size of a pizza box</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="260" class="mid tx tb fb">11,000+</text>
  <text x="200" y="284" class="mid ts fm">satellites of one company · 10 years ago: 0</text>
</g>
<text x="200" y="312" class="mid ts" ${L(3, 'up')}>before: 3 satellites covered almost the Earth</text>
${chips([['how it works', 24, 110], ['the limits', 142, 94], ['a crowded sky', 244, 120]], 326, 4, 'fb', 0.4, 1.2)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the old way: far out</text>
<g ${L(1, 'up')}>
  ${earth}
  <line x1="104" y1="110" x2="308" y2="110" class="sm s1 dash"/>
  ${sat(329, 110)}
  <text x="208" y="98" class="mid ts tb fb">36,000 km</text>
  <text x="208" y="132" class="mid ts fm">drawn to scale</text>
</g>
${who(176, 'one orbit = one day', 'stands still in the sky', 'a', 2)}
${who(222, 'your dish', 'mounted once, never moved', 'm', 3)}
${who(268, 'coverage', '3 satellites ≈ the whole Earth', 'd', 4)}`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the price of distance: time</text>
${box(40, 'light: 300,000 km per second', 1)}
<g ${L(2, 'up')}>
  ${sat(200, 108)}
  <line x1="74" y1="190" x2="194" y2="114" class="sb s1"/><line x1="206" y1="114" x2="326" y2="184" class="sb s1"/>
  ${dish(70, 196)}${station(330, 194)}
  <text x="70" y="226" class="mid ts">you</text><text x="330" y="226" class="mid ts">station</text>
  <text x="200" y="176" class="mid ts tb fb">4 × 36,000 km</text>
  <text x="200" y="196" class="mid ts">≈ half a second</text>
</g>
${who(244, 'measured delay (latency)', 'about 0.68 s', 'c', 3)}
${chips([['video call: stumbles', 24, 164], ['games: unplayable', 196, 148]], 298, 4, 'fc', 3, 2)}
<text x="200" y="354" class="mid ts fm" ${L(4, 'up')}>a film: no problem</text>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the idea: come closer</text>
<g ${L(1, 'up')}>
  ${earth}
  <line x1="104" y1="110" x2="308" y2="110" class="sm s1 dash"/>
  ${sat(329, 110, 'm')}
  <text x="329" y="92" class="mid ts fm">old</text>
  <circle cx="108" cy="110" r="3.5" class="fb"/>
  ${arrow(150, 148, 114, 116, 'b', { size: 7 })}
  <text x="154" y="160" class="ts tb fb">new: 500 km</text>
  <text x="310" y="160" class="mid ts fm">drawn to scale</text>
</g>
<text x="200" y="208" class="mid tl tb fb" ${L(2, 'up')}>65 × closer</text>
<g ${L(3, 'up')}>
  ${bar(234, 'old: far out', 190, 'c', '0.68 s')}
  ${bar(262, 'new: close', 13, 'd', '0.045 s')}
</g>
<text x="200" y="322" class="mid ts tb" ${L(4, 'up')}>video calls work · games work</text>`;

// ---------- 5 ----------
const dots = [30, 64, 132, 166, 234, 268, 302, 336, 370].map((x, i) => `<g ${L(3, 'pop', { d: 0.3 + i * 0.4 })}>${sat(x, Math.round(160 + ((x - 200) / 200) ** 2 * 40))}</g>`).join('');
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the catch: it cannot stand still</text>
<path d="M0 330 Q200 270 400 330" class="fn sa s3" ${L(0, 'up')}/>
<g ${L(0, 'up', { d: 2.5 })}>
  <text x="200" y="52" class="mid ts">27,000 km/h · around the Earth in 90 minutes</text>
  ${sat(98, 170)}${arrow(84, 150, 126, 145, 'b', { size: 7 })}
</g>
<g ${L(1, 'up')}>
  <polygon points="200,166 150,302 250,302" class="fb" opacity="0.18"/>
  ${sat(200, 160)}${dish(200, 292)}
  <text x="200" y="338" class="mid ts">a small patch · over you for a few minutes</text>
</g>
${dots}
<text x="200" y="96" class="mid tm tb fb" ${L(3, 'up', { d: 4 })}>always one above you → thousands</text>
<text x="200" y="122" class="mid ts tb fa" ${L(4, 'up')}>close = fast · close = very many</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the dish that follows</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${sat(110, 84)}<text x="110" y="62" class="mid ts fm">satellite A, leaving</text>
  ${dish(200, 218)}
</g>
<text x="200" y="252" class="mid ts" ${L(1, 'up')}>a flat antenna · no moving parts</text>
${who(266, 'phased array', 'steers the beam electronically', 'a', 1, { d: 4 })}
<line x1="196" y1="211" x2="114" y2="92" class="sb s3" ${L(2, 'up')}/>
<g ${L(2, 'up', { d: 3.5 })}>
  ${sat(290, 84)}<text x="290" y="62" class="mid ts fm">satellite B, arriving</text>
  <line x1="204" y1="211" x2="286" y2="92" class="sd s3 dash"/>
</g>
<text x="270" y="166" class="ts tb fd" ${L(3, 'up')}>handover</text>
${box(318, 'like a relay race: the baton never stops', 4)}`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the whole path</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${sat(200, 84)}
  <line x1="74" y1="222" x2="194" y2="90" class="sb s3"/>
  ${dish(70, 228)}<text x="70" y="258" class="mid ts">you</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="62" class="mid ts fm">only a mirror in the sky</text>
  <line x1="206" y1="90" x2="324" y2="214" class="sb s3"/>
  ${station(326, 226)}<text x="322" y="258" class="mid ts">ground station</text>
</g>
<g ${L(2, 'up')}>
  <line x1="326" y1="264" x2="326" y2="280" class="sa s3"/>
  ${rbox(264, 280, 112, 'the internet', 'a', 34)}
  <text x="252" y="302" class="end ts fm">by normal cable</text>
</g>
<text x="200" y="336" class="mid ts tb" ${L(3, 'up')}>the satellite must see both at once</text>
<text x="200" y="358" class="mid ts tb fc" ${L(4, 'up')}>mid-ocean: no station within reach</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>lasers between satellites</text>
<g ${L(0, 'up', { d: 1 })}>
  <path d="M0 230 Q200 190 400 230" class="fn sa s3"/>
  <text x="200" y="232" class="mid ts fm">ocean</text>
  ${[70, 160, 250, 340].map(x => sat(x, 84)).join('')}
  <path d="M46 207 h28 l-5 8 h-18 z" class="fi"/><text x="60" y="240" class="mid ts">ship</text>
  <line x1="60" y1="203" x2="70" y2="92" class="sb s3"/>
</g>
<g ${L(0, 'up', { d: 4 })}>
  <line x1="90" y1="84" x2="140" y2="84" class="sc s3"/><line x1="180" y1="84" x2="230" y2="84" class="sc s3"/><line x1="270" y1="84" x2="320" y2="84" class="sc s3"/>
  <text x="205" y="64" class="mid ts tb fc">laser links</text>
</g>
<g ${L(1, 'up')}>
  ${station(350, 210)}
  <line x1="341" y1="92" x2="349" y2="198" class="sb s3"/>
  <text x="376" y="246" class="end ts">ground station</text>
</g>
<text x="200" y="270" class="mid ts" ${L(2, 'up')}>ships · planes · stations near the poles</text>
${who(284, 'light in glass fibre', 'about 1/3 slower', 'd', 3)}
<text x="200" y="350" class="mid ts tb fb" ${L(4, 'up')}>long distances: space can beat the sea cable</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why now?</text>
<text x="200" y="54" class="mid ts fc" ${L(0, 'up', { d: 2 })}>1990s: tried · the companies went bankrupt</text>
${who(72, 'the rocket', 'lands and flies again', 'b', 1)}
${who(118, 'one launch', 'dozens of satellites', 'b', 2)}
${who(164, 'the factory', 'several satellites per day', 'b', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="246" class="mid tm tb fd">the price per satellite fell</text>
  <text x="200" y="272" class="mid ts">thousands became affordable</text>
</g>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>where it stands · end of 2026</text>
<text x="200" y="50" class="mid ts" ${L(0, 'up', { d: 2.5 })}>the leader: Starlink (USA)</text>
<g ${L(1, 'up')}>
  <text x="200" y="98" class="mid tx tb fb">11,000+</text>
  <text x="200" y="122" class="mid ts fm">of its satellites in orbit (trackers)</text>
</g>
${who(138, 'launched in total', 'about 13,100', 'm', 1, { d: 3.5 })}
${who(184, 'already burned up', 'about 2,000', 'c', 2)}
${who(230, 'customers worldwide', '13.6 million', 'd', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="304" class="mid ts tb fb">more than half of all working satellites</text>
  <text x="200" y="326" class="mid ts fm">belong to this one company (estimate)</text>
</g>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the limits</text>
${who(40, 'one satellite beam', 'shared by everyone below', 'c', 1)}
<g ${L(1, 'up', { d: 4 })}>${card(24, 92, 88, 'd', 'd', 'countryside', 'few users', '→ a lot for each')}</g>
<g ${L(2, 'up')}>${card(206, 92, 88, 'c', 'c', 'big city', 'thousands of users', '→ little for each')}</g>
${who(194, 'the dish needs', 'a free view of the sky', 'm', 3)}
${box(248, 'where fibre exists, fibre wins', 4, {}, 'ts tb fb')}
<text x="200" y="318" class="mid ts" ${L(4, 'up', { d: 5 })}>satellites fill the gaps</text>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the others</text>
${who(40, 'Starlink (USA)', '11,000+', 'd', 0, { d: 1.5 })}
${who(86, 'Eutelsat OneWeb (Europe)', 'about 650', 'a', 1)}
${who(132, 'Amazon Leo (USA)', '450+ of 3,232 planned', 'b', 2)}
${who(178, 'IRIS² (EU)', 'signed · 348 planned · 2030', 'e', 3)}
${who(224, 'China', 'own networks · not checked', 'm', 4)}
<text x="200" y="296" class="mid ts tb fb" ${L(4, 'up', { d: 4 })}>the distance to number one is large</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>who holds the switch?</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <text x="200" y="62" class="mid tl tb fe">€15.6 billion</text>
  <text x="200" y="84" class="mid ts fm">estimated cost of the EU network</text>
</g>
${box(100, 'one private company decides who gets a signal', 1, {}, 'ts tb fc')}
${who(154, 'war in Ukraine', 'a lifeline · and a lesson', 'm', 2)}
${chips([['floods', 24, 80], ['earthquakes', 112, 112], ['cut cables', 232, 104]], 208, 3, '', 0.5, 1.2)}
<text x="200" y="266" class="mid ts" ${L(3, 'up', { d: 4 })}>often the only network left</text>
<g ${L(4, 'up')}>
  <text x="200" y="306" class="mid tm tb fb">sovereignty</text>
  <text x="200" y="330" class="mid ts">who controls basic infrastructure?</text>
</g>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a crowded sky</text>
<g ${L(1, 'up')}>
  <text x="200" y="74" class="mid tx tb fc">355,000</text>
  <text x="200" y="98" class="mid ts fm">course changes in one year · one network</text>
</g>
${who(114, 'compared with 2024', 'more than 3 ×', 'c', 2)}
${who(160, 'per satellite', 'almost one a week', 'c', 2, { d: 4 })}
${who(206, 'others who share their path', 'about half', 'm', 3)}
<g ${L(4, 'up')}>
  ${rbox(24, 264, 88, '1 crash', 'c')}${rbox(142, 264, 88, 'fragments', 'c')}${rbox(260, 264, 116, 'more crashes', 'c')}
  ${arrow(116, 284, 136, 284, 'm', { size: 7 })}${arrow(234, 284, 254, 284, 'm', { size: 7 })}
  <text x="200" y="336" class="mid ts tb fc">a chain reaction · the feared worst case</text>
</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the built-in broom</text>
${who(40, 'at 500 km', 'still a trace of air', 'a', 0, { d: 2 })}
${who(84, 'a dead satellite', 'burns up within years', 'd', 1)}
${who(128, 'far higher up', 'junk stays for centuries', 'c', 1, { d: 5 })}
${who(172, 'in 2026', 'thousands moved: 550 → 480 km', 'b', 2)}
${who(216, 'life of a satellite', 'about 5 years', 'm', 3)}
${chips([['burned metal in the upper air?', 24, 230]], 270, 4, 'fc', 1.5)}
${chips([['bright streaks for astronomers', 24, 230]], 312, 4, 'fc', 4.5)}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what comes next · and for you</text>
${who(40, 'direct to a normal phone', 'today: mostly texts', 'b', 0, { d: 2.5 })}
${who(86, 'calls and data from space', 'announced', 'm', 1)}
<g ${L(2, 'up')}>${card(24, 146, 92, 'd', 'd', 'worth it', 'countryside · boat', 'camper · backup')}</g>
<g ${L(3, 'up')}>${card(206, 146, 92, 'c', 'c', 'not worth it', 'where fibre or', 'good cable exists')}</g>
<text x="200" y="286" class="mid ts fm" ${L(4, 'up')}>prices change quickly · not checked today</text>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'close = fast · but close = thousands', 0)}
${box(84, 'flat dish hands over · lasers pass data on', 1)}
${box(134, 'cheap rockets made it affordable', 2)}
${box(184, 'fills the gaps · the sky needs rules', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Growing a company</text>
  <text x="200" y="306" class="mid tm tb">meetings: few, short and useful</text>
</g>`;

export default {
  id: '2026-12-29-innovation-11',
  date: '2026-12-29',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 11,
  title: 'Satellite internet: how thousands of small satellites cover the Earth',
  hook: 'For decades, three satellites were enough to cover almost the whole Earth. Today, one company alone flies more than eleven thousand. The reason is a simple trade: a satellite that is close answers fast, but it cannot stand still.',
  level: 2,
  poster: 4,
  voice: 'female',
  scenes: [
    {
      title: 'Internet from the sky',
      svg: s1,
      lines: [
        'A farm far from the next town. A ship in the middle of the Atlantic. A plane above the clouds. All three now have fast internet.',
        'It comes from a flat dish, not much bigger than a pizza box, that looks up at the sky.',
        'Above it fly more than eleven thousand satellites of a single company. Ten years ago, not one of them existed.',
        'Why so many? For decades, three satellites were enough to cover almost the whole Earth.',
        'Today: how it works, where its limits are, and why the sky is getting crowded.',
      ],
    },
    {
      title: 'The old way',
      svg: s2,
      lines: [
        'Internet by satellite is not new. But the old way works very differently.',
        'The classic satellite flies very high: about thirty-six thousand kilometres above the equator. That is almost three times the width of the Earth.',
        { text: 'At exactly this height, one orbit takes one day. So it turns together with the Earth, and from the ground it seems to stand still. This is the geostationary orbit.', de: [['geostationary orbit', 'geostationäre Umlaufbahn']] },
        'That is practical. You mount your dish once, point it at the satellite, and never touch it again.',
        'And from so far away, one satellite sees more than a third of the planet. Three of them cover nearly everything.',
      ],
    },
    {
      title: 'The price of distance',
      svg: s3,
      lines: [
        'But the distance has a price. And the price is time.',
        'Light is fast: three hundred thousand kilometres per second. Yet thirty-six thousand kilometres is far, even for light.',
        'Your click travels up to the satellite and down to a station. The answer goes up again and down to you. Four long trips, together about half a second.',
        { text: 'Measured in practice, the delay is nearly seven tenths of a second. The technical word for this delay is latency.', de: [['latency', 'Latenz (Verzögerung)']] },
        'For a film, that does not matter. But in a video call, you keep talking over each other. And online games become unplayable.',
      ],
    },
    {
      title: 'Come closer',
      svg: s4,
      lines: [
        'The solution sounds simple: bring the satellites closer. Much closer.',
        { text: 'The new satellites fly only about five hundred kilometres high. That is called low Earth orbit. In this drawing, which is to scale, they almost touch the ground.', de: [['low Earth orbit', 'erdnahe Umlaufbahn']] },
        'That is about sixty-five times closer than the old ones. The trip for the signal shrinks from a long journey to a short hop.',
        'The measured delay falls to around forty-five thousandths of a second. That is in the range of a normal cable connection.',
        'Video calls work, games work. So why did nobody do this from the start?',
      ],
    },
    {
      title: 'The catch',
      svg: s5,
      lines: [
        'Because closeness has a catch. A low satellite cannot stand still. To stay up, it must race: twenty-seven thousand kilometres per hour, once around the Earth in about ninety minutes.',
        'Seen from your house, it rises, crosses the sky and is gone again within a few minutes. And because it is so low, it only sees a small patch of the Earth.',
        'So when one leaves, the next one must already be there. Above every place, at every moment.',
        { text: 'Do the sum for the whole planet, and you do not need three satellites. You need thousands. Such a swarm is called a constellation.', de: [['constellation', 'Konstellation (Satellitenverbund)']] },
        'That is the trade at the heart of this technology. Close means fast. But close also means: very, very many.',
      ],
    },
    {
      title: 'The dish that follows',
      svg: s6,
      lines: [
        'This creates a new problem on the ground. Your dish can no longer point at one fixed spot. Its target keeps moving.',
        { text: 'The answer is a flat antenna with no moving parts. It is made of many tiny antennas that work together and steer the beam electronically. Engineers call it a phased array.', de: [['phased array', 'Phased-Array-Antenne']] },
        'It follows one satellite across the sky. Before that one disappears, the beam jumps to the next. You notice nothing.',
        { text: 'This jump is called a handover. Your phone does the same when you drive from one mobile mast to the next.', de: [['handover', 'Übergabe (Handover)']] },
        'Think of a relay race. The runners change all the time, but the baton never stops.',
      ],
    },
    {
      title: 'The whole path',
      svg: s7,
      quiz: {
        q: 'Three far-away satellites can cover almost the whole Earth. Why does a network in low orbit need thousands?',
        options: [
          { text: 'Each one sees only a small area and is gone within minutes', correct: true, why: 'A low satellite is close to the ground, so it sees only a small patch, and it races across the sky. To have one above every place at every moment, you need a great many.' },
          { text: 'Low satellites are much weaker, so many must work together for one customer', why: 'Being close actually makes the signal stronger, not weaker. The large number has to do with coverage: where a satellite is, and for how long.' },
          { text: 'Every customer needs a satellite of their own', why: 'One satellite serves many customers at the same time. Millions of customers share some thousands of satellites.' },
          { text: 'The law demands a minimum number per country', why: 'There is no such law. The number follows from physics: low height, small view, high speed.' },
        ],
        explain: 'Imagine a lamp. Hang it on a very tall mast, and it lights the whole market square. One lamp is enough. Now hold a torch just above the ground. It lights only a small circle. To light the whole square with torches held that low, you need a great many of them. That is the first reason: a satellite at 500 km sees only a small patch of the Earth, while one at 36,000 km sees more than a third of the planet. The second reason makes it worse. The far-away satellite turns together with the Earth, so it always hangs above the same place. The low one cannot do that. It has to fly at about 27,000 km/h to stay up, so it crosses your sky in a few minutes and is gone. Imagine the people with the torches are all running across the square. To keep every corner lit at every moment, the next runner must arrive before the last one leaves. Small view plus constant movement: together, that turns three satellites into thousands. It has nothing to do with weak signals, with one satellite per customer, or with any law.',
      },
      lines: [
        'Now the whole path. Your dish sends your request up to the satellite.',
        { text: 'But the satellite is not the internet. It is only a mirror in the sky. It sends your data down again, to a ground station that is connected to the cable network.', de: [['ground station', 'Bodenstation']] },
        'From there, your request travels through normal cables to the website, and the answer comes back the same way.',
        'So in the simple version, the satellite must see two things at once: you, and a ground station.',
        'On land, that is easy. In the middle of an ocean, it fails. There is no station within reach.',
      ],
    },
    {
      title: 'Lasers in space',
      svg: s8,
      lines: [
        { text: 'The newer satellites solve this with light. Each one is connected to its neighbours by laser beams. These are called laser links.', de: [['laser link', 'Laserverbindung']] },
        'Now data can hop from satellite to satellite, across a whole ocean, until one of them sees a ground station.',
        'That is how ships, planes and research stations near the poles get a connection.',
        'And there is a bonus. In a glass fibre, light is about a third slower than in empty space.',
        'So over very long distances, a path through space can, in principle, even beat the cable on the sea floor.',
      ],
    },
    {
      title: 'Why now',
      svg: s9,
      lines: [
        'The idea is old. It was tried in the nineteen nineties, and the companies went bankrupt. Why does it work now?',
        { text: 'Reason one: the rocket became reusable. In the past, it was thrown away after one flight. Today, the main part lands and flies again, dozens of times.', de: [['reusable rocket', 'wiederverwendbare Rakete']] },
        'Reason two: one launch carries dozens of satellites at once, stacked flat like plates.',
        { text: 'Reason three: mass production. Satellites are no longer built by hand over years. They come from a production line, several per day.', de: [['mass production', 'Serienfertigung']] },
        'Together, this made the price per satellite fall so far that thousands became affordable.',
      ],
    },
    {
      title: 'Where it stands',
      svg: s10,
      lines: [
        'Where does it stand at the end of twenty twenty-six? The leader is the American network Starlink.',
        'Trackers count more than eleven thousand of its satellites in orbit. About thirteen thousand were launched in total.',
        'The difference is no accident. Around two thousand have already come down and burned up. We will come back to that.',
        'The company reports more than thirteen million customers around the world.',
        'And by common estimates, this one company now runs more than half of all working satellites in the sky.',
      ],
    },
    {
      title: 'The limits',
      svg: s11,
      quiz: {
        q: 'Why do video calls stumble over the old, far-away satellites, even when the connection carries plenty of data?',
        options: [
          { text: 'The signal has a very long way to travel', correct: true, why: 'Up and down, there and back: four trips of 36,000 km each. Even at the speed of light, that takes about half a second, and in practice a little more.' },
          { text: 'The satellite can only send a little data per second', why: 'That would be a question of speed, not of delay. A connection can carry a lot of data and still answer late, like a wide pipe that is very long.' },
          { text: 'Clouds block the signal most of the time', why: 'Heavy rain can weaken the signal, but that is not the cause of the constant delay. The delay is there under a clear sky too.' },
          { text: 'The dish must keep turning to follow the satellite across the sky', why: 'It is the other way round: the far-away satellite seems to stand still, so the dish never moves. Following is the problem of the low satellites.' },
        ],
        explain: 'You know this effect from the television news. The presenter in the studio asks a question, and the reporter far away just stands there, nods, and only then begins to answer. That pause is the travel time of the signal. With a geostationary satellite, every signal has to climb 36,000 km and come down again. Your question does that once, and the answer does it once more. Light needs about half a second for these four trips, and the equipment adds a little. Measured in practice, it is nearly 0.7 seconds. Important: this has nothing to do with how much data fits through the connection. Think of a water pipe. A wide pipe delivers a lot of water per second, and a film downloads fine. But if the pipe is very long, the first drop still arrives late. Speed is the width of the pipe; latency is its length. In a conversation, length is what you feel. And the dish is not the cause either: for these satellites, it never moves at all. The only cure is a shorter pipe, and that is exactly what low satellites are.',
      },
      lines: [
        'Now the limits. And the first one surprises many people.',
        { text: 'A satellite spreads its capacity over everyone beneath it. In the countryside, that is a few users, and each gets a lot.', de: [['capacity', 'Kapazität']] },
        'In a big city, there would be thousands under the same beam. Each would get very little. So this technology is weakest exactly where most people live.',
        'The dish also needs a free view of the sky. Trees, walls and deep street canyons interrupt the signal.',
        { text: 'That is why it does not replace cables. Where glass fibre exists, fibre wins: faster, steadier, usually cheaper. Satellites fill the gaps.', de: [['glass fibre', 'Glasfaser']] },
      ],
    },
    {
      title: 'The others',
      svg: s12,
      lines: [
        'Who else is building? Several, but the distance to number one is large.',
        'The European company Eutelsat runs a network called OneWeb, with about six hundred and fifty satellites, mainly for companies and governments.',
        'Amazon is building one called Leo: over four hundred and fifty satellites so far, of more than three thousand planned. It missed an official deadline this summer and was given more time.',
        'The European Union signed the contract for its own network in August. Its name: Iris Squared. Three hundred and forty-eight satellites, with services planned from twenty thirty.',
        'China is building large networks of its own too. I could not confirm current numbers for them today.',
      ],
    },
    {
      title: 'Who holds the switch',
      svg: s13,
      lines: [
        'Why would Europe spend more than fifteen billion euros on something that already exists?',
        'Because of a simple fact: today, one private company decides who gets a signal, and where.',
        'In the war in Ukraine, satellite internet became a lifeline. And the world saw that the decisions of a single company can matter on a battlefield.',
        'After floods, earthquakes or attacks on cables, it is often the only network left. Governments do not want to depend on someone else for that.',
        { text: 'So this is not only about fast internet for farms. It is about sovereignty: who controls a basic piece of infrastructure.', de: [['sovereignty', 'Souveränität (Unabhängigkeit)']] },
      ],
    },
    {
      title: 'A crowded sky',
      svg: s14,
      lines: [
        'More satellites mean more traffic. And up there, nobody can brake.',
        { text: 'In one year, the satellites of this one network changed course about three hundred and fifty-five thousand times. Each time, the aim was collision avoidance.', de: [['collision avoidance', 'Ausweichmanöver']] },
        'That is more than three times as many as in twenty twenty-four. On average, every satellite has to dodge something almost every week.',
        'The company says the main danger is missing information: only about half of the other operators share where their satellites are heading.',
        { text: 'The fear behind it: one crash creates thousands of fragments, called space debris, which cause more crashes. A chain reaction that could make an orbit unusable.', de: [['space debris', 'Weltraumschrott']] },
      ],
    },
    {
      title: 'The built-in broom',
      svg: s15,
      quiz: {
        q: 'A ship in the middle of the ocean has no ground station anywhere near. How does its data reach the internet?',
        options: [
          { text: 'Satellites pass it on by laser until one sees a station', correct: true, why: 'The newer satellites are linked to their neighbours by laser. The data hops from one to the next, across the ocean, until a satellite is above a ground station.' },
          { text: 'The satellite stores the data and delivers it when it next flies over land', why: 'That would mean waiting many minutes for every click. The data is not stored; it is passed on at once, at the speed of light.' },
          { text: 'The dish on the ship sends it straight to a station on land', why: 'The Earth is round: a station thousands of kilometres away lies far below the horizon. The dish can only reach what is above it.' },
          { text: 'It is sent up to a far-away satellite first', why: 'That would bring back the long delay that low satellites were built to avoid. The network stays in low orbit and uses its own links.' },
        ],
        explain: 'Think of a bucket chain at a fire, in the days before fire engines. Nobody runs the whole way from the well to the burning house. People stand in a line, and each one hands the bucket to the next. The water moves, the people stay roughly where they are. Laser links work in the same way. In the simple version of the network, a satellite is only a mirror: it must see you and a ground station at the same moment. In the middle of an ocean, that is impossible, because there is no station within its view. So the newer satellites carry lasers that connect each one to its neighbours. The data from the ship goes up to the satellite above it, and is then handed along the chain, from satellite to satellite, until one of them is above a ground station on land. There, it goes down and into the normal cable network. Nothing is stored and delivered later; each hop takes only thousandths of a second. The dish on the ship cannot reach the land directly, because the Earth curves away. And no far-away satellite is involved, since that would bring back the long delay.',
      },
      lines: [
        'Here, the low orbit has an advantage. At five hundred kilometres, there is still a trace of air.',
        'It slows everything down a little. A dead satellite sinks by itself and burns up within a few years. Far higher up, junk stays for centuries.',
        'This year, the company is even moving thousands of satellites lower, from five hundred and fifty to four hundred and eighty kilometres.',
        'The other side: a satellite only lives about five years. Around two thousand have burned up already, and the swarm must be renewed all the time.',
        'Open questions remain. What does all the burned metal do in the upper air? And astronomers find bright streaks in their images.',
      ],
    },
    {
      title: 'Next, and for you',
      svg: s16,
      lines: [
        'What comes next? The dish disappears. Satellites begin to talk directly to a normal phone.',
        'Today, that mostly means text messages in places without any mast. Calls and real data are announced for the coming years.',
        'And for you? It is worth it in the countryside without good cable, on a boat, in a camper, or as a backup for a company.',
        'It is not worth it where fibre or good cable is available. There, you would usually pay more for less.',
        'And one honest note: prices and offers change quickly. I did not check them for this episode.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Close satellites answer fast, but they race across the sky. So you need thousands of them.',
        'A flat dish hands over from one to the next. Lasers pass the data on, until a ground station is in sight.',
        'Reusable rockets and mass production made this affordable. One company is far ahead, and governments are trying to catch up.',
        'It fills the gaps that cables leave. And the crowded sky needs rules that do not exist yet.',
        'Tomorrow, in Growing a company: meetings. How to keep them few, short and useful.',
      ],
    },
  ],
  takeaways: [
    'Old satellite internet: one satellite 36,000 km out that seems to stand still. Wide coverage, but a delay (latency) of nearly 0.7 seconds.',
    'New satellite internet: about 500 km high, 65 times closer, delay around 0.045 seconds. But a low satellite races around the Earth and sees only a small patch, so thousands are needed.',
    'A flat dish steers its beam electronically and hands over from satellite to satellite. Data goes down to a ground station, or hops between satellites by laser.',
    'It became affordable through reusable rockets, dozens of satellites per launch and mass production. Starlink has 11,000+ satellites in orbit and reports 13.6 million customers.',
    'Limits: capacity is shared by everyone under a beam, so it is weak in cities. Where fibre exists, fibre wins. Satellites fill the gaps.',
    'Open issues: one company dominates (the EU plans its own network, IRIS², from 2030), and the sky is crowded: about 355,000 course changes in one year.',
  ],
  sources: [
    'Altitudes and measured delay (about 550 km against 35,786 km; median latency 683 and 684 ms for two geostationary providers, 45 ms for Starlink, early 2025): Light Reading, citing Ookla (checked today via search summaries)',
    'Starlink numbers: about 11,150 satellites in orbit and about 13,100 launched (trackers, December 2026), about 2,000 already burned up, 13.6 million customers reported (search summaries; third-party trackers and news reports, no official December figure found)',
    'Amazon Leo: more than 450 production satellites (Wikipedia, undated), 3,232 planned in the first generation, half-way deadline of July 2026 waived by the US regulator FCC in June 2026 (search summaries)',
    'IRIS²: agreement signed on 7 August 2026, 348 satellites, about 15.6 billion euros, services expected from 2030; Eutelsat OneWeb with around 650 satellites (search summaries of ESA, EU and news pages)',
    'Collision avoidance: 207,152 manoeuvres from December 2025 to May 2026, more than 355,000 in a year, over three times the 2024 number; only about half of other operators share their paths; about 4,400 satellites being lowered from 550 to 480 km (search summaries of reports on company filings)',
    'Direct-to-phone service: today focused on messaging, further services expected from 2027 (search summaries)',
    'From memory, not re-checked today: the speed and orbit time of low satellites, how the flat antenna and handover work, laser links and the speed of light in fibre, the failed networks of the 1990s, reusable rockets and production rates, the share of all working satellites, the role in Ukraine, satellite lifetime, the reasons for lowering orbits, the concerns about metal in the upper atmosphere and about astronomy, China’s networks',
    'The lamp and the torches, the television reporter, the water pipe and the bucket chain are invented illustrations. Prices were not checked.',
  ],
};
