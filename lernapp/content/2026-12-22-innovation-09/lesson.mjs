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
const note = (y, t, l, o = {}, c = '') => `<text x="40" y="${y}" class="ts ${c}" ${L(l, 'up', o)}>${t}</text>`;
const car = (x, y, c = 'a') => `<path d="M${x} ${y + 22} v-9 q2 -6 12 -7 l10 -11 h34 l12 11 q12 1 14 8 v8 z" class="fp s${c}"/><circle cx="${x + 18}" cy="${y + 23}" r="6" class="fk s${c}"/><circle cx="${x + 64}" cy="${y + 23}" r="6" class="fk s${c}"/><rect x="${x + 33}" y="${y - 10}" width="12" height="5" rx="2" class="f${c}"/>`;

// ---------- 1 ----------
const s1 = `
<g ${L(0, 'up')}>${car(159, 40)}<text x="200" y="96" class="mid ts fm">nobody in the driver’s seat</text></g>
<g ${L(1, 'up')}>
  <text x="200" y="150" class="mid tx tb fa">500,000</text>
  <text x="200" y="176" class="mid ts fm">paid rides a week · one company · March 2026</text>
</g>
<text x="200" y="214" class="mid ts tb fc" ${L(2, 'up')}>most of the world: not a single one</text>
<text x="200" y="246" class="mid ts" ${L(3, 'up')}>some places · some conditions · unknown cost</text>
${chips([['how it drives', 24, 112], ['how safe', 144, 84], ['who leads', 236, 92]], 270, 4, 'fb', 0.4, 1.1)}
${chips([['what stands in the way', 24, 180]], 312, 4, 'fb', 3.8, 1)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two things that look alike</text>
<text x="200" y="54" class="mid ts" ${L(0, 'up', { d: 3 })}>steers · brakes · keeps its lane</text>
<g ${L(1, 'up')}>${card(24, 72, 96, 'm', 'i', 'assistance', 'the human watches', 'and is responsible')}</g>
<g ${L(2, 'up')}>${card(206, 72, 96, 'a', 'a', 'driverless', 'nobody at the wheel', 'the company answers')}</g>
<g ${L(3, 'up')}><text x="109" y="198" class="mid tm tb">level 2</text><text x="291" y="198" class="mid tm tb fa">level 4</text></g>
${box(226, 'not “how clever?” · but “who is responsible?”', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 3 ----------
const s3 = `
<text x="24" y="26" class="ts fm" ${L(0, 'up')}>a fixed service area</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <rect x="24" y="40" width="352" height="150" rx="12" class="fp"/>
  <path d="M24 90 H376 M24 146 H376 M110 40 V190 M200 40 V190" class="fn sm s1"/>
  <path d="M70 62 H250 L300 100 V170 H120 L70 130 Z" class="fn sa s3 dash"/>
  <rect x="150" y="105" width="100" height="26" rx="6" class="fk"/><text x="200" y="123" class="mid ts tb fa">geofence</text>
  <text x="368" y="64" class="end ts fm">no rides</text>
</g>
<text x="200" y="216" class="mid ts" ${L(1, 'up')}>every street mapped: lanes, kerbs, lights</text>
${chips([['which weather', 24, 112], ['which speed', 144, 104], ['motorways?', 256, 96]], 234, 2, '', 0.5, 1.3)}
<text x="200" y="300" class="mid ts fc" ${L(3, 'up')}>outside the limits: no ride at all</text>
<text x="200" y="334" class="mid ts tb fb" ${L(4, 'up')}>city by city · district by district</text>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>three kinds of eyes</text>
<g ${L(0, 'up', { d: 2 })}>${car(159, 48)}</g>
${who(98, 'cameras', 'colours, signs, lights', 'b', 1)}
${who(146, 'radar', 'speed, also in fog', 'd', 2)}
${who(194, 'lidar (laser)', 'exact distance, day and night', 'a', 3)}
<text x="200" y="268" class="mid ts tb" ${L(4, 'up')}>each one covers a weakness of the others</text>
<text x="200" y="294" class="mid ts fm" ${L(4, 'up', { d: 3.5 })}>more safety · more cost</text>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>three steps, again and again</text>
<g ${L(0, 'up', { d: 2.5 })}>${rbox(24, 44, 100, 'see', 'a')}${arrow(128, 64, 146, 64, 'm', { size: 6 })}${rbox(150, 44, 100, 'predict', 'b')}${arrow(254, 64, 272, 64, 'm', { size: 6 })}${rbox(276, 44, 100, 'plan', 'd')}</g>
<text x="74" y="106" class="mid ts fm" ${L(1, 'up')}>what is there?</text>
<g ${L(1, 'up', { d: 1.5 })}>
  <rect x="24" y="126" width="352" height="96" rx="10" class="fp"/>
  <rect x="170" y="174" width="70" height="30" rx="5" class="fk sm"/><text x="205" y="194" class="mid ts fm">van</text>
  <circle cx="70" cy="190" r="7" class="fb"/><text x="70" y="214" class="mid ts fb">cyclist</text>
</g>
<text x="200" y="106" class="mid ts fm" ${L(2, 'up')}>what will it do?</text>
<g ${L(2, 'up', { d: 2 })}><path d="M80 190 C 120 190, 130 154, 175 152 H 300" class="fn sb s1 dash"/>${arrow(300, 152, 320, 152, 'b', { size: 6 })}</g>
<text x="326" y="106" class="mid ts fm" ${L(3, 'up')}>what do I do?</text>
<text x="200" y="250" class="mid ts fd" ${L(3, 'up', { d: 2 })}>safe, whatever they choose</text>
<g ${L(4, 'up')}>
  <text x="200" y="290" class="mid ts tb">driving is mostly predicting people</text>
  <text x="200" y="316" class="mid ts fm">normal traffic: the machines are very good at it</text>
</g>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the rare cases</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <path d="M40 40 V150 H370" class="fn sm s1"/>
  <path d="M44 150 V52 C 60 120, 90 140, 150 145 S 300 148 366 149 V150 Z" class="fa" style="opacity:.35"/>
  <text x="76" y="68" class="ts fa">everyday traffic</text>
  <text x="366" y="126" class="end ts tb fc">edge cases: rare, but endless</text>
  <text x="200" y="170" class="mid ts fm">how often a situation comes up (a sketch)</text>
</g>
${chips([['flooded road', 24, 106], ['closed ramp', 138, 100], ['hand signals', 246, 108]], 186, 1, 'fc', 0.4, 1.6)}
<text x="200" y="250" class="mid ts" ${L(2, 'up')}>each one is rare · together: every day</text>
${who(268, '2026: recalls', 'floods · construction zones', 'c', 3)}
<text x="200" y="338" class="mid ts tb fd" ${L(4, 'up')}>one fix · the whole fleet has learned it</text>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>when the car does not know</text>
<g ${L(0, 'up', { d: 2 })}>${car(40, 60)}<text x="81" y="108" class="mid ts fm">stops and asks</text></g>
<g ${L(1, 'up')}>${rbox(236, 48, 140, 'remote assistant', 'b', 44)}<text x="306" y="112" class="mid ts fm">in a control room</text></g>
<g ${L(2, 'up')}>
  ${arrow(130, 62, 228, 62, 'a', { size: 7 })}<text x="179" y="54" class="mid ts fa">“pass left?”</text>
  ${arrow(228, 84, 130, 84, 'd', { size: 7 })}<text x="179" y="104" class="mid ts tb fd">“yes”</text>
</g>
${box(132, 'the human answers · the car still drives itself', 2, { d: 5 })}
<g ${L(3, 'up')}>${rbox(24, 196, 150, 'the seat: empty', 'a')}${arrow(180, 216, 220, 216, 'm', { size: 7 })}${rbox(226, 196, 150, 'an office: staffed', 'b')}</g>
<g ${L(4, 'up')}>
  <text x="200" y="282" class="mid ts tb fb">how many cars per person?</text>
  <text x="200" y="308" class="mid ts fm">one of the numbers that decide the business</text>
</g>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the leader: Waymo (Alphabet, like Google)</text>
<text x="24" y="56" class="ts fm" ${L(1, 'up')}>paid rides a week</text>
<g ${L(1, 'up', { d: 1 })}>${bar(68, 'May 2024', 18, 'm', '50,000')}</g>
<g ${L(1, 'up', { d: 2.5 })}>${bar(94, 'Aug 2024', 36, 'm', '100,000')}</g>
<g ${L(1, 'up', { d: 3.5 })}>${bar(120, 'Feb 2025', 72, 'm', '200,000')}</g>
<g ${L(1, 'up', { d: 5 })}>${bar(146, 'March 2026', 180, 'a', '500,000')}</g>
<text x="200" y="194" class="mid ts tb fb" ${L(2, 'up')}>×10 in under two years</text>
${who(212, 'September 2026', '15 US cities · ≈ 4,000 cars', 'a', 3)}
<text x="200" y="272" class="mid ts fm" ${L(3, 'up', { d: 4 })}>car count: an outside estimate</text>
${who(288, 'New York yellow taxis', 'over 13,000', 'm', 4)}
<text x="200" y="350" class="mid ts tb" ${L(4, 'up', { d: 4 })}>real · but still small</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>every crash must be reported</text>
<g ${L(1, 'up')}>
  <text x="110" y="84" class="mid tx tb fd">−81 %</text><text x="110" y="108" class="mid ts">injury crashes</text>
  <text x="290" y="84" class="mid tx tb fd">−68 %</text><text x="290" y="108" class="mid ts">all crashes</text>
  <text x="200" y="134" class="mid ts fm">per mile, vs human drivers · IIHS, four cities</text>
</g>
${who(150, 'Waymo’s own data', '339 million miles', 'a', 2)}
<text x="24" y="218" class="ts tb fb" ${L(3, 'up')}>three cautions</text>
${note(244, '1 · easy ground: mapped cities, good weather', 3, { d: 1.5 })}
${note(270, '2 · human crashes are often not reported', 4)}
${note(296, '3 · deaths: too rare to judge yet', 4, { d: 4 })}`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>not fewer of the same mistakes · different ones</text>
<g ${L(1, 'up')}>${card(24, 44, 96, 'd', 'd', 'never', 'drunk · tired', 'on the phone')}</g>
<g ${L(2, 'up')}>${card(206, 44, 96, 'c', 'c', 'but', 'passed school buses', 'with stop signs out')}</g>
${who(158, 'Jan: child hit near a school', 'minor injuries', 'c', 3)}
<text x="200" y="222" class="mid ts fm" ${L(3, 'up', { d: 5 })}>under investigation</text>
<g ${L(4, 'up')}>
  ${rbox(24, 246, 170, 'human error: forgiven', 'm')}${rbox(206, 246, 170, 'machine error: not', 'c')}
  <text x="200" y="318" class="mid ts tb fb">safer on average is not enough for trust</text>
</g>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two bets</text>
<g ${L(0, 'up', { d: 1 })}>${card(24, 44, 96, 'a', 'a', 'Waymo', 'lidar, radar, cameras', 'maps · city by city')}</g>
<text x="109" y="164" class="mid ts fm" ${L(0, 'up', { d: 5 })}>costly · slow to spread</text>
<g ${L(1, 'up')}>${card(206, 44, 96, 'b', 'b', 'Tesla', 'cameras only', 'meant for everywhere')}</g>
<text x="291" y="164" class="mid ts fm" ${L(2, 'up')}>cheap · not shown at scale</text>
${who(190, 'Austin, March 2026', 'a handful without monitor', 'c', 3)}
${box(250, 'no newer count found · promises stay promises', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>China: Baidu’s Apollo Go</text>
${who(44, 'rides in total (Feb 2026)', '20 million', 'a', 1)}
${who(90, 'weekly peaks', 'over 300,000', 'a', 1, { d: 3.5 })}
${chips([['purpose-built cars', 24, 146], ['Pony.ai', 180, 76], ['WeRide', 266, 76]], 146, 2, '', 0.4, 2)}
<g ${L(3, 'up')}>${rbox(24, 200, 110, 'China', 'i')}${arrow(140, 220, 166, 220, 'm', { size: 7 })}${rbox(172, 200, 204, 'Dubai · Abu Dhabi · Uber', 'd')}</g>
<text x="200" y="278" class="mid ts fc" ${L(4, 'up')}>mid 2026: fewer rides after rule changes</text>
<text x="200" y="304" class="mid ts fm" ${L(4, 'up', { d: 3 })}>not a straight line</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>Germany and Europe</text>
${who(44, 'law for level 4', 'since 2021', 'd', 0, { d: 2 })}
${who(92, 'required', 'a technical supervisor', 'b', 1)}
${who(140, 'Hamburg: VW ID. Buzz', 'tests since July 2026', 'a', 2)}
<text x="200" y="204" class="mid ts fm" ${L(3, 'up')}>free rides · a handful of vans</text>
${who(218, 'fully driverless approval', 'aimed for 2027', 'b', 3, { d: 3 })}
${who(276, 'London', 'Waymo is preparing', 'a', 4)}
<text x="200" y="344" class="mid ts tb fc" ${L(4, 'up', { d: 3 })}>Europe: several years behind</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>no driver ≠ no cost</text>
${chips([['sensors', 24, 80], ['depot', 110, 70], ['charging', 186, 86], ['cleaning', 278, 86]], 44, 1, '', 0.4, 1)}
${chips([['maps', 24, 64], ['control room staff', 94, 146]], 86, 1, '', 4.6, 1.2)}
${who(138, 'cost to run today', 'above a normal taxi', 'c', 2)}
<text x="200" y="202" class="mid ts fm" ${L(2, 'up', { d: 3.5 })}>most fares are below cost</text>
<g ${L(3, 'up')}>
  <text x="200" y="236" class="mid ts tb fa">utilization</text>
  <rect x="24" y="250" width="352" height="18" rx="4" class="fp"/><rect x="24" y="250" width="150" height="18" rx="4" class="fd"/>
  <text x="99" y="263" class="mid ts tb fk">paid</text><text x="275" y="263" class="mid ts fm">empty or waiting</text>
</g>
<text x="200" y="304" class="mid ts" ${L(4, 'up')}>an empty car still costs money</text>
<text x="200" y="330" class="mid ts tb fb" ${L(4, 'up', { d: 3 })}>so: dense, busy cities first</text>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>an uneven map</text>
<g ${L(1, 'up')}>${card(24, 44, 96, 'd', 'd', 'first', 'big, dry, rich cities', 'costly drivers')}</g>
<g ${L(2, 'up')}>${card(206, 44, 96, 'm', 'i', 'much later', 'snow · small towns', 'low wages')}</g>
${who(158, 'drivers', 'city by city, not overnight', 'b', 3)}
<text x="200" y="222" class="mid ts fm" ${L(3, 'up', { d: 4 })}>new jobs: depots, control rooms</text>
${box(246, 'your own car, everywhere: no fence · much harder', 4)}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>four questions for the next headline</text>
${q(44, '1', 'a person on board, or following?', 1)}
${q(98, '2', 'how many cars?', 2)}
${q(152, '3', 'can anybody book and pay?', 3)}
${q(206, '4', 'who counted?', 4)}
<text x="200" y="284" class="mid ts tb fb" ${L(4, 'up', { d: 3.5 })}>a company’s own number: a start, not a proof</text>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'no driver · but a fence and humans behind', 0)}
${box(84, 'so far: far fewer injury crashes', 1)}
${box(134, 'sensors + maps works · cameras only: unproven', 2)}
${box(184, 'USA and China lead · Europe starts', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Understanding ADHD</text>
  <text x="200" y="306" class="mid tm tb">ADHD and emotions</text>
</g>`;

export default {
  id: '2026-12-22-innovation-09',
  date: '2026-12-22',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 9,
  title: 'Robotaxis: where self-driving cars really stand',
  hook: 'Half a million paid rides a week in America, and almost none in Europe. How a car without a driver sees, predicts and asks for help, what the crash data really show, why two companies bet on opposite designs, and four questions for the next headline.',
  level: 2,
  poster: 0,
  voice: 'male',
  scenes: [
    {
      title: 'Nobody in the seat',
      svg: s1,
      lines: [
        'In some American cities, you open an app, and a car arrives with nobody in the driver’s seat. You get in, and it drives.',
        'This is no longer a test. In March of this year, one company alone reported half a million paid rides a week.',
        'And yet, in most of the world, including almost all of Europe, there is not a single one.',
        'So the technology works. But it works in some places, under some conditions, at a cost nobody outside knows.',
        'Today: how such a car drives, how safe it really is, who is ahead, and what stands in the way.',
      ],
    },
    {
      title: 'Two things that look alike',
      svg: s2,
      lines: [
        'First, a line that is often blurred. Many new cars can steer, brake and keep their lane by themselves.',
        { text: 'But the human must watch all the time, and is responsible for everything. That is driver assistance.', de: [['driver assistance', 'Fahrassistenz']] },
        'A robotaxi is a different thing. Nobody sits at the wheel, and the company answers for what the car does.',
        'Engineers call the first kind level two, and the second kind level four. The scale runs from zero to five.',
        'So the real question is not how clever the car looks. It is who is responsible when something goes wrong.',
      ],
    },
    {
      title: 'The fence',
      svg: s3,
      lines: [
        { text: 'A level four car does not drive everywhere. It drives inside a fixed area, called a geofence.', de: [['geofence', 'Einsatzgebiet (Geofence)']] },
        'Inside this area, every street has been mapped in detail: lanes, kerbs, traffic lights. The car compares what it sees with this map.',
        'The company also sets conditions. Which weather, which speed, with or without motorways.',
        'Outside these limits, the car does not offer rides at all. In heavy snow or a storm, the whole service may pause.',
        'This is why robotaxis spread city by city, and inside a city, district by district.',
      ],
    },
    {
      title: 'Three kinds of eyes',
      svg: s4,
      lines: [
        'How does the car see? Most robotaxis use three kinds of sensors at once, mounted on the roof and around the body.',
        'Cameras see colours, signs and traffic lights, but struggle in the dark and against the sun.',
        'Radar measures distance and speed, and works in fog and rain. But its picture is coarse.',
        { text: 'Lidar sends out laser pulses and measures how long they take to come back. It gives exact distances, day and night.', de: [['lidar', 'Lidar (Laser-Abstandsmessung)']] },
        'Each sensor covers a weakness of the others. That costs money, and it is the heart of a debate we come to later.',
      ],
    },
    {
      title: 'See, predict, plan',
      svg: s5,
      lines: [
        'Seeing is only the first of three steps. The car has to see, predict and plan.',
        'See: what is around me? A cyclist, a parked van, a child on the pavement. And how far away is each of them?',
        'Predict: what will each of them do in the next few seconds? Will the cyclist swing out around the van?',
        'Plan: what do I do, so that it is safe whatever they choose?',
        'Driving is mostly predicting people. And in normal traffic, the machines have become very good at it. They learned it from millions of recorded miles.',
      ],
    },
    {
      title: 'The rare cases',
      svg: s6,
      lines: [
        { text: 'The hard part is what engineers call edge cases: situations that almost never happen.', de: [['edge case', 'seltener Sonderfall']] },
        'A flooded road. A closed motorway ramp. A police officer waving cars through a red light. A football rolling out between parked cars.',
        'Each one is rare. But there are thousands of kinds, so together they come up every day.',
        { text: 'This year, the market leader had to issue recalls: its cars had driven into a flooded road, and into construction zones.', de: [['recall', 'Rückruf']] },
        'A recall here means a software update for every car. One fix, and the whole fleet has learned it.',
      ],
    },
    {
      title: 'Humans in the background',
      svg: s7,
      quiz: {
        q: 'What makes a robotaxi different from a car with driver assistance?',
        options: [
          { text: 'The company is responsible, not a driver', correct: true, why: 'That is the line between level 2 and level 4: with assistance, the human must watch and answers for everything. In a robotaxi, nobody is at the wheel and the company answers.' },
          { text: 'It has more cameras and a bigger computer', why: 'It often has more sensors, but that is not the dividing line. A car stays driver assistance as long as a human must watch and is responsible.' },
          { text: 'It can drive on every road in any weather', why: 'The opposite: a robotaxi drives only inside a fixed, mapped area and under set conditions. Outside these limits it offers no rides.' },
          { text: 'It never needs any help from a human', why: 'It does: when the car is unsure, it stops and asks a remote assistant. The difference is that no human must watch all the time from the driver’s seat.' },
        ],
        explain: 'Think of a learner driver and a licensed taxi driver. The learner may steer, brake and change gear quite well. But the instructor sits next to them, watches every second, has their own brake pedal, and is responsible if something happens. That is driver assistance: the car does a lot, but a human must watch and carries the blame. A licensed taxi driver in a city they know is different. Nobody watches over their shoulder, and they answer for their own driving. That is the robotaxi, and here the company takes the place of the driver. Notice what the difference is not. It is not the number of cameras, because a learner’s car can be very modern. It is not driving everywhere, because the robotaxi stays inside its mapped area. And it is not doing without any help, because it may still phone the office with a question.',
      },
      lines: [
        'And when the car does not know what to do? It stops, and asks a human.',
        { text: 'This is remote assistance. A person in a control room sees the camera images and answers a question.', de: [['remote assistance', 'Fernunterstützung']] },
        'For example: may I pass this parked truck on the left? The person says yes or no. The car still drives itself.',
        'So robotaxis are not free of humans. The humans have moved from the seat to an office.',
        'How many cars one person can look after is one of the numbers that decide whether the business works.',
      ],
    },
    {
      title: 'Where it stands',
      svg: s8,
      lines: [
        'Where does it stand? The leader is Waymo, a sister company of Google. It has worked on this since two thousand and nine.',
        'In May twenty twenty-four, it gave fifty thousand paid rides a week. In March of this year, five hundred thousand.',
        'That is ten times more in under two years.',
        'By September, it served fifteen American cities, with roughly four thousand cars. The car count is an outside estimate.',
        'For comparison: New York alone has more than thirteen thousand yellow taxis. So it is real, but still small.',
      ],
    },
    {
      title: 'How safe?',
      svg: s9,
      lines: [
        'Is it safe? Here we have unusually good data, because in America every crash of a driverless car must be reported.',
        { text: 'An American insurance institute compared four cities. Per mile, the driverless cars had eighty-one percent fewer injury crashes than human drivers.', de: [['injury crash', 'Unfall mit Verletzten']] },
        'The company’s own figures, from over three hundred million miles, look similar.',
        'Three cautions. The cars drive where it is easiest: mapped cities, mostly good weather, few motorways.',
        'Human crashes are often not reported, which makes comparing hard. And deaths are so rare that the numbers cannot settle that yet.',
      ],
    },
    {
      title: 'Different mistakes',
      svg: s10,
      lines: [
        'The cars do not make fewer of the same mistakes. They make different ones.',
        'They are never drunk, tired or on the phone. That removes the causes of many serious human crashes.',
        'But they did things no careful human would do: driving past school buses with their stop signs out, again and again.',
        'And in January, a driverless car hit a child near a school in California. The child had minor injuries. Authorities are investigating.',
        'People forgive human errors more easily than machine errors. So being safer on average will not be enough for trust.',
      ],
    },
    {
      title: 'Two bets',
      svg: s11,
      quiz: {
        q: 'Why should the good safety numbers for robotaxis still be read with some care?',
        options: [
          { text: 'They come from the easiest places for driving', correct: true, why: 'The cars drive in mapped cities, mostly in good weather and with few motorways. Human drivers are counted everywhere, including snow, country roads and night trips.' },
          { text: 'They were measured only on closed test tracks', why: 'No: the numbers come from real paid rides on public streets, over hundreds of millions of miles. The limit is which streets, not whether they are real.' },
          { text: 'They count only crashes that happened at night', why: 'The studies count crashes at all times of day. The weak points are the easy operating areas and the fact that many human crashes are never reported.' },
          { text: 'They compare robotaxis with other robotaxis', why: 'The comparison is with human drivers in the same cities. That is the right comparison, but it is hard, because human crashes are often not reported.' },
        ],
        explain: 'Imagine a new surgeon with wonderful results: almost no patient has a problem. Before you are impressed, you ask one question: which operations does this surgeon do? If the answer is only planned, simple operations on healthy patients, in daylight, with a full team, then the results are good news, but they do not tell you how the surgeon would do in an emergency at night. It is similar with robotaxis. Their numbers are real: real streets, real passengers, a very large number of miles. And they compare with real human drivers. But the companies choose where the cars drive. They start in cities that are fully mapped, where it rarely snows, and they avoided motorways for a long time. Human drivers have no such choice. So the fair reading is: in the places where they drive today, they cause far fewer injuries. What happens in harder places is still open.',
      },
      lines: [
        'Now the debate. Waymo uses lidar, radar, cameras and detailed maps. That is expensive, and slow to spread.',
        'Tesla bets on the opposite: cameras only, in ordinary cars, with one large neural network. Cheap, and meant to work everywhere.',
        'If that works, Tesla wins on cost, because it already builds millions of such cars. But so far, it has not shown it at scale.',
        { text: 'Its service began in Texas with a safety monitor on board. In March, reports counted only a handful of cars without one.', de: [['safety monitor', 'Sicherheitsbegleiter']] },
        'I found no reliable newer count. Until there is one, treat the big promises as promises.',
      ],
    },
    {
      title: 'China',
      svg: s12,
      lines: [
        'The second big market is China. Baidu, the search company, runs a service called Apollo Go.',
        'By February, it had counted twenty million rides in total, with peaks of over three hundred thousand a week.',
        'Its cars are built for the job and cost far less than the American ones. Two rivals, Pony and WeRide, are growing too.',
        'All three are pushing abroad, first to the Gulf: Dubai and Abu Dhabi, often together with Uber.',
        'It is not a straight line, though. In mid year, Baidu reported fewer rides, after rule changes in some Chinese cities.',
      ],
    },
    {
      title: 'Germany and Europe',
      svg: s13,
      lines: [
        'And Germany? On paper, it was early. A law for level four cars has existed since twenty twenty-one.',
        { text: 'It demands a technical supervisor: a person who watches the fleet from a distance and can stop a car.', de: [['technical supervisor', 'Technische Aufsicht']] },
        'In practice, little happened for years. Since July, Volkswagen has been testing self-driving vans with passengers in Hamburg.',
        'The rides are free, the fleet is a handful of vans, and approval for fully driverless service is planned for next year.',
        'In London, Waymo is preparing a start. So Europe is coming, but it is several years behind.',
      ],
    },
    {
      title: 'The money',
      svg: s14,
      lines: [
        'Now the money. You might think: no driver, so the ride is cheap. Not yet.',
        'The car is full of costly sensors. It needs a depot, charging, cleaning, detailed maps, and the people in the control room.',
        'A consulting study from this year says robotaxis still cost more to run than normal taxis. Most fares are below cost.',
        { text: 'What decides it is utilization: how many hours a day the car carries a paying rider.', de: [['utilization', 'Auslastung']] },
        'A car that waits empty still costs money. That is why the services start in dense, busy cities, and team up with apps like Uber, which bring the riders.',
      ],
    },
    {
      title: 'An uneven map',
      svg: s15,
      quiz: {
        q: 'No driver is paid. Why is a robotaxi ride still not cheap to provide today?',
        options: [
          { text: 'Costly cars, depots and background staff', correct: true, why: 'The driver’s wage is gone, but other costs come in: expensive sensors, depots, charging, cleaning, maps and the people in the control room. And an empty car earns nothing.' },
          { text: 'The passengers have to pay a special robot tax', why: 'There is no such tax in the lesson. The cost comes from the vehicle, the depots and the staff behind the service.' },
          { text: 'The cars use far more electricity than taxis', why: 'Energy is a small part of the bill. The big items are the sensor-laden car, the depot work and the people who support the fleet.' },
          { text: 'Each car may only carry one rider per day', why: 'There is no such limit. The cars drive many rides a day, and the more hours they carry paying riders, the better the sums look.' },
        ],
        explain: 'Think of a vending machine for hot meals. Nobody stands behind a counter, so you might expect the meal to be very cheap. But somebody built an expensive machine. Somebody drives round to fill it, clean it and repair it. Somebody answers the phone when it swallows a coin. And if the machine stands in a quiet side street and sells three meals a day, all these costs are spread over three meals. The same machine in a busy station sells three hundred, and each meal carries only a tiny share. A robotaxi is like this. The wage of the driver is gone, but the car is full of expensive sensors, it needs a depot, charging, cleaning and exact maps, and people in a control room stand by. All of this is paid whether the car has a rider or not. That is why the companies talk so much about utilization, and why they start where there are many riders close together.',
      },
      lines: [
        'What does this mean for the next years? Expect an uneven map.',
        'First come large, dry, wealthy cities, where drivers are expensive and demand is high.',
        'Snow, small towns and countries with low wages come much later. There, a human driver is simply cheaper.',
        'For drivers, change arrives city by city, not overnight. And robotaxis create other jobs, in depots and control rooms.',
        'Your own car driving you everywhere is a different and harder problem. It has no fence around it, and no control room behind it.',
      ],
    },
    {
      title: 'Four questions',
      svg: s16,
      lines: [
        'When you read the next headline about self-driving cars, ask four questions.',
        'One: is there a person on board, or following in another car?',
        'Two: how many cars are there? Five and five thousand are different stories.',
        'Three: can anybody book and pay, or only invited testers? A free test is not yet a business.',
        'Four: who counted? A company’s own number is a start, not a proof.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. A robotaxi drives without a driver, but only inside a mapped area, with humans in the background.',
        'Where it runs, the data so far show far fewer injury crashes than with human drivers.',
        'Two approaches compete: many sensors and maps, which works today, and cameras only, which is cheaper but unproven.',
        'America and China lead. Europe is starting. And the money only works with busy cars.',
        'Tomorrow: ADHD and emotions. Why feelings hit harder and faster.',
      ],
    },
  ],
  takeaways: [
    'Driver assistance (level 2): the human watches and is responsible. Robotaxi (level 4): nobody at the wheel, the company answers, but only inside a mapped area.',
    'The car sees with cameras, radar and lidar, predicts what others will do, and plans. The hard part is the endless list of rare situations.',
    'When unsure, the car stops and asks a remote assistant. The humans have moved from the seat to a control room.',
    'Waymo went from 50,000 paid rides a week (May 2024) to 500,000 (March 2026); in China, Apollo Go has passed 20 million rides in total.',
    'An independent study found 81 % fewer injury crashes per mile than human drivers in four cities, in the easy areas where the cars drive today.',
    'No driver does not mean cheap: sensors, depots and control rooms cost money, so everything depends on how busy each car is.',
  ],
  sources: [
    'Waymo ride numbers (50,000 a week in May 2024, 100,000 in August 2024, 500,000 in March 2026; 15 US cities and roughly 4,000 cars in September 2026, the car count being an outside estimate): TechCrunch reports (checked today via search summaries)',
    'Safety: Insurance Institute for Highway Safety, “Waymo’s driverless cars crash less often than people” (68 % fewer crashes, 81 % fewer injury crashes per mile in four cities); Waymo safety hub, 339 million rider-only miles through September 2026, company data (search summaries)',
    'Recalls and investigations in 2025 and 2026 (school buses, flooded road in San Antonio, motorway construction zones, child struck in Santa Monica): NHTSA recall documents and press reports (search summaries)',
    'Tesla: reports by Electrek, a critical outlet, from January and March 2026; no reliable newer count found today',
    'Apollo Go: 20 million rides by February 2026 (CleanTechnica), weekly peaks above 300,000, fewer rides in the second quarter of 2026 after “operational adjustments” in some Chinese cities (earnings call summary); Dubai service with Uber (search summaries)',
    'Hamburg: MOIA passenger test operation with the VW ID. Buzz since 15 July 2026, fully driverless approval aimed for 2027 (MOIA, electrive; search summaries). Cost: BCG, “Here at last: the evolution of the robotaxi” (2026), via search summary',
    'From memory, not re-checked today: 200,000 weekly Waymo rides in February 2025, the German law on autonomous driving of 2021 and its technical supervisor, about 13,500 yellow taxis in New York, and the low price of the Chinese vehicles',
    'The cyclist scene, the map and the curve of rare cases are invented illustrations.',
  ],
};
