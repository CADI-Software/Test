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
const bar = (y, label, w, c, val = '', x0 = 140) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;
const sheet = (y, h, l, o = {}, label = 'on paper') => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="${h}" rx="10" class="fp sb dash"/><text x="40" y="${y + 24}" class="ts tb fb">${label}</text></g>`;
const note = (y, t, l, o = {}, c = '') => `<text x="40" y="${y}" class="ts ${c}" ${L(l, 'up', o)}>${t}</text>`;

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>all day: tired · “early night today”</text>
<g ${L(1, 'up')}>
  <text x="200" y="76" class="mid tx tb">23:00</text>
  <text x="200" y="102" class="mid ts fc">light off · wide awake</text>
</g>
${chips([['a project idea', 24, 120], ['the forgotten email', 152, 148]], 122, 2, 'fb', 0.5, 1.5)}
${chips([['a talk from 3 years ago', 24, 176], ['a song, on repeat', 208, 144]], 164, 2, 'fb', 3.5, 1.8)}
<text x="200" y="236" class="mid tl tb fb" ${L(3, 'up')}>tired, but wired</text>
<g ${L(4, 'up')}>
  ${card(24, 262, 76, 'm', 'i', 'earlier episode', 'late clock, mornings')}${card(206, 262, 76, 'b', 'b', 'today', 'evening and night')}
</g>`;

// ---------- 2 ----------
const ten = Array.from({ length: 10 }, (_, i) => `<circle cx="${92 + i * 24}" cy="84" r="9" class="${i < 6 ? 'fb' : 'fn sm'}"/>`).join('');
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>how common is it?</text>
<text x="200" y="52" class="mid ts" ${L(0, 'up', { d: 2 })}>3,691 adults with ADHD · the Netherlands, 2024</text>
<g ${L(1, 'up')}>${ten}<text x="200" y="118" class="mid ts tb fb">about 6 in 10: at least one sleep disorder</text></g>
<g ${L(2, 'up')}>${bar(144, 'late body clock', 144, 'a', '36 %')}${bar(172, 'insomnia', 120, 'c', '30 %')}</g>
<g ${L(3, 'up')}>${bar(200, 'restless legs', 116, 'e', '29 %')}<text x="200" y="242" class="mid ts fm">screening by questionnaire · often more than one</text></g>
${box(266, 'poor sleep is the rule, not the exception', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a strange finding · 13 studies pooled, 2018</text>
${who(44, 'asked (questionnaires)', 'clearly worse: 7 of 9', 'c', 1)}
${who(92, 'sensor on the wrist', 'longer to fall asleep', 'b', 2)}
${who(140, 'sleep laboratory', 'no clear difference', 'd', 3)}
<text x="200" y="204" class="mid ts fm" ${L(3, 'up', { d: 4 })}>deep sleep and dream sleep: much the same</text>
<g ${L(4, 'up')}>
  <text x="200" y="258" class="mid tm tb fd">sleep is fine</text>
  <text x="200" y="290" class="mid tm tb fc">landing is hard</text>
</g>`;

// ---------- 4 ----------
const plane = `<path d="M150 96 h84 q20 0 26 10 q-6 10 -26 10 h-84 q-10 -10 0 -20 z" class="fi"/><path d="M186 106 l-26 34 h16 l34 -34 z" class="fm"/><path d="M152 96 l-10 -18 h12 l14 18 z" class="fm"/>`;
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two things must be true at once</text>
<g ${L(0, 'up', { d: 2.5 })}>
  ${arrow(146, 150, 146, 200, 'b', { size: 9 })}<text x="24" y="166" class="ts tb fb">sleep pressure</text><text x="24" y="186" class="ts fm">pulls down</text>
</g>
<g ${L(1, 'up')}>
  ${arrow(290, 96, 290, 52, 'c', { size: 9 })}<text x="376" y="66" class="end ts tb fc">arousal</text><text x="376" y="86" class="end ts fm">keeps up</text>
</g>
<g ${L(2, 'up')}>${plane}<path d="M24 214 H376" class="fn sm s1 dash"/><text x="200" y="234" class="mid ts fm">sleep</text></g>
${chips([['be tired', 40, 90], ['get up early', 140, 110], ['no coffee', 260, 100]], 250, 3, 'fm', 0.5, 1.2)}
<g ${L(4, 'up')}>
  <text x="200" y="316" class="mid ts">with ADHD: gravity is there</text>
  <text x="200" y="340" class="mid ts tb fc">the engine will not turn down</text>
</g>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reason 1: the quiet room</text>
${chips([['voices', 24, 76], ['screens', 108, 84], ['tasks', 200, 70], ['movement', 278, 98]], 42, 0, '', 2, 0.7)}
<g ${L(1, 'up')}>
  <rect x="24" y="92" width="352" height="150" rx="14" class="fk sm"/>
  <text x="200" y="116" class="mid ts fm">dark · silent · nothing to do</text>
</g>
<text x="200" y="266" class="mid ts tb fc" ${L(2, 'up')}>too little input → the brain makes its own</text>
${chips([['plans', 44, 72], ['pictures', 126, 84], ['music', 220, 70], ['ideas', 300, 62]], 136, 3, 'fb', 0.5, 0.9)}
<text x="200" y="210" class="mid ts tb fa" ${L(3, 'up', { d: 5 })}>mind wandering</text>
<text x="200" y="304" class="mid ts fm" ${L(4, 'up')}>often described · few controlled studies so far</text>`;

// ---------- 6 ----------
const loop = (cx, t) => `<path d="M${cx + 20} 62 a24 24 0 1 0 6 26" class="fn sb s3"/><text x="${cx}" y="122" class="mid ts">${t}</text>`;
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reason 2: the open loops of the day</text>
<g ${L(0, 'up', { d: 2.5 })}>${loop(84, 'the bill')}${loop(200, 'the call')}${loop(316, 'the birthday')}</g>
<text x="200" y="152" class="mid ts fm" ${L(1, 'up')}>by day: covered by noise · in bed: all back</text>
<text x="200" y="180" class="mid ts tb fc" ${L(2, 'up')}>“do not forget me!” = a small alarm</text>
<g ${L(3, 'up')}>
  ${card(24, 200, 70, 'b', 'b', 'to-do list', 'the next days')}
</g>
<g ${L(4, 'up')}>
  ${card(206, 200, 70, 'm', 'i', 'done list', 'what was finished')}
  <text x="200" y="302" class="mid ts tb fb">to-do group: asleep about 9 minutes faster</text>
  <text x="200" y="326" class="mid ts fm">57 young adults in a sleep laboratory</text>
</g>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reason 3: the best time of the day</text>
${chips([['no emails', 24, 84], ['no noise', 116, 78], ['nobody wants anything', 202, 174]], 42, 1, '', 0.5, 1.2)}
<text x="200" y="102" class="mid ts tb fd" ${L(1, 'up', { d: 4.5 })}>a clear head · time that belongs to you</text>
<g ${L(2, 'up')}>
  ${card(24, 122, 70, 'd', 'd', 'keep going', 'pleasant, now')}${card(206, 122, 70, 'c', 'c', 'go to bed', 'no reward, dark')}
  <text x="200" y="220" class="mid ts tb fa">bedtime procrastination</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="256" class="mid ts fm">not a knowledge problem</text>
  <text x="200" y="280" class="mid ts tb fb">a stopping problem</text>
</g>
<text x="200" y="326" class="mid ts" ${L(4, 'up')}>“this hour, at least, is mine”</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reason 4: the body</text>
<text x="200" y="52" class="mid ts" ${L(0, 'up', { d: 2 })}>pulling, crawling in the legs · evening, at rest</text>
${who(66, 'moving', 'helps at once', 'd', 1)}
${who(110, 'lying still', 'worse', 'c', 1, { d: 2 })}
<text x="200" y="172" class="mid ts tb fa" ${L(1, 'up', { d: 4 })}>restless legs syndrome</text>
<g ${L(2, 'up')}>${bar(192, 'everyone', 30, 'm', 'about 5–10 %', 150)}${bar(220, 'adults with ADHD', 106, 'c', '20–33 %', 150)}</g>
${chips([['dopamine', 24, 90], ['low iron stores', 122, 128], ['→ a blood test', 258, 118]], 254, 3, '', 0.5, 2)}
<text x="200" y="322" class="mid ts tb fb" ${L(4, 'up')}>no routine calms legs that need to move</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>and the medication?</text>
<text x="200" y="52" class="mid ts" ${L(0, 'up', { d: 2 })}>stimulants keep awake: that is their job</text>
<g ${L(1, 'up')}>
  <text x="200" y="84" class="mid ts fm">children and teenagers, pooled trials:</text>
  ${rbox(24, 94, 170, 'falling asleep: longer', 'c')}${rbox(206, 94, 170, 'the night: shorter', 'c')}
</g>
<text x="200" y="160" class="mid ts fm" ${L(2, 'up')}>more doses a day: stronger · longer in use: weaker</text>
<g ${L(3, 'up')}>
  <text x="200" y="192" class="mid ts tb">adults: thinner data, both directions</text>
  ${card(24, 202, 70, 'd', 'd', 'some: better', 'a calmer head')}${card(206, 202, 70, 'c', 'c', 'others: worse', 'evening rebound')}
</g>
<g ${L(4, 'up')}>
  <text x="200" y="302" class="mid ts tb fb">timing of the last dose → your doctor</text>
  <text x="200" y="326" class="mid ts fm">afternoon coffee: still at work at bedtime</text>
</g>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="22" class="mid ts fm" ${L(0, 'up')}>the circle closes</text>
<g ${L(0, 'up', { d: 1.5 })}>${rbox(130, 34, 140, 'short night', 'c')}</g>
<g ${L(0, 'up', { d: 4 })}>${arrow(276, 62, 304, 88, 'm', { size: 7 })}${rbox(236, 94, 140, 'harder day', 'i')}</g>
<g ${L(1, 'up')}>${arrow(304, 140, 276, 166, 'm', { size: 7 })}${rbox(130, 154, 140, 'late work · coffee', 'i')}</g>
<g ${L(1, 'up', { d: 4 })}>${arrow(124, 166, 96, 140, 'm', { size: 7 })}${rbox(24, 94, 140, 'bed gets later', 'i')}${arrow(96, 88, 124, 62, 'm', { size: 7 })}</g>
<text x="200" y="226" class="mid ts fc" ${L(2, 'up')}>second trap: awake in bed, night after night</text>
<g ${L(3, 'up')}>
  ${rbox(24, 242, 352, 'the brain learns: bed = the place where we think', 'b')}
  <text x="200" y="306" class="mid ts tb fa">conditioned arousal</text>
</g>
<text x="200" y="340" class="mid ts fm" ${L(4, 'up')}>sleepy on the sofa → wide awake in bed</text>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what helps 1: unlearn the link</text>
<text x="200" y="52" class="mid ts tb fa" ${L(0, 'up', { d: 3 })}>stimulus control</text>
${q(66, '1', 'the bed is only for sleep, and for sex', 1)}
${q(116, '2', 'go to bed sleepy, not by the clock', 2)}
${q(166, '3', 'awake for about 20 minutes → get up', 2, { d: 4 })}
<text x="200" y="240" class="mid ts fm" ${L(3, 'up')}>dim light · something dull · back when sleepy</text>
<g ${L(4, 'up')}>
  <text x="200" y="284" class="mid ts">part of behavioural therapy for insomnia</text>
  <text x="200" y="310" class="mid ts tb fb">first choice, before sleeping pills</text>
</g>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what helps 2: empty the head early</text>
<text x="200" y="52" class="mid ts tb" ${L(0, 'up', { d: 2 })}>before bed, not in bed</text>
${sheet(66, 124, 1, {}, '1 hour before · 5 minutes · at a table')}
${note(116, 'call the dentist', 1, { d: 3 })}
${note(140, 'idea for the project', 1, { d: 4.5 })}
${note(164, 'the bill', 1, { d: 6 })}
<g ${L(2, 'up')}>
  <text x="360" y="116" class="end ts tb fd">→ tomorrow, 9:00</text><text x="360" y="140" class="end ts tb fd">→ noted</text><text x="360" y="164" class="end ts tb fd">→ Friday</text>
  <text x="200" y="216" class="mid ts fm">stored safely = the brain lets go</text>
</g>
${box(234, 'a pen next to the bed: three words, lie down', 3)}
<text x="200" y="312" class="mid ts fc" ${L(4, 'up')}>the phone as a notepad: one note → 40 minutes</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what helps 3: a little, boring input</text>
<text x="200" y="52" class="mid ts" ${L(0, 'up', { d: 2 })}>do not fight a hungry brain with silence</text>
${chips([['an audiobook you know', 24, 170], ['a calm podcast', 206, 170]], 68, 1, 'fb', 0.5, 2)}
<text x="200" y="134" class="mid ts fm" ${L(2, 'up')}>enough for the wandering part · no reason to stay up</text>
${who(152, 'your eyes', 'closed', 'd', 3)}
${who(196, 'choices', 'none', 'd', 3, { d: 2.5 })}
${who(240, 'the end', 'a sleep timer', 'd', 3, { d: 5 })}
<text x="200" y="316" class="mid ts fm" ${L(4, 'up')}>no trials for ADHD · clinical experience</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what helps 4: make stopping easy</text>
<g ${L(0, 'up', { d: 2 })}>${rbox(24, 42, 352, 'alarm: “start landing”, one hour before', 'b')}</g>
${chips([['autoplay off', 24, 110], ['one chapter', 142, 106], ['a last level', 256, 120]], 96, 1, '', 0.8, 1.5)}
${box(144, 'free time earlier in the evening, on purpose', 2)}
${who(200, 'warm shower, 1–2 h before', 'about 10 min faster', 'd', 3)}
${who(248, 'weighted blanket (trial, 120)', 'less insomnia', 'd', 4)}
<text x="200" y="318" class="mid ts fm" ${L(4, 'up', { d: 4 })}>psychiatric patients, some of them with ADHD</text>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>when habits are not enough: see a doctor</text>
${q(40, '1', 'restless legs on most evenings → iron', 1)}
${q(90, '2', 'loud snoring, breathing pauses, sleepy days', 2)}
${q(140, '3', 'sleep changed with the ADHD medication', 3)}
${q(190, '4', '3+ bad nights a week, for 3+ months', 4)}
<text x="200" y="270" class="mid ts tb fb" ${L(4, 'up', { d: 5 })}>chronic insomnia is treatable</text>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what to expect · a first trial, 70 adults</text>
${who(44, 'sleep quality', 'better', 'd', 1)}
${who(88, 'tiredness', 'less', 'd', 1, { d: 2 })}
${who(132, 'ADHD symptoms', 'no extra gain', 'm', 1, { d: 4 })}
<text x="200" y="200" class="mid ts tb" ${L(2, 'up')}>not a cure · a better base for everything else</text>
<text x="200" y="240" class="mid ts fd" ${L(3, 'up')}>one bad night is not a disaster</text>
${box(264, 'the goal: a landing that works on most days', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'the sleep is mostly fine · the landing is hard', 0)}
${box(84, 'quiet room · open loops · precious evening · body', 1)}
${box(134, 'bed for sleep · paper · boring input · easy end', 2)}
${box(184, 'legs, breathing, medication, months → doctor', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: The world with AI</text>
  <text x="200" y="306" class="mid tm tb">work in 2035</text>
</g>`;

export default {
  id: '2026-12-19-adhs-09',
  date: '2026-12-19',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 9,
  title: 'ADHD and sleep: why the tired brain will not switch off',
  hook: 'Tired all day, and wide awake the moment the light goes off. In the sleep laboratory, ADHD sleep looks almost normal. The hard part is the landing: four things that keep the engine running, and what is known to help.',
  level: 2,
  poster: 3,
  voice: 'female',
  scenes: [
    {
      title: 'Tired, but wired',
      svg: s1,
      lines: [
        'All day long you were tired. In the afternoon meeting, your eyes almost closed. You promised yourself an early night.',
        'Now it is eleven. You lie in bed, the light is off, and suddenly you are wide awake. Your head starts to work.',
        'An idea for the project. The email you forgot. A conversation from three years ago. And a song, on repeat.',
        'Many people with ADHD know this state very well. It has a name: tired, but wired.',
        'An earlier episode was about the late body clock and the hard morning. Today is about the other end: the evening, and the night itself.',
      ],
    },
    {
      title: 'How common it is',
      svg: s2,
      lines: [
        'First, how common is this? A Dutch study from twenty twenty-four looked at almost three thousand seven hundred adults with ADHD.',
        'All of them filled in a screening questionnaire for sleep disorders. About six in ten screened positive for at least one.',
        { text: 'The most frequent was a body clock that runs late, in about a third. Then insomnia, which means trouble falling or staying asleep, in thirty percent.', de: [['insomnia', 'Insomnie (Schlafstörung)']] },
        'And restless legs or twitching limbs at night, in twenty-nine percent. Many people had more than one of these.',
        'A screening is not a diagnosis. But the message is clear: with ADHD, poor sleep is the rule, and not the exception.',
      ],
    },
    {
      title: 'A strange finding',
      svg: s3,
      lines: [
        'Now comes a strange finding. In twenty eighteen, researchers pooled thirteen studies on sleep in adults with ADHD.',
        'When people were asked, those with ADHD reported clearly worse sleep, in seven of nine measures.',
        { text: 'Small movement sensors on the wrist confirmed one thing: they needed longer to fall asleep. This method is called actigraphy.', de: [['actigraphy', 'Aktigrafie (Bewegungsmessung)']] },
        { text: 'But in the sleep laboratory, with electrodes on the head, there was no clear difference. Deep sleep and dream sleep looked much the same.', de: [['sleep laboratory', 'Schlaflabor']] },
        'So the sleep itself is mostly intact. The problem lies before it: in getting there. Sleep is fine. Landing is hard.',
      ],
    },
    {
      title: 'Two things must be true',
      svg: s4,
      lines: [
        { text: 'To fall asleep, two things must be true at once. First, you need sleep pressure: the tiredness that builds up over the day.', de: [['sleep pressure', 'Schlafdruck']] },
        { text: 'Second, your level of alertness must come down. Researchers call this level arousal.', de: [['arousal', 'Erregung (Wachheitsgrad)']] },
        'Think of a plane. Sleep pressure is gravity: it pulls you down. Arousal is the engine: as long as it runs at full power, you stay up.',
        'Most sleep advice only talks about gravity. Be tired enough. Get up early. Drink no coffee.',
        'With ADHD, gravity is usually there. You are tired. What does not work is turning down the engine. Four things keep it running.',
      ],
    },
    {
      title: 'Reason one: the quiet room',
      svg: s5,
      quiz: {
        q: 'A large review compared sleep in adults with and without ADHD. What did the sleep laboratory show?',
        options: [
          { text: 'No clear difference in the sleep itself', correct: true, why: 'With electrodes on the head, deep sleep and dream sleep looked much the same. The difference showed up before sleep: people with ADHD needed longer to get there.' },
          { text: 'Almost no deep sleep in people with ADHD', why: 'That is what one might expect, but the measurements did not show it. The stages of sleep looked much the same in both groups.' },
          { text: 'No dream sleep at all in people with ADHD', why: 'Dream sleep was present and looked similar. The review found the problem in falling asleep, not in the stages of sleep.' },
          { text: 'Twice as many awakenings in every night', why: 'The laboratory measures showed no clear group difference. What differed was how people rated their sleep, and how long they needed to fall asleep.' },
        ],
        explain: 'Think of an airport with two planes. Both fly the same route at the same height, and both flights are smooth. If you only look at the flight, you see no difference. But one plane circles above the airport for forty minutes before it gets permission to land. Its passengers arrive late and worn out, and they will tell you it was a bad flight. That is the picture from the pooled studies. In the laboratory, the “flight”, meaning deep sleep and dream sleep, looked much the same with and without ADHD. Nobody found missing deep sleep, missing dreams or twice as many awakenings. What differed was the circling: wrist sensors showed that people with ADHD needed longer to fall asleep, and they rated their nights as clearly worse. So the place to work on is the landing, not the flight.',
      },
      lines: [
        'Reason one is the quiet room. During the day, the world feeds your brain: voices, screens, tasks, movement.',
        'In bed, all of that stops. It is dark and silent, and there is nothing to do. For most people, that is pleasant.',
        'An ADHD brain needs more stimulation to feel comfortable, and a room with no input gives it none. So it makes its own.',
        { text: 'It produces thoughts, pictures, plans and music. This drifting of the mind from topic to topic is called mind wandering.', de: [['mind wandering', 'Gedankenwandern']] },
        'Clinicians describe this again and again. To be honest, good controlled studies on the racing mind at bedtime are still rare.',
      ],
    },
    {
      title: 'Reason two: open loops',
      svg: s6,
      lines: [
        'Reason two: the open loops of the day. With ADHD, many things get started, and few get finished or written down.',
        'During the day, noise covers them. In the silence of the bedroom, they all come back: the bill, the call, the birthday.',
        'And each one arrives with a small alarm: do not forget me. An alarm is the opposite of sleep.',
        'A sleep laboratory study with fifty-seven young adults tested a simple remedy. Before bed, one group wrote a to-do list for the next days.',
        'The other group wrote down what they had finished. The to-do group fell asleep about nine minutes faster. The loops were on paper, not in the head.',
      ],
    },
    {
      title: 'Reason three: the best time of day',
      svg: s7,
      lines: [
        'Reason three: for many people with ADHD, the late evening is the best time of the day.',
        'Nobody wants anything. No emails, no children, no noise. Finally the head is clear, and finally the time belongs to you.',
        { text: 'Going to bed now means stopping something pleasant for something with no reward at all: lying in the dark. This delay is called bedtime procrastination.', de: [['bedtime procrastination', 'Aufschieben des Zubettgehens']] },
        'It is not a lack of knowledge. Everyone knows that sleep matters. It is a stopping problem, and stopping is the hardest move for an ADHD brain.',
        'When the day was full of duties, there is also a quiet revenge in it: this hour, at least, is mine.',
      ],
    },
    {
      title: 'Reason four: the body',
      svg: s8,
      lines: [
        'Reason four sits in the body. Some people feel a pulling or crawling in their legs in the evening, as soon as they rest.',
        { text: 'Moving helps at once, and lying still makes it worse. This is the restless legs syndrome.', de: [['restless legs syndrome', 'Restless-Legs-Syndrom (RLS)']] },
        'In the general population, roughly five to ten percent have it. In adults with ADHD, a review of twenty-nine studies found twenty to thirty-three percent.',
        { text: 'Both conditions involve dopamine, and restless legs are often linked to low iron stores. A doctor can check this with a simple blood test.', de: [['iron stores', 'Eisenspeicher (Ferritin)']] },
        'It is worth knowing, because no sleep routine in the world can calm legs that need to move.',
      ],
    },
    {
      title: 'And the medication?',
      svg: s9,
      lines: [
        'And the medication? Stimulants keep people awake. That is what they are for.',
        'A summary of trials in children and teenagers found exactly this: with stimulants, falling asleep took longer, and the nights were shorter.',
        'The effect was stronger with several doses per day, and it became weaker the longer the medication was taken.',
        { text: 'For adults, the data is thinner, and it goes both ways. Some sleep better, because the head is calmer. Others get restless when the effect wears off, a rebound.', de: [['rebound', 'Rebound (Abklingeffekt)']] },
        'So the timing of the last dose matters, and that is a question for your doctor. The same holds for coffee: an afternoon cup is still at work at bedtime.',
      ],
    },
    {
      title: 'The circle closes',
      svg: s10,
      lines: [
        'Now the circle closes. A short night makes the next day harder: less attention, less patience, more impulses.',
        'The work takes longer, so it moves into the evening. Coffee fills the gap. And the bed gets later again.',
        'Then comes the second trap. Night after night, you lie in bed awake: thinking, planning, worrying.',
        { text: 'The brain learns from this: bed is the place where we think. This learned link is called conditioned arousal.', de: [['conditioned arousal', 'erlernte Wachheit']] },
        'You can see it when you are sleepy on the sofa, walk to the bedroom, lie down, and are wide awake again.',
      ],
    },
    {
      title: 'Bed is for sleeping',
      svg: s11,
      quiz: {
        q: 'What does “conditioned arousal” mean?',
        options: [
          { text: 'The brain has learned: bed means being awake', correct: true, why: 'After many nights of thinking and worrying in bed, the bed itself becomes a signal for alertness. That is why you can be sleepy on the sofa and awake in bed.' },
          { text: 'The body needs less sleep after many short nights', why: 'The need for sleep does not shrink. After short nights, the pressure to sleep is even higher. The term describes a learned link, not a smaller need.' },
          { text: 'A medicine makes the heart beat faster in the night', why: 'That would be a side effect of a drug. Conditioned arousal needs no drug at all: it is something the brain learns from repetition.' },
          { text: 'Noise in the bedroom wakes you up again and again', why: 'Noise is an outside cause. Conditioned arousal comes from inside: the bed has become linked with being awake, even in a silent room.' },
        ],
        explain: 'Think of a dog that hears the rattle of its food bowl every day just before it is fed. After a few weeks, the rattle alone makes its mouth water, even when the bowl is empty. The dog has learned a link: this sound means food. Your brain learns links in the same way. If you spend many nights in bed thinking, planning and worrying, the bed becomes the rattle. The pillow, the dark and the lying down now mean: time to think. So your alertness goes up at the very moment when it should go down. This has nothing to do with a smaller need for sleep, with medicine or with noise. It is a learned signal. And the good news is that a learned link can be unlearned: by making sure that the bed is, again and again, only the place where you sleep.',
      },
      lines: [
        { text: 'What helps? The best tested method against a learned link is to unlearn it. It is called stimulus control.', de: [['stimulus control', 'Stimuluskontrolle']] },
        'Rule one: the bed is only for sleep, and for sex. No phone, no laptop, no planning, no arguments.',
        'Rule two: go to bed when you are sleepy, not when the clock says so. And if you lie awake for about twenty minutes, get up.',
        'Sit somewhere else in dim light, do something dull, and come back when your eyes get heavy. It feels wrong, and it works.',
        { text: 'This is a core part of cognitive behavioural therapy for insomnia. In the guidelines it is the first choice, before sleeping pills.', de: [['cognitive behavioural therapy', 'kognitive Verhaltenstherapie']] },
      ],
    },
    {
      title: 'Empty the head early',
      svg: s12,
      lines: [
        'Second: empty the head before bed, and not in bed. Remember the study with the to-do list.',
        'About an hour before sleep, sit at a table for five minutes. Write down everything that is open: tasks, ideas, worries.',
        'For each point, add the next small step, or simply the word tomorrow. The brain lets go of what it knows is stored safely.',
        'Keep a pen next to the bed as well. If a thought arrives at night, write three words and lie down again.',
        'The phone is a poor notepad for this. One note quickly turns into forty minutes.',
      ],
    },
    {
      title: 'A little, boring input',
      svg: s13,
      lines: [
        'Third: do not fight the hungry brain with silence. Give it a little input, but make it boring.',
        'An audiobook that you already know. A calm podcast. A voice that tells you something without asking anything of you.',
        'This occupies the part of the mind that wanders, just enough. And it gives no reason to stay awake, because you know the ending.',
        'Three things separate it from the phone in your hand: your eyes are closed, there is nothing to choose, and a sleep timer ends it.',
        'There are no real trials on this for ADHD. It comes from clinical experience, and many people report that it helps.',
      ],
    },
    {
      title: 'Make stopping easy',
      svg: s14,
      lines: [
        'Fourth: make stopping easy. Do not set an alarm for going to bed. Set one for starting to land, an hour before.',
        'Choose evening activities that have an end. One episode with autoplay off. One chapter. A game with a last level.',
        'And give yourself free time earlier in the evening, on purpose. Then the night does not have to pay for the day.',
        'The body can help too. In a summary of studies, a warm shower one to two hours before bed shortened falling asleep by about ten minutes.',
        'And in a Swedish trial with a hundred and twenty psychiatric patients, some of them with ADHD, a weighted blanket clearly reduced insomnia.',
      ],
    },
    {
      title: 'When to see a doctor',
      svg: s15,
      quiz: {
        q: 'You have been lying awake in bed for a long time. What does stimulus control advise?',
        options: [
          { text: 'Get up, and come back when you are sleepy', correct: true, why: 'Leaving the bed keeps it from turning into a place of lying awake. In dim light, with something dull, sleepiness returns, and then you go back.' },
          { text: 'Stay in bed and try much harder to fall asleep', why: 'Trying harder raises alertness, and every wakeful hour in bed strengthens the link between bed and being awake.' },
          { text: 'Check the clock and count the hours that are left', why: 'Counting the remaining hours creates pressure and worry. That turns the engine up, which is the opposite of what is needed.' },
          { text: 'Go to bed two hours earlier on the next evening', why: 'More time in bed usually means more time awake in bed. The method does the opposite: only be in bed when you are sleepy.' },
        ],
        explain: 'Imagine you sit in a restaurant and you are simply not hungry. You could stay at the table for two hours, stare at the plate and tell yourself to be hungry. It will not work, and after a few evenings like this you will dislike the restaurant. The sensible move is to stand up, go for a walk, and come back when your appetite is there. Sleep behaves like appetite: you cannot force it, you can only wait for it in the right way. That is why stimulus control says: after about twenty minutes awake, leave the bed. Sit somewhere else in dim light and do something dull. Do not try harder, do not count the hours on the clock, and do not go to bed earlier the next evening, because all of that means more wakeful time in bed. Return when your eyes get heavy. Then the bed stays a place where sleep happens.',
      },
      lines: [
        'Some things you cannot solve with habits. Then it is time to see a doctor.',
        'One: restless legs on most evenings. Iron can be measured, and there are treatments.',
        { text: 'Two: loud snoring with pauses in breathing, and heavy sleepiness during the day. This can be sleep apnea, and it can look like ADHD.', de: [['sleep apnea', 'Schlafapnoe']] },
        'Three: you take ADHD medication, and your sleep clearly changed when you started or when the dose was changed.',
        'And four: you sleep badly on at least three nights a week, for more than three months. That is chronic insomnia, and it is treatable.',
      ],
    },
    {
      title: 'What to expect',
      svg: s16,
      quiz: {
        q: 'Which of these is a good reason to talk to a doctor about your sleep?',
        options: [
          { text: 'An urge to move your legs on most evenings', correct: true, why: 'This points to restless legs, which is frequent with ADHD and often linked to low iron. It can be tested and treated, and habits alone do not solve it.' },
          { text: 'One bad night before an important appointment', why: 'A single bad night before something exciting is normal and passes by itself. It becomes a medical topic when it lasts for weeks and months.' },
          { text: 'Feeling wide awake right after an exciting film', why: 'That is ordinary arousal from an exciting evening. It fades within an hour or so and is no sign of a disorder.' },
          { text: 'Sleeping an hour longer on a free Saturday', why: 'Sleeping a bit longer on a free day mostly shows that the week was short on sleep. It is a hint about your rhythm, not an illness.' },
        ],
        explain: 'Compare it with a car. Some things you fix yourself: you fill up the tank, you clean the windows, you drive more calmly. Other things need a workshop: a warning light that stays on, a noise that returns every day. With sleep it is the same. A bad night before a big day, a racing head after a thriller, a long sleep on Saturday: these are the normal ups and downs, and good habits take care of them. But four signs are warning lights. Legs that need to move evening after evening. Loud snoring with pauses in breathing and heavy sleepiness by day. Sleep that clearly changed with a medication. And bad nights at least three times a week, for more than three months. Each of these has a medical cause that can be found and treated, and no routine at home will switch that light off.',
      },
      lines: [
        'What can you expect, honestly? In a first trial with seventy adults with ADHD, sleep treatment was added to the normal ADHD treatment.',
        'Sleep quality improved, and tiredness went down. The ADHD symptoms themselves did not improve more than without it.',
        'So better sleep is not a cure for ADHD. But it is a better base for everything else, because a tired day is a harder day.',
        'And one more thing. A single bad night is not a disaster. The fear of not sleeping keeps many people awake longer than the first cause did.',
        'Sleep with ADHD often stays a little fragile. The goal is not the perfect night. The goal is a landing that works on most days.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. With ADHD, the sleep itself is mostly intact. The hard part is the landing.',
        'Four things keep the engine running: the quiet room, the open loops, the precious evening, and sometimes the body.',
        'What helps: a bed that is only for sleep, a head emptied on paper, a little boring input, and an evening that is easy to end.',
        'Restless legs, breathing pauses, medication questions and months of insomnia belong with a doctor.',
        'Tomorrow: work in twenty thirty-five. Which jobs AI changes first, and which last.',
      ],
    },
  ],
  takeaways: [
    'About 6 in 10 adults with ADHD screen positive for a sleep disorder: late body clock (36 %), insomnia (30 %), restless legs or limb movements (29 %).',
    'In the sleep laboratory, the sleep itself looks much the same as without ADHD. What differs is the time needed to fall asleep, and how the night is felt.',
    'Falling asleep needs sleep pressure and low arousal. With ADHD the pressure is usually there, but the arousal will not come down.',
    'Four drivers: a room without input, the open loops of the day, an evening that is too good to end, and sometimes restless legs or medication timing.',
    'What helps: bed only for sleep and getting up when awake (stimulus control), a to-do list an hour before bed, calm audio with a timer, an evening with a clear end.',
    'See a doctor for restless legs, snoring with breathing pauses, sleep changes after medication, or bad nights 3 times a week for over 3 months.',
  ],
  sources: [
    'van der Ham et al. (2024): sleep problems in 3,691 adults with ADHD, screening rates (checked today via a search summary)',
    'Díaz-Román et al. (2018): Sleep in adults with ADHD, systematic review and meta-analysis of 13 subjective and objective studies (checked today via a search summary)',
    'Meta-analysis of 29 studies (2023) on restless legs symptoms in adults with ADHD, 20–33 % (as cited in the 2024 study; search summary)',
    'Kidwell et al. (2015): stimulant medication and sleep in youth with ADHD, meta-analysis (search summary)',
    'Ekholm et al. (2020): weighted chain blankets for insomnia in 120 psychiatric patients (search summary); 2025 open-label trial of sleep treatment in 70 adults with ADHD (search summary)',
    'From memory, not re-checked today: Scullin et al. (2018) to-do list study with 57 adults; Haghayegh et al. (2019) on warm baths and showers; Kroese et al. (2014) on bedtime procrastination; restless legs in 5–10 % of the general population; guideline status of behavioural therapy for insomnia and the definition of chronic insomnia',
    'The plane picture and “the ADHD brain needs more stimulation” are simplified models. This episode gives general information and does not replace medical advice.',
  ],
};
