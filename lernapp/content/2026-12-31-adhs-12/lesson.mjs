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

const X = v => Math.round(40 + v * 320);
const scale = y => `<line x1="40" y1="${y}" x2="360" y2="${y}" class="sm s3"/>` + [[0.2, 'small'], [0.5, 'medium'], [0.8, 'large']].map(([v, t]) => `<line x1="${X(v)}" y1="${y - 7}" x2="${X(v)}" y2="${y + 7}" class="sm s1"/><text x="${X(v)}" y="${y + 26}" class="mid ts fm">${t}</text>`).join('') + `<text x="40" y="${y + 26}" class="mid ts fm">0</text>`;
const mark = (y, v, t, c) => `<circle cx="${X(v)}" cy="${y}" r="7" class="f${c}"/><text x="${X(v)}" y="${y - 16}" class="mid ts tb f${c}">${t}</text>`;

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the well-meant advice</text>
${box(40, '“Just do more sport, then you need no pills.”', 0, { d: 1.5 }, 'ts tb fb', 'sb')}
<g ${L(1, 'up')}>${card(24, 102, 88, 'd', 'd', 'half true', 'movement helps', 'attention and mood')}</g>
<g ${L(2, 'up')}>${card(206, 102, 88, 'c', 'c', 'half false', 'no replacement', 'smaller than headlines')}</g>
<g ${L(3, 'up')}>
  <text x="200" y="228" class="mid ts">the true half is useful</text>
  <text x="200" y="250" class="mid ts fc">the false half can do harm</text>
</g>
${chips([['one session', 24, 100], ['months of training', 132, 144], ['doing it', 284, 80]], 284, 4, 'fb', 0.8, 1.8)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two different questions</text>
<g ${L(1, 'up')}>${card(24, 48, 92, 'a', 'a', 'one session', 'what changes in', 'the next hour?')}</g>
<g ${L(2, 'up')}>${card(206, 48, 92, 'b', 'b', 'a habit', 'what changes', 'after months?')}</g>
<g ${L(1, 'up', { d: 4 })}><text x="109" y="164" class="mid ts tb fa">the acute effect</text></g>
<g ${L(2, 'up', { d: 3.5 })}><text x="291" y="164" class="mid ts tb fb">the long-term effect</text></g>
<text x="200" y="208" class="mid ts" ${L(3, 'up')}>a run can help today · and change nothing next month</text>
${who(232, 'most studies', 'children and teenagers', 'c', 4)}
${who(278, 'adults', 'much less is known', 'm', 4, { d: 3.5 })}`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>question 1: one session</text>
${who(40, '11 studies', '275 children with ADHD', 'm', 1)}
${who(86, 'one session', 'moderate to vigorous', 'a', 1, { d: 4.5 })}
${who(132, 'tested right after', 'attention · self-control', 'd', 2)}
<g ${L(3, 'up')}>
  ${scale(226)}
  ${mark(226, 0.28, 'one session', 'd')}
</g>
<text x="200" y="300" class="mid tm tb fb" ${L(3, 'up', { d: 4 })}>real, but small</text>
<text x="200" y="336" class="mid ts" ${L(4, 'up')}>it tilts the odds a bit in your favour</text>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the window</text>
<g ${L(0, 'up', { d: 1 })}>
  <line x1="40" y1="170" x2="360" y2="170" class="sm s1"/>
  <rect x="40" y="150" width="70" height="20" rx="4" class="fa"/><text x="75" y="190" class="mid ts fa">exercise</text>
  <path d="M110 170 C118 92 140 78 162 92 S250 166 330 170" class="fn sb s3"/>
  <text x="170" y="70" class="mid ts tb fb">the boost</text>
  <text x="250" y="190" class="mid ts fm">about an hour? · a sketch</text>
</g>
${who(210, 'it works like', 'a coffee, not a haircut', 'b', 1)}
<text x="200" y="278" class="mid ts" ${L(2, 'up')}>so you can place the window where you need it</text>
${box(292, 'move first · then the hard task', 3, {}, 'ts tb fd')}
<text x="200" y="358" class="mid ts fm" ${L(4, 'up')}>“my best thinking comes right after moving”</text>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why it might work</text>
<g ${L(1, 'up')}>
  ${rbox(40, 48, 140, 'dopamine', 'b')}${rbox(220, 48, 140, 'noradrenaline', 'b')}
  ${arrow(110, 116, 110, 96, 'd', { size: 8 })}${arrow(290, 116, 290, 96, 'd', { size: 8 })}
  <text x="200" y="136" class="mid ts">rise during effort · attention, drive, alertness</text>
</g>
${who(154, 'ADHD medication', 'raises the same two', 'a', 2)}
${who(200, 'evidence in humans', 'indirect', 'c', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid tm tb fb">plausible · not proven</text>
  <text x="200" y="304" class="mid ts fm">measured: the behaviour, not the chemistry</text>
</g>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>question 2: months of training</text>
<g ${L(1, 'up')}>
  <text x="200" y="74" class="mid tx tb fb">100+</text>
  <text x="200" y="98" class="mid ts fm">results pooled in one review, 2023 · children</text>
</g>
${who(114, 'attention', 'improved', 'd', 2)}
${who(158, 'stopping impulses · switching', 'improved', 'd', 2, { d: 2.5 })}
${who(202, 'hyperactivity', 'no clear effect', 'c', 3)}
${who(246, 'everyday behaviour', 'no clear effect', 'c', 3, { d: 3 })}
<text x="200" y="320" class="mid ts tb fb" ${L(4, 'up')}>it helps the steering more than the engine</text>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>how big? the effect size</text>
<text x="200" y="60" class="mid ts" ${L(1, 'up')}>how far a group moved · against how people differ</text>
<g ${L(1, 'up', { d: 4 })}>${scale(150)}</g>
<g ${L(2, 'up')}>${mark(150, 0.33, 'exercise ≈ 0.3', 'd')}</g>
${who(200, 'based on', '11 controlled trials', 'm', 2, { d: 4 })}
${who(246, 'in a whole group', 'measurable', 'd', 3)}
${who(292, 'in one single person', 'maybe not noticeable', 'c', 3, { d: 3 })}
<text x="200" y="358" class="mid ts fm" ${L(4, 'up')}>an average hides those who gain a lot, or nothing</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>exercise against medication</text>
<g ${L(0, 'up', { d: 1.5 })}>${scale(120)}${mark(120, 0.33, 'exercise ≈ 0.3', 'd')}</g>
<g ${L(1, 'up')}>${mark(120, 0.79, 'medication ≈ 0.8', 'b')}</g>
<text x="200" y="174" class="mid ts fm" ${L(1, 'up', { d: 4 })}>core symptoms · adults · medication trials</text>
${who(190, 'newer adult analysis', 'only medication: reliable', 'a', 2)}
${box(248, 'an add-on · not a replacement', 3, {}, 'tm tb fb', 'sb')}
<text x="200" y="322" class="mid ts" ${L(4, 'up')}>changes to medication: only with your doctor</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the adult gap</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${bar(44, 'children', 196, 'a', 'many')}
  ${bar(70, 'adults', 36, 'c', 'few, small')}
  <text x="376" y="104" class="end ts fm">studies · a sketch</text>
</g>
${who(118, '10 minutes of cycling', 'only waiting improved', 'm', 1)}
${who(164, 'a pilot study', '14 adults', 'm', 2)}
${who(210, 'Sweden, 2025', 'trial · results not checked', 'm', 2, { d: 3 })}
<text x="200" y="286" class="mid tm tb fb" ${L(3, 'up')}>little is proven · much is plausible</text>
<text x="200" y="322" class="mid ts" ${L(4, 'up')}>same messengers · and benefits beyond ADHD</text>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>mood and sleep</text>
${who(40, 'ADHD often comes with', 'low mood · anxiety', 'c', 0, { d: 2.5 })}
${who(86, 'exercise and mood', 'among the best studied', 'd', 1)}
${who(132, 'sleep with ADHD', 'reported as better', 'd', 2)}
${who(178, 'measured sleep time', 'not confirmed', 'm', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="256" class="mid ts tb fb">maybe the biggest gain is not attention</text>
  <text x="200" y="282" class="mid ts">steadier mood · better nights</text>
  <text x="200" y="304" class="mid ts fm">attention profits from both</text>
</g>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>which sport?</text>
${chips([['running', 24, 78], ['swimming', 110, 88], ['ball games', 206, 92], ['dance', 306, 70]], 40, 0, '', 1, 0.7)}
${chips([['martial arts', 70, 108], ['climbing', 186, 84], ['cycling', 278, 76]], 82, 0, '', 3.8, 0.7)}
${who(134, 'the studies', 'no clear winner', 'm', 1)}
${who(180, 'what matters more', 'slightly out of breath', 'a', 2)}
<text x="200" y="248" class="mid ts fc" ${L(3, 'up')}>there is no “ADHD sport”</text>
${box(268, 'the best sport: the one you actually do', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>knowing is not doing</text>
<text x="200" y="64" class="mid tl tb fc" ${L(0, 'up', { d: 2 })}>knowing ≠ doing</text>
${chips([['planning', 24, 78], ['emotions', 107, 80], ['confidence', 192, 92], ['motivation', 289, 87]], 86, 1, 'fc', 3, 1.2)}
<g ${L(2, 'up')}>
  <text x="200" y="152" class="mid ts fm">regular exercise needs</text>
  ${rbox(24, 164, 108, 'planning ahead', 'b')}${rbox(142, 164, 108, 'getting started', 'b')}${rbox(260, 164, 116, 'a late reward', 'b')}
</g>
<text x="200" y="240" class="mid ts tb fc" ${L(3, 'up')}>exactly what ADHD weakens</text>
<g ${L(4, 'up')}>
  <text x="200" y="286" class="mid ts">a key locked inside the house</text>
  <text x="200" y="314" class="mid tm tb fd">do not try harder · put a spare key outside</text>
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>way 1: remove the start</text>
${who(40, 'starting', 'expensive', 'c', 0, { d: 2 })}
${who(84, 'continuing', 'cheap', 'd', 0, { d: 3.5 })}
${q(140, '1', 'clothes out the evening before', 1)}
${q(192, '2', 'tie it to a fixed event', 2)}
${q(244, '3', 'the rule: only ten minutes', 3)}
<text x="200" y="322" class="mid ts fm" ${L(4, 'up')}>in the cycling study, ten minutes did something</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>way 2: interest, not discipline</text>
${who(40, 'discipline', 'runs out', 'c', 0, { d: 2 })}
${chips([['music', 24, 70], ['a game', 102, 76], ['a contest', 186, 88], ['a new route', 282, 94]], 96, 1, 'fb', 1, 1.1)}
${who(148, 'a fixed date with a friend', 'hard to skip', 'd', 2)}
${box(206, 'bored after three months? change the sport', 3, {}, 'ts tb fb')}
<g ${L(4, 'up')}>
  <text x="200" y="286" class="mid ts">the goal is not to become a runner</text>
  <text x="200" y="312" class="mid tm tb fd">the goal: keep moving</text>
</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>way 3: use the window</text>
<g ${L(1, 'up')}>
  ${rbox(40, 44, 130, 'a brisk walk', 'd')}${rbox(230, 44, 130, 'the hard task', 'b')}
  ${arrow(178, 64, 222, 64, 'm', { size: 8 })}
</g>
${chips([['calls while walking', 60, 150], ['the stairs', 220, 100]], 100, 1, '', 3.5, 1.2)}
${who(152, 'missed a week?', 'just a missed week · start again', 'b', 2)}
${who(198, 'the first weeks', 'do not overdo it', 'm', 3)}
${who(244, 'sleeping badly?', 'no hard sessions late at night', 'm', 4)}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what it is · and what it is not</text>
${who(40, 'a cure for ADHD', 'no', 'c', 0, { d: 1.5 })}
${who(84, 'a test of character', 'no', 'c', 1)}
${who(128, 'a replacement for treatment', 'no', 'c', 2)}
${who(184, 'a cheap add-on with side benefits', 'yes', 'd', 3)}
${chips([['attention: a little', 24, 136], ['mood', 168, 64], ['sleep', 240, 64]], 232, 3, 'fd', 4, 1.5)}
<text x="200" y="306" class="mid ts tb fb" ${L(4, 'up')}>good for heart and health in any case</text>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'one session: a small boost · about an hour', 0)}
${box(84, 'training: a little attention · no “burning off”', 1)}
${box(134, 'adults: little proven · mood and sleep count', 2)}
${box(184, 'remove the start · interest · a friend · forgive', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Understanding AI</text>
  <text x="200" y="306" class="mid tm tb">talking machines</text>
</g>`;

export default {
  id: '2026-12-31-adhs-12',
  date: '2026-12-31',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 12,
  title: 'ADHD and exercise: what movement does for focus and mood',
  hook: '“Just do more sport, then you will not need pills.” The sentence is half true. One session gives a small boost that fades within about an hour. Months of training help attention a little, and do not burn off the restlessness. The hard part is something else: doing it.',
  level: 2,
  poster: 7,
  voice: 'female',
  scenes: [
    {
      title: 'The well-meant advice',
      svg: s1,
      lines: [
        'If you have ADHD, you have probably heard this sentence: just do more sport, then you will not need any pills.',
        'It is half true. Movement really does something for attention and for mood. The research on that is real.',
        'And it is half false. Exercise does not replace treatment, and the effects are smaller than many headlines suggest.',
        'The true half is useful. The false half can do harm, when people stop a treatment that works, or feel guilty for not running enough.',
        'So today, the honest version: what one session does, what months of training do, and how to make it happen with a brain that hates routines.',
      ],
    },
    {
      title: 'Two questions',
      svg: s2,
      lines: [
        'First, we have to separate two questions that are often mixed up.',
        { text: 'Question one: what changes in the hour after a single session? Researchers call this the acute effect.', de: [['acute effect', 'akute Wirkung (Soforteffekt)']] },
        { text: 'Question two: what changes when you train regularly for months? That is the long-term effect.', de: [['long-term effect', 'Langzeitwirkung']] },
        'These are different things, with different answers. A single run can help today without changing anything about next month.',
        'And one warning in advance: most studies were done with children and teenagers. For adults, we know much less. I will come back to that.',
      ],
    },
    {
      title: 'One session',
      svg: s3,
      lines: [
        'Question one. What does a single session do?',
        'A summary of eleven studies with two hundred and seventy-five children with ADHD looked at exactly this. The children moved once, at a moderate to vigorous level, and were tested afterwards.',
        { text: 'The result: they did a little better in tasks that measure attention and self-control. These abilities are called executive functions.', de: [['executive functions', 'Exekutivfunktionen (Selbststeuerung)']] },
        'A little is the important word. On the scale that researchers use, the effect was small. Real, but small.',
        'So a run does not turn a scattered morning into a focused one. It tilts the odds a bit in your favour.',
      ],
    },
    {
      title: 'The window',
      svg: s4,
      lines: [
        'And the effect does not last. It fades again, probably within an hour or so. The exact length is not well measured.',
        'Think of it like a cup of coffee, not like a haircut. Coffee works for a while. A haircut stays.',
        'That sounds disappointing, but it is practical knowledge. Because you can place the window where you need it.',
        'Move first, and do the hard task right after. A brisk walk before the tax return. A bike ride to work instead of a drive.',
        'Many people with ADHD discover this by themselves: the best thinking of the day happens right after moving.',
      ],
    },
    {
      title: 'Why it might work',
      svg: s5,
      lines: [
        'Why would movement help a brain to focus? The most common explanation has to do with two messenger substances.',
        { text: 'When you exert yourself, the brain releases more dopamine and noradrenaline. They are involved in attention, drive and alertness.', de: [['messenger substance', 'Botenstoff'], ['noradrenaline', 'Noradrenalin']] },
        'These are the same two substances that the usual ADHD medication raises. So the idea is tempting: exercise as a mild, short push in the same direction.',
        'But be careful. In humans, the evidence for this is indirect. Nobody can simply measure dopamine in a jogger’s brain.',
        'So: a plausible story, not a proven one. What is measured is the behaviour after exercise, not the chemistry behind it.',
      ],
    },
    {
      title: 'Months of training',
      svg: s6,
      lines: [
        'Question two. What happens when you train regularly, for weeks and months?',
        'In twenty twenty-three, researchers pooled more than a hundred results from earlier analyses into one large review, again for children and teenagers.',
        { text: 'Attention improved. So did two parts of self-control: stopping an impulse, called inhibitory control, and switching between tasks, called cognitive flexibility.', de: [['inhibitory control', 'Impulskontrolle'], ['cognitive flexibility', 'geistige Flexibilität']] },
        'Now the surprise. For hyperactivity and for behaviour in everyday life, the review found no clear effect.',
        'So the popular picture is wrong. Sport does not simply burn off the restlessness. It seems to help the steering more than the engine.',
      ],
    },
    {
      title: 'How big',
      svg: s7,
      quiz: {
        q: 'What do studies with children show about one single exercise session and attention in ADHD?',
        options: [
          { text: 'A small boost that fades again', correct: true, why: 'After one session, children with ADHD did a little better in tasks on attention and self-control. The effect was small, and it is temporary.' },
          { text: 'A large effect that lasts for several days', why: 'Neither part fits. The measured effect was small, and it belongs to the time right after the session, not to the following days.' },
          { text: 'No effect: only months of training count', why: 'There is a measurable effect after a single session. That is exactly why it is worth moving right before a task that needs focus.' },
          { text: 'It mainly calms hyperactivity for the rest of the week', why: 'The tests measured attention and self-control right after the session. And even months of training showed no clear effect on hyperactivity.' },
        ],
        explain: 'Think of cleaning your glasses. You wipe them, and for a while you see a little more clearly. It does not change your eyes, and a few hours later the smudges are back. But if you know that, you clean them right before you need to read the small print. One session of exercise works in a similar way. In a summary of 11 studies with 275 children with ADHD, the children were tested after a single session of moderate to vigorous movement. They did a little better in tasks that measure attention and self-control. On the scale that researchers use, this effect was small, and it is temporary: it belongs to the time right after moving. So it is not a large effect, and it does not last for days. It is also not true that only months of training count: the short boost is real. And it is not about calming hyperactivity for a week. The practical lesson is about timing. If the boost is short, place it on purpose: move first, and do the difficult task right after.',
      },
      lines: [
        { text: 'How big is the effect on the ADHD symptoms themselves? For that, researchers use a number called effect size.', de: [['effect size', 'Effektstärke']] },
        'It tells you how far a group has moved, compared with how much people differ anyway. Around zero point two counts as small, zero point five as medium, zero point eight as large.',
        'For regular, fairly intense exercise, an analysis of eleven controlled trials found about zero point three. A small effect.',
        'Small means: across a whole group, you can measure it. In a single person, you might not notice it at all.',
        'And it means that some people gain a lot and others nothing. An average hides both.',
      ],
    },
    {
      title: 'Against medication',
      svg: s8,
      lines: [
        'Now the comparison that the advice from the beginning is really about. Exercise against medication.',
        { text: 'For adults, the largest analysis of medication trials found an effect of about zero point eight on the core symptoms. That is large.', de: [['core symptoms', 'Kernsymptome']] },
        'A newer analysis of adult treatments was even clearer. Only medication showed a reliable effect on the core symptoms. Everything else was inconsistent.',
        'So the honest ranking is: exercise is an add-on. It is not a replacement.',
        'If your medication helps, a running plan is no reason to stop it. Any change belongs in a conversation with your doctor.',
      ],
    },
    {
      title: 'The adult gap',
      svg: s9,
      lines: [
        'And adults? Here, the research is thin. Most of what I have told you comes from children.',
        'In one trial, adults with ADHD cycled for ten minutes. Afterwards, they were better at one thing: waiting for a later reward. Nothing else improved.',
        'Another study had only fourteen participants. A larger Swedish trial was published in twenty twenty-five. I could not check its results for this episode.',
        'So for adults, the honest summary is: little is proven, but much is plausible.',
        'Plausible, because an adult brain uses the same messengers. And because the other benefits of exercise do not depend on ADHD at all.',
      ],
    },
    {
      title: 'Mood and sleep',
      svg: s10,
      lines: [
        'Which brings us to the part that may matter most. ADHD rarely comes alone. Low mood and anxiety are frequent companions.',
        'And for mood, exercise is one of the best-studied helpers there is. That holds for people in general, with or without ADHD.',
        'Then sleep. A summary of studies found that people with ADHD report better sleep when they exercise.',
        'The limit: measured sleep time did not clearly change. People felt they slept better. Whether they slept longer is open.',
        'So perhaps the biggest gain is not sharper attention. It is a steadier mood and better nights, and attention profits from both.',
      ],
    },
    {
      title: 'Which sport',
      svg: s11,
      quiz: {
        q: 'How does regular exercise compare with medication for the core symptoms of ADHD in the studies?',
        options: [
          { text: 'Its effect is clearly smaller: an add-on', correct: true, why: 'About 0.3 for exercise against about 0.8 for medication in adults. In a large adult analysis, only medication had a reliable effect on the core symptoms.' },
          { text: 'It works about as well, without side effects', why: 'The measured effect of exercise is much smaller. It has other benefits, but for the core symptoms it does not come close.' },
          { text: 'It works better, but only after a full year', why: 'No study shows that. The trials ran for weeks or months, and the effects stayed small.' },
          { text: 'It has been shown to work well in adults, but not in children', why: 'It is the other way round: most studies are with children and teenagers. For adults, there are only a few small trials.' },
        ],
        explain: 'Imagine someone who needs glasses to read. Good light in the room helps: the letters are easier to see, the eyes get less tired, and good light is pleasant for everyone. But good light does not replace the glasses. Take them away, and the page is still blurred, however bright the lamp. Exercise and medication relate in a similar way. For regular exercise, an analysis of 11 controlled trials found an effect of about 0.3 on the core symptoms, which counts as small. For medication in adults, the largest analysis found about 0.8, which counts as large. A newer analysis of treatments for adults found that only medication had a reliable effect on the core symptoms. So exercise does not work about as well, and no study shows that it overtakes medication after a year. It is also not true that the evidence is strong for adults: most of it comes from children. The sensible conclusion is not “exercise is useless”. It is: turn on the light, and keep the glasses. And decide changes to medication together with your doctor.',
      },
      lines: [
        'Which sport is best? Running, swimming, ball games, martial arts, dance?',
        'The studies do not agree. Some find that the type does not matter. Others see an advantage for sports that demand skill and quick decisions.',
        { text: 'What comes up more often is intensity. It should be moderate to vigorous. In plain words: you get slightly out of breath, but you could still speak in short sentences.', de: [['intensity', 'Intensität']] },
        'So there is no ADHD sport. Anyone who tells you that only one kind works is selling something.',
        'The best sport is the one you will actually do. And that leads to the real problem.',
      ],
    },
    {
      title: 'Knowing is not doing',
      svg: s12,
      lines: [
        'The real problem is not knowledge. You knew before today that exercise is healthy. The problem is doing it.',
        { text: 'In one study, adults with ADHD traits reported more barriers to exercise than others: in planning, in dealing with emotions, in confidence and in motivation.', de: [['barrier', 'Hürde']] },
        'That is no coincidence. Regular exercise needs planning ahead, getting started, and persisting for a reward that comes weeks later.',
        'Those are exactly the abilities that ADHD weakens. The thing that could help your self-control requires self-control.',
        'It is like a key that is locked inside the house. So do not try harder. Put a spare key outside. Three ways to do that.',
      ],
    },
    {
      title: 'Remove the start',
      svg: s13,
      lines: [
        'Way one: remove the start. With ADHD, starting is the expensive part. Continuing is cheap.',
        'Put the clothes out the evening before. Every decision you do not have to make in the morning is one hurdle less.',
        'Tie the session to something that happens anyway. Not “three times a week”, but: when I leave the office on Tuesday, I go straight to the pool.',
        'And use the ten-minute rule. You only promise ten minutes. Once you are moving, you usually continue. If not, ten minutes still count.',
        'Remember the cycling study: even ten minutes did something.',
      ],
    },
    {
      title: 'Interest, not discipline',
      svg: s14,
      lines: [
        'Way two: rely on interest, not on discipline. Discipline runs out. An ADHD brain moves for what is new, urgent or fun.',
        'So make it interesting. Music, a game, a contest, a new route. A sport with an opponent or a ball gives you no time to be bored.',
        { text: 'And bring in another person. A fixed date with a friend is hard to skip. It creates accountability.', de: [['accountability', 'Verbindlichkeit']] },
        'When a sport gets boring after three months, change it. That is not failing. For your brain, variety is part of the method.',
        'The goal is not to become a runner. The goal is to keep moving, in whatever form holds your interest this season.',
      ],
    },
    {
      title: 'Use the window',
      svg: s15,
      quiz: {
        q: 'Why is it especially hard to exercise regularly when you have ADHD?',
        options: [
          { text: 'It needs planning, starting and patience', correct: true, why: 'Regular exercise asks for planning ahead, getting started and persisting for a late reward. Those are exactly the abilities that ADHD weakens.' },
          { text: 'People with ADHD have less physical energy and tire faster', why: 'There is no such general lack of energy. The hurdle is not in the muscles but in organising, starting and keeping at it.' },
          { text: 'Exercise makes ADHD symptoms worse at first', why: 'Studies show the opposite: a small improvement right after a session. The difficulty lies before the session, not after it.' },
          { text: 'Most kinds of sport are unsuitable for ADHD', why: 'No kind of sport is ruled out, and studies find no clear winner. What counts is that you actually do it.' },
        ],
        explain: 'Imagine your keys are locked inside your house. You know exactly where they are, and you know they would solve your problem. But to get to them, you would need the very thing you are missing: the key. Exercise with ADHD is like this. It can give a small boost to self-control. But to exercise regularly, you have to plan ahead, pack your things, start at the right moment, and keep going for weeks before you see a result. Planning, starting and waiting for a late reward are exactly what ADHD makes difficult. In one study, adults with ADHD traits reported more barriers to exercise than others, in planning, emotions, confidence and motivation. So the reason is not a lack of physical energy, and exercise does not make symptoms worse. No sport is unsuitable either. The useful conclusion is: do not rely on willpower. Put a spare key outside the house. That means building help from outside: clothes laid out, a fixed event that triggers the session, a friend who is waiting for you, and a rule as small as ten minutes.',
      },
      lines: [
        'Way three: build movement into the day, and use the window.',
        'Before a task that needs focus, walk briskly for ten or fifteen minutes. Take phone calls while walking. Use the stairs.',
        'Beware of the all-or-nothing trap. You miss one week, decide that you have failed, and stop completely. A missed week is just a missed week. Start again.',
        'Also, do not overdo the first weeks. An injury ends the best plan.',
        'And if you sleep badly, try moving the hard sessions away from the late evening. For some people, they push sleep back.',
      ],
    },
    {
      title: 'What it is not',
      svg: s16,
      lines: [
        'Let us put it in its place. Exercise is not a cure for ADHD.',
        'It is not a test of character either. If you do not manage it, that says something about the hurdles, not about your worth.',
        'And it is not a replacement for a treatment that works.',
        'What it is: a cheap add-on with a small effect on attention, a short boost you can place on purpose, and likely benefits for mood and sleep.',
        'And it is good for your heart and your health in any case. That alone would be reason enough.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. One session gives a small boost to attention and self-control, and it fades within about an hour.',
        'Regular training helps attention a little. It does not burn off hyperactivity, and it is much weaker than medication.',
        'Most studies are on children. For adults, little is proven, but mood and sleep are good reasons anyway.',
        'The hard part is doing it. Remove the start, follow your interest, bring a friend, and forgive the missed weeks.',
        'Tomorrow, in Understanding AI: talking machines. How an AI understands and produces speech.',
      ],
    },
  ],
  takeaways: [
    'One exercise session gives a small, short boost to attention and self-control (shown in children with ADHD). Place it on purpose: move first, then do the hard task.',
    'Regular training over months improves attention and parts of self-control a little. For hyperactivity and everyday behaviour, a large review found no clear effect.',
    'The effect on core symptoms is small (about 0.3) against about 0.8 for medication in adults. Exercise is an add-on, not a replacement.',
    'Most studies are on children and teenagers. For adults, there are only a few small trials: little is proven, much is plausible.',
    'Mood and sleep may be the bigger gain: exercise is well studied for mood, and people with ADHD report better sleep with it.',
    'The hard part is doing it, because it needs planning, starting and patience. Help from outside works better than willpower: clothes ready, a fixed trigger, ten minutes, a friend, variety.',
  ],
  sources: [
    'Chueh and colleagues, meta-analysis of a single session of moderate-to-vigorous activity in children with ADHD: 11 studies, 275 participants, small effects on cognitive tasks, called “transient” by the authors (checked today via search summaries)',
    'Umbrella review in EClinicalMedicine (2023), 106 pooled results for children and adolescents: attention, inhibitory control and cognitive flexibility improved; hyperactivity and behaviour not significant (search summaries)',
    'Seiffer and colleagues, meta-analysis of 11 randomised trials: moderate-to-vigorous activity and ADHD core symptoms, effect about 0.33 (search summaries)',
    'Cortese and colleagues, Lancet Psychiatry 2018: medication in adults, effect about 0.79 for amphetamines rated by clinicians; a later network meta-analysis for adults found reliable effects on core symptoms only for medication (search summaries)',
    'Adults: trial with ten minutes of cycling (Behavioral Sciences, 2023), a pilot trial with 14 adults (2023), and the Swedish START trial (2025), whose results I could not check; a study on barriers to exercise in adults with ADHD traits; a meta-analysis on exercise and sleep in ADHD (search summaries)',
    'Studies on the type of exercise disagree; a comparison of “open” and “closed” sports was not found in the search',
    'From memory, not re-checked today: that the boost lasts roughly an hour, the role of dopamine and noradrenaline, how often ADHD comes with low mood and anxiety, the general research on exercise and mood, the usual thresholds for small, medium and large effects, and the note on late-evening training and sleep',
    'The practical advice (ten-minute rule, clothes ready, fixed triggers, a friend, variety) is advice, not a study result. The coffee and the haircut, the glasses, the lamp and the locked key are invented illustrations. This episode does not replace medical advice.',
  ],
};
