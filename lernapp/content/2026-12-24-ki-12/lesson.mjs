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
const wall = (x0, y0, cols, rows, gap, r = 5) => { let s = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) s += `<circle cx="${x0 + i * gap}" cy="${y0 + j * gap}" r="${r}" class="fp sm s1"/>`; return s; };
const dots = (x0, y0, gap, list, c, r = 5) => list.map(([i, j]) => `<circle cx="${x0 + i * gap}" cy="${y0 + j * gap}" r="${r}" class="f${c}"/>`).join('');

// ---------- 1 ----------
const s1 = `
<g ${L(0, 'up')}>${card(24, 40, 76, 'm', 'i', 'from outside', 'questions · answers')}${card(206, 40, 76, 'a', 'a', 'from inside', 'a scan')}</g>
<text x="200" y="146" class="mid ts" ${L(1, 'up')}>with AI: for a long time, only the first way</text>
${box(164, 'good in the test · different later?', 2, {}, 'ts tb fc')}
<g ${L(3, 'up')}>
  <text x="200" y="244" class="mid tm tb fa">interpretability</text>
  <text x="200" y="268" class="mid ts fm">looking inside the model while it works</text>
</g>
${chips([['one idea', 24, 84], ['what was found', 116, 124], ['the limits', 248, 90]], 288, 4, 'fb', 0.4, 1.8)}
<text x="200" y="350" class="mid ts fm" ${L(4, 'up', { d: 5.5 })}>AI risk · part 4</text>`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>grown, not written</text>
<g ${L(0, 'up', { d: 2 })}>${rbox(24, 42, 170, 'rules written: no', 'm')}${rbox(206, 42, 170, 'rules grown: yes', 'b')}</g>
<g ${L(1, 'up')}>
  <text x="200" y="116" class="mid ts fm">0.12   −0.87   0.03   1.42   −0.55   0.91</text>
  <text x="200" y="138" class="mid ts fm">−1.30   0.44   0.76   −0.09   0.28   −0.61</text>
  <text x="200" y="168" class="mid ts tb">billions of numbers · every one readable</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="206" class="mid tm tb fa">black box</text>
  <text x="200" y="230" class="mid ts">not closed · just not understood</text>
</g>
${box(248, 'a book in a language nobody speaks', 3)}
<text x="200" y="328" class="mid ts tb fb" ${L(4, 'up')}>the task: translation</text>`;

// ---------- 3 ----------
const litA = [[1, 0], [3, 2], [4, 4], [6, 1], [7, 3], [9, 0], [9, 5], [10, 2], [12, 4], [13, 1], [14, 3], [2, 5], [5, 3], [11, 5]];
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a wall of lamps</text>
<g ${L(0, 'up', { d: 1 })}>${wall(35, 52, 16, 6, 22)}</g>
<g ${L(1, 'up')}>
  ${dots(35, 52, 22, [[5, 2]], 'b', 7)}
  <text x="200" y="196" class="mid ts">one lamp = one neuron · brightness = activation</text>
</g>
<g ${L(2, 'up')}>
  ${dots(35, 52, 22, litA, 'b')}
  <text x="200" y="224" class="mid ts fm">each word: a new pattern of light</text>
</g>
<text x="200" y="264" class="mid ts tb fa" ${L(3, 'up')}>everything the model is thinking about, right now</text>
<text x="200" y="304" class="mid tm tb fb" ${L(4, 'up')}>how do you read the wall?</text>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>first idea: one lamp, one idea</text>
<g ${L(0, 'up', { d: 2 })}><circle cx="150" cy="70" r="16" class="fb"/><text x="184" y="75" class="ts fm">a “cat lamp”?</text></g>
${chips([['cats', 24, 70], ['car fronts', 104, 100], ['a legal phrase', 214, 124]], 108, 1, 'fc', 2.5, 1.5)}
<g ${L(2, 'up')}>
  <text x="200" y="178" class="mid ts">far more ideas than lamps</text>
  <text x="200" y="202" class="mid ts tb fc">every lamp is used many times over</text>
</g>
${box(222, 'like the letter e: in thousands of words', 3)}
<text x="200" y="304" class="mid ts fm" ${L(4, 'up')}>for years, the research was stuck here</text>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the way out: patterns</text>
<g ${L(0, 'up', { d: 1.5 })}>${wall(35, 52, 16, 5, 22)}</g>
<g ${L(1, 'up')}>
  <path d="M79 74 L123 52 L145 96 L189 74 M145 96 L167 118" class="fn sb s1"/>
  ${dots(35, 52, 22, [[2, 1], [4, 0], [5, 2], [7, 1], [6, 3]], 'b', 6)}
  <text x="200" y="168" class="mid ts fb">like a constellation in the night sky</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="198" class="mid tm tb fa">a feature</text>
  <text x="200" y="220" class="mid ts fm">a pattern that returns with one idea</text>
</g>
<g ${L(3, 'up')}>
  <path d="M145 96 L211 118 L255 96 L277 140 M211 118 L233 140" class="fn sa s1"/>
  ${dots(35, 52, 22, [[8, 3], [10, 2], [11, 4], [9, 4]], 'a', 6)}
  <circle cx="145" cy="96" r="9" class="fn sa s3"/>
  <text x="200" y="246" class="mid ts">one lamp · many patterns · no problem</text>
</g>
${box(264, 'thoughts are patterns, not lamps', 4, {}, 'tm tb fb', 'sb')}`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>how to find the patterns</text>
<text x="200" y="52" class="mid ts fm" ${L(0, 'up', { d: 2 })}>too many possibilities for any human</text>
<g ${L(1, 'up')}>
  ${rbox(24, 68, 90, 'the wall', 'm')}${arrow(118, 88, 134, 88, 'm', { size: 6 })}
  ${rbox(138, 68, 136, 'second, small AI', 'a')}${arrow(278, 88, 294, 88, 'm', { size: 6 })}
  ${rbox(298, 68, 78, 'catalogue', 'b')}
  <text x="200" y="134" class="mid ts tb fa">sparse autoencoder</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="182" class="mid tx tb fb">34 million</text>
  <text x="200" y="206" class="mid ts fm">patterns in one model (study, 2024)</text>
</g>
<text x="200" y="238" class="mid ts" ${L(3, 'up')}>naming: where does it shine most brightly?</text>
${chips([['Golden Gate Bridge', 24, 150], ['code errors', 182, 100], ['flattery', 290, 80]], 256, 4, 'fb', 0.4, 2)}`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>use 1: watching</text>
${box(40, '“What a brilliant question, as always!”', 0, { d: 1.5 })}
${who(94, 'lit pattern', 'flattery', 'b', 0, { d: 3.5 })}
<text x="200" y="164" class="mid ts" ${L(1, 'up')}>patterns for things · and for abstract ideas</text>
${chips([['deception', 24, 96], ['bias', 128, 60], ['too much praise', 196, 126]], 180, 2, 'fc', 0.4, 1.3)}
${chips([['dangerous content', 24, 146]], 222, 2, 'fc', 4.4, 1)}
<text x="200" y="292" class="mid ts tb fa" ${L(3, 'up')}>what is the model busy with?</text>
<text x="200" y="328" class="mid ts fc" ${L(4, 'up')}>but a name is only a guess · how to prove it?</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>use 2: turning</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <text x="24" y="54" class="ts">the bridge pattern</text>
  <rect x="60" y="72" width="280" height="8" rx="4" class="fp sm s1"/>
  <circle cx="100" cy="76" r="9" class="fm"/><text x="100" y="104" class="mid ts fm">normal</text>
</g>
<g ${L(1, 'up')}>
  ${arrow(116, 76, 300, 76, 'b', { size: 7 })}<circle cx="318" cy="76" r="11" class="fb"/>
  <text x="340" y="104" class="end ts tb fb">turned far up</text>
</g>
${box(120, '“I am the Golden Gate Bridge”', 2, {}, 'tm tb fb')}
<text x="200" y="186" class="mid ts fm" ${L(2, 'up', { d: 3 })}>the bridge, in almost every answer</text>
<g ${L(3, 'up')}>
  <text x="200" y="224" class="mid tm tb fa">steering</text>
  <text x="200" y="248" class="mid ts">the pattern causes the behaviour</text>
</g>
<g ${L(4, 'up')}>${rbox(24, 272, 170, 'watching: goes together', 'm')}${rbox(206, 272, 170, 'turning: causes', 'd')}</g>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>use 3: tracing the path (2025)</text>
<g ${L(1, 'up')}>
  <text x="200" y="58" class="mid tm tb fa">a circuit</text>
  <text x="200" y="80" class="mid ts fm">which pattern switches on which</text>
</g>
${box(96, 'capital of the state where Dallas lies?', 2)}
<g ${L(3, 'up')}>
  ${rbox(24, 164, 96, 'Dallas', 'm')}${arrow(124, 184, 140, 184, 'm', { size: 6 })}${rbox(144, 164, 96, 'Texas', 'b')}
  <text x="192" y="224" class="mid ts fb">never mentioned</text>
</g>
<g ${L(3, 'up', { d: 4.5 })}>${arrow(244, 184, 260, 184, 'm', { size: 6 })}${rbox(264, 164, 112, 'Austin', 'd')}</g>
<g ${L(4, 'up')}>
  <text x="200" y="268" class="mid ts tb">two steps inside · like a person</text>
  <text x="200" y="294" class="mid ts fm">not one remembered answer</text>
</g>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>surprise 1: it plans</text>
<text x="200" y="54" class="mid ts fm" ${L(1, 'up')}>“it only predicts the next word”</text>
<g ${L(2, 'up')}>
  <rect x="24" y="68" width="352" height="84" rx="12" class="fp"/>
  <text x="40" y="96" class="ts">He saw a carrot and had to grab it,</text>
  <text x="40" y="130" class="ts fm">His hunger was like a starving …</text>
  ${rbox(268, 110, 92, 'rabbit', 'b', 30)}
  <text x="200" y="174" class="mid ts tb fb">lit before the line is written</text>
</g>
<g ${L(3, 'up')}>${rbox(24, 196, 150, 'rabbit: switched off', 'c')}${arrow(178, 216, 202, 216, 'm', { size: 7 })}${rbox(206, 196, 170, 'it takes another rhyme', 'd')}</g>
${who(256, 'what comes out', 'word by word', 'm', 4)}
${who(302, 'inside', 'planned ahead', 'b', 4, { d: 2.5 })}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>surprise 2: what it says · what it does</text>
${box(40, '36 + 59 = 95 · “how did you do that?”', 0, { d: 2 })}
<g ${L(1, 'up')}>${card(24, 98, 96, 'm', 'i', 'it says', '“I carried the one”', 'like a schoolbook')}</g>
<g ${L(2, 'up')}>${card(206, 98, 96, 'b', 'b', 'the wall shows', 'a rough estimate', '+ an exact last digit')}</g>
<text x="200" y="224" class="mid ts" ${L(3, 'up')}>not a lie · it cannot see its own wall</text>
${box(246, 'its explanation: not a report · one more text', 4, {}, 'ts tb fc')}`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why this is part of AI risk</text>
${who(40, 'tests from outside', 'have a hole', 'c', 0, { d: 2 })}
<g ${L(1, 'up')}>${rbox(24, 96, 170, 'behaves well in tests', 'd')}${rbox(206, 96, 170, 'lit: “this is a test”', 'b')}</g>
<g ${L(2, 'up')}>
  ${rbox(24, 148, 170, 'the answer: friendly', 'd')}${rbox(206, 148, 170, 'lit: deception', 'c')}
  <text x="200" y="212" class="mid ts fm">a lie detector that reads the cause</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="250" class="mid tl tb fa">2027</text>
  <text x="200" y="274" class="mid ts">goal of one lab: find most problems reliably</text>
  <text x="200" y="296" class="mid ts fm">“an MRI for AI”</text>
</g>
<text x="200" y="334" class="mid ts tb fb" ${L(4, 'up')}>today: an extra in safety checks · not the proof</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>limit 1: only a part</text>
<g ${L(1, 'up')}>
  <rect x="24" y="46" width="352" height="28" rx="6" class="fp sm s1"/><rect x="24" y="46" width="150" height="28" rx="6" class="fb"/>
  <text x="99" y="65" class="mid ts tb fk">explained</text><text x="275" y="65" class="mid ts fm">the dark remainder</text>
  <text x="200" y="96" class="mid ts fm">a sketch · the share differs from case to case</text>
</g>
<text x="200" y="130" class="mid ts" ${L(2, 'up')}>what sits in the dark part?</text>
${chips([['nothing important?', 24, 150], ['exactly what you look for?', 182, 194]], 146, 2, 'fc', 2, 2)}
${box(206, '“found nothing” = as strong as the share seen', 3, {}, 'ts tb fc')}
<text x="200" y="298" class="mid ts tb fb" ${L(4, 'up')}>half a scan does not prove you are healthy</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>limit 2: the tool may fool us</text>
<g ${L(1, 'up')}>${rbox(24, 42, 140, 'random numbers', 'm')}${arrow(170, 62, 200, 62, 'm', { size: 7 })}${rbox(206, 42, 170, 'the pattern finder', 'a')}</g>
${who(98, 'the result', 'neat patterns, with names', 'c', 2)}
<text x="200" y="160" class="mid ts fm" ${L(2, 'up', { d: 3 })}>from a network that learned nothing</text>
${chips([['turning: works here, fails there', 24, 232]], 178, 3, '', 0.4, 1)}
${chips([['expensive', 24, 90], ['models keep growing', 122, 152]], 220, 3, '', 4, 1.6)}
<g ${L(4, 'up')}>${rbox(24, 276, 170, 'has: a microscope', 'd', 44)}${rbox(206, 276, 170, 'not yet: the scan', 'c', 44)}</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a second window: the notes</text>
<g ${L(0, 'up', { d: 2 })}>
  <rect x="24" y="40" width="352" height="64" rx="10" class="fp sb dash"/>
  <text x="40" y="64" class="ts tb fb">notes before the answer</text>
  <text x="40" y="88" class="ts fm">first I check the date … then I compare …</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="132" class="mid tm tb fa">monitoring</text>
  <text x="200" y="154" class="mid ts fm">reading along · cheap · often revealing</text>
</g>
${who(170, 'a slipped-in hint', 'used · often not mentioned', 'c', 2)}
${who(218, 'later studies', 'mostly readable, not fully', 'b', 3)}
<text x="200" y="280" class="mid ts fm" ${L(3, 'up', { d: 3.5 })}>will it stay so? nobody knows</text>
<g ${L(4, 'up')}>
  ${rbox(24, 296, 170, 'window 1: the wall', 'a', 36)}${rbox(206, 296, 170, 'window 2: the notes', 'b', 36)}
  <text x="200" y="354" class="mid ts tb">useful · neither is clear glass</text>
</g>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what you can do with this</text>
${q(44, '1', '“it is safe”: how much could you see?', 1)}
${q(98, '2', 'check the result, not the story', 2)}
<g ${L(3, 'up')}>
  ${rbox(24, 158, 170, '“nobody understands it”', 'm')}${rbox(206, 158, 170, '“we understand it”', 'm')}
  <text x="109" y="218" class="mid ts tb fd">no longer true</text><text x="291" y="218" class="mid ts tb fc">not true yet</text>
</g>
${box(240, 'both at once: the accurate picture', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'inside: numbers · a wall of lamps', 0)}
${box(84, 'a thought = a pattern = a feature', 1)}
${box(134, 'watch · turn · trace', 2)}
${box(184, 'a microscope, not a scan', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Inventions that shape the future</text>
  <text x="200" y="306" class="mid tm tb">small nuclear reactors</text>
</g>`;

export default {
  id: '2026-12-24-ki-12',
  date: '2026-12-24',
  area: 'ki',
  series: 'AI risk',
  episode: 4,
  title: 'Looking inside: how researchers try to read what an AI is doing',
  hook: 'Testing an AI from outside has a hole: a clever system could behave well in the test. So researchers try to read its inside. One picture explains how: a wall of lamps, and thoughts as patterns. What they found, what surprised them, and why it is a microscope and not yet a scan.',
  level: 1,
  poster: 4,
  voice: 'male',
  scenes: [
    {
      title: 'Two ways to check',
      svg: s1,
      lines: [
        'A doctor can check you in two ways. Ask questions and watch how you move. Or look inside, with a scan.',
        'With AI, we had only the first way for a long time. We asked questions and looked at the answers.',
        'That has a weakness. A system that is clever enough could give good answers in the test, and act differently later.',
        { text: 'So researchers try the second way: to look inside the model while it works. The field is called interpretability.', de: [['interpretability', 'Interpretierbarkeit']] },
        'Today, one idea: how you find a thought in a machine. Then what was found, and how far this is from a real scan.',
      ],
    },
    {
      title: 'Grown, not written',
      svg: s2,
      lines: [
        'First, why is it hard at all? Nobody wrote the rules of a language model. It was trained, and the rules grew by themselves.',
        'What is inside is numbers. Billions of them. And every single one can be read. Nothing is locked away.',
        { text: 'Still, people call it a black box. Not because it is closed, but because nobody knows what the numbers mean.', de: [['black box', 'Blackbox']] },
        'It is like a book in a language that no human speaks. You can see every letter, and understand nothing.',
        'So the task is translation. And for that, we need a picture.',
      ],
    },
    {
      title: 'A wall of lamps',
      svg: s3,
      lines: [
        'Imagine the inside of the model as a huge wall of small lamps. Millions of them.',
        { text: 'Each lamp is one of the model’s artificial neurons. How brightly it shines is called its activation.', de: [['neuron', 'Neuron (künstliche Nervenzelle)'], ['activation', 'Aktivierung']] },
        'Every time the model reads a word, the wall shows a new pattern of light. Then the next word, and the next pattern.',
        'Somewhere in these patterns is everything the model is, in this moment, thinking about.',
        'The question is how to read the wall.',
      ],
    },
    {
      title: 'One lamp is not enough',
      svg: s4,
      lines: [
        'The first idea was simple. Pick one lamp, and note when it shines. Perhaps there is one lamp for cats, and one for Paris.',
        'It did not work. The same lamp shone for cats, and for the fronts of cars, and for a phrase from legal texts.',
        'The reason: the model knows far more ideas than it has lamps. So every lamp has to be used many times over.',
        'A single lamp is like a single letter. The letter e appears in thousands of words, and tells you nothing about any of them.',
        'For years, this was where the research was stuck.',
      ],
    },
    {
      title: 'Patterns',
      svg: s5,
      lines: [
        'The way out: ideas do not sit in single lamps. They sit in patterns. A certain group of lamps, each at a certain brightness.',
        'Think of the night sky. The stars are just points. But certain groups form a picture you can find again: a constellation.',
        { text: 'Inside the model, such a pattern that returns whenever one idea is present is called a feature.', de: [['feature', 'Merkmal (Feature)']] },
        'One lamp can belong to many patterns, as one letter belongs to many words. That is no longer a problem.',
        'This is the one idea of today: thoughts are patterns, not lamps. Everything else builds on it.',
      ],
    },
    {
      title: 'Finding the patterns',
      svg: s6,
      lines: [
        'But how do you find the patterns? There are far too many possibilities for any human.',
        { text: 'So researchers train a second, small AI with one job: describe every picture on the wall as a mix of a few patterns. It is called a sparse autoencoder.', de: [['sparse autoencoder', 'Sparse Autoencoder (Musterfinder)']] },
        'The result is a catalogue of patterns. In one study from twenty twenty-four, it had thirty-four million entries for a single model.',
        'Then each entry gets a name. You collect the texts in which the pattern shines most brightly, and see what they share.',
        'One pattern shone for the Golden Gate Bridge. Another for errors in computer code. Another for flattery.',
      ],
    },
    {
      title: 'Watching',
      svg: s7,
      quiz: {
        q: 'In the picture of the wall of lamps: why does watching one single lamp tell researchers so little?',
        options: [
          { text: 'Each lamp is used for many different ideas', correct: true, why: 'The model knows far more ideas than it has lamps, so each lamp is reused: the same one shines for cats, for car fronts and for a legal phrase.' },
          { text: 'The lamps are hidden and cannot be seen at all', why: 'Nothing is hidden: every number inside the model can be read. The difficulty is not seeing the lamps, but knowing what they mean.' },
          { text: 'Every lamp stands for exactly one clear idea', why: 'That was the hope at the start, a “cat lamp”. It turned out to be wrong: single lamps react to many unrelated things.' },
          { text: 'The lamps only work while the model is trained', why: 'The lamps shine every time the model reads a word, also long after training. The problem is that one lamp alone is used for too many things.' },
        ],
        explain: 'Think of the letters on this page. The letter e is in the word tree, in the word engine and in the word love. If somebody told you only: there is an e here, you would know almost nothing about what the text is about. The meaning does not sit in single letters. It sits in groups of letters, in a certain order: words. Inside a language model, it is the same. One lamp, one artificial neuron, is like one letter. It lights up for cats, and also for car fronts, and also for a phrase from legal texts, because the model has far more ideas than lamps and must reuse each one. So the lamps are not hidden: you can see every one of them. And they do not stand for one clear idea each. Only when you look at which lamps shine together, as a pattern, do you find something like a word. Researchers call such a pattern a feature.',
      },
      lines: [
        'With the catalogue, the wall becomes readable. The model reads a sentence, and you see which patterns light up.',
        'And they are not only patterns for things. The researchers found patterns for abstract ideas too.',
        'One for deception. One for bias. One for praising the user too much. One for dangerous content.',
        'This is the first use of the method: watching. What is the model busy with, while it writes a harmless-looking answer?',
        'But watching has a weak point. A name on a pattern is only a guess. How do you prove it?',
      ],
    },
    {
      title: 'Turning',
      svg: s8,
      lines: [
        'You prove it by turning the pattern up by hand, and watching what the model does.',
        'The researchers did this with the bridge pattern. They turned it up to many times its normal strength.',
        'The model began to mention the bridge in almost every answer. Asked what it looks like, it said: I am the Golden Gate Bridge.',
        { text: 'This is called steering. It shows that the pattern is not just a sign of the idea. It causes the behaviour.', de: [['steering', 'Steuern (gezieltes Verstellen)']] },
        'Watching shows what goes together. Turning shows what causes what. That difference is the heart of the science.',
      ],
    },
    {
      title: 'Tracing',
      svg: s9,
      lines: [
        'The next step came in twenty twenty-five. Not only which patterns light up, but which pattern switches on which.',
        { text: 'That gives a path from the question to the answer, like following the wires behind the wall. Such a path is called a circuit.', de: [['circuit', 'Schaltkreis']] },
        'An example. The question: what is the capital of the state in which Dallas lies?',
        'On the wall, the pattern for Texas lights up first, although nobody mentioned Texas. Then it switches on Austin.',
        'So the model did not just recall a finished answer. It took two steps inside, like a person would.',
      ],
    },
    {
      title: 'Surprise one: it plans',
      svg: s10,
      lines: [
        'The method also brought surprises. The first was about poems.',
        'People say a language model only predicts the next word. The researchers expected to see exactly that in a rhyme.',
        'They saw the opposite. Before the model wrote the second line, the pattern for the rhyme word, rabbit, was already lit.',
        'It had chosen the goal first, and then wrote a line that ends there. When the researchers switched rabbit off, it took another rhyme.',
        'So next word by next word is true for what comes out. Inside, the model plans ahead.',
      ],
    },
    {
      title: 'Surprise two: the story it tells',
      svg: s11,
      quiz: {
        q: 'Researchers turned the bridge pattern up by hand, and the model talked about the bridge all the time. What does this show?',
        options: [
          { text: 'The pattern really causes that behaviour', correct: true, why: 'Watching only shows that a pattern and a topic appear together. Turning the pattern and seeing the behaviour change shows that the pattern is a cause.' },
          { text: 'The model was trained mostly on bridge texts', why: 'The training data did not change at all. Only one pattern inside the finished model was turned up, and that alone changed the answers.' },
          { text: 'Every lamp in the model stands for a bridge', why: 'Only one pattern out of millions was turned. All the others, for code errors, flattery and everything else, were still there.' },
          { text: 'The model can be switched off through it', why: 'Nothing was switched off. The model kept answering, but its answers were pulled toward one idea. Steering changes behaviour, it is not an off switch.' },
        ],
        explain: 'Imagine a mixing desk in a recording studio, with hundreds of sliders. You suspect that slider forty-seven is the trumpet. How do you find out? You could watch the little light next to it and notice that it flickers whenever you hear a trumpet. That is a hint, but not a proof: maybe the light flickers for all loud instruments. The proof is to push the slider up yourself. If the trumpet suddenly drowns out everything else, you know: this slider does the trumpet. That is what the researchers did. They pushed one pattern far up, and the model brought the bridge into nearly every answer. So the pattern is not a label that somebody stuck on. It is a real handle on the behaviour. The training data stayed the same, the other patterns stayed in place, and the model was not switched off. One slider was moved, and the sound changed.',
      },
      lines: [
        'The second surprise was less pleasant. The researchers asked the model to add two numbers, and then to explain how it did it.',
        'It answered like a schoolbook: I added the ones, carried the one, then added the tens.',
        'The wall showed something else. Two paths ran side by side: a rough estimate of the size, and an exact last digit.',
        'The model was not lying. It simply has no view of its own wall, and told the story that people usually tell.',
        'Remember this one. What a model says about its own thinking is not a report. It is one more text.',
      ],
    },
    {
      title: 'Why it matters',
      svg: s12,
      lines: [
        'Why does this belong in a series about AI risk? Because tests from outside have a hole.',
        'A capable model may notice that it is being tested, and behave. Looking inside could show that: the pattern for this is a test is lit.',
        'Or the answer sounds friendly, while the pattern for deception shines. That would be a lie detector that reads the cause, not the face.',
        { text: 'The head of one AI company set a goal: by twenty twenty-seven, such tools should reliably find most problems in a model. He compared it to an MRI scan.', de: [['MRI scan', 'MRT (Kernspintomografie)']] },
        'Some labs already use these tools in safety checks before a release. But as an extra, not as the proof.',
      ],
    },
    {
      title: 'Limit one: only a part',
      svg: s13,
      lines: [
        'And that brings us to the limits. The first one the researchers state themselves.',
        'Their tools explain only a part of what happens on the wall. The rest stays dark, an unexplained remainder.',
        'Nobody can say what sits in the dark part. Perhaps nothing important. Perhaps exactly the thing you are looking for.',
        'So a clean result means little. We looked and found nothing is only as strong as the share you could see.',
        'A scan that shows half the body does not prove that you are healthy.',
      ],
    },
    {
      title: 'Limit two: the tool itself',
      svg: s14,
      lines: [
        'The second limit: the tool itself may fool us.',
        'Researchers tried the pattern finder on a network filled with random numbers, one that had learned nothing.',
        'It still delivered patterns that looked neat and could be named. So a neat name alone proves little.',
        'Turning patterns is shaky too. It works in one situation and fails in the next. And all of it is expensive, while the models keep growing.',
        'The honest status: this is a young science. It has a microscope. It does not have the scan yet.',
      ],
    },
    {
      title: 'A second window',
      svg: s15,
      lines: [
        'There is a second, simpler window. Many newer models write down notes before they answer. We met them as thinking models.',
        { text: 'Reading these notes is a kind of monitoring. It costs almost nothing, and it often shows what the model is up to.', de: [['monitoring', 'Überwachung (Mitlesen)']] },
        'But the notes are not always complete. In one study, models used a hint that was slipped to them, and often did not mention it.',
        'Later studies say: mostly readable, not perfectly. And nobody knows whether this stays so when training methods change.',
        'So today there are two windows. Both are useful. Neither is clear glass.',
      ],
    },
    {
      title: 'What you can do',
      svg: s16,
      quiz: {
        q: 'A company says: our tool looked inside the model and found nothing bad. What is the most important follow-up question?',
        options: [
          { text: 'How much of the model can the tool see?', correct: true, why: 'Today’s tools explain only a part of what happens inside. “Found nothing” is only as strong as the share that was visible.' },
          { text: 'How many lamps does the model have in total?', why: 'The size of the model says nothing about how well it was examined. What counts is the share of its inner workings that the tool can explain.' },
          { text: 'Which colour do the features have on screen?', why: 'Colours are only a way of drawing the results. They say nothing about whether something important was missed.' },
          { text: 'How long did the model take to answer?', why: 'Speed is a question of hardware. It tells you nothing about what was going on inside, or how much of it was examined.' },
        ],
        explain: 'Imagine you have lost your keys somewhere in a large, dark car park, and a friend comes back and says: I looked, they are not there. Before you believe that, you ask: where did you look? If the answer is, under the three street lamps, you know what the search is worth. The keys may still be anywhere in the dark. With today’s tools for looking inside AI models, it is the same. They light up a part of what the model does, and the researchers themselves say that a remainder stays unexplained. So when someone reports that nothing bad was found, the useful question is not how big the car park is, or how bright the lamps look, or how fast the friend walked. It is: how much of the ground was lit? A clean result from a search that covered a small part is weak. A clean result from a search that covered nearly everything would be strong. We are not there yet.',
      },
      lines: [
        'What can you do with this? Three things.',
        'One: when a company says, we looked inside and it is safe, ask the follow-up question. How much could you see?',
        'Two: do not take a chatbot’s explanation of its own reasoning as a fact. Check the result, not the story.',
        'Three: you can drop one old worry and one new comfort. Nobody understands these systems at all is no longer true. We understand them is not true yet.',
        'Holding both at once is not confusion. It is the accurate picture.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Inside a model, there are only numbers: a wall of lamps.',
        'A thought is not one lamp, but a pattern of many. Researchers call it a feature, and a second AI helps to find them.',
        'Watching shows what the model is busy with. Turning a pattern proves what it causes. Tracing shows the path.',
        'The tools see only a part, and can mislead. It is a microscope, not a scan.',
        'Tomorrow: small nuclear reactors. The promise, the costs, and the first real projects.',
      ],
    },
  ],
  takeaways: [
    'A language model is a black box not because it is closed, but because nobody knows what its billions of readable numbers mean.',
    'Single neurons (lamps) are used for many ideas at once. Ideas sit in patterns of many neurons, called features.',
    'A second AI, a sparse autoencoder, builds a catalogue of such patterns: 34 million for one model in a 2024 study.',
    'Three uses: watching (which patterns light up), turning (steering proves a pattern causes behaviour), tracing (the path from question to answer).',
    'Findings: the model plans a rhyme word in advance, and its own explanation of how it calculates does not match what happens inside.',
    'Limits: the tools explain only a part, can produce neat patterns from random networks, and are costly. A microscope, not yet a scan.',
  ],
  sources: [
    'Anthropic, “Scaling Monosemanticity” (2024): sparse autoencoders with up to 34 million features on Claude 3 Sonnet, features for deception, sycophancy, bias and dangerous content, and the Golden Gate Bridge steering demo (checked today via search summaries)',
    'Anthropic, “Tracing the thoughts of a large language model” (2025): attribution graphs, the rhyme planned in advance (“rabbit”), the explanation of a calculation that does not match the inner process, and the authors’ note that the method captures only a fraction of the computation (search summaries)',
    'Dario Amodei, “The Urgency of Interpretability” (April 2025): the goal to reliably detect most model problems by 2027, and the MRI comparison (search summaries of the essay and of press reports)',
    'Criticism: sparse autoencoders find nameable features in randomly initialised networks; feature steering is fragile; the method is immature and costly (search summaries of papers from 2025 and 2026)',
    'Notes of reasoning models: study from 2025 on hints that are used but not mentioned; later work on monitorability, “fairly, but not perfectly” (search summaries)',
    'From memory, not re-checked today: the Dallas, Texas, Austin example, the numbers 36 + 59, the exact wording of the poem, the single neuron that reacts to cats and car fronts, and the use of such tools in safety checks before a release',
    'The wall of lamps, the constellations and the bar of the “explained” share are invented illustrations.',
  ],
};
