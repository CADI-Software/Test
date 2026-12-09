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
const dial = (n, t) => `<circle cx="46" cy="46" r="20" class="fn sb s3"/><text x="46" y="54" class="mid tl tb fb">${n}</text><text x="78" y="42" class="ts fm">dial ${n}</text><text x="78" y="62" class="tm tb fb">${t}</text>`;
const slide = (y, a, b, l, o = {}) => `
<g ${L(l, 'up', o)}>
  <path d="M40 ${y} H360" class="fn sm s3"/>
  <circle cx="40" cy="${y}" r="8" class="fc"/><circle cx="360" cy="${y}" r="8" class="fd"/>
  <text x="40" y="${y + 28}" class="ts fc">${a}</text><text x="360" y="${y + 28}" class="end ts fd">${b}</text>
</g>`;
const two = (y, a1, a2, b1, b2, l, h = 74) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="170" height="${h}" rx="14" class="fp sc"/><text x="109" y="${y + 28}" class="mid ts tb fc">${a1}</text><text x="109" y="${y + 52}" class="mid ts">${a2}</text>
  <rect x="206" y="${y}" width="170" height="${h}" rx="14" class="fp sd"/><text x="291" y="${y + 28}" class="mid ts tb fd">${b1}</text><text x="291" y="${y + 52}" class="mid ts">${b2}</text>
</g>`;

// ---------- 1: The same person, two jobs ----------
const s1 = `
<g ${L(0, 'up')}>
  <rect x="24" y="44" width="170" height="110" rx="14" class="fp sc"/>
  <text x="109" y="72" class="mid ts fm">job A: accounts</text><text x="109" y="100" class="mid ts">monthly reports,</text><text x="109" y="120" class="mid ts">an open-plan office</text><text x="109" y="144" class="mid ts fc tb">two warnings</text>
</g>
<g ${L(1, 'up')}>
  <rect x="206" y="44" width="170" height="110" rx="14" class="fp sd"/>
  <text x="291" y="72" class="mid ts fm">job B: emergency calls</text><text x="291" y="100" class="mid ts">every call is new,</text><text x="291" y="120" class="mid ts">every second counts</text><text x="291" y="144" class="mid ts fd tb">the best on the team</text>
</g>
<text x="200" y="196" class="mid tm tb" ${L(2, 'up')}>the same person, the same brain</text>
<text x="200" y="232" class="mid ts fb tb" ${L(3, 'up')}>what differs is the fit</text>
${box(256, 'today: five dials, and how to shape the job you have', 3, { d: 3 })}`;

// ---------- 2: What the numbers say ----------
const s2 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>a survey in ten countries</text>
<g ${L(0, 'up', { d: 2.5 })}>
  ${Array.from({ length: 30 }, (_, i) => `<circle cx="${52 + (i % 15) * 21}" cy="${58 + Math.floor(i / 15) * 21}" r="7" class="${i === 0 ? 'fb' : 'fm'}"${i === 0 ? '' : ' style="opacity:.35"'}/>`).join('')}
  <text x="200" y="112" class="mid ts">about 1 worker in 30 has ADHD</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="156" class="mid tx tb fc">22 days</text>
  <text x="200" y="180" class="mid ts">of lost performance a year, on average</text>
</g>
<text x="200" y="210" class="mid ts fm" ${L(2, 'up')}>mostly not absence: days at half speed</text>
<g ${L(3, 'up')}>
  <rect x="24" y="230" width="352" height="64" rx="14" class="fp"/>
  <text x="200" y="256" class="mid ts fm">Sweden, 1.2 million people</text><text x="200" y="278" class="mid ts">lower income, more unemployment</text>
</g>
<text x="200" y="330" class="mid ts fb tb" ${L(4, 'up')}>an average. It hides a huge spread</text>`;

// ---------- 3: Not a lack of ability ----------
const s3 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>not a lack of ability</text>
<g ${L(1, 'up')}>
  <rect x="60" y="52" width="280" height="42" rx="12" class="fp"/><text x="200" y="78" class="mid ts">“this is important”</text><path d="M110 73 H290" class="fn sc"/>
  <text x="200" y="120" class="mid ts fm">importance alone does not start the engine</text>
</g>
${chips([['interest', 24, 80], ['novelty', 112, 78], ['urgency', 198, 82], ['challenge', 288, 88]], 138, 2, 'fb')}
<text x="200" y="208" class="mid ts" ${L(3, 'up')}>a job is a stream of tasks</text>
<text x="200" y="232" class="mid ts fb tb" ${L(3, 'up', { d: 2.5 })}>where does the fuel come from?</text>
${box(262, 'five dials tell you', 4, {}, 'tm tb fb')}`;

// ---------- 4: Dial one ----------
const s4 = `
<g ${L(0, 'up')}>${dial(1, 'how fast is the feedback?')}</g>
${slide(116, 'months', 'seconds', 1)}
${chips([['a kitchen', 206, 82], ['a sales call', 294, 82]], 160, 2, 'fd')}
${chips([['a craft', 206, 82], ['coding', 294, 82]], 200, 2, 'fd', 3)}
${chips([['an annual report', 24, 136]], 160, 3, 'fc')}
${chips([['a long study', 24, 136]], 200, 3, 'fc', 2)}
<text x="200" y="280" class="mid ts" ${L(4, 'up')}>time has two zones: now, and not now</text>
<text x="200" y="308" class="mid ts fb tb" ${L(4, 'up', { d: 3 })}>a reward in three months is no fuel today</text>`;

// ---------- 5: Dial two ----------
const s5 = `
<g ${L(0, 'up')}>${dial(2, 'who sets the pace?')}</g>
${slide(116, 'you, alone', 'the world', 1)}
<g ${L(2, 'up')}>
  <rect x="206" y="160" width="170" height="74" rx="14" class="fp sd"/><text x="291" y="188" class="mid ts">a customer is waiting</text><text x="291" y="212" class="mid ts">the shift, the queue</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="160" width="170" height="74" rx="14" class="fp sc"/><text x="109" y="188" class="mid ts">“due in three months,</text><text x="109" y="212" class="mid ts">organise yourself”</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">the paradox: wanting freedom, needing structure</text>
  <text x="200" y="308" class="mid ts fb tb">free in the how, fixed in the when</text>
</g>`;

// ---------- 6: Dial three ----------
const s6 = `
<g ${L(0, 'up')}>${dial(3, 'how much variety?')}</g>
<g ${L(1, 'up')}>
  ${Array.from({ length: 8 }, (_, i) => `<rect x="${32 + i * 43}" y="92" width="36" height="28" rx="6" class="fp sc"/>`).join('')}
  <text x="200" y="146" class="mid ts fc">the same form, two hundred times</text>
</g>
<g ${L(2, 'up')}>
  ${['fa', 'fb', 'fd', 'fe', 'fa', 'fd', 'fb', 'fe'].map((c, i) => `<rect x="${32 + i * 43}" y="166" width="36" height="28" rx="6" class="${c}" style="opacity:.75"/>`).join('')}
  <text x="200" y="220" class="mid ts fd">new problems, new people, new places</text>
</g>
<text x="200" y="262" class="mid ts fc" ${L(3, 'up')}>but ten things at once is no better</text>
${box(284, 'many different tasks, one at a time', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 7: Dial four ----------
const s7 = `
<g ${L(0, 'up')}>${dial(4, 'the body and the room')}</g>
${two(88, 'eight hours seated', 'restless inside', 'on your feet', 'moving is the job', 1)}
<g ${L(2, 'up')}>
  <path d="M40 210 H360" class="fn sm s1"/>
  <path d="M40 206 H90 V180 H100 V206 H170 V180 H180 V206 H240 V180 H250 V206 H300 V180 H310 V206 H360" class="fn sc s3"/>
  <text x="200" y="236" class="mid ts fc">open-plan office: one interruption after another</text>
</g>
<text x="200" y="270" class="mid ts" ${L(3, 'up')}>each one costs minutes to find the way back</text>
${chips([['a door that closes', 40, 150], ['or headphones', 206, 154]], 290, 4, 'fd')}`;

// ---------- 8: Dial five ----------
const s8 = `
<g ${L(0, 'up')}>${dial(5, 'how much hidden paperwork?')}</g>
${chips([['expenses', 24, 90], ['time sheets', 122, 104], ['email', 234, 64], ['reports', 306, 70]], 88, 1)}
<g ${L(2, 'up')}>
  <text x="24" y="156" class="ts">one job</text><rect x="110" y="144" width="26" height="14" rx="4" class="fc"/><rect x="138" y="144" width="232" height="14" rx="4" class="fd" style="opacity:.6"/>
  <text x="24" y="186" class="ts">another job</text><rect x="110" y="174" width="156" height="14" rx="4" class="fc"/><rect x="268" y="174" width="102" height="14" rx="4" class="fd" style="opacity:.6"/>
  <text x="200" y="216" class="mid ts fm">red: the paperwork around the real work</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="254" class="mid ts">many fail at the paperwork, not at the job</text>
</g>
${box(278, 'ask: what does a normal Tuesday look like?', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 9: The fit map ----------
const s9 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>tendencies, not rules</text>
<g ${L(1, 'up')}>
  <rect x="24" y="48" width="170" height="190" rx="14" class="fp sd"/><text x="109" y="74" class="mid ts tb fd">often a good fit</text>
  ${['rescue and emergency', 'kitchens, events', 'trades and crafts', 'sales, journalism', 'teaching, founding'].map((t, i) => `<text x="109" y="${104 + i * 26}" class="mid ts">${t}</text>`).join('')}
</g>
<g ${L(2, 'up')}>
  <rect x="206" y="48" width="170" height="190" rx="14" class="fp sc"/><text x="291" y="74" class="mid ts tb fc">often hard</text>
  ${['bookkeeping', 'checking rules', 'entering data', 'long reports, alone', 'endless admin'].map((t, i) => `<text x="291" y="${104 + i * 26}" class="mid ts">${t}</text>`).join('')}
</g>
<text x="200" y="272" class="mid ts fm" ${L(3, 'up')}>from experience and surveys, not strict studies</text>
${box(292, 'the title says little. The daily tasks say it all', 4)}`;

// ---------- 10: Hyperfocus ----------
const s10 = `
<text x="200" y="36" class="mid tm tb" ${L(0, 'up')}>hyperfocus: a gift with two edges</text>
${two(54, 'the risk', 'time and meetings: gone', 'the gift', 'hours of deep, fine work', 1)}
<g ${L(2, 'up')}>
  <rect x="24" y="146" width="352" height="56" rx="14" class="fp sc"/>
  <text x="200" y="170" class="mid ts">the slides get perfect</text><text x="200" y="190" class="mid ts fc tb">while the invoice waits</text>
</g>
<text x="200" y="234" class="mid ts fm" ${L(3, 'up')}>you cannot switch it on. You can aim it</text>
${chips([['choose the target early', 24, 176], ['a timer', 208, 76], ['a stop', 292, 84]], 252, 4, 'fd')}`;

// ---------- 11: Masking ----------
const s11 = `
<text x="200" y="36" class="mid tm tb" ${L(0, 'up')}>the hidden cost</text>
<g ${L(1, 'up')}>
  <path d="M30 140 C80 132 120 148 170 140 S 260 132 310 140 S 350 144 370 140" class="fn sa s3"/>
  <ellipse cx="200" cy="118" rx="34" ry="18" class="fk si"/><path d="M228 108 q16 -22 6 -34" class="fn si s3"/><circle cx="236" cy="72" r="7" class="fk si"/>
  <text x="100" y="112" class="mid ts fd">calm above</text>
</g>
<g ${L(2, 'up')}>
  <path d="M186 150 l-10 18 M200 150 l0 20 M214 150 l10 18" class="fn sc s3"/>
  <text x="200" y="194" class="mid ts fc">paddling furiously below</text>
</g>
${chips([['checks three times', 24, 150], ['works every evening', 182, 194]], 212, 3)}
${chips([['never says no', 60, 130], ['hides the chaos', 200, 140]], 254, 3, '', 3)}
<text x="200" y="330" class="mid ts fc tb" ${L(4, 'up')}>good results, paid for with exhaustion</text>`;

// ---------- 12: Shape the tasks ----------
const s12 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>shape the job you have, 1: the tasks</text>
${row(44, '1', 'trade tasks', 'I take the calls, you take the reports', 1)}
${row(112, '2', 'one block for the paperwork', 'same time each week, never alone', 2)}
${row(180, '3', 'cut long projects into weeks', 'one small delivery every Friday', 3)}
${row(248, '4', 'ask for a deadline', 'and for a person who waits for the result', 4)}`;

// ---------- 13: Shape the room ----------
const s13 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>shape the job you have, 2: the room</text>
${chips([['headphones', 24, 100], ['a quiet room', 132, 104], ['a standing desk', 244, 132]], 50, 1, 'fd')}
${chips([['notifications off, in blocks', 70, 260]], 94, 2, 'fd')}
<g ${L(3, 'up')}>
  <rect x="24" y="152" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="180" class="mid ts tb fb">instructions in writing</text><text x="200" y="204" class="mid ts">what was said is gone. What is written stays</text>
</g>
<text x="200" y="262" class="mid ts" ${L(4, 'up')}>small changes that cost almost nothing</text>`;

// ---------- 14: Other people ----------
const s14 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>shape the job you have, 3: other people</text>
${row(44, '1', 'a weekly check-in', '15 minutes: what is done, what is next', 1)}
${row(112, '2', 'work next to someone', 'in the room, or on a video call', 2)}
${row(180, '3', 'a partner for the details', 'you start things, they close the files', 3)}
<text x="200" y="286" class="mid ts fb tb" ${L(4, 'up')}>the same tool every time: someone is waiting</text>`;

// ---------- 15: To tell or not to tell ----------
const s15 = `
<text x="200" y="36" class="mid tm tb" ${L(0, 'up')}>tell them, or not?</text>
${two(54, 'against', 'prejudice, the label', 'for', 'adjustments, protection', 1)}
<text x="200" y="158" class="mid ts fm" ${L(2, 'up')}>there is no general answer</text>
<g ${L(3, 'up')}>
  <rect x="24" y="176" width="352" height="86" rx="14" class="fp sb"/>
  <text x="200" y="202" class="mid ts fb tb">name the need, not the diagnosis</text>
  <text x="200" y="226" class="mid ts">“I work best with written instructions</text><text x="200" y="246" class="mid ts">and a quiet hour in the morning”</text>
</g>
<text x="200" y="300" class="mid ts fm" ${L(4, 'up')}>the law differs by country: get advice first</text>`;

// ---------- 16: What employers should know ----------
const s16 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>what employers should know</text>
${chips([['clear priorities', 24, 130], ['written agreements', 162, 150]], 50, 1, 'fd')}
${chips([['fewer interruptions', 24, 156], ['fast feedback', 188, 124]], 92, 1, 'fd', 3)}
<text x="200" y="158" class="mid ts" ${L(2, 'up')}>good for everyone, vital for some</text>
<g ${L(3, 'up')}>
  <rect x="24" y="178" width="170" height="74" rx="14" class="fp sb"/><text x="109" y="206" class="mid ts tb fb">starts, invents,</text><text x="109" y="228" class="mid ts tb fb">shines in a crisis</text>
  <rect x="206" y="178" width="170" height="74" rx="14" class="fp sa"/><text x="291" y="206" class="mid ts tb fa">finishes, checks,</text><text x="291" y="228" class="mid ts tb fa">keeps the files</text>
</g>
<text x="200" y="292" class="mid ts fb tb" ${L(4, 'up')}>a pair like this beats two of the same kind</text>`;

// ---------- 17: Five questions ----------
const q = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fb">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const s17 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>choosing the next job: the dials as questions</text>
${q(42, '1', 'how quickly will I see results?', 1)}
${q(92, '2', 'who sets the deadlines?', 1, { d: 3 })}
${q(142, '3', 'how different are the days?', 2)}
${q(192, '4', 'where will I sit, and can I move?', 2, { d: 3 })}
${q(242, '5', 'how much reporting is there?', 3)}
<text x="200" y="322" class="mid ts fb tb" ${L(4, 'up')}>and: may I watch a normal Tuesday?</text>`;

// ---------- 18: The short version ----------
const s18 = `
${box(34, 'the fit decides, not the talent', 0)}
${box(84, 'five dials: feedback, pace, variety, room, paper', 1)}
${box(134, 'shape tasks, room and people before you quit', 2)}
${box(184, 'good results by masking do not last', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: business</text>
  <text x="200" y="306" class="mid tm tb">cash flow: profit is not money</text>
</g>`;

export default {
  id: '2026-12-09-adhs-07',
  date: '2026-12-09',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 7,
  title: 'ADHD at work: why some jobs fit, and others break you',
  hook: 'The same person fails in one job and shines in the next. Five dials decide whether a job feeds an ADHD brain or starves it. And how to reshape the job you already have.',
  level: 2,
  poster: 8,
  voice: 'female',
  scenes: [
    {
      title: 'The same person, two jobs',
      svg: s1,
      lines: [
        'Meet Anna. In her first job, in an accounts department, she was the problem case. Reports came late, small mistakes piled up, and she got two warnings.',
        'Then she changed jobs. Now she takes emergency calls for the ambulance service. Within a year, she is the best on her team.',
        'It is the same person, with the same brain. She did not become more disciplined, and she did not grow out of her ADHD.',
        'What changed is the fit between her brain and her work. Today: five dials that decide this fit, and how to reshape the job you already have.',
      ],
    },
    {
      title: 'What the numbers say',
      svg: s2,
      lines: [
        'First the numbers. A large survey in ten countries found that about one worker in thirty has ADHD.',
        { text: 'On average, these workers lost about 22 days of performance a year, compared with similar colleagues.', say: 'On average, these workers lost about twenty-two days of performance a year, compared with similar colleagues.' },
        'Most of that was not absence. They were at work, but on many days at half speed.',
        { text: 'A Swedish study of more than a million people found lower incomes and more unemployment with ADHD, even at the same level of education.', de: [['income', 'Einkommen'], ['unemployment', 'Arbeitslosigkeit']] },
        'So the cost is real. But these are averages, and they hide a huge spread. Much of that spread comes down to which job a person is in.',
      ],
    },
    {
      title: 'Not a lack of ability',
      svg: s3,
      lines: [
        'Why does the job matter so much? Remember the first ADHD episode.',
        'For most people, knowing that a task is important is enough to get started. With ADHD, importance alone does not start the engine.',
        'What starts it is interest, novelty, urgency or a challenge. These are the fuel.',
        'Now look at a job. It is a stream of tasks, all day long. Some jobs deliver fuel with nearly every task. Others deliver almost none.',
        'So the useful question about any job is: where does the fuel come from? Five dials give the answer.',
      ],
    },
    {
      title: 'Dial one: how fast is the feedback?',
      svg: s4,
      lines: [
        { text: 'Dial one: how fast is the feedback? How long does it take until you see the result of what you did?', de: [['feedback', 'Rückmeldung']] },
        'In a kitchen, it is minutes. The plate goes out, and you know. On a sales call, in a workshop, or when writing code that is tested at once, it is the same.',
        'With an annual report, or a study that runs for a year, it is months.',
        'Remember that time has two zones with ADHD: now, and not now. A result in three months lies deep in not now.',
        'It gives no fuel today. So the work feels like pushing a car, even when the person cares about it.',
      ],
    },
    {
      title: 'Dial two: who sets the pace?',
      svg: s5,
      lines: [
        { text: 'Dial two: who sets the pace? Does the world tell you what is next, or do you have to tell yourself?', de: [['deadline', 'Frist']] },
        'A customer standing at the counter sets the pace. So does a shift, a queue of calls, or a live broadcast.',
        'The opposite is a sentence like: hand it in by the end of the quarter, and organise yourself. That is the hardest kind of freedom.',
        'Here is a paradox. Many people with ADHD long for freedom and hate being controlled. And they work best when something outside sets the rhythm.',
        'The way out is to split the two. Be free in how you do it, and fixed in when it is due.',
      ],
    },
    {
      title: 'Dial three: how much variety?',
      svg: s6,
      quiz: {
        q: 'Job A: a restaurant kitchen at dinner time. Job B: writing one long report at home, alone, due in four months. Which statement fits the dials best?',
        options: [
          { text: 'A gives fast feedback and an outside pace. B gives neither', correct: true, why: 'In the kitchen, every plate is a result within minutes, and the orders set the rhythm. The report offers one result in four months and no rhythm at all.' },
          { text: 'B is the better fit, because there are fewer distractions', why: 'Quiet helps, but it is only one dial. A silent room with no deadline this week and no feedback is exactly where an ADHD brain stalls.' },
          { text: 'Both are equally hard, because ADHD affects all work alike', why: 'That is the idea this episode argues against. The same person can do very well in one setting and badly in another. The fit decides.' },
          { text: 'A is worse, because stress always makes the symptoms stronger', why: 'Chronic stress does harm. But the urgency of a busy kitchen is also fuel, and many people with ADHD are at their best under exactly that pressure.' },
        ],
        explain: 'Think of two ways to learn a language. In the first, you live in the country. You order a coffee, and you see at once whether you were understood. The day itself tells you what to do next: the bakery, the bus, the neighbour. In the second, you sit alone with a grammar book, and the exam is in four months. Nobody answers, and nothing is due today. Most people learn faster the first way. For a person with ADHD, the difference is not a matter of faster or slower. It is the difference between working and being stuck. The kitchen is the country. The long report is the grammar book. Fewer distractions do not help much when there is nothing that pulls.',
      },
      lines: [
        { text: 'Dial three is variety. How much is new in a normal week?', de: [['variety', 'Abwechslung']] },
        'The same form, filled in two hundred times, is the classic killer. The first ten are fine. After that, every single one is a fight.',
        'New problems, new people and new places do the opposite. Each one brings a little fuel with it.',
        'But be careful: more is not always better. Ten things at the same time, with constant switching, overload the weak working memory.',
        'The sweet spot is many different tasks, but one at a time.',
      ],
    },
    {
      title: 'Dial four: the body and the room',
      svg: s7,
      lines: [
        'Dial four is about the body and the room. Sitting still on a chair for eight hours is hard work for a restless body. The restlessness does not vanish. It turns inward.',
        'In a job where you are on your feet, the movement is part of the work. A nurse, a carpenter, a teacher in front of a class.',
        { text: 'Then the room. An open-plan office is a stream of interruptions: a phone, a laugh, someone walking past.', de: [['open-plan office', 'Großraumbüro'], ['interruption', 'Unterbrechung']] },
        'A brain that filters poorly takes all of it in. And after each interruption, it can take minutes to find the way back into the task.',
        'A door that closes makes a big difference. If there is none, good headphones are the next best thing.',
      ],
    },
    {
      title: 'Dial five: the hidden paperwork',
      svg: s8,
      lines: [
        { text: 'Dial five is the least visible: the hidden paperwork. Every job has a tax on top of the real work.', de: [['paperwork', 'Papierkram']] },
        'Expense claims, time sheets, emails, reports, documentation. Small tasks with no deadline today and no reward.',
        'In some jobs, this is a tenth of the week. In others, it is more than half, and nobody mentions it in the job advert.',
        'Many gifted people with ADHD do not fail at the core of their job. They fail at the paperwork around it. The brilliant sales person who is dismissed for missing reports is a classic case.',
        'So ask one question before you accept a job: what does a normal Tuesday look like?',
      ],
    },
    {
      title: 'The fit map',
      svg: s9,
      lines: [
        'Put the five dials together, and a rough map appears.',
        'Often a good fit: rescue and emergency work, kitchens, events, trades and crafts, sales, journalism, teaching, and starting a company.',
        'Often hard: bookkeeping, checking rules, entering data, long reports written alone, and jobs that consist mostly of administration.',
        'These are tendencies, not rules. They come from the experience of clinicians and from surveys, not from strict studies. And people with ADHD differ a lot.',
        'One more caution. The job title says little. Two people called project manager can have completely different Tuesdays. Look at the daily tasks.',
      ],
    },
    {
      title: 'Hyperfocus',
      svg: s10,
      lines: [
        { text: 'When the fuel arrives, something remarkable can happen: hyperfocus. Hours of deep, careful work, with the world shut out.', de: [['hyperfocus', 'Hyperfokus']] },
        'Employers love the results. But it has a second edge. Time disappears, and with it lunch, the meeting at three, and the train home.',
        'And it does not choose its target by importance. The slides become perfect, while the invoice that had to go out today is still waiting.',
        'You cannot switch hyperfocus on. But you can aim it a little. Decide in the morning which task deserves it, and start with that one.',
        'And set a limit from outside. A timer, and a small ritual for stopping, such as writing down the next step before you get up.',
      ],
    },
    {
      title: 'The hidden cost',
      svg: s11,
      quiz: {
        q: 'Mara (ADHD) gets excellent reviews. She checks everything three times and works most evenings to catch up. She is exhausted. What is the most accurate reading?',
        options: [
          { text: 'Her results are bought with hidden effort that cannot last', correct: true, why: 'The reviews show the surface. Underneath, she is spending far more hours and energy than her colleagues for the same output, and that reserve is finite.' },
          { text: 'Her ADHD has clearly gone, as the good reviews show', why: 'The reviews measure the outcome, not the cost. Triple checks and catch-up evenings are signs that the symptoms are being covered, not that they are gone.' },
          { text: 'She is a perfectionist who should lower her standards', why: 'It can look like perfectionism. But she checks three times because she has learned that errors slip through, not because good is not good enough.' },
          { text: 'The job fits her well, and she simply needs a holiday', why: 'A holiday treats the tiredness for two weeks. It changes nothing about why the job costs her so much, so the exhaustion returns.' },
        ],
        explain: 'Picture two cars that arrive at the same time. One drove on the motorway in sixth gear. The other took the same road in second gear, with the engine screaming the whole way. From the finish line, they look the same. But only one of them can do this every day. The other will overheat. Mara is the car in second gear. Her reviews are the arrival time. What they do not show is the fuel she burns. That is why the usual advice misses the point. Praise will not help, and neither will a holiday or being told to relax. What helps is a higher gear: a system that catches errors so she does not have to, and a job with less of what costs her most.',
      },
      lines: [
        'There is a hidden cost that the numbers from the beginning do not show.',
        { text: 'Many people with ADHD perform well, and nobody notices anything. They check everything three times. They work in the evenings to catch up. They never say no.', de: [['masking', 'Maskieren (Verbergen)']] },
        'Think of a swan. Calm and elegant above the water, and paddling furiously below.',
        { text: 'This works for years, and then it stops working. The price is exhaustion, and often a breakdown that seems to come from nowhere.', de: [['burnout', 'Erschöpfung (Burnout)']] },
        'So good results are no proof that a job fits. Ask also what they cost.',
      ],
    },
    {
      title: 'Shape the job: the tasks',
      svg: s12,
      lines: [
        'Now the practical part. Most people cannot simply change jobs. But most jobs can be reshaped more than you think. Start with the tasks.',
        'Trade them. You take the difficult customer calls that a colleague dreads, and she takes your monthly report. Both of you win.',
        'Put all paperwork into one fixed block per week. Always at the same time, and never alone.',
        'Cut long projects into weekly pieces, each with something small to hand over on Friday. That moves the result from not now into now.',
        'And ask for deadlines. It sounds odd to request pressure. But a date, and a person who waits for the result, is the cheapest fuel there is.',
      ],
    },
    {
      title: 'Shape the job: the room',
      svg: s13,
      lines: [
        'Second, the room. Headphones that shut out noise. A quiet room for the two hours a day when you need to think.',
        'A desk at which you can stand. Meetings held while walking. Small movements let the restlessness out, without anyone noticing.',
        'Switch off notifications during focus blocks. Every ping is an interruption that you have invited.',
        'And ask for instructions in writing. What was said in the corridor is gone an hour later. What is written down stays.',
        'None of this costs much. Most of it costs nothing.',
      ],
    },
    {
      title: 'Shape the job: other people',
      svg: s14,
      quiz: {
        q: 'Tom (ADHD) is brilliant with customers and always late with his weekly reports. Which change follows the logic of this episode?',
        options: [
          { text: 'A fixed report slot each Friday, together with a colleague', correct: true, why: 'It gives the dull task what it lacks: a fixed time, and a person who is there. The report gets done, and Tom stays where he is strongest.' },
          { text: 'A warning that the next late report will have consequences', why: 'Fear works for a week or two. But the report is still a task with no fuel, so the lateness returns, now with anxiety on top.' },
          { text: 'No customer work until all of his reports are in order', why: 'That removes the part of the job that feeds him and leaves only the part that starves him. He will get worse at both.' },
          { text: 'A course on why reporting matters to the company', why: 'Tom knows that it matters. Knowing is not the problem. What is missing is something that starts the engine at the right moment.' },
        ],
        explain: 'Think of someone who wants to go running and never does. You can warn him about his health. You can take away his evenings out until he runs. You can give him a book about why running is good. None of it will get him out of the door on a cold morning. What works is a friend who rings the bell at seven, in running shoes. Suddenly it is not a decision any more. Someone is standing there. Tom\'s reports are the cold morning. The Friday slot with a colleague is the friend at the door: a fixed time and a waiting person. It needs no willpower, it costs the company half an hour, and it leaves Tom\'s real strength untouched.',
      },
      lines: [
        'Third, and most powerful: other people.',
        'Ask your manager for a short check-in every week. Fifteen minutes. What did I deliver, and what is next?',
        'Work next to someone. Just having another person in the room, or on a video call, makes starting far easier. It sounds too simple, and it works.',
        'And find a partner for the details. You start things and bring the ideas. They check, close and file.',
        { text: 'Behind all three is the same tool: someone is waiting. That is what turns later into now.', de: [['accountability', 'Verbindlichkeit']] },
      ],
    },
    {
      title: 'Tell them, or not?',
      svg: s15,
      lines: [
        { text: 'Should you tell your employer that you have ADHD? There is no general answer.', de: [['to disclose', 'offenlegen']] },
        'In favour: you can ask openly for adjustments, your patterns get an explanation, and in many countries the law then protects you.',
        'Against: there is still prejudice. Some managers will see only the label from then on.',
        'There is a middle way. Name the need, not the diagnosis. For example: I work best with written instructions, and with one quiet hour in the morning.',
        'That gets you most of the benefit. And because the rules differ from country to country, get advice before you decide.',
      ],
    },
    {
      title: 'What employers should know',
      svg: s16,
      lines: [
        'A word for anyone who leads people. The adjustments in this episode are not special treatment.',
        'Clear priorities, written agreements, fewer interruptions and fast feedback are good for everyone. For some, they are vital.',
        'And there is something to gain. Some studies found that adults with ADHD score higher on tests of original ideas. Many are at their best in a crisis.',
        'The best teams pair such a person with the opposite type. One starts, invents and shines when things burn. The other finishes, checks and keeps the files in order.',
        'A pair like this is worth more than two people of the same kind.',
      ],
    },
    {
      title: 'Five questions for the next job',
      svg: s17,
      quiz: {
        q: 'In a job interview, which question tells a person with ADHD most about whether the job will fit?',
        options: [
          { text: 'What does a normal Tuesday in this job look like?', correct: true, why: 'The answer shows all five dials at once: how fast results come, who sets the pace, how varied the day is, where you sit, and how much paperwork there is.' },
          { text: 'What is the salary range for this position?', why: 'It matters for the decision, of course. But it says nothing about whether the daily tasks will feed the brain or starve it.' },
          { text: 'How many days of holiday are there each year?', why: 'Rest is important. But a job that drains you on every working day is not repaired by a few more days off.' },
          { text: 'What is the company planning for the next five years?', why: 'It shows interest, and the answer may be inspiring. But a five-year plan lies far in not now, and tells you little about next week.' },
        ],
        explain: 'Imagine you want to know whether you will like living in a certain town. You can ask about the rents, about the number of parks, and about the mayor\'s plans for the next ten years. All of that is worth knowing. But you learn the most by asking someone who lives there to describe an ordinary day: where they shop, how long the journey to work takes, how loud it is at night. A job is the same. The title, the salary and the company\'s vision are the brochure. The normal Tuesday is the town itself. And if they let you sit next to a future colleague for a few hours, take the chance.',
      },
      lines: [
        'And if you are choosing a new job, turn the five dials into five questions.',
        'How quickly will I see the results of my work? And who sets the deadlines: the work itself, or I?',
        'How different are the days? Where will I sit, and can I move?',
        'And how much reporting and administration comes with it?',
        'The best question of all: may I spend a few hours with someone who does this job, on a normal Tuesday?',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. With ADHD, the fit between brain and job decides far more than talent does.',
        'Five dials show the fit: how fast the feedback is, who sets the pace, how much variety there is, the body and the room, and the hidden paperwork.',
        'Before you quit, reshape. Trade tasks, change the room, and above all bring in other people who wait for your results.',
        'And do not trust good results alone. If they are bought with constant extra effort, the job does not fit yet.',
        'Tomorrow we turn to business: cash flow, and why a profitable company can still run out of money.',
      ],
    },
  ],
  takeaways: [
    'The same person with ADHD can fail in one job and shine in another. The fit decides more than talent or discipline.',
    'Five dials: how fast the feedback comes, who sets the pace, how much variety there is, the body and the room, and the hidden paperwork.',
    'Long delays, self-set deadlines, routine, open-plan noise and much administration starve the brain of fuel. Fast feedback and outside rhythm feed it.',
    'Good results can hide a high cost: triple checks and catch-up evenings. Masking works for years and then ends in exhaustion.',
    'Reshape before you quit: trade tasks, block the paperwork, cut projects into weeks, get instructions in writing, and work with people who wait for results.',
    'Before taking a job, ask what a normal Tuesday looks like. When asking for adjustments, you can name the need without naming the diagnosis.',
  ],
  sources: [
    'de Graaf et al. (2008): adult ADHD and work performance in the WHO World Mental Health Survey (10 countries, 22.1 days of lost role performance)',
    'Jangmo et al. (2021), PLOS ONE: ADHD and occupational outcomes, Swedish register study of 1.2 million people',
    'White & Shah (2006, 2011): creative thinking and creative achievement in adults with ADHD',
    'Mark, Gudith & Klocke (2008): The cost of interrupted work',
    'Barkley, Murphy & Fischer (2008): ADHD in Adults: What the Science Says',
    'Anna, Mara and Tom are invented examples. The map of fitting jobs comes from clinical experience and surveys, not from controlled studies',
    'Rules on disclosure and workplace adjustments differ by country. This episode is no legal advice',
  ],
};
