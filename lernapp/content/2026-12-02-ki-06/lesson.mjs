import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts', bc = '') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp ${bc}"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const chips = (items, y, l, c = '', d0 = 0.6) => items.map(([t, x, w], i) => `<g ${L(l, 'pop', { d: d0 + i * 1.2 })}><rect x="${x}" y="${y}" width="${w}" height="34" rx="10" class="fp"/><text x="${x + w / 2}" y="${y + 22}" class="mid ts ${c}">${t}</text></g>`).join('');
const row = (y, n, title, sub, l, c = 'b') => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="62" rx="14" class="fp"/>
  <text x="52" y="${y + 42}" class="mid tx tb f${c}">${n}</text>
  <text x="84" y="${y + 27}" class="tm tb">${title}</text>
  <text x="84" y="${y + 48}" class="ts fm">${sub}</text>
</g>`;
const bar = (y, label, w, c, val = '', dash = false) => `<text x="24" y="${y}" class="ts">${label}</text><rect x="24" y="${y + 8}" width="${w}" height="14" rx="4" class="${dash ? `fn s${c} dash` : `f${c}`}"/>${val ? `<text x="${32 + w}" y="${y + 20}" class="ts tb f${c}">${val}</text>` : ''}`;
const head = (letter, name, c, l = 0) => `
<g ${L(l, 'up')}>
  <circle cx="58" cy="62" r="28" class="fn s${c} s3"/><text x="58" y="73" class="mid tx tb f${c}">${letter}</text>
  <text x="100" y="58" class="ts fm">scenario ${letter}</text><text x="100" y="82" class="tl tb f${c}">${name}</text>
</g>`;

// ---------- 1: Nobody knows ----------
const dots1 = [40, 78, 96, 150, 176, 214, 250, 268, 322, 356];
const s1 = `
<g ${L(0, 'up')}>
  <path d="M30 96 H370" class="fn sm"/>
  ${dots1.map((x) => `<circle cx="${x}" cy="96" r="7" class="fb"/>`).join('')}
  <text x="30" y="70" class="ts fm">“a useful tool”</text><text x="370" y="70" class="end ts fm">“the last invention”</text>
  <text x="200" y="130" class="mid ts fm">ten experts, ten answers</text>
</g>
<text x="200" y="182" class="mid tl tb" ${L(1, 'up')}>nobody knows</text>
<text x="200" y="222" class="mid ts fb tb" ${L(2, 'up')}>but the futures hang on a few questions</text>
${chips([['4 dials', 40, 96], ['3 scenarios', 148, 112], ['signs to watch', 272, 104]], 258, 3)}`;

// ---------- 2: Where we are ----------
const s2 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>end of 2026: two facts</text>
<g ${L(1, 'up')}>
  <text x="24" y="76" class="ts">companies that say “we use AI”</text>
  <rect x="24" y="84" width="352" height="16" rx="5" class="fm" style="opacity:.25"/><rect x="24" y="84" width="275" height="16" rx="5" class="fd"/>
  <text x="24" y="122" class="ts fd tb">about 4 in 5</text>
</g>
<g ${L(2, 'up')}>
  <text x="24" y="170" class="ts">companies that say “no effect on productivity”</text>
  <rect x="24" y="178" width="352" height="16" rx="5" class="fm" style="opacity:.25"/><rect x="24" y="178" width="313" height="16" rx="5" class="fc"/>
  <text x="24" y="216" class="ts fc tb">about 9 in 10</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="274" class="mid ts">impressive machines, an economy that has hardly moved</text>
  <text x="200" y="304" class="mid tm tb fb">how does the gap close, and how fast?</text>
</g>`;

// ---------- 3: Dial one: the time horizon ----------
const s3 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>dial 1: how long can it work alone?</text>
<g ${L(1, 'up')}>${bar(64, '2019: tasks of a few seconds', 12, 'a')}${bar(108, '2023: a few minutes', 70, 'a')}</g>
<g ${L(2, 'up')}>${bar(152, '2026: around half a day', 170, 'b')}</g>
<g ${L(3, 'up')}>
  ${bar(196, 'in about two years: working weeks?', 270, 'b', '', true)}${bar(240, 'by 2030: many months?', 346, 'b', '', true)}
  <text x="200" y="296" class="mid ts fb tb">so far: doubling every 4 to 7 months</text>
</g>
${chips([['mostly programming', 30, 160], ['right half of the time', 200, 170]], 314, 4, 'fc')}`;

// ---------- 4: Dial two: reliability ----------
const s4 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>dial 2: reliability</text>
<g ${L(0, 'up', { d: 2.5 })}>${bar(64, 'right 1 time in 2: tasks of half a day', 250, 'b')}</g>
<g ${L(1, 'up')}>${bar(110, 'right 4 times in 5: about five times shorter', 50, 'c')}</g>
<g ${L(2, 'up')}>
  <path d="M40 196 H360" class="fn sm"/>
  <circle cx="60" cy="196" r="6" class="fa"/><text x="60" y="180" class="mid ts fm">2015</text><text x="60" y="222" class="mid ts">most roads</text>
  <circle cx="330" cy="196" r="6" class="fc"/><text x="330" y="180" class="mid ts fm">2025</text><text x="306" y="222" class="mid ts">still not everywhere</text>
  <text x="196" y="186" class="mid ts fm">self-driving cars</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="252" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="280" class="mid ts fm">not: what can it do on a good day?</text>
  <text x="200" y="306" class="mid ts tb">what can you hand over and stop checking?</text>
</g>`;

// ---------- 5: Dial three: diffusion ----------
const s5 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>dial 3: how fast the economy takes it in</text>
<g ${L(1, 'up')}>
  <path d="M50 74 H350" class="fn sm"/><circle cx="50" cy="74" r="6" class="fa"/><circle cx="350" cy="74" r="6" class="fd"/>
  <text x="50" y="98" class="mid ts">1880s</text><text x="350" y="98" class="mid ts">1920s</text>
  <text x="200" y="64" class="mid ts fb tb">40 years</text>
  <text x="56" y="118" class="ts fm">electric motor</text><text x="344" y="118" class="end ts fm">productive factories</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="136" width="170" height="74" rx="14" class="fp"/><circle cx="109" cy="164" r="16" class="fn sm s3"/><text x="109" y="200" class="mid ts fm">one big motor</text>
  <rect x="206" y="136" width="170" height="74" rx="14" class="fp sd"/>${[250, 277, 304, 331].map((x) => `<circle cx="${x}" cy="164" r="8" class="fn sd s3"/>`).join('')}<text x="291" y="200" class="mid ts fd">rebuilt: many small ones</text>
</g>
${chips([['processes', 24, 86], ['contracts', 116, 84], ['training', 206, 78], ['liability', 290, 86]], 228, 3)}
<g ${L(4, 'up')}>
  <text x="200" y="300" class="mid tm tb fb">“a normal technology”</text>
  <text x="200" y="326" class="mid ts fm">powerful, but on the timetable of decades</text>
</g>`;

// ---------- 6: Dial four: physical limits ----------
const s6 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>dial 4: chips, power, money</text>
<g ${L(1, 'up')}>${bar(62, 'big tech investment, 2025', 160, 'a', '$400 bn+')}${bar(104, 'expected for 2026', 280, 'a', '$700 bn+')}</g>
<g ${L(2, 'up')}>${bar(156, 'electricity for data centres, 2025', 140, 'b')}${bar(198, 'expected for 2030: about what Japan uses', 280, 'b', '×2')}</g>
${chips([['power lines', 60, 120], ['chip factories', 200, 140]], 244, 3)}
<text x="200" y="300" class="mid ts fm" ${L(3, 'up', { d: 3 })}>cannot be built at the speed of software</text>
<text x="200" y="338" class="mid ts fc tb" ${L(4, 'up')}>income so far: far smaller than the spending</text>`;

// ---------- 7: The wild card ----------
const s7 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the wild card</text>
<g ${L(0, 'up', { d: 2 })}>
  <rect x="40" y="56" width="140" height="46" rx="12" class="fp sb"/><text x="110" y="84" class="mid ts">better AI</text>
  <rect x="220" y="56" width="140" height="46" rx="12" class="fp sb"/><text x="290" y="84" class="mid ts">does AI research</text>
</g>
<g ${L(1, 'up')}>
  ${arrow(184, 70, 216, 70, 'b', { size: 7 })}
  <path d="M290 106 C290 146 110 146 110 112" class="fn sb"/>${arrow(110, 120, 110, 106, 'b', { size: 7 })}
  <text x="200" y="166" class="mid ts fb tb">faster and faster: the loop</text>
</g>
${box(190, 'first sign: much of the labs’ code is written by AI', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="266" class="mid ts fm">but research also needs</text>
</g>
${chips([['ideas', 34, 76], ['experiments', 120, 110], ['scarce computing', 240, 132]], 280, 3, '', 2)}
<text x="200" y="350" class="mid ts fc tb" ${L(3, 'up', { d: 7 })}>the biggest open question of all</text>`;

// ---------- 8: Scenario A ----------
const s8 = `
${head('A', 'a normal technology', 'd')}
${chips([['abilities: go on', 24, 116], ['reliability: slow', 146, 114], ['diffusion: slow', 266, 110]], 108, 1)}
<g ${L(2, 'up')}>
  <text x="200" y="176" class="mid ts">in ten years: everywhere, like the internet today</text>
  <text x="200" y="200" class="mid ts fd tb">most office jobs changed, few vanished</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="220" width="352" height="64" rx="14" class="fp"/>
  <text x="200" y="246" class="mid ts fm">extra output over 10 years</text>
  <text x="200" y="270" class="mid ts">one estimate: about 1%. Others: several times that</text>
</g>
<text x="200" y="324" class="mid tm tb fd" ${L(4, 'up')}>big over a lifetime, modest per year</text>`;

// ---------- 9: Scenario B ----------
const s9 = `
${head('B', 'the fast break', 'c')}
${chips([['all four dials: fast', 40, 150], ['the loop closes', 204, 150]], 108, 0, 'fc', 3)}
<g ${L(1, 'up')}>
  <text x="200" y="174" class="mid ts fm">some time around 2030</text>
  <text x="200" y="198" class="mid ts tb">most work at a computer: better and cheaper</text>
</g>
${chips([['new medicines', 24, 116], ['new materials', 146, 112], ['huge wealth', 264, 112]], 216, 2, 'fd')}
<text x="200" y="284" class="mid ts fc" ${L(3, 'up')}>power in few hands, systems hard to control</text>
${box(304, 'said by people who also have something to sell', 4)}`;

// ---------- 10: Scenario C ----------
const s10 = `
${head('C', 'the stall', 'e')}
<g ${L(1, 'up')}>
  <path d="M40 250 H360" class="fn sm s1"/>
  <path d="M40 240 C100 236 140 200 170 130 L176 124 L196 214 L206 222" class="fn sc s3"/>
  <text x="120" y="126" class="mid ts fc tb">the bubble</text>
</g>
<g ${L(2, 'up')}>
  <text x="206" y="112" class="ts fc">2000: tech shares</text><text x="206" y="130" class="ts fc tb">lost about 75%</text>
</g>
<g ${L(3, 'up')}>
  <path d="M206 222 C250 222 300 200 356 150" class="fn sd s3"/>
  <text x="360" y="274" class="end ts fd tb">the internet kept spreading</text>
</g>
<text x="200" y="326" class="mid tl tb fe" ${L(4, 'up')}>C = A, after a crash</text>`;

// ---------- 11: In your own life ----------
const life = (y, letter, c, a, b, l) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="76" rx="14" class="fp"/>
  <circle cx="58" cy="${y + 38}" r="20" class="fn s${c} s3"/><text x="58" y="${y + 46}" class="mid tl tb f${c}">${letter}</text>
  <text x="94" y="${y + 32}" class="ts tb">${a}</text><text x="94" y="${y + 54}" class="ts fm">${b}</text>
</g>`;
const s11 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>what you would notice: your job</text>
${life(44, 'A', 'd', 'tasks move, one after the other', 'years to adjust: tool users pull ahead', 1)}
${life(128, 'B', 'c', 'whole roles in question within years', 'the answers become political', 2)}
${life(212, 'C', 'e', 'lay-offs in the tech industry', 'cheap, useful tools stay for everyone', 3)}`;

// ---------- 12: Sign one ----------
const s12 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>which scenario are we in? Signs to watch</text>
${row(44, '1', 'the task-length curve', 'does it keep doubling?', 0)}
${chips([['research', 24, 84], ['law', 114, 60], ['accounting', 180, 100], ['planning', 286, 90]], 122, 1)}
<g ${L(2, 'up')}>
  <rect x="24" y="174" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="202" class="mid ts fm">reliability counts more than records</text>
  <text x="200" y="228" class="mid ts tb">week-long jobs, right 9 times in 10</text>
</g>
<text x="200" y="290" class="mid ts fc tb" ${L(3, 'up')}>both for two or three more years: B gets likely</text>`;

// ---------- 13: Sign two ----------
const s13 = `
${row(40, '2', 'the dull numbers', 'productivity, and the income of AI companies', 0)}
<text x="200" y="136" class="mid ts" ${L(1, 'up')}>9 in 10 firms see no effect: no fast break yet</text>
<g ${L(2, 'up')}>
  <text x="24" y="176" class="ts">money going in</text><rect x="150" y="164" width="220" height="14" rx="4" class="fc"/>
  <text x="24" y="204" class="ts">money coming out</text><rect x="150" y="192" width="40" height="14" rx="4" class="fd"/>
  <text x="200" y="238" class="mid ts fm">a gap that stays for years: C comes closer</text>
</g>
${box(266, 'a data centre waiting years for a power line', 3)}
<text x="200" y="336" class="mid ts fm" ${L(3, 'up', { d: 3 })}>then concrete sets the pace, not code</text>`;

// ---------- 14: Sign three ----------
const s14 = `
${row(40, '3', 'the labs’ own work', 'the first place the loop would show', 0)}
<text x="200" y="134" class="mid ts" ${L(1, 'up')}>best models, and every reason to use them</text>
${chips([['new models, faster and faster', 60, 280]], 150, 2, 'fb')}
${chips([['made by teams that stopped growing', 60, 280]], 190, 2, 'fb', 3)}
<g ${L(3, 'up')}>
  <text x="200" y="254" class="mid ts fm">weak evidence</text>
</g>
${chips([['a promise', 30, 92], ['a demo', 128, 78], ['a record investment', 212, 160]], 266, 3, 'fc', 2)}
<text x="200" y="334" class="mid ts" ${L(3, 'up', { d: 6 })}>what someone hopes, not what has happened</text>`;

// ---------- 15: What experts expect ----------
const who = (y, a, b, c, l) => `<g ${L(l, 'up')}><text x="24" y="${y}" class="ts fm">${a}</text><text x="376" y="${y}" class="end ts tb f${c}">${b}</text><path d="M24 ${y + 10} H376" class="fn sm s1"/></g>`;
const s15 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the experts are split</text>
${who(74, 'AI researchers, large survey', 'around 2047, wide spread', 'a', 1)}
${who(112, 'heads of AI companies', 'a few years', 'c', 2)}
${who(150, 'most economists', 'scenario A', 'd', 2)}
<g ${L(3, 'up')}>
  <rect x="24" y="184" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="210" class="mid ts fm">my reading, and only that</text>
  <text x="200" y="236" class="mid ts tb">A as the base case, with fast pockets</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="296" class="mid ts">B: too unlikely to plan on, too likely to ignore</text>
  <text x="200" y="322" class="mid ts fm">a crash on the way would surprise nobody</text>
</g>`;

// ---------- 16: What holds in all three ----------
const s16 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>what holds in all three futures</text>
${row(44, '1', 'use the tools well', 'that pays in every scenario', 1, 'd')}
<g ${L(1, 'up', { d: 4 })}>
  <rect x="24" y="112" width="352" height="62" rx="14" class="fp"/>
  <text x="52" y="154" class="mid tx tb fd">2</text><text x="84" y="139" class="tm tb">keep your own judgment</text><text x="84" y="160" class="ts fm">someone has to check the machine</text>
</g>
${row(180, '3', 'keep some slack', 'in money and in skills', 2, 'd')}
<text x="200" y="296" class="mid tm tb fb" ${L(3, 'up')}>do not bet everything on one story</text>
<text x="200" y="322" class="mid ts fm" ${L(3, 'up', { d: 2 })}>not on the boom, and not on the bust</text>`;

// ---------- 17: The short version ----------
const s17 = `
${box(36, 'nobody knows, but four dials decide', 0)}
${chips([['how long alone', 24, 112], ['how reliable', 142, 104], ['how fast taken in', 252, 124]], 90, 1)}
${chips([['chips, power, money', 120, 160]], 132, 1, '', 4.5)}
${box(182, 'A: slow path · B: fast break · C: stall', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: business</text>
  <text x="200" y="306" class="mid tm tb">the first ten customers</text>
</g>`;

export default {
  id: '2026-12-02-ki-06',
  date: '2026-12-02',
  area: 'ki',
  series: 'The world with AI',
  episode: 1,
  title: 'AI in 5 to 10 years: three scenarios and what they depend on',
  hook: 'Nobody knows where AI will be in ten years. But the possible futures hang on four dials. Know them, and the daily AI news turns from noise into a map.',
  level: 2,
  poster: 2,
  voice: 'male',
  scenes: [
    {
      title: 'Nobody knows, but not everything is open',
      svg: s1,
      lines: [
        'Ask ten experts where AI will be in ten years, and you get ten answers. From: a useful tool, like the spreadsheet. To: the last invention humans will ever need to make.',
        'The honest answer is: nobody knows. But that does not mean that everything is open.',
        'The different futures hang on a small number of questions. If you know these questions, the daily news stops being noise and becomes a map.',
        'Today: four dials that set the pace, three scenarios, and the signs that tell you which one we are in.',
      ],
    },
    {
      title: 'Where we are',
      svg: s2,
      lines: [
        { text: 'First, where do we stand at the end of 2026? Two facts, and they seem to contradict each other.', say: 'First, where do we stand at the end of twenty twenty-six? Two facts, and they seem to contradict each other.' },
        'Fact one. Hundreds of millions of people use AI assistants every week. The models write software and pass medical exams. In a large survey, about four in five companies say they use AI.',
        { text: 'Fact two. In surveys of this kind, about nine in ten companies also say: so far, no effect on our productivity.', de: [['productivity', 'Produktivität']] },
        'Both are true at once. Impressive machines, and an economy that has hardly moved. Every scenario has to explain how that gap closes, and how fast.',
      ],
    },
    {
      title: 'Dial one: how long can it work alone?',
      svg: s3,
      lines: [
        { text: 'The first dial: how long can an AI work on its own before it needs a human? One research group measures exactly this. They call it the time horizon.', de: [['time horizon', 'Zeithorizont']] },
        { text: 'They check which tasks an AI gets right in half of its attempts. In 2019, those were tasks that take a person a few seconds. In 2023, a few minutes.', say: 'They check which tasks an AI gets right in half of its attempts. In twenty nineteen, those were tasks that take a person a few seconds. In twenty twenty-three, a few minutes.' },
        { text: 'In 2026, by their numbers, it is around half a day.', say: 'In twenty twenty-six, by their numbers, it is around half a day.' },
        'So far, this length has doubled roughly every four to seven months. If that went on, it would be working weeks in about two years, and many months by the end of the decade.',
        'That is a big if. And note two limits. The tasks are mostly programming. And half of its attempts means: it fails every second time.',
      ],
    },
    {
      title: 'Dial two: reliability',
      svg: s4,
      quiz: {
        q: 'An AI finishes day-long programming tasks correctly in half of its attempts. A software manager wants to let it work unchecked. What is the main problem?',
        options: [
          { text: 'Every second result is wrong, and nobody knows which', correct: true, why: 'Half right means half wrong, and the wrong results do not carry a label. Finding them can cost as much time as doing the work yourself.' },
          { text: 'Tasks of one day are too short to matter in real projects', why: 'A reliable helper for day-long tasks would be very valuable. Length is not what stands in the way here. The failure rate is.' },
          { text: 'It has shown its skill only in programming, not elsewhere', why: 'That is a real limit of the measurement. But this manager needs programming, which is exactly what was measured. For her, the failure rate is the issue.' },
          { text: 'An AI works more slowly when nobody is watching it', why: 'There is no such effect. The speed is the same either way. What changes without checks is that the errors go unnoticed.' },
        ],
        explain: 'Imagine a new colleague who is brilliant on good days. He finishes a full day of work in an hour. But every second piece of work he hands in contains a serious mistake, and he gives it to you with the same confident smile each time. Can you let him work alone? No. You have to check everything, because you cannot tell the good pieces from the bad ones by looking at the cover. So his speed helps you much less than it seems. That is the difference between ability and reliability. An AI that is right half of the time is a helper that needs a supervisor. To hand work over and walk away, you need nine out of ten, or better.',
      },
      lines: [
        { text: 'The second dial is reliability. Getting something right half of the time is fine for a demo. For most jobs, it is useless.', de: [['reliability', 'Zuverlässigkeit']] },
        'If you ask for four successes out of five, the same models only manage tasks that are about five times shorter.',
        'And the last steps are the hardest. Self-driving cars handled most roads around twenty fifteen. The last few percent took another ten years, and are still not done everywhere.',
        'So the question is not only what AI can do on a good day. It is what you can hand over, and stop checking.',
      ],
    },
    {
      title: 'Dial three: how fast the economy takes it in',
      svg: s5,
      quiz: {
        q: 'An AI has read X-ray images as well as doctors for five years. Still, few hospitals let it make final decisions. Which dial explains this best?',
        options: [
          { text: 'Diffusion: rules, liability and routines change slowly', correct: true, why: 'The ability is there. What is missing is everything around it: who is liable for an error, what the law allows, and how the daily work is organised.' },
          { text: 'Ability: the AI is not yet good enough at the task', why: 'The question says that it reads the images as well as doctors, and has done so for years. So ability is not the bottleneck here.' },
          { text: 'Physical limits: there are not enough chips to run it', why: 'Reading single images needs little computing power compared with what already exists. Chips and electricity limit the largest systems, not this one.' },
          { text: 'Time horizon: one such task takes the AI far too long', why: 'Reading one image takes seconds. The time horizon matters for long projects that run for days, not for short, separate tasks like this.' },
        ],
        explain: 'Think of the first cars. Around nineteen hundred, they already drove faster than a horse. But there were no petrol stations, no traffic rules, no driving schools, no insurance, and the roads were made for hooves. The machine was ready. The world around it was not, and building that world took decades. The X-ray AI is in the same position. Before a hospital hands over the final decision, someone has to settle who pays when it is wrong, the law has to allow it, the doctors have to trust it, and the daily routine has to be rebuilt. None of that is a question of how clever the machine is. That is what the third dial measures.',
      },
      lines: [
        { text: 'The third dial: how fast does the economy take a new technology in? History says: far more slowly than the technology arrives.', de: [['diffusion', 'Verbreitung']] },
        'Electric motors existed in the eighteen eighties. Factories became clearly more productive only in the nineteen twenties, forty years later.',
        'Why? At first, owners just swapped the steam engine for one big electric motor. The gain came only when they rebuilt the whole factory around many small ones.',
        'With AI, it is the same. The model is ready within a year. Changing processes, contracts and training, and settling who is liable, takes much longer.',
        'People who think this dial is slow call AI a normal technology. Powerful, like electricity. But on the timetable of decades.',
      ],
    },
    {
      title: 'Dial four: chips, power, money',
      svg: s6,
      lines: [
        { text: 'The fourth dial is physical. AI needs chips, buildings and electricity. And all of that needs money.', de: [['data centre', 'Rechenzentrum']] },
        { text: 'In 2025, the largest tech companies invested more than 400 billion dollars, mostly in data centres. For 2026, the International Energy Agency expects more than 700 billion.', say: 'In twenty twenty-five, the largest tech companies invested more than four hundred billion dollars, mostly in data centres. For twenty twenty-six, the International Energy Agency expects more than seven hundred billion.', de: [['investment', 'Investition']] },
        { text: 'The electricity use of all data centres is expected to double by 2030, to about as much as the whole of Japan uses today.', say: 'The electricity use of all data centres is expected to double by twenty thirty, to about as much as the whole of Japan uses today.' },
        'Two things can slow this down. Power lines and chip factories cannot be built as fast as software is written.',
        'And the money has to come back. So far, the income from AI is far smaller than the spending. Investors are betting that this will change.',
      ],
    },
    {
      title: 'The wild card',
      svg: s7,
      lines: [
        { text: 'And there is one wild card. What if AI becomes good at AI research itself?', de: [['feedback loop', 'Rückkopplung']] },
        'Then better AI builds better AI, faster and faster. This loop is the heart of every fast scenario.',
        'There are first signs. In the leading labs, a large share of the program code is now written by AI.',
        'But research is more than code. It needs ideas, and experiments that use up scarce computing power. Whether the loop really closes is the biggest open question of all.',
      ],
    },
    {
      title: 'Scenario A: a normal technology',
      svg: s8,
      lines: [
        { text: 'Now the three scenarios. Scenario A: a normal technology.', de: [['scenario', 'Szenario']] },
        'The abilities keep growing. But reliability comes slowly, and companies need many years to rebuild their work.',
        'In ten years, AI is everywhere, the way the internet is everywhere today. Most office jobs have changed. Few have vanished.',
        { text: 'The economy grows a bit faster. One well-known economist expects about 1% more output in total over 10 years. Others expect several times that.', say: 'The economy grows a bit faster. One well-known economist expects about one percent more output in total over ten years. Others expect several times that.' },
        'Big over a lifetime, modest in any single year. Many economists think this is the most likely path.',
      ],
    },
    {
      title: 'Scenario B: the fast break',
      svg: s9,
      lines: [
        'Scenario B: the fast break. All four dials turn quickly, and the loop of AI improving AI closes.',
        'Then, some time around twenty thirty, there are systems that do most work at a computer better and cheaper than people.',
        'Science speeds up. New medicines, new materials. Enormous wealth is created, and whole professions change within a few years, not decades.',
        'This is also the world of the AI risk episodes: power in few hands, and systems that are hard to control.',
        'Several heads of AI companies say they expect something like this. Keep in mind that they also have something to sell.',
      ],
    },
    {
      title: 'Scenario C: the stall',
      svg: s10,
      quiz: {
        q: 'Suppose AI shares crash in 2029 and several AI companies go bankrupt. What does the history in this episode suggest for the ten years after that?',
        options: [
          { text: 'The technology keeps spreading, more slowly, on what was built', correct: true, why: 'That is what happened after the internet bubble. The cables and the knowledge stayed, and the next twenty years changed daily life anyway.' },
          { text: 'AI disappears again, like other fashions that came before it', why: 'A fashion leaves nothing behind. Here, data centres, trained models and millions of practised users would remain, and they would still be useful.' },
          { text: 'The crash proves that the technology never really worked', why: 'A crash says that the price of shares was too high. It says little about the technology. Internet shares collapsed in 2000, and the internet worked.' },
          { text: 'Nothing changes, because share prices do not affect research', why: 'They do. Without fresh money, fewer data centres are built and fewer researchers are paid. Progress would slow down, but not stop.' },
        ],
        explain: 'Think of the railways. In the eighteen forties, England went mad for railway shares. Far too many lines were planned, the prices collapsed, and many investors lost everything. And then? The tracks that had been laid were still there. Trains ran on them for the next hundred and fifty years, and they changed where people lived and worked. The investors were wrong about the profits and the timing. They were right about the technology. A bubble is a mistake about money, not necessarily about usefulness. So a crash would make the path slower and bumpier, and it would end many companies. But what was built would go on being used.',
      },
      lines: [
        { text: 'Scenario C: the stall. Progress slows down, or the costs stay too high, and the income does not arrive.', de: [['bubble', 'Blase']] },
        'Then the investment turns out to be a bubble, and it bursts. Companies fail, and for a few years AI is a word that people avoid.',
        { text: 'We have seen this before. In 2000, the internet bubble burst, and technology shares lost about three quarters of their value.', say: 'We have seen this before. In the year two thousand, the internet bubble burst, and technology shares lost about three quarters of their value.' },
        'But look at what happened next. The internet did not go away. The cables were in the ground, and the next twenty years changed everything anyway.',
        'So scenario C is not the end of AI. It is scenario A, after a crash.',
      ],
    },
    {
      title: 'What you would notice',
      svg: s11,
      lines: [
        'What would you notice in your own life? Take your job.',
        'In scenario A, single tasks move to the machine, one after the other. You have years to adjust, and the people who use the tools well pull ahead.',
        'In scenario B, whole roles are in question within a few years. Then the answers are no longer personal. They are political: who owns the machines, and how is the income shared?',
        'In scenario C, there are lay-offs in the tech industry. And a lot of cheap, useful AI tools are left behind for everyone else.',
      ],
    },
    {
      title: 'Sign one: the task-length curve',
      svg: s12,
      lines: [
        'So which scenario are we in? Here are the signs worth watching. First: the task-length curve. Does it keep doubling?',
        'And does it spread from programming to other work: research, law, accounting, planning?',
        'Watch reliability more than records. A system that does week-long jobs correctly nine times out of ten would matter more than any new exam score.',
        'If both hold for two or three more years, scenario B becomes much more likely.',
      ],
    },
    {
      title: 'Sign two: the dull numbers',
      svg: s13,
      lines: [
        'Second: the dull numbers. Productivity statistics, and the income of AI companies.',
        'In a fast scenario, they have to move. As long as nine in ten companies see no effect, the fast break has not started.',
        'And compare the money going in with the money coming out. If spending keeps racing ahead of income for years, scenario C comes closer.',
        'Electricity is a sign too. If new data centres wait years for a power line, the pace is set by concrete, not by code.',
      ],
    },
    {
      title: 'Sign three: the labs themselves',
      svg: s14,
      quiz: {
        q: 'Which of these observations would point most strongly towards scenario B, the fast break?',
        options: [
          { text: 'AI reliably completes projects of months, in several fields', correct: true, why: 'It combines three things the fast scenario needs: long tasks, high reliability, and reach beyond programming. And it is a result, not a promise.' },
          { text: 'Investment in new data centres reaches yet another record', why: 'Investment shows what people hope for. A record fits the fast scenario, but it fits a bubble just as well. It is money going in, not results coming out.' },
          { text: 'A new model beats the best humans in a very hard exam', why: 'An exam is a short task with a clear answer. It says little about working alone for weeks, where one early mistake can ruin everything after it.' },
          { text: 'Nine in ten companies report that they now use AI at work', why: 'Use can be broad and shallow at the same time. Many companies already use AI and still report no effect. What counts is the effect, not the use.' },
        ],
        explain: 'Sort the four observations into two piles: hopes and results. A record investment is a hope. Someone bets that it will pay off. A company saying that it uses AI is closer to a hope too, because use is not yet effect. The exam is a result, but a small one: a few hours, a clear question, a clear answer. Only the first observation is a large result. Think of a young football player. That a club pays a record fee for him is a hope. That he juggles the ball a hundred times is a small result. That he plays ninety minutes, week after week, in different positions, and his team wins: that is the evidence that counts.',
      },
      lines: [
        'Third: watch what the AI labs do with their own work.',
        'They have the best models, and every reason to use them. If AI really starts to do research, they will be the first place where it shows.',
        'So look for new models that arrive faster and faster, made by teams that have stopped growing.',
        'And be careful with one kind of evidence: announcements. A promise, a demo and a record investment tell you what someone hopes. Not what has happened.',
      ],
    },
    {
      title: 'What the experts expect',
      svg: s15,
      lines: [
        'What do the experts expect? They are split, and that itself is a piece of information.',
        { text: 'In a large survey, AI researchers put the point where machines beat humans at every task around 2047, with a very wide spread.', say: 'In a large survey, AI researchers put the point where machines beat humans at every task around twenty forty-seven, with a very wide spread.' },
        'Heads of AI companies speak of a few years. Most economists expect scenario A.',
        'My own reading, and it is only that: scenario A is the base case, with pockets that move much faster. Programming above all.',
        'Scenario B is too unlikely to plan your life around it, and too likely to ignore. And a crash along the way would surprise nobody.',
      ],
    },
    {
      title: 'What holds in all three',
      svg: s16,
      lines: [
        'So how do you live with three futures? You look for what holds in all of them. The second AI risk episode was about exactly that.',
        'Learn to use the tools well, because that pays in every scenario. And keep your own judgment in shape, because someone has to check the machine.',
        'Keep some slack, in money and in skills, because the pace may surprise you in either direction.',
        'And do not bet everything on one story. Not on the boom, and not on the bust.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Nobody knows where AI will be in ten years. But the futures hang on four dials.',
        'How long AI can work alone. How reliable it is. How fast the economy takes it in. And whether chips, power and money keep up.',
        'A slow path, a fast break and a stall are all possible. Watch the task-length curve, the dull numbers, and what the labs do with their own work.',
        'Tomorrow we turn to business: how founders win their first ten customers.',
      ],
    },
  ],
  takeaways: [
    'Four dials set the pace: how long AI can work alone, how reliable it is, how fast the economy takes it in, and whether chips, power and money keep up.',
    'The length of tasks AI can do alone has doubled every 4 to 7 months so far. But that is at 50% success, and mostly in programming.',
    'New technology spreads far more slowly than it arrives: electric motors needed about 40 years to make factories clearly more productive.',
    'Scenario A: a normal technology over decades. Scenario B: a fast break around 2030, if AI speeds up AI research. Scenario C: a stall and a crash, then A.',
    'Signs to watch: long tasks done reliably in several fields, productivity numbers, spending against income, and what the labs do with their own research.',
    'A promise, a demo and a record investment show hopes, not results. Prepare for what holds in all three futures.',
  ],
  sources: [
    'METR (2025, updated January 2026): Measuring AI Ability to Complete Long Tasks; time horizons of frontier models',
    'International Energy Agency (2025/2026): Energy and AI; Key Questions on Energy and AI (investment, electricity use of data centres)',
    'NBER working papers (2026): surveys of about 9,000 executives on AI use and productivity',
    'Paul David (1990): The Dynamo and the Computer; Robert Solow (1987) on the productivity paradox',
    'Acemoglu (2024): The Simple Macroeconomics of AI; Goldman Sachs (2023) for a much higher estimate',
    'Narayanan & Kapoor (2025): AI as Normal Technology; Kokotajlo et al. (2025): AI 2027',
    'Grace et al. (2024): Thousands of AI Authors on the Future of AI. The weighting of the scenarios is our own estimate',
  ],
};
