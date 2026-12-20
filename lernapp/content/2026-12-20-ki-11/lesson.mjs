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
const bar = (y, label, w, c, val = '', x0 = 150) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;
const groups = (a) => [['1 · first', 24], ['2 · changed', 142], ['3 · last', 260]].map(([t, x], i) => `<rect x="${x}" y="40" width="116" height="34" rx="10" class="fp ${i + 1 === a ? 'sb' : ''}"/><text x="${x + 58}" y="62" class="mid ts ${i + 1 === a ? 'tb fb' : 'fm'}">${t}</text>`).join('');

// ---------- 1 ----------
const s1 = `
<text x="24" y="28" class="ts tb fb" ${L(0, 'up')}>2016</text>
${box(40, '“Stop training radiologists now.”', 0, { d: 1.5 }, 'tm tb')}
<text x="200" y="108" class="mid ts fm" ${L(1, 'up')}>in 5 to 10 years, machines read the images better</text>
<g ${L(2, 'up')}>
  <text x="24" y="146" class="ts tb fd">2026</text><text x="376" y="146" class="end ts fd">radiologists are in short supply</text>
  <text x="200" y="172" class="mid ts fm">expected growth to 2034: +5 % · all jobs: +3 %</text>
</g>
${who(192, 'radiologists: a loud warning', 'still growing', 'd', 3)}
${who(238, 'translators: no warning', 'a measurable loss', 'c', 3, { d: 3.5 })}
${chips([['four filters', 40, 104], ['a map', 152, 70], ['your own job', 230, 130]], 300, 4, 'fb', 1.5, 1.5)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a job = a bundle of tasks · AI takes tasks</text>
<g ${L(1, 'up')}>
  <text x="24" y="60" class="ts fm">jobs exposed to AI (estimate of the IMF)</text>
  ${bar(72, 'worldwide', 80, 'a', '40 %')}
</g>
<g ${L(2, 'up')}>${bar(100, 'rich countries', 120, 'b', '60 %')}${bar(128, 'poorest countries', 52, 'm', '26 %')}</g>
<g ${L(3, 'up')}>
  <rect x="24" y="176" width="174" height="44" rx="8" class="fp sd"/><text x="111" y="203" class="mid ts tb fd">AI helps more</text>
  <rect x="202" y="176" width="174" height="44" rx="8" class="fp sc"/><text x="289" y="203" class="mid ts tb fc">AI replaces more</text>
  <text x="200" y="244" class="mid ts fm">rich countries: about half and half</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="292" class="mid tm tb fb">exposed ≠ gone</text>
  <text x="200" y="320" class="mid ts">four filters decide which half</text>
</g>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what people use one AI assistant for · Oct 2026</text>
<g ${L(1, 'up')}>${bar(46, 'computer, maths', 144, 'a', '24 %')}</g>
<g ${L(2, 'up')}>${bar(74, 'teaching, learning', 84, 'b', '14 %')}${bar(102, 'media, design', 76, 'b', '13 %')}${bar(130, 'office work', 62, 'b', '10 %')}</g>
<g ${L(3, 'up')}>
  <path d="M24 164 H376" class="fn sm s1 dash"/>
  ${bar(180, 'building', 2, 'm', '0.1 %')}${bar(208, 'cleaning', 2, 'm', '0.1 %')}${bar(236, 'farming', 2, 'm', '0.05 %')}
</g>
<g ${L(4, 'up')}>
  <text x="200" y="290" class="mid ts fc">use · not lost jobs · not a forecast</text>
  <text x="200" y="320" class="mid tm tb fb">the pattern: screens</text>
</g>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>filter 1: on a screen, or in the world?</text>
${who(44, 'chess, a law exam', 'easy for machines', 'd', 1)}
<text x="200" y="110" class="mid ts tb fa" ${L(1, 'up', { d: 5 })}>Moravec’s paradox</text>
${who(124, 'a messy room, a wet glass', 'hard for machines', 'c', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="196" class="mid ts tb">a plumber: every bathroom is different</text>
  <text x="200" y="220" class="mid ts fm">narrow · wet · old pipes · no plan</text>
</g>
<g ${L(4, 'up')}>
  ${card(24, 244, 76, 'a', 'a', 'a factory', 'one prepared world')}${card(206, 244, 76, 'c', 'c', 'a million homes', 'a million worlds')}
</g>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>filter 2: who signs, and who answers for it?</text>
${who(44, 'doctor', 'the diagnosis', 'b', 1, { d: 0.3 })}
${who(88, 'structural engineer', 'the calculation', 'b', 1, { d: 2 })}
${who(132, 'auditor', 'the accounts', 'b', 1, { d: 4 })}
<g ${L(2, 'up')}>
  <rect x="24" y="190" width="262" height="40" rx="8" class="fp sa"/><text x="155" y="215" class="mid ts fa">the work behind it: much by machine</text>
  <rect x="292" y="190" width="84" height="40" rx="8" class="fp sb"/><text x="334" y="215" class="mid ts tb fb">signature</text>
</g>
${chips([['laws', 60, 70], ['insurers', 142, 90], ['plain trust', 244, 100]], 248, 3, '', 0.5, 1.2)}
<text x="200" y="324" class="mid ts tb fb" ${L(4, 'up')}>less producing · more checking</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>filter 3: work gets cheaper. And demand?</text>
<g ${L(1, 'up')}>${rbox(24, 42, 150, 'cheaper scans', 'a', 36)}${arrow(182, 60, 216, 60, 'i', { size: 7 })}${rbox(226, 42, 150, 'more scans ordered', 'd', 36)}</g>
<g ${L(2, 'up')}>
  <text x="24" y="108" class="ts tb fa">cash machines, USA</text>
  ${bar(118, '1985', 30, 'a', '60,000', 80)}${bar(142, '2002', 176, 'a', '352,000', 80)}
</g>
<g ${L(3, 'up')}>
  <text x="24" y="188" class="ts tb fb">bank tellers, USA</text>
  ${bar(198, '1985', 150, 'b', '500,000', 80)}${bar(222, '2002', 158, 'b', '527,000', 80)}
  <text x="200" y="264" class="mid ts fm">a cheaper branch → more branches</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="304" class="mid ts fc">then online banking: branches and tellers decline</text>
  <text x="200" y="330" class="mid ts tb">it can hold for decades, and then turn</text>
</g>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the counter-example: translators · 695 US regions</text>
<g ${L(1, 'up')}>
  <path d="M50 44 V160 H350" class="fn sm s1"/>
  <path d="M50 150 L340 70" class="fn sd s3"/><path d="M50 150 L340 116" class="fn sc s3"/>
  <text x="336" y="60" class="end ts fd">little machine translation</text>
  <text x="336" y="146" class="end ts fc">much of it</text>
  <text x="200" y="180" class="mid ts fm">translator jobs over time (a sketch)</text>
</g>
<text x="200" y="208" class="mid ts tb fb" ${L(2, 'up')}>about 28,000 jobs never created, 2010–2023</text>
${who(222, 'pure screen work', 'yes', 'c', 3, { d: 2 })}
${who(266, 'a signature required', 'mostly not', 'c', 3, { d: 4.5 })}
${who(310, 'the extra demand', 'served by the free tool', 'c', 4)}`;

// ---------- 8 ----------
const links = Array.from({ length: 10 }, (_, i) => `<rect x="${28 + i * 35}" y="76" width="29" height="29" rx="6" class="${i === 6 ? 'fb' : 'fa'}"/>`).join('');
const heads = (x0, n, c) => Array.from({ length: n }, (_, i) => `<circle cx="${x0 + i * 26}" cy="172" r="10" class="f${c}"/>`).join('');
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>filter 4: one task, or a chain?</text>
<text x="200" y="54" class="mid ts tb fa" ${L(0, 'up', { d: 4 })}>the slowest link sets the pace: the bottleneck</text>
<g ${L(1, 'up')}>${links}<text x="200" y="128" class="mid ts"><tspan class="fa tb">9 steps: AI</tspan> · <tspan class="fb tb">1 step: a person</tspan></text></g>
<g ${L(2, 'up')}>${heads(60, 5, 'm')}${arrow(190, 172, 236, 172, 'i', { size: 8 })}${heads(266, 2, 'b')}<text x="200" y="208" class="mid ts fm">a team of five may become a team of two</text></g>
${chips([['research', 30, 90], ['first drafts', 128, 106], ['simple cases', 242, 128]], 226, 3, '', 0.5, 1.2)}
<text x="200" y="284" class="mid ts fm" ${L(3, 'up', { d: 4.5 })}>these were the tasks of the beginners</text>
<text x="200" y="326" class="mid ts tb fc" ${L(4, 'up')}>the pressure lands on the entry-level job</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>Stanford · payroll data · update of August 2026</text>
${who(44, 'the economy as a whole', 'no job losses', 'd', 1)}
<g ${L(2, 'up')}>
  <text x="24" y="114" class="ts fm">employment at age 22–25 (a sketch of the gap)</text>
  ${bar(126, 'other jobs', 160, 'm')}${bar(152, 'exposed jobs', 130, 'c', '−19 %')}
</g>
${who(190, 'one year earlier', 'the gap was 15 %', 'c', 3)}
${who(234, 'the cause', 'fewer hires, not layoffs', 'b', 3, { d: 3 })}
<g ${L(4, 'up')}>
  <text x="200" y="304" class="mid ts tb">an early sign, not a proof</text>
  <text x="200" y="330" class="mid ts fd">job ads for software developers: rising again</text>
</g>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the map: three groups</text>
<g ${L(0, 'up', { d: 3 })}>${groups(1)}</g>
<text x="200" y="102" class="mid ts tb fb" ${L(1, 'up')}>routine · screen · no signature · flat demand</text>
${chips([['data entry', 24, 90], ['standard support', 122, 130], ['transcription', 260, 116]], 118, 2, '', 0.3, 1.5)}
${chips([['routine translation', 24, 150], ['simple texts, images', 182, 160]], 160, 2, '', 4.8, 1.5)}
<g ${L(3, 'up')}>
  <text x="200" y="230" class="mid ts fc">already visible today</text>
  <text x="200" y="256" class="mid ts">by 2035: far fewer do this as their main job</text>
</g>
${box(280, 'what remains: the exceptions', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the large middle: screen work with responsibility</text>
<g ${L(0, 'up', { d: 0.5 })}>${groups(2)}</g>
${chips([['developers', 24, 100], ['lawyers', 132, 80], ['doctors', 220, 80]], 86, 0, '', 2, 0.9)}
${chips([['engineers', 24, 96], ['teachers', 128, 90], ['managers', 226, 96]], 126, 0, '', 4.7, 0.9)}
<text x="200" y="186" class="mid ts fd" ${L(1, 'up')}>still there in 2035 · a different working day</text>
<g ${L(2, 'up')}>${bar(204, 'producing', 50, 'm', 'less', 170)}${bar(230, 'directing, checking', 150, 'b', 'more', 170)}${bar(256, 'talking to people', 110, 'd', 'more', 170)}</g>
<text x="200" y="306" class="mid ts tb fc" ${L(3, 'up')}>fewer beginners → who are the experts of 2040?</text>
<text x="200" y="336" class="mid ts fm" ${L(4, 'up')}>training young people now: a later advantage?</text>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>physical · never the same place · with people</text>
<g ${L(0, 'up', { d: 0.5 })}>${groups(3)}</g>
${chips([['electricians', 24, 104], ['plumbers', 136, 84], ['roofers', 228, 76]], 86, 1, '', 0.3, 1)}
${chips([['nurses, carers', 24, 120], ['childcare', 152, 90], ['cooks', 250, 64]], 126, 1, '', 3.3, 1.2)}
<text x="200" y="192" class="mid ts" ${L(2, 'up')}>AI helps at the edges: paperwork, planning, faults</text>
<text x="200" y="226" class="mid tm tb fd" ${L(3, 'up')}>the hands stay human</text>
<g ${L(4, 'up')}>
  <rect x="24" y="250" width="352" height="64" rx="12" class="fp sc dash"/>
  <text x="200" y="276" class="mid ts tb fc">the big unknown: general robots</text>
  <text x="200" y="298" class="mid ts fm">the least certain part of this map</text>
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>Germany: fewer workers anyway</text>
${who(44, 'no immigration (older)', '−7 million by 2035', 'c', 1)}
${who(92, 'projection, Dec 2026', '−2.5 million by 2045', 'c', 2)}
<text x="200" y="154" class="mid ts fm" ${L(2, 'up', { d: 6 })}>with immigration and longer working lives</text>
<g ${L(3, 'up')}>
  ${card(24, 172, 76, 'd', 'd', 'AI meets a gap', 'nobody to hire')}${card(206, 172, 76, 'm', 'i', 'not a crowd', 'help is welcome')}
</g>
<g ${L(4, 'up')}>
  <text x="200" y="290" class="mid ts fc">an office clerk ≠ a nurse by next year</text>
  <text x="200" y="316" class="mid ts tb fb">retraining takes time</text>
</g>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>WEF survey · 1,000+ large employers · to 2030</text>
<g ${L(1, 'up')}>${bar(48, 'new roles', 170, 'd', '170 million', 120)}${bar(76, 'disappearing', 92, 'c', '92 million', 120)}</g>
${who(112, 'fastest in percent', 'data and AI jobs', 'a', 2, { d: 0.3 })}
${who(156, 'largest in heads', 'farm, delivery, care', 'b', 2, { d: 5 })}
<g ${L(3, 'up')}>
  <text x="200" y="226" class="mid ts fm">expectations, not facts</text>
  <text x="200" y="252" class="mid ts">USA: 6 in 10 work in job types unknown in 1940</text>
</g>
${box(276, 'the hard part: the move from old to new', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>how fast? three futures, one map</text>
${who(46, 'a normal technology', 'slowly, over decades', 'a', 1)}
${who(98, 'a fast break', 'group 2 hit early and hard', 'c', 2)}
${who(150, 'a stall', 'little beyond group 1', 'm', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="238" class="mid ts fm">the speed: open</text>
  <text x="200" y="268" class="mid tm tb fb">the order: much less open</text>
  <text x="200" y="298" class="mid ts">you can plan with an order</text>
</g>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>four questions for your own job</text>
${q(40, '1', 'how much of my week is screen only?', 1, { d: 0.3 })}
${q(90, '2', 'who signs, and who is liable?', 1, { d: 4 })}
${q(140, '3', 'cheaper work: would customers buy more?', 2)}
${q(190, '4', 'where am I needed on site, with people?', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="272" class="mid ts tb fb">move your time toward number 4</text>
  <text x="200" y="298" class="mid ts">and learn to direct and check the machine</text>
</g>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'exposed to AI ≠ replaced by AI', 0)}
${box(84, 'screen or world · signature · demand · chain', 1)}
${box(134, 'routine first · the middle changes · hands last', 2)}
${box(184, 'pressure at the entrance · Germany: fewer workers', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Growing a company</text>
  <text x="200" y="306" class="mid tm tb">keeping customers</text>
</g>`;

export default {
  id: '2026-12-20-ki-11',
  date: '2026-12-20',
  area: 'ki',
  series: 'The world with AI',
  episode: 2,
  title: 'Work in 2035: which jobs AI changes first, and which last',
  hook: 'Radiologists were told in 2016 that they would soon be obsolete, and they are in short supply today. Translators got no warning, and their loss can be measured. Four filters explain the order, and where your own job stands.',
  level: 2,
  poster: 9,
  voice: 'male',
  scenes: [
    {
      title: 'Stop training radiologists',
      svg: s1,
      lines: [
        'In twenty sixteen, one of the most famous AI researchers said: people should stop training radiologists now.',
        'In five to ten years, he said, machines would read the images better.',
        'Ten years later, radiologists are in short supply. The American labour office expects the profession to keep growing.',
        'He has since taken the sentence back. Meanwhile, nobody warned the translators, and there the damage can be measured.',
        'So the order is not obvious. Today: four filters that decide which jobs change first, which last, and where yours stands.',
      ],
    },
    {
      title: 'Exposed is not gone',
      svg: s2,
      lines: [
        'An earlier episode said: a job is a bundle of tasks, and AI takes tasks, not whole jobs.',
        { text: 'The International Monetary Fund estimates that about forty percent of all jobs worldwide are exposed to AI.', de: [['exposed to AI', 'von KI betroffen (exponiert)']] },
        'In rich countries like Germany, it is about sixty percent, because more people there work at screens.',
        'But exposed does not mean gone. For about half of these jobs, the Fund expects that AI helps the worker more than it replaces them.',
        'Four filters decide which half. But first: where is AI actually used today?',
      ],
    },
    {
      title: 'Where AI is used today',
      svg: s3,
      lines: [
        'One AI company publishes what people use its assistant for, sorted by the kind of job that the task belongs to.',
        'In the data from October, almost a quarter of all use falls on computer and maths tasks. That is mostly programming.',
        'Then come teaching and learning with fourteen percent, media and design with thirteen, and office work with ten.',
        'At the other end are building, cleaning and farming. Each of them is far below one percent.',
        'Careful: this shows where AI is used, not where jobs are lost, and it is no forecast. But one pattern is hard to miss: screens.',
      ],
    },
    {
      title: 'Filter one: screen or world',
      svg: s4,
      lines: [
        'That is filter one. Does the work happen on a screen, or in the physical world?',
        { text: 'An old observation in robotics: what is hard for people, like chess or a law exam, is often easy for machines. It is called Moravec\'s paradox.', de: [['Moravec\'s paradox', 'Moravec-Paradox']] },
        'And what a small child can do, like walking through a messy room or picking up a wet glass, is very hard for them.',
        'Think of a plumber. Every bathroom is different: narrow, wet, with old pipes that are on no plan.',
        'A factory is one world that can be prepared. A million homes are a million different worlds.',
      ],
    },
    {
      title: 'Filter two: who signs',
      svg: s5,
      lines: [
        { text: 'Filter two: who signs, and who is responsible when something goes wrong? The legal word for this is liability.', de: [['liability', 'Haftung']] },
        'A doctor signs the diagnosis. A structural engineer signs the calculation. An auditor signs the accounts.',
        'The work behind the signature can be done by a machine to a large part. The signature itself cannot.',
        'Laws, insurers and plain trust demand a human who answers for the result. That slows replacement down for many years.',
        'What changes is the content of the job: less producing, more checking.',
      ],
    },
    {
      title: 'Filter three: demand',
      svg: s6,
      lines: [
        { text: 'Filter three: when work gets cheaper, what happens to demand?', de: [['demand', 'Nachfrage']] },
        'If scans become faster and cheaper, doctors order more scans. The work per image falls, but the number of images rises.',
        'A classic case is the cash machine. In the United States, their number rose almost sixfold within seventeen years.',
        'And the bank tellers? Their number rose slightly. A branch now needed fewer people, so the banks opened more branches.',
        'But later, online banking came, branches closed, and now tellers do decline. The effect can hold for decades, and then turn.',
      ],
    },
    {
      title: 'The counter-example',
      svg: s7,
      quiz: {
        q: 'Cash machines took over paying out cash. Why did the number of bank tellers in the US still rise for years?',
        options: [
          { text: 'A branch got cheaper, so banks opened more', correct: true, why: 'Each branch needed fewer tellers, which made a branch cheaper to run. Banks used that to open more branches, and in total they employed slightly more tellers.' },
          { text: 'The machines often broke and had to be watched', why: 'Maintenance was done by technicians, not by tellers at the counter. The reason was economic: cheaper branches led to more branches.' },
          { text: 'A law made it very hard to dismiss bank tellers', why: 'There was no such law. Banks hired tellers freely, because the number of branches was growing.' },
          { text: 'Most customers refused to use the new machines', why: 'Customers took to the machines quickly, and their number multiplied. Tellers stayed because there were more branches, with other tasks at the counter.' },
        ],
        explain: 'Imagine a bakery chain. Until now, every shop has needed five people, mainly to stand at the till. Then self-service tills arrive, and a shop runs with three people. You might expect that the chain now employs fewer people. But a shop that needs only three people is much cheaper to run. Places where a shop was not worth it before are now worth it. So the chain opens many new shops in small towns and at railway stations. Three people in each of many more shops can add up to more employees than before. That is what happened with cash machines and bank tellers in the United States: a cheaper branch led to more branches. It had nothing to do with broken machines, a special law or unwilling customers. And the effect is not for ever. When online banking made the branch itself less necessary, branches closed, and the number of tellers began to fall.',
      },
      lines: [
        'Now the counter-example: translators. A study compared six hundred and ninety-five regions of the United States.',
        'Where people used machine translation more, the number of translator jobs grew more slowly.',
        'The authors estimate that about twenty-eight thousand translator jobs were never created in thirteen years.',
        'Why here, and not in radiology? All three filters point the same way: pure screen work, and mostly no signature.',
        'And the extra demand, all the menus, emails and websites, was served by the free tool, and not by paid people.',
      ],
    },
    {
      title: 'Filter four: the weakest link',
      svg: s8,
      lines: [
        { text: 'Filter four: is the job one single task, or a chain of many? In a chain, the slowest link sets the pace. It is the bottleneck.', de: [['bottleneck', 'Engpass']] },
        'Say a job consists of ten steps, and AI does nine of them well. The tenth still needs a person.',
        'The job does not vanish. But one person can now do the work of several, so a team of five may become a team of two.',
        'And look at which steps the machine took: research, first drafts, simple cases. These were the tasks of the beginners.',
        { text: 'So the pressure does not land on the experienced worker first. It lands on the entry-level job.', de: [['entry-level job', 'Einstiegsstelle']] },
      ],
    },
    {
      title: 'What the data show',
      svg: s9,
      lines: [
        'The best data so far show exactly this. Researchers at Stanford follow the payrolls of millions of Americans.',
        'Their update from this August finds no job losses across the economy as a whole.',
        'But for people aged twenty-two to twenty-five in highly exposed jobs, employment is about nineteen percent below that of their peers elsewhere.',
        'A year earlier, the gap was fifteen percent. It comes from fewer new hires, not from layoffs. Experienced workers show no such gap.',
        'The authors call it an early sign, not a proof. And job ads for software developers are rising again.',
      ],
    },
    {
      title: 'Group one: first',
      svg: s10,
      lines: [
        'Now the map. With the four filters, jobs fall into three groups. Group one changes first.',
        { text: 'It is screen work made of routine tasks, without a signature, and with a demand that does not grow much.', de: [['routine task', 'Routinetätigkeit']] },
        'Typing in data. Answering standard customer questions. Routine translation. Writing down what was said. Simple texts and images.',
        'In these fields, the change is already visible. By twenty thirty-five, far fewer people will probably do this as their main job.',
        'Those who remain handle the exceptions: the angry customer, or the contract where one wrong word is expensive.',
      ],
    },
    {
      title: 'Group two: changed, not gone',
      svg: s11,
      quiz: {
        q: 'What do the payroll data up to 2026 show for jobs that are highly exposed to AI?',
        options: [
          { text: 'Fewer young people are being hired', correct: true, why: 'Employment of people aged 22 to 25 in these jobs lags clearly behind their peers elsewhere, mainly because fewer are hired. The authors call it an early sign, not a proof.' },
          { text: 'Experienced workers are laid off in large numbers', why: 'The data show the opposite: experienced workers in the same jobs show no comparable gap, and the effect does not come from layoffs.' },
          { text: 'Total employment in the economy is falling fast', why: 'The study finds no job losses across the economy as a whole. The effect is limited to young people in highly exposed jobs.' },
          { text: 'Pay for beginners in these jobs has doubled', why: 'Nothing like that is reported. The finding is about the number of young people employed, which lags behind.' },
        ],
        explain: 'Picture a building with one entrance and many floors. The people on the upper floors are the experienced workers. Nobody is thrown out of the building, and the upper floors stay as full as before. But at the entrance, the door has become narrower. Fewer new people get in each month. From outside, the building looks unchanged for a long time, because it is as full as ever. Only someone who counts at the door notices the difference. That is the picture in the payroll data. For the economy as a whole, there are no job losses. Experienced workers in exposed jobs are not being laid off in masses, and pay for beginners has not doubled. What changed is hiring: among people aged twenty-two to twenty-five in highly exposed jobs, employment is clearly behind that of their peers in other jobs. The researchers themselves say that this is an early sign and not yet proof.',
      },
      lines: [
        'Group two is the large middle: screen work with responsibility. Developers, lawyers, doctors, engineers, teachers, managers.',
        'These jobs will most likely still exist in twenty thirty-five. But a working day will look different.',
        'There will be less time for producing, and more for directing machines, checking results and talking to people.',
        'The open problem is the next generation. If beginners are hired less, where do the experienced people of twenty forty come from?',
        'Nobody has solved this yet. Companies that still train young people now may have an advantage later.',
      ],
    },
    {
      title: 'Group three: last',
      svg: s12,
      lines: [
        { text: 'Group three changes last: physical work in places that are never the same, often with people. First of all, the skilled trades.', de: [['skilled trades', 'Handwerk']] },
        'Electricians, plumbers, roofers. Nurses, and carers for old people. Childcare workers. Cooks.',
        'AI helps them too, but at the edges: with paperwork, planning, or finding a fault.',
        'The hands stay human, as long as robots cannot do this work.',
        'If general robots arrive faster than expected, group three moves forward. It is the least certain part of this map.',
      ],
    },
    {
      title: 'Germany: fewer workers anyway',
      svg: s13,
      lines: [
        'For Germany, one more fact changes the picture. The number of workers is shrinking anyway.',
        { text: 'An older German estimate said: without immigration, the labour force loses seven million people by twenty thirty-five.', de: [['labour force', 'Erwerbspersonen']] },
        'The newest projection, from this December, counts in immigration. It still sees two and a half million fewer by twenty forty-five.',
        { text: 'So in Germany, AI often meets a gap, not a crowd. Where there is a shortage of skilled workers, a helping machine is welcome.', de: [['shortage of skilled workers', 'Fachkräftemangel']] },
        { text: 'But gaps and freed people do not match. An office clerk is not a nurse by next year. Retraining takes time.', de: [['retraining', 'Umschulung']] },
      ],
    },
    {
      title: 'And the new jobs?',
      svg: s14,
      lines: [
        'And the new jobs? The World Economic Forum asked more than a thousand large employers about their plans up to twenty thirty.',
        'Added up, they expect one hundred and seventy million new roles worldwide, and ninety-two million that disappear.',
        'The fastest growth in percent is in data and AI jobs. But the largest growth in heads is elsewhere: farm work, delivery, building, care.',
        'These are expectations, not facts. But history agrees: in America, six in ten people work in kinds of jobs that did not exist in nineteen forty.',
        'The hard part was never the number of jobs. It was the move from old to new, for real people in real places.',
      ],
    },
    {
      title: 'Three speeds',
      svg: s15,
      quiz: {
        q: 'Why are skilled trades such as plumbing expected to be changed late by AI?',
        options: [
          { text: 'Every site is different, and the work is physical', correct: true, why: 'AI is strong on screens. Work with the hands in places that are never the same needs robots that can cope with any surroundings, and those are not ready.' },
          { text: 'The law forbids the use of AI in the skilled trades', why: 'There is no such ban. Tradespeople already use AI for offers, planning and finding faults. The limit is physical, not legal.' },
          { text: 'There is too little demand for it to be worth it', why: 'Demand for tradespeople is high, and in Germany there is a shortage. The reason is that the physical work itself is hard to automate.' },
          { text: 'The knowledge of the trades is secret and not online', why: 'The knowledge is widely available, and an AI can explain a great deal of it. Knowing how is not the bottleneck. Doing it with hands in a cramped space is.' },
        ],
        explain: 'Compare two helpers. The first one sits at a desk and answers letters. All letters arrive in the same form: as text on a screen. The second one goes from house to house and repairs things. In one house the pipe is behind a cupboard, in the next the floor is wet, in the third nothing matches the plan. A program can take over the work of the first helper, because its whole world is text. For the second helper, you would need a machine with hands, eyes and balance that copes with a new, unprepared place every day. Building such a machine is far harder than writing a program that answers letters. That is why trades like plumbing sit in the last group. It is not forbidden by law, the demand is high and not low, and the knowledge is not secret. The obstacle is the physical world itself.',
      },
      lines: [
        'How fast will all this go? An earlier episode described three futures. The map fits into each of them.',
        'If AI stays a normal technology, the order plays out slowly: through hiring, retirement and new training, over decades.',
        'If progress breaks fast, group two is hit much earlier and harder, and questions of income and taxes move to the centre.',
        'If the boom stalls, little changes beyond group one for some years.',
        'So the speed is open. The order is much less open. And with an order, you can plan.',
      ],
    },
    {
      title: 'Four questions for your job',
      svg: s16,
      lines: [
        'For your own job, you get no verdict here, but four questions.',
        'One: how much of my week happens only on a screen? Two: who signs, and who is liable for the result?',
        'Three: if my work became much cheaper, would customers simply buy more of it?',
        'Four: which part of my work needs me on site, with people, in situations that no plan describes?',
        'Move your time toward that part. And learn to direct and check the machine for the rest. Both hold in every scenario.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Exposed to AI does not mean replaced by AI.',
        'Four filters decide the order: screen or world, the signature, the demand, and the weakest link in the chain.',
        'First come routine screen jobs. The large middle changes its content. Physical work with people comes last.',
        'The pressure shows first at the entrance, with the beginners. And in Germany, AI meets a shrinking workforce.',
        'Tomorrow: keeping customers. Why retention beats new sales.',
      ],
    },
  ],
  takeaways: [
    'About 40 % of jobs worldwide and 60 % in rich countries are exposed to AI (IMF estimate). Exposed does not mean gone: for about half, AI is expected to help more than replace.',
    'Four filters set the order: screen or physical world, who signs and is liable, whether demand grows when work gets cheaper, and whether one human step stays as the bottleneck.',
    'Radiologists (signature, growing demand) are still in short supply. Translators (pure screen work, free tools) lost an estimated 28,000 jobs that were never created in the US.',
    'The first measurable effect is at the entrance: employment of 22-to-25-year-olds in highly exposed jobs is about 19 % behind their peers, through fewer hires, not layoffs.',
    'A map for 2035: routine screen work changes first, responsible screen work changes its content, physical work with people changes last. General robots are the big unknown.',
    'In Germany the labour force is shrinking, so AI often fills gaps. The hard part is the move between jobs, and retraining takes time.',
  ],
  sources: [
    'Stanford Digital Economy Lab, “Canaries in the Coal Mine?” (update of August 2026) and Federal Reserve Bank of San Francisco (March 2026) on young workers in AI-exposed jobs; Stanford SIEPR policy brief on developer job ads (checked today via search summaries)',
    'IMF: about 40 % of jobs worldwide exposed to AI, 60 % in advanced economies, 26 % in low-income countries, about half of exposed jobs in rich economies may benefit (search summary)',
    'Anthropic Economic Index, data period October 2026: shares of observed assistant usage by job category (queried today). It describes usage, not employment, and is not a forecast: https://www.anthropic.com/economic-index',
    'Frey & Llanos-Paredes, “Lost in translation” (2025): 695 US labour markets, about 28,000 translator positions not created 2010–2023 (search summary)',
    'Hinton’s 2016 remark on radiologists and the US labour office projection of +5 % to 2034; cash machines 60,000 → 352,000 and tellers 500,000 → 527,000 between 1985 and 2002, after J. Bessen (search summaries of secondary reports)',
    'WEF Future of Jobs Report 2025: 170 million new roles, 92 million displaced by 2030 (search summary); IAB 2021: 7.2 million fewer workers by 2035 without immigration; BIBB-IAB projection of December 2026: about 2.5 million fewer 2025–2045 (search summaries)',
    'From memory, not re-checked today: Moravec’s paradox; Autor et al. on about 60 % of US employment in job types that did not exist in 1940. The three groups and the map for 2035 are my own reasoned sketch, not a forecast from a study; the charts marked “a sketch” are not data.',
  ],
};
