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
const bar = (y, label, w, c, val = '', x0 = 150) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;
const step = (y, n, t) => `<rect x="24" y="${y}" width="352" height="30" rx="8" class="fp"/><text x="44" y="${y + 20}" class="mid ts tb fb">${n}</text><text x="64" y="${y + 20}" class="ts">${t}</text>`;

// ---------- 1 ----------
const s1 = `
<g ${L(0, 'up')}>
  <rect x="146" y="30" width="230" height="52" rx="14" class="fp"/>
  <text x="162" y="52" class="ts fm">your long message …</text><text x="162" y="70" class="ts fm">… three careful paragraphs</text>
  <rect x="24" y="92" width="96" height="40" rx="14" class="fp sa"/><text x="72" y="118" class="mid tm tb">okay.</text>
</g>
${chips([['heat', 24, 64], ['racing heart', 96, 106], ['“she is angry with me”', 210, 166]], 148, 1, 'fc', 1.5, 1.6)}
${who(196, 'one minute later', 'a sharp reply, sent', 'c', 2)}
${who(242, '20 minutes later', 'gone · what is left: shame', 'b', 2, { d: 3.5 })}
<text x="200" y="304" class="mid ts tb fa" ${L(3, 'up', { d: 3 })}>missing from the official description of ADHD</text>
${chips([['why', 24, 60], ['fact or myth', 92, 106], ['what helps', 206, 98]], 322, 4, 'fb', 1.5, 1.6)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the official list</text>
${chips([['inattention', 24, 100], ['hyperactivity', 134, 112], ['impulsivity', 256, 100]], 40, 0, '', 2.5, 0.9)}
<text x="200" y="98" class="mid ts fc" ${L(0, 'up', { d: 6.5 })}>feelings: not on the list</text>
<g ${L(1, 'up')}>
  <text x="200" y="148" class="mid tx tb fb">up to 7 in 10</text>
  <text x="200" y="174" class="mid ts fm">adults with ADHD: trouble steering emotions</text>
  <text x="200" y="200" class="mid ts tb fa">emotional dysregulation</text>
</g>
${box(216, 'the feelings fit · but too strong, too fast', 2)}
${who(270, 'the highest cost', 'friendships · jobs', 'c', 3)}
<text x="200" y="340" class="mid ts tb fb" ${L(4, 'up')}>why is it missing? the answer: history</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>old knowledge</text>
${who(40, '1902 · George Still', 'attention + outbursts', 'a', 0, { d: 1 })}
${who(88, '1970s · Paul Wender', 'temper, moods: core', 'a', 1)}
${who(136, 'modern manuals', '“associated feature”', 'm', 2)}
${chips([['occurs in many disorders', 24, 186], ['hard to measure', 218, 128]], 192, 3, '', 0.5, 2.5)}
${box(252, 'today: researchers want it back in the core', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>pooled studies on adults (2020)</text>
<g ${L(1, 'up')}>
  <path d="M30 150 H370" class="fn sm s1"/>
  <path d="M40 150 C 100 150, 110 62, 140 62 S 180 150, 240 150" class="fn sm s3"/>
  <path d="M100 150 C 160 150, 170 62, 200 62 S 240 150, 300 150" class="fn sc s3"/>
  <text x="30" y="52" class="ts fm">without ADHD</text><text x="370" y="52" class="end ts tb fc">with ADHD</text>
  <text x="200" y="170" class="mid ts fm">trouble with emotions, self-reported (a sketch)</text>
  <text x="200" y="198" class="mid ts tb">average with ADHD: above almost 9 in 10 others</text>
</g>
${who(214, 'strongest part', 'emotional lability', 'a', 2)}
<text x="200" y="274" class="mid ts fm" ${L(2, 'up', { d: 3 })}>moods that change fast, many times a day</text>
<text x="200" y="304" class="mid ts" ${L(3, 'up')}>stronger ADHD signs: stronger emotional trouble</text>
<text x="200" y="340" class="mid ts fc" ${L(4, 'up')}>caution: questionnaires, not measurements</text>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two parts</text>
<g ${L(1, 'up')}>${card(24, 44, 96, 'c', 'c', 'the spark', 'fires fast and strong', 'emotional impulsivity')}</g>
<g ${L(2, 'up')}>${card(206, 44, 96, 'a', 'a', 'the brake', 'calm down · look away', 'self-regulation')}</g>
<text x="200" y="176" class="mid tm tb fb" ${L(3, 'up')}>strong spark + weak brake = the wave</text>
${box(200, 'not “wrong feelings” · not “deeper than others”', 4)}`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>one moment, slowed down</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${rbox(24, 44, 76, 'trigger', 'm')}${arrow(102, 64, 114, 64, 'm', { size: 5 })}
  ${rbox(116, 44, 76, 'feeling', 'c')}${arrow(194, 64, 206, 64, 'm', { size: 5 })}
  ${rbox(208, 44, 76, 'impulse', 'c')}
  ${rbox(300, 44, 76, 'action', 'i')}
</g>
<g ${L(1, 'up')}>
  <rect x="286" y="36" width="12" height="56" rx="4" class="fn sb dash"/>
  <text x="292" y="112" class="mid ts tb fb">the gap</text>
</g>
${chips([['is this true?', 24, 114], ['what if I say it?', 148, 142]], 124, 1, 'fb', 3, 2)}
${who(176, 'stopping the first reaction', 'inhibition', 'a', 2)}
<text x="200" y="238" class="mid ts fc" ${L(2, 'up', { d: 4.5 })}>weaker in ADHD</text>
<g ${L(3, 'up')}>${rbox(24, 256, 170, 'shouting out an answer', 'm')}${rbox(206, 256, 170, 'shouting out a feeling', 'c')}</g>
<text x="200" y="330" class="mid ts tb fb" ${L(4, 'up')}>the same machinery · seen in another place</text>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>working memory: a small desk</text>
<g ${L(0, 'up', { d: 2 })}><rect x="50" y="42" width="300" height="136" rx="10" class="fp sm"/></g>
<g ${L(1, 'up')}>
  ${rbox(62, 52, 92, 'good friend', 'd', 30)}${rbox(162, 52, 76, 'at work', 'd', 30)}${rbox(246, 52, 92, 'writes short', 'd', 30)}
</g>
<g ${L(2, 'up')}>
  <rect x="62" y="92" width="276" height="76" rx="10" class="fc"/>
  <text x="200" y="138" class="mid tl tb fk">“she is angry”</text>
  <text x="200" y="200" class="mid ts fm">a strong feeling takes all the room</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="234" class="mid ts tb fa">now is all there is</text>
  <text x="200" y="256" class="mid ts fm">as with time blindness</text>
</g>
${who(278, '20 minutes later', 'the facts are back · shame', 'b', 4)}`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what scans show · read with care</text>
<g ${L(1, 'up')}>${rbox(24, 48, 150, 'alarm: amygdala', 'c', 44)}${rbox(226, 48, 150, 'control: frontal lobe', 'a', 44)}</g>
<g ${L(2, 'up')}>
  <path d="M178 70 H222" class="fn sb s3 dash"/>
  <text x="200" y="118" class="mid ts tb fb">the link works less tightly · on average</text>
  <text x="200" y="142" class="mid ts fm">alarm rings · the calming signal comes late</text>
</g>
${box(160, 'group averages · no scan can diagnose a person', 3, {}, 'ts tb fc')}
${who(224, 'a delayed reward', 'frustration, sooner', 'b', 4)}
<text x="200" y="290" class="mid ts tb fa" ${L(4, 'up', { d: 5 })}>frustration tolerance: lower</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the spark fires in every direction</text>
${chips([['joy', 24, 56], ['enthusiasm', 88, 104], ['moved to tears', 200, 120]], 40, 1, 'fd', 0.4, 2.2)}
${chips([['impatience', 24, 100], ['irritation', 132, 96], ['painful boredom', 236, 128]], 84, 2, 'fc', 0.4, 2)}
<g ${L(3, 'up')}>
  <path d="M40 140 V246 H370" class="fn sm s1"/>
  <path d="M44 244 C 60 244, 62 160, 80 160 S 120 236, 200 242 H 366" class="fn sc s3"/>
  <text x="104" y="150" class="ts tb fc">up in seconds</text>
  <text x="366" y="226" class="end ts fd">often gone within the hour</text>
  <text x="200" y="266" class="mid ts fm">strength of a feeling over time (a sketch)</text>
</g>
<g ${L(4, 'up')}>${rbox(24, 290, 170, 'the person: moved on', 'd')}${rbox(206, 290, 170, 'the others: still hurt', 'c')}</g>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>telling it apart</text>
<g ${L(1, 'up')}>${card(24, 44, 96, 'm', 'i', 'depression', 'lasts for weeks', 'hardly reacts')}</g>
<g ${L(2, 'up')}>
  ${card(206, 44, 96, 'b', 'b', 'ADHD emotions', 'a clear trigger', 'fast up, soon over')}
  <text x="291" y="164" class="mid ts fm">many changes in one day</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="204" class="mid ts tb">both can occur together</text>
  <text x="200" y="228" class="mid ts fm">ADHD: higher risk of depression and anxiety</text>
</g>
${box(252, 'low for 2 weeks or more: see a professional', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a term from the internet</text>
<g ${L(0, 'up', { d: 2 })}>
  <text x="200" y="58" class="mid tm tb fb">rejection sensitive dysphoria</text>
  <text x="200" y="82" class="mid ts fm">extreme pain at criticism or being left out</text>
</g>
${who(98, 'coined in the 1990s', 'by one psychiatrist', 'm', 1)}
${who(146, 'diagnostic manuals', 'not listed', 'c', 2)}
${who(194, 'research', 'little · open questions', 'c', 2, { d: 2.5 })}
<g ${L(3, 'up')}>
  <text x="200" y="262" class="mid ts tb fd">the experience is real</text>
  <text x="200" y="286" class="mid ts">spark + brake + a history</text>
</g>
${who(304, 'a child with ADHD', 'corrected far more often', 'b', 4)}`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the cost</text>
${who(40, 'at home', 'words cannot be unsaid', 'c', 0, { d: 1 })}
${who(88, 'at work', 'the email · quitting on the spot', 'c', 1)}
<g ${L(2, 'up')}>${rbox(24, 142, 170, 'all day: holding it in', 'm')}${rbox(206, 142, 170, 'at home: lid comes off', 'c')}</g>
${chips([['“I am too much”', 24, 130], ['“I am dramatic”', 162, 130]], 198, 3, 'fm', 0.8, 1.5)}
${chips([['“I cannot trust myself”', 24, 180]], 240, 3, 'fm', 3.8, 1)}
<g ${L(4, 'up')}>${rbox(24, 300, 150, '“I am a bad person”', 'c')}${arrow(180, 320, 206, 320, 'm', { size: 7 })}${rbox(212, 300, 164, '“my brake is weak”', 'd')}</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>tool 1: medication</text>
<g ${L(1, 'up')}>
  <text x="24" y="58" class="ts fm">effect in adults (a sketch)</text>
  ${bar(70, 'core ADHD signs', 170, 'a')}${bar(98, 'emotional control', 90, 'b', 'small to medium')}
</g>
${who(138, 'when it wears off', 'irritable for a while', 'c', 2)}
<text x="200" y="206" class="mid ts tb fa" ${L(3, 'up')}>tell the doctor · dose and timing can change</text>
${box(228, 'a slightly stronger brake · not a replacement', 4)}
<text x="200" y="298" class="mid ts fm" ${L(4, 'up', { d: 4 })}>general information, not medical advice</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>tool 2: five points to steer a feeling</text>
<g ${L(0, 'up', { d: 4 })}><text x="24" y="54" class="ts tb fd">early: easier</text><text x="376" y="54" class="end ts tb fc">late: hardest</text></g>
<g ${L(1, 'up')}>${step(66, '1', 'choose the situation')}</g>
<g ${L(1, 'up', { d: 2 })}>${step(102, '2', 'change the situation')}</g>
<g ${L(1, 'up', { d: 4 })}>${step(138, '3', 'turn your attention')}</g>
<g ${L(1, 'up', { d: 6 })}>${step(174, '4', 'rethink what it means')}</g>
<g ${L(1, 'up', { d: 8.5 })}>${step(210, '5', 'hold back the reaction')}</g>
<text x="360" y="194" class="end ts tb fa" ${L(2, 'up')}>reappraisal</text>
<text x="360" y="230" class="end ts tb fc" ${L(3, 'up')}>pure brake · weakest</text>
<text x="200" y="268" class="mid tm tb fb" ${L(3, 'up', { d: 3.5 })}>so: move earlier</text>
${chips([['no hard talks late at night', 24, 208]], 284, 4, '', 0.4, 1)}
${chips([['no work email in bed', 24, 160], ['agreed when calm', 192, 132]], 324, 4, '', 2.6, 2)}`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>tool 3: let the world wait</text>
${who(42, 'the message', 'write · save as draft', 'd', 1)}
<text x="200" y="104" class="mid ts tb fb" ${L(1, 'up', { d: 3 })}>nothing sent, nothing decided, inside the wave</text>
${who(120, 'leaving the room', '“I need ten minutes”', 'a', 2)}
<text x="200" y="182" class="mid ts fm" ${L(2, 'up', { d: 4.5 })}>without the sentence, leaving looks like an attack</text>
${who(198, 'name it', '“I am hurt, and furious”', 'b', 3)}
<text x="200" y="260" class="mid ts fm" ${L(3, 'up', { d: 5 })}>naming a feeling calms the alarm a little</text>
${who(278, 'move', 'a fast walk round the block', 'd', 4)}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>tool 4: practice · and repair</text>
${who(42, 'skills groups (DBT)', '14 weeks', 'a', 0, { d: 2 })}
${chips([['daily functioning ↑', 24, 154], ['quality of life ↑', 186, 140]], 94, 1, 'fd', 3, 1.5)}
${who(142, 'emotional control', 'better only after months', 'b', 2)}
<g ${L(3, 'up')}>
  ${rbox(24, 204, 110, 'come back', 'd')}${arrow(138, 224, 150, 224, 'm', { size: 5 })}${rbox(152, 204, 224, 'apologise for the form', 'd')}
  <text x="200" y="268" class="mid ts fm">you may keep the feeling</text>
</g>
${box(288, '“it passes fast · give me ten minutes”', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'common in adult ADHD · not on the checklist', 0)}
${box(84, 'strong spark · weak brake · a short gap', 1)}
${box(134, 'fast up, fast down · not depression', 2)}
${box(184, 'act early · widen the gap · practise · repair', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: AI risk, part 4</text>
  <text x="200" y="306" class="mid tm tb">looking inside a model</text>
</g>`;

export default {
  id: '2026-12-23-adhs-10',
  date: '2026-12-23',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 10,
  title: 'ADHD and emotions: why feelings hit harder and faster',
  hook: 'A one-word reply, and a wave of hurt and anger that is gone twenty minutes later. Why strong, fast emotions belong to ADHD although the official checklist leaves them out, how to tell them from depression, what is true about “rejection sensitive dysphoria”, and four tools that help.',
  level: 2,
  poster: 4,
  voice: 'female',
  scenes: [
    {
      title: 'One word',
      svg: s1,
      lines: [
        'A friend answers your long message with one word: okay. Most people notice a small flicker of doubt, and move on.',
        'For some people, it is a wave. Heat in the chest, a racing heart, and total certainty: she is angry with me.',
        'Within a minute, a sharp reply is sent. Twenty minutes later, the wave is gone, and what is left is shame.',
        'Many adults with ADHD know this pattern well. And yet it does not appear in the official description of ADHD at all.',
        'Today: why feelings hit harder and faster, what is solid knowledge and what is internet myth, and what really helps.',
      ],
    },
    {
      title: 'Not on the list',
      svg: s2,
      lines: [
        'The diagnostic manuals describe ADHD with three groups of signs: inattention, hyperactivity and impulsivity. Feelings are not on the list.',
        { text: 'But in studies, up to seven in ten adults with ADHD report clear problems with steering their emotions. The term is emotional dysregulation.', de: [['emotional dysregulation', 'Emotionsdysregulation']] },
        'That does not mean having the wrong feelings. The feelings fit the situation. They are just too strong, too fast, and hard to slow down.',
        'Many people with ADHD say this is the part that costs them most. Not the lost keys. The lost friendships and jobs.',
        'So why is it missing from the checklist? The answer lies in history.',
      ],
    },
    {
      title: 'Old knowledge',
      svg: s3,
      lines: [
        'In nineteen hundred and two, the English doctor George Still described children who could not hold their attention. He also noted their sudden, passionate outbursts.',
        'From the nineteen seventies on, the American psychiatrist Paul Wender worked out criteria for adults. Hot temper, mood swings and overreaction were at the centre.',
        'But when the modern manuals were written, emotions were moved to the margin, as a so-called associated feature.',
        'One reason: strong emotions occur in many disorders, and they are hard to measure. Attention can be counted more easily.',
        'Today, well-known researchers argue that this was a mistake, and that emotion belongs to the core of ADHD.',
      ],
    },
    {
      title: 'How big is it?',
      svg: s4,
      lines: [
        'How big is the difference? In twenty twenty, a research group pooled the studies that compare adults with and without ADHD.',
        'The result was a large effect. Put simply: the average adult with ADHD reports more trouble with emotions than almost nine in ten adults without it.',
        { text: 'The strongest single part was emotional lability: moods that change quickly, many times a day.', de: [['emotional lability', 'emotionale Labilität']] },
        'And the two go together. The stronger the ADHD signs, the stronger the emotional trouble.',
        'One caution: almost all of this rests on questionnaires. People describe themselves. That is useful, but it is not a measurement.',
      ],
    },
    {
      title: 'Spark and brake',
      svg: s5,
      lines: [
        'What exactly is different? Researchers separate two parts. A simple picture helps: a spark and a brake.',
        { text: 'The spark is how fast and how strongly a feeling fires. In ADHD, it fires quickly. This is called emotional impulsivity.', de: [['emotional impulsivity', 'emotionale Impulsivität']] },
        { text: 'The brake is everything that comes after: calming yourself, looking away, holding back the first reaction. This is self-regulation.', de: [['self-regulation', 'Selbstregulation']] },
        'In ADHD, the spark is strong and the brake is weak. Each alone would be manageable. Together they make the wave.',
        'Notice what this picture does not say. It does not say that people with ADHD feel wrongly, or more deeply than others.',
      ],
    },
    {
      title: 'The gap',
      svg: s6,
      lines: [
        'Let us slow the moment down. First a trigger. Then the feeling. Then an impulse to act. And then the action.',
        'Between impulse and action, there is a small gap. In this gap, the brain checks: is this true? What happens if I say this?',
        { text: 'To use the gap, the brain must stop the first reaction. This stopping is called inhibition, and it is weaker in ADHD.', de: [['inhibition', 'Hemmung (Impulskontrolle)']] },
        'It is the same weakness that makes a child shout out the answer in class. Only here, what is shouted out is a feeling.',
        'So the emotional side of ADHD is not a second problem next to the first. It is the same machinery, seen in a different place.',
      ],
    },
    {
      title: 'The small desk',
      svg: s7,
      quiz: {
        q: 'Which picture does the lesson use for the emotional side of ADHD?',
        options: [
          { text: 'A fast, strong spark and a weak brake', correct: true, why: 'The feeling fires quickly and strongly (emotional impulsivity), and the tools for slowing it down (self-regulation) are weaker. Together they make the wave.' },
          { text: 'An empty tank that never fills up again', why: 'That would describe having too little feeling or energy. The lesson describes the opposite: feelings that fire fast and strongly and are hard to slow down.' },
          { text: 'A dark cloud that stays for many weeks', why: 'A low mood that lasts for weeks points to depression. The emotions typical of ADHD have a trigger, rise fast and usually pass within the hour.' },
          { text: 'A slow fuse that burns for several days', why: 'The typical pattern is the opposite of slow: the feeling is there within seconds, and it is often gone again soon after.' },
        ],
        explain: 'Think of two cars rolling down the same hill. Both have the same engine and the same driver’s licence. But the second car has a very sensitive accelerator, so a light touch makes it jump forward. And its brake pedal needs much more force before anything happens. On a straight, empty road, you would hardly notice the difference. At a crossing, you notice it at once. That is the picture of spark and brake. The spark stands for how quickly and strongly a feeling starts. The brake stands for everything that slows it: taking a breath, looking at the facts, keeping the first sentence to yourself. In ADHD, the spark is quick and the brake is weak. That does not mean an empty tank, because the feelings are plentiful. It does not mean a cloud that stays for weeks, because the wave passes quickly. And it is not a slow fuse: the whole point is the speed.',
      },
      lines: [
        { text: 'The gap needs a second tool: working memory, the small desk on which the mind holds things for a moment.', de: [['working memory', 'Arbeitsgedächtnis']] },
        'To judge the one-word answer fairly, you must hold other facts in mind. She is a good friend. She is at work. She often writes short.',
        'In ADHD, this desk is small. A strong feeling fills it completely. The other facts fall off the edge.',
        'That is why the feeling seems total and true. Now is all there is. We met this before, with time blindness.',
        'And it explains the shame afterwards. Twenty minutes later, the facts are back on the desk, and you see what you did.',
      ],
    },
    {
      title: 'In the brain',
      svg: s8,
      lines: [
        'What do brain scans show? Here we must be careful.',
        { text: 'Studies point to the link between an alarm centre deep in the brain, the amygdala, and the control areas behind the forehead.', de: [['amygdala', 'Amygdala (Mandelkern)']] },
        'In groups of people with ADHD, this link works less tightly on average. The alarm rings, and the calming signal arrives late or weakly.',
        'But these are small differences between group averages. No scan can show whether one person has ADHD, or why they got angry today.',
        { text: 'A second line of research looks at waiting. When a reward is delayed, people with ADHD get frustrated sooner. Their frustration tolerance is lower.', de: [['frustration tolerance', 'Frustrationstoleranz']] },
      ],
    },
    {
      title: 'Every direction',
      svg: s9,
      lines: [
        'So far this sounds like anger. But the spark fires in every direction.',
        'Joy comes fast and loud too. Enthusiasm for a new idea, a new person, a new project. Being moved to tears by a song.',
        'And the small negative feelings: impatience in a queue, irritation at a slow computer, boredom that almost hurts.',
        'Typical is the speed in both directions. The feeling rises in seconds, and it is often gone within the hour.',
        'People close to them are often still hurt, while the person with ADHD has already moved on, and wonders why the mood is bad.',
      ],
    },
    {
      title: 'Not a mood disorder',
      svg: s10,
      lines: [
        { text: 'This speed is the key to telling it apart from a mood disorder such as depression.', de: [['mood disorder', 'affektive Störung']] },
        'In depression, a low mood lasts for weeks, and hardly reacts to what happens. Good news does not lift it.',
        'In ADHD, the feeling has a clear trigger, rises fast, and passes soon. It can change many times in one day.',
        'The two can occur together, though. People with ADHD have a higher risk of depression and anxiety.',
        'So if a dark mood stays for two weeks or more, that is a different question, and one for a doctor or therapist.',
      ],
    },
    {
      title: 'Rejection',
      svg: s11,
      quiz: {
        q: 'How do the emotions typical of ADHD differ from a mood disorder such as depression?',
        options: [
          { text: 'They are triggered, rise fast and pass soon', correct: true, why: 'That is the key: a clear trigger, a rise within seconds, and often an end within the hour. A depressive mood lasts for weeks and hardly reacts to events.' },
          { text: 'They last for many weeks without a break', why: 'That describes depression. The emotions typical of ADHD are short and can change many times in a single day.' },
          { text: 'They appear only in the dark winter months', why: 'The season plays no role in the lesson. What matters is the pattern over minutes and hours: fast up, and soon over.' },
          { text: 'They never include any positive feelings', why: 'They do: joy and enthusiasm come just as fast and loud as anger. The spark fires in every direction.' },
        ],
        explain: 'Compare the weather with the climate. A summer thunderstorm comes suddenly. Ten minutes ago the sky was blue, now it pours and thunders, and half an hour later the sun is out again and the street is steaming. A long, grey November is something else. Nothing dramatic happens, but the grey stays for weeks, whatever you do. The emotions typical of ADHD are like the thunderstorm. Something sets them off: a word, a look, a queue. They are there in seconds, they are strong, and they usually pass within the hour. And there can be several storms on one day, some of them joyful. Depression is like the grey month. It needs no trigger, it lasts for weeks, and good news hardly changes it. Both can exist in the same person, and ADHD raises the risk of depression. That is why a low mood that stays for two weeks or more belongs in the hands of a doctor or therapist.',
      },
      lines: [
        'Now to a term that is everywhere online: rejection sensitive dysphoria. An extreme, almost physical pain at being criticised or left out.',
        'Here is what is known. The term was coined by an American psychiatrist in the nineteen nineties, from his experience with patients.',
        'It is in no diagnostic manual. There is little research, and it is unclear whether it is special to ADHD.',
        { text: 'The experience itself is real. But it may need no new name. Rejection sensitivity can be explained by the spark and the brake, plus a history.', de: [['rejection sensitivity', 'Zurückweisungsempfindlichkeit']] },
        'A child with ADHD is corrected far more often than other children. After years of that, the alarm for criticism is set very fine.',
      ],
    },
    {
      title: 'The cost',
      svg: s12,
      lines: [
        'What does all this cost? Words that were said cannot be unsaid. Partners and children remember the outburst long after it has passed.',
        'At work, it is the angry email, or quitting on the spot. One minute can undo years.',
        'Many people react by holding everything in, all day long. That takes great effort, and often the lid comes off at home, with the people they love.',
        'And slowly a self-image forms: I am too much. I am dramatic. I cannot trust myself.',
        'This is why understanding the mechanism matters. It replaces “I am a bad person” with “my brake is weak, so I need other tools”.',
      ],
    },
    {
      title: 'Tool one: medication',
      svg: s13,
      lines: [
        'So what helps? First, medication. The common ADHD medicines were tested for this too.',
        'Pooled studies in adults show that they do improve emotional control. But the effect is small to medium, clearly weaker than the effect on attention.',
        { text: 'Some people notice the opposite when a stimulant wears off in the evening: a short phase of irritability.', de: [['stimulant', 'Stimulans']] },
        'Both are worth telling the doctor. Dose and timing can often be adjusted.',
        'The honest summary: medication can make the brake a little stronger. It does not replace the other tools.',
      ],
    },
    {
      title: 'Tool two: move earlier',
      svg: s14,
      lines: [
        'The second tool is an idea from emotion research. There are several points at which you can influence a feeling, and the early ones are the easiest.',
        'You can choose the situation. You can change it. You can turn your attention. You can rethink what it means. Or, at the very end, you can hold back the reaction.',
        { text: 'Rethinking has a name: reappraisal. Maybe she wrote okay because she is in a meeting.', de: [['reappraisal', 'Neubewertung']] },
        'Holding back at the end is pure brake, the weakest tool in ADHD. So the rule is: move earlier.',
        'No difficult talks late at night, tired and hungry. No work email in bed. Agree on these things in a calm moment.',
      ],
    },
    {
      title: 'Tool three: widen the gap',
      svg: s15,
      lines: [
        'The third tool: make the gap wider from outside. If the brain will not wait, let the world wait for it.',
        'Write the message, but save it as a draft. Make it a rule: nothing is sent, and nothing is decided, inside the wave.',
        'Leave the room, but say when you will be back. I need ten minutes. Without that sentence, leaving looks like one more attack.',
        { text: 'And say the feeling in plain words: I am hurt, and I am furious. Studies suggest that naming a feeling calms the alarm a little.', de: [['naming the feeling', 'das Gefühl benennen']] },
        'Moving helps too. A fast walk around the block uses up the energy the wave has brought.',
      ],
    },
    {
      title: 'Tool four: practice and repair',
      svg: s16,
      quiz: {
        q: 'Why does the lesson advise acting early, before a hard situation, instead of relying on self-control in the moment?',
        options: [
          { text: 'Holding back in the moment is the weakest tool', correct: true, why: 'Holding back the reaction at the very end is pure brake, and the brake is the weak part in ADHD. Choosing or changing the situation beforehand needs far less of it.' },
          { text: 'Strong feelings always fade within one minute', why: 'They often pass quickly, but not within a minute, and the harm is done at the peak. That is why the lesson moves the work to an earlier, calmer point.' },
          { text: 'Planning ahead makes the feelings disappear', why: 'The feelings still come. Planning only makes sure that they meet you in a better situation: rested, fed, and not at eleven at night.' },
          { text: 'Self-control works only for people on medication', why: 'Medication can make the brake a little stronger, but the lesson does not tie self-control to it. The point is that the early steps are easier for everyone.' },
        ],
        explain: 'Imagine cycling down a steep hill on a bicycle with worn brakes. You could try to pull the brake lever with all your strength at the bottom, just before the crossing. Sometimes that works, often it does not. Or you could decide at the top: I take the flatter road. I ride more slowly from the start. I get off and push for the steepest part. None of this needs good brakes. It needs a decision made early, while you are still calm. The lesson applies exactly this to feelings. There are several points at which a feeling can be steered: choosing the situation, changing it, turning your attention, rethinking, and, at the very end, holding back the reaction. The last one is the brake lever at the bottom of the hill, and in ADHD it is the weakest tool. So the advice is not to try harder at the end. It is to move the effort to the top of the hill: no hard talks late at night, and no work email in bed.',
      },
      lines: [
        { text: 'The fourth tool is training. Skills groups based on dialectical behaviour therapy teach exactly these techniques.', de: [['dialectical behaviour therapy', 'Dialektisch-Behaviorale Therapie']] },
        'A trial with adults with ADHD ran such a group for fourteen weeks. Daily functioning and quality of life improved.',
        'Emotional control itself was not clearly better at the end, but kept improving over the next six months. Skills need practice.',
        'And when the wave has won anyway: repair. Come back, and apologise for the form. You may keep the feeling.',
        'It helps to explain the pattern to close people beforehand: when I get loud, it passes quickly. Give me ten minutes.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Strong, fast emotions are part of ADHD for many adults, although the official checklist leaves them out.',
        'The picture: a strong spark and a weak brake. The gap between impulse and action is short, and the feeling fills the whole desk.',
        'It is fast up and fast down, which separates it from depression. Rejection sensitivity is real, but not a diagnosis of its own.',
        'What helps: medication a little, acting early, widening the gap from outside, practice, and repair.',
        'Tomorrow, back to AI: how researchers try to look inside a model, and read what it is doing.',
      ],
    },
  ],
  takeaways: [
    'Up to 7 in 10 adults with ADHD report trouble steering emotions, although the diagnostic criteria list only inattention, hyperactivity and impulsivity.',
    'The picture: a strong, fast spark (emotional impulsivity) and a weak brake (self-regulation). It is the same weakness of inhibition and working memory as elsewhere in ADHD.',
    'Typical is the speed: a clear trigger, up in seconds, often over within the hour. A low mood that lasts for two weeks or more is a different question for a professional.',
    '“Rejection sensitive dysphoria” is a popular term, not a diagnosis, with little research. The experience is real and fits spark, brake and a history of much criticism.',
    'Medication improves emotional control a little, less than attention. Tell the doctor about irritability when it wears off.',
    'Move earlier (choose and change situations), widen the gap from outside (draft, ten minutes, naming the feeling), practise, and repair afterwards.',
  ],
  sources: [
    'Beheshti, Chavanon & Christiansen (2020), “Emotion dysregulation in adults with ADHD: a meta-analysis”, BMC Psychiatry: large effect (g = 1.17), emotional lability strongest, link with symptom severity (checked today via search summaries). “Almost 9 in 10” is my own conversion of this effect size.',
    '“Evidence of emotion dysregulation as a core symptom of adult ADHD: a systematic review” (PLoS ONE, 2023): up to about 70 % of adults with ADHD report emotion dysregulation, a secondary estimate (search summary)',
    'History: emotional symptoms in George Still (1902), in Wender’s Utah criteria and as an “associated feature” in the DSM; Barkley’s terms emotional impulsivity and deficient emotional self-regulation (search summaries of review articles)',
    'Medication: Lenzi et al. and Moukhtarian et al., meta-analyses in adults, small to medium effects on emotional dysregulation, weaker than on core symptoms (search summaries)',
    'Rejection sensitive dysphoria: term from the psychiatrist William Dodson, not in the DSM, thin and disputed research (search summaries of secondary sources)',
    'DBT-based group treatment for adults with ADHD, multicentre randomised trial over 14 weeks (search summary)',
    'From memory, not re-checked today: the amygdala and frontal lobe findings (Shaw et al. 2014), delay aversion, the five-point model of emotion regulation (James Gross), studies on naming feelings (Lieberman et al. 2007) and irritability when stimulants wear off',
    'The one-word message, the desk and all curves are invented illustrations. This lesson is general information and does not replace a diagnosis or treatment.',
  ],
};
