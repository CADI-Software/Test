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
const flow3 = (y, a, b, c, col = 'a') => `${rbox(24, y, 88, a, col)}${rbox(142, y, 88, b, col)}${rbox(260, y, 116, c, col)}${arrow(116, y + 20, 136, y + 20, 'm', { size: 7 })}${arrow(234, y + 20, 254, y + 20, 'm', { size: 7 })}`;

const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a wiggly sound wave
const wave = (x0, y, w, amp, seed = 3, c = 'a') => {
  const r = mul(seed); const n = 96; let d = `M${x0} ${y}`;
  for (let i = 1; i <= n; i++) { const env = Math.abs(Math.sin(Math.PI * i / n * 3.5)); const a = amp * env * (0.35 + 0.65 * r()); d += `L${(x0 + i * w / n).toFixed(1)} ${(y + (i % 2 ? -a : a)).toFixed(1)}`; }
  return `<path d="${d}" class="fn s${c} s1"/>`;
};
// a schematic spectrogram: vowels = stripes, s = cloud on top, p = pause
const BANDS = { a: [2, 3, 6], e: [1, 7, 8], o: [1, 2, 4] };
const spec = (x0, y0, cw, ch, seq, seed = 5, c = 'b') => {
  const r = mul(seed); const lv = { 1: [], 2: [], 3: [] };
  seq.split('').forEach((t, i) => { for (let j = 0; j < 12; j++) {
    const a = r(); let v = 0;
    if (BANDS[t]) v = BANDS[t].includes(j) ? (a < 0.88 ? 3 : 2) : (a < 0.07 ? 1 : 0);
    else if (t === 's') v = j >= 9 ? (a < 0.7 ? 3 : 2) : j === 8 ? (a < 0.5 ? 1 : 0) : 0;
    else v = a < 0.03 ? 1 : 0;
    if (v) lv[v].push(`M${x0 + i * cw} ${y0 + (11 - j) * ch}h${cw}v${ch}h-${cw}z`);
  } });
  return `<rect x="${x0 - 2}" y="${y0 - 2}" width="${seq.length * cw + 4}" height="${12 * ch + 4}" rx="3" class="fk sm s1"/>` + [1, 2, 3].map(v => `<path d="${lv[v].join('')}" class="f${c}" opacity="${[0, 0.28, 0.6, 1][v]}"/>`).join('');
};
const SEQ = 'aaaaasspooooopssseeeeeppaaaassooooopee';
const bigSpec = spec(60, 50, 8, 9, SEQ);
const specAxes = `<text x="52" y="62" class="end ts fm">high</text><text x="52" y="156" class="end ts fm">low</text><text x="212" y="182" class="mid ts fm">time →</text>`;
const staff = (x0, y0, w, notes) => [0, 1, 2, 3, 4].map(i => `<line x1="${x0}" y1="${y0 + i * 10}" x2="${x0 + w}" y2="${y0 + i * 10}" class="sm s1"/>`).join('') + notes.map(([dx, st]) => { const cy = y0 + 40 - st * 5; return `<line x1="${x0 + dx + 6}" y1="${cy}" x2="${x0 + dx + 6}" y2="${cy - 26}" class="si s1"/><ellipse cx="${x0 + dx}" cy="${cy}" rx="6.5" ry="4.8" class="fi"/>`; }).join('');
const NOTES = [[24, 2], [60, 4], [96, 6], [132, 5], [168, 3], [204, 7], [240, 4], [276, 2]];

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a voice without a speaker</text>
<g ${L(0, 'up', { d: 1 })}>${wave(40, 74, 320, 22)}<text x="200" y="118" class="mid ts fa">the voice you are hearing</text></g>
${who(134, 'read aloud by a person?', 'no', 'c', 0, { d: 4 })}
${who(180, 'made by', 'a program · sentence by sentence', 'a', 1)}
<g ${L(2, 'up')}>${card(24, 234, 66, 'a', 'a', 'listening', 'speech → text')}${card(206, 234, 66, 'b', 'b', 'speaking', 'text → speech')}</g>
<text x="200" y="326" class="mid ts fm" ${L(3, 'up')}>a computer only knows numbers</text>
<text x="200" y="354" class="mid tm tb fb" ${L(4, 'up')}>one idea: sound becomes a picture</text>`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what sound is</text>
<text x="200" y="54" class="mid ts" ${L(0, 'up', { d: 2 })}>the air trembles · pressure up and down</text>
<g ${L(1, 'up')}>${wave(40, 104, 320, 28, 9)}<text x="200" y="152" class="mid ts tb fa">the sound wave</text></g>
<g ${L(2, 'up')}>
  <text x="200" y="206" class="mid tx tb fb">16,000</text>
  <text x="200" y="230" class="mid ts fm">numbers for every second (a common setting)</text>
</g>
${who(250, 'the same word, spoken twice', 'two different lines', 'c', 3)}
<text x="200" y="326" class="mid ts tb" ${L(4, 'up')}>a bad starting point · we need a better way</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>an old solution: sheet music</text>
<g ${L(0, 'up', { d: 2 })}>${staff(50, 70, 300, NOTES)}</g>
${who(140, 'a composer writes', 'which notes sound, and when', 'b', 1)}
<g ${L(2, 'up')}>
  ${arrow(60, 206, 180, 206, 'a', { size: 7 })}<text x="120" y="228" class="mid ts fa">time</text>
  ${arrow(260, 232, 260, 196, 'a', { size: 7 })}<text x="272" y="210" class="ts fa">high notes</text><text x="272" y="230" class="ts fm">low notes</text>
</g>
<text x="200" y="278" class="mid ts" ${L(3, 'up')}>you see the melody at a glance</text>
<text x="200" y="322" class="mid tm tb fb" ${L(4, 'up')}>a machine does the same with speech</text>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the machine’s sheet music</text>
<g ${L(1, 'up')}>${bigSpec}</g>
<g ${L(2, 'up')}>${specAxes}</g>
${who(196, 'each tiny slice of time', 'which pitches, how strong', 'a', 1, { d: 4 })}
${who(242, 'bright', 'a strong pitch', 'b', 2, { d: 5 })}
<text x="200" y="316" class="mid tm tb fa" ${L(3, 'up')}>a spectrogram</text>
<text x="200" y="346" class="mid ts" ${L(4, 'up')}>not written by a composer · calculated from the air</text>`;

// ---------- 5 ----------
const num = (x, n, c) => `<circle cx="${x}" cy="176" r="10" class="f${c}"/><text x="${x}" y="181" class="mid ts tb fk">${n}</text>`;
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>speech has shapes</text>
<g ${L(0, 'up', { d: 1 })}>${bigSpec}<text x="52" y="62" class="end ts fm">high</text><text x="52" y="156" class="end ts fm">low</text></g>
<g ${L(1, 'up')}>${num(80, 1, 'a')}</g>${who(196, '1 · a vowel (A, O)', 'bright stripes', 'a', 1)}
<g ${L(2, 'up')}>${num(184, 2, 'b')}</g>${who(240, '2 · a hiss (S)', 'a cloud at the top', 'b', 2)}
<g ${L(3, 'up')}>${num(244, 3, 'i')}</g>${who(284, '3 · a pause', 'dark', 'm', 3)}
<text x="200" y="354" class="mid ts tb fb" ${L(4, 'up')}>hearing has become: reading a picture</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>listening: reading the picture</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${spec(26, 48, 5, 5, 'aaasspoooopsseeee', 8)}
  ${arrow(118, 78, 140, 78, 'm', { size: 7 })}${rbox(146, 58, 100, 'the network', 'a')}
  ${arrow(252, 78, 274, 78, 'm', { size: 7 })}${rbox(280, 58, 96, 'text', 'b')}
</g>
${chips([['good', 40, 64], ['morning', 112, 88], ['every', 208, 68], ['one', 284, 60]], 130, 1, 'fb', 0.8, 1)}
${who(184, 'a chat model looks at', 'the text so far', 'm', 2)}
${who(230, 'this model also looks at', 'the picture of the sound', 'a', 2, { d: 3 })}
<text x="200" y="300" class="mid ts" ${L(3, 'up')}>“what I see + what I wrote → what comes next?”</text>
<text x="200" y="340" class="mid tm tb fb" ${L(4, 'up')}>it reads the notes · and writes the lyrics</text>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>how it learned</text>
<g ${L(1, 'up')}>
  <text x="200" y="76" class="mid tx tb fb">680,000 hours</text>
  <text x="200" y="100" class="mid ts fm">of recordings with matching text · one model</text>
</g>
${who(118, 'listening day and night', '77 years', 'b', 2)}
<g ${L(3, 'up')}>
  ${spec(52, 180, 5, 4, 'aaasspooooeee', 4)}
  <text x="140" y="210" class="mid tm tb fm">+</text>
  ${rbox(164, 184, 184, '“… its matching text”', 'b')}
  <text x="200" y="252" class="mid ts">only pairs: this picture belongs to this text</text>
</g>
<text x="200" y="300" class="mid ts tb" ${L(4, 'up')}>nobody explained grammar or vowels</text>
<text x="200" y="326" class="mid ts fm" ${L(4, 'up', { d: 3 })}>almost 100 languages</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>it does not just hear · it guesses</text>
<g ${L(1, 'up')}>
  ${rbox(24, 46, 160, '“recognise speech”', 'a')}${rbox(216, 46, 160, '“wreck a nice beach”', 'c')}
  <text x="200" y="72" class="mid tm tb fm">≈</text>
  <text x="200" y="110" class="mid ts fm">almost the same sound</text>
</g>
${who(128, 'the sound alone', 'cannot decide', 'c', 2)}
${who(174, 'the model chooses', 'what fits the context', 'd', 2, { d: 3 })}
<text x="200" y="248" class="mid ts" ${L(3, 'up')}>like you in a loud bar: the brain fills the gaps</text>
<g ${L(4, 'up')}>
  <text x="200" y="294" class="mid tm tb fd">a strength: robust against noise</text>
  <text x="200" y="322" class="mid tm tb fc">and a danger</text>
</g>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the danger: inventing</text>
${who(40, 'filling the gaps', 'with things nobody said', 'c', 0, { d: 2 })}
${who(86, 'a tool used in hospitals', 'made up a medication', 'c', 1)}
${who(132, 'one study', '187 inventions · 13,000 clips', 'm', 2)}
${who(178, 'a US study', 'Black speakers: ≈ 2 × errors', 'c', 3)}
<text x="200" y="250" class="mid ts fm" ${L(4, 'up')}>accents and dialects: rarer in the training data</text>
${box(268, 'where it matters: read the transcript', 4, { d: 3 }, 'ts tb fb', 'sb')}`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>speaking: the same path, backwards</text>
<g ${L(0, 'up', { d: 2 })}>${flow3(44, 'text', 'notes', 'sound wave', 'b')}</g>
${who(104, 'part 1: the composer', 'text → spectrogram', 'a', 1)}
<g ${L(1, 'up', { d: 3.5 })}>${spec(124, 152, 4, 3, SEQ, 6)}</g>
${who(200, 'part 2: the musician', 'spectrogram → sound', 'b', 2)}
<g ${L(2, 'up', { d: 3.5 })}>${wave(60, 262, 280, 14, 12, 'b')}<text x="200" y="296" class="mid ts tb fb">the vocoder</text></g>
<text x="200" y="322" class="mid ts fm" ${L(3, 'up')}>16,000 numbers or more · for every second</text>
<text x="200" y="352" class="mid ts tb" ${L(4, 'up')}>this voice: text in · notes written · notes played</text>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why it sounds human now</text>
<g ${L(1, 'up')}>${card(24, 44, 88, 'c', 'c', 'before', 'recorded snippets', 'glued together')}</g>
<g ${L(2, 'up')}>${card(206, 44, 88, 'd', 'd', 'today', 'learned from hours', 'of real speech')}</g>
${chips([['pauses', 24, 80], ['stress', 112, 76], ['the rise in a question', 196, 180]], 150, 2, 'fd', 3.5, 1.5)}
<g ${L(3, 'up')}>
  <text x="200" y="228" class="mid tm tb fa">prosody</text>
  <text x="200" y="252" class="mid ts">the melody of speech · meant, not just read</text>
</g>
<text x="200" y="306" class="mid ts fm" ${L(4, 'up')}>still not perfect: listen for odd stresses</text>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>whose voice?</text>
<g ${L(1, 'up')}>
  ${staff(40, 52, 150, [[20, 2], [50, 5], [80, 4], [110, 6], [138, 3]])}
  ${rbox(230, 42, 130, 'a violin', 'a', 32)}${rbox(230, 82, 130, 'a flute', 'b', 32)}
  <text x="200" y="138" class="mid ts">same notes · a different colour of sound</text>
</g>
${who(156, 'a voice', 'is such an instrument', 'a', 2)}
${who(202, 'its colour', 'a short list of numbers', 'b', 2, { d: 3 })}
<text x="200" y="268" class="mid ts tb fc" ${L(3, 'up')}>a short sample → any text in that voice</text>
<g ${L(4, 'up')}>
  <text x="200" y="316" class="mid tx tb fb">3 seconds</text>
  <text x="200" y="340" class="mid ts fm">enough for a rough copy (a lab test)</text>
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the fake call</text>
${box(40, '“I need money, right now.”', 0, { d: 2 }, 'ts tb fc', 'sc')}
${who(98, 'survey · 7 countries', '1 in 4 touched by it', 'c', 1)}
${who(144, 'USA, 2025', '≈ $893 million · AI scams', 'c', 2)}
${chips([['a family code word', 24, 164], ['hang up · call back', 196, 180]], 204, 3, 'fd', 0.8, 3)}
<text x="200" y="298" class="mid tm tb fb" ${L(4, 'up')}>a voice is no longer proof</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a machine you can talk to</text>
<g ${L(1, 'up')}>${flow3(44, 'listen', 'think', 'speak')}
  <text x="68" y="104" class="mid ts fm">→ text</text><text x="186" y="104" class="mid ts fm">chat model</text><text x="318" y="104" class="mid ts fm">→ voice</text>
</g>
<g ${L(2, 'up')}>${bar(140, 'the chain', 200, 'c', '≈ 1 s')}</g>
<g ${L(3, 'up')}>${bar(170, 'people', 40, 'd', '≈ 0.2 s')}</g>
<text x="200" y="214" class="mid ts fm" ${L(3, 'up', { d: 3 })}>the gap before an answer · a sketch</text>
${who(240, 'while it speaks', 'it does not hear you', 'c', 4)}
<text x="200" y="316" class="mid ts tb" ${L(4, 'up', { d: 3 })}>slow · and you cannot interrupt</text>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the new way: no text in the middle</text>
${box(40, 'one model: sound in · sound out', 0, { d: 2 }, 'ts tb fa', 'sa')}
${chips([['faster', 24, 76], ['can be interrupted', 108, 150], ['hears the tone', 266, 110]], 96, 1, 'fd', 0.5, 1.6)}
<g ${L(2, 'up')}>
  <text x="200" y="164" class="mid ts fm">tasks completed · with noise and accents</text>
  ${bar(178, 'direct', 64, 'c', '26–38 %')}
</g>
<g ${L(3, 'up')}>${bar(206, 'the chain', 170, 'd', '85 %')}
  <text x="200" y="252" class="mid ts">most products still use the chain · or mix both</text>
</g>
<text x="200" y="306" class="mid ts tb fb" ${L(4, 'up')}>the direction: talk like people</text>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what it means for you</text>
${q(40, '1', 'use it: dictation · subtitles · translation', 1)}
${q(94, '2', 'check names, numbers, doses', 2)}
${q(148, '3', 'never trust a voice alone', 3)}
${who(216, 'EU · since 2026', 'AI audio must be marked', 'a', 4)}
<text x="200" y="290" class="mid ts fm" ${L(4, 'up', { d: 4 })}>not every tool obeys</text>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'sound → a picture: pitches over time', 0)}
${box(84, 'listening: read it · speaking: write and play it', 1)}
${box(134, 'it guesses from context · and can invent', 2)}
${box(184, 'a voice can be copied · it proves nothing', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Inventions that shape the future</text>
  <text x="200" y="306" class="mid tm tb">lab-grown meat</text>
</g>`;

export default {
  id: '2027-01-01-ki-14',
  date: '2027-01-01',
  area: 'ki',
  series: 'Understanding AI',
  episode: 8,
  title: 'Talking machines: how an AI understands and produces speech',
  hook: 'The voice you are hearing does not belong to anyone in a studio. A program made it. One idea explains how machines listen and speak: sound becomes a picture, a kind of sheet music. Listening means reading it. Speaking means writing it and playing it.',
  level: 1,
  poster: 3,
  voice: 'male',
  scenes: [
    {
      title: 'A voice without a speaker',
      svg: s1,
      lines: [
        'The voice you are hearing right now does not belong to anyone in a studio. Nobody read this text aloud.',
        'A program produced it, sentence by sentence, on an ordinary computer. And it is far from the best of its kind.',
        'Machines have learned both directions. They turn speech into text, and text into speech.',
        'How does a computer, which only knows numbers, deal with something as fleeting as a voice?',
        'One idea explains both directions, and that is today’s topic: sound becomes a picture.',
      ],
    },
    {
      title: 'What sound is',
      svg: s2,
      lines: [
        'First: what is sound? When someone speaks, the air trembles. Its pressure goes up and down, very fast.',
        { text: 'A microphone measures this trembling and writes it down as numbers. The result is a long wiggly line, the sound wave.', de: [['sound wave', 'Schallwelle']] },
        'Long is the right word. A common setting for speech is sixteen thousand numbers for every single second.',
        'And here is the problem. In this wiggle, you cannot see a word. The same word, spoken twice, gives two different lines.',
        'So the raw wave is a bad starting point. We need a better way to write sound down.',
      ],
    },
    {
      title: 'Sheet music',
      svg: s3,
      lines: [
        'Humans solved this problem centuries ago, for music. The solution is sheet music.',
        'A composer does not draw trembling air. She writes down which notes sound, and when.',
        'Time runs from left to right. High notes are at the top, low notes at the bottom.',
        'That is a much better description. You can see the melody at a glance, and two musicians will play it in nearly the same way.',
        'Keep this picture. A machine does something very similar with speech.',
      ],
    },
    {
      title: 'The spectrogram',
      svg: s4,
      lines: [
        'The computer cuts the sound into tiny slices, each a few hundredths of a second long.',
        { text: 'For each slice, it works out which pitches are in it, and how strong each one is. A voice is never one pitch, but a mix of many.', de: [['pitch', 'Tonhöhe (Frequenz)']] },
        'Then it puts the slices side by side. Time runs from left to right. Low pitches are at the bottom, high ones at the top. Bright means strong.',
        { text: 'The result is a picture of the sound. It is called a spectrogram.', de: [['spectrogram', 'Spektrogramm']] },
        'It is the machine’s own sheet music. Not written by a composer, but calculated from the air.',
      ],
    },
    {
      title: 'Speech has shapes',
      svg: s5,
      lines: [
        'And in this picture, speech suddenly has shapes.',
        'A vowel, like A or O, shows up as a few bright horizontal stripes. Where the stripes lie tells you which vowel it is.',
        'A hissing sound like S is a cloud at the very top. No stripes, only noise in the high pitches.',
        'And a pause is simply dark. Trained people can even read words from such a picture, slowly.',
        'This is the decisive step. Hearing has turned into something else: reading a picture.',
      ],
    },
    {
      title: 'Listening',
      svg: s6,
      lines: [
        { text: 'Now listening is easy to explain. A neural network looks at the picture and writes down the text. This is called speech recognition.', de: [['speech recognition', 'Spracherkennung']] },
        'It writes one small piece of text after the other. You know this from the chat models in earlier episodes.',
        'The difference: a chat model only looks at the text so far. This model also looks at the picture of the sound.',
        'So at every step, it asks: given what I see in the picture, and what I have written so far, what comes next?',
        'In our image: it reads sheet music, and writes down the lyrics.',
      ],
    },
    {
      title: 'How it learned',
      svg: s7,
      quiz: {
        q: 'Think of the sheet music. What does the machine’s version, the spectrogram, show?',
        options: [
          { text: 'Which pitches sound at which moment', correct: true, why: 'Time runs from left to right, low pitches are at the bottom, high ones at the top, and bright means strong. It is sheet music calculated from the sound.' },
          { text: 'The spoken words, already written out as text', why: 'The text comes later. The spectrogram is still only a picture of the sound; a network has to read the words from it.' },
          { text: 'How far the speaker is from the microphone', why: 'Distance is not what the picture is about. It shows which pitches are present over time, whoever speaks and from wherever.' },
          { text: 'Only how loud the recording is, second by second', why: 'Loudness alone would not be enough to tell an A from an O. The picture shows the strength of every single pitch, not one value per moment.' },
        ],
        explain: 'Imagine a piano with a small lamp above every key. Someone plays, and every lamp glows as long as its key sounds, brighter when the key is hit harder. Now you film the row of lamps and lay the frames side by side, from left to right. You get a picture: along the bottom runs the time, from bottom to top run the keys from low to high, and bright spots show which keys sounded when. This is exactly what a spectrogram is, only for a voice instead of a piano. The computer cuts the sound into tiny slices, works out for each slice which pitches are in it and how strong they are, and puts the slices next to each other. In this picture, a vowel appears as a few bright stripes, an S as a cloud at the top, a pause as darkness. It does not contain the words as text yet; a network still has to read them. It is also more than a loudness curve, because one number per moment could never separate an A from an O. And it has nothing to do with the distance to the microphone.',
      },
      lines: [
        'How did it learn that? By examples. A very large number of examples.',
        { text: 'One well-known model was trained on six hundred and eighty thousand hours of recordings from the internet, each with its matching text.', de: [['training data', 'Trainingsdaten']] },
        'If you listened to that without a break, day and night, you would need seventy-seven years.',
        'Nobody explained grammar to it, or what a vowel is. It only saw pairs: this picture belongs to this text.',
        'From that, it worked out by itself which shapes stand for which sounds, in almost a hundred languages.',
      ],
    },
    {
      title: 'It guesses',
      svg: s8,
      lines: [
        'One thing is important to understand. The model does not simply hear. It guesses.',
        'In English, there is a famous example. “Recognise speech” and “wreck a nice beach” sound almost the same.',
        'The sound alone cannot decide. So the model chooses what makes sense in the context. In a talk about computers, it is not the beach.',
        'You do the same in a loud bar. You catch half the sounds, and your brain fills in the rest.',
        'That is a great strength. It makes the model robust against noise. But it is also where the danger lies.',
      ],
    },
    {
      title: 'The danger',
      svg: s9,
      lines: [
        { text: 'Because a model that fills gaps can fill them with things nobody said. This is called a hallucination.', de: [['hallucination', 'Halluzination (erfundener Inhalt)']] },
        'It happens above all in silence and noise. Researchers found whole invented sentences. A tool used in hospitals even made up a medication.',
        'It is not frequent. One study found a hundred and eighty-seven inventions in thirteen thousand recordings. But they read as fluently as the rest.',
        'And the systems are not equally good for everyone. In an American study, five commercial products made almost twice as many errors with Black speakers as with white speakers.',
        'Accents and dialects were rarer in the training data. So wherever it matters, read the transcript through.',
      ],
    },
    {
      title: 'Speaking',
      svg: s10,
      lines: [
        { text: 'Now the other direction: speaking. It is the same path, run backwards. The name is speech synthesis.', de: [['speech synthesis', 'Sprachsynthese']] },
        'Part one is a composer. A network reads the text and writes the sheet music for it: a spectrogram, slice by slice.',
        { text: 'Part two is a musician. A second network turns the picture into a real sound wave. Engineers call it a vocoder.', de: [['vocoder', 'Vocoder (Klangerzeuger)']] },
        'The musician has to invent sixteen thousand numbers or more for every second, so that it sounds like a throat and not like a machine.',
        'The voice you hear now was made in exactly this way. Text in, notes written, notes played.',
      ],
    },
    {
      title: 'Why it sounds human',
      svg: s11,
      quiz: {
        q: 'Why can a speech recogniser write down a sentence that nobody said?',
        options: [
          { text: 'It fills unclear sound with what would fit', correct: true, why: 'The model always guesses from sound and context together. With silence or noise, the sound gives little, and a fluent guess can be pure invention.' },
          { text: 'It mixes in sentences from other recordings that it has stored', why: 'It does not keep a store of recordings to mix in. The invented sentence is newly made, in the same way as every other sentence it writes.' },
          { text: 'The microphone adds words by mistake', why: 'A microphone can add noise, but never words. The words come from the model that interprets the noise.' },
          { text: 'It is programmed to finish sentences politely', why: 'Nobody programmed such a rule. Filling gaps is a side effect of how it learned: always write the text that fits best.' },
        ],
        explain: 'Imagine you are in a loud bar, and a friend tells you about the weekend. You catch only half of the sounds. Still, you understand, because your brain fills the gaps with what would make sense. Most of the time, this works very well. But sometimes you “hear” something your friend never said, and you are quite sure of it. A speech recogniser works in the same way. It looks at the picture of the sound and, at every step, writes the piece of text that fits best with the sound and with what it has written so far. That is why “recognise speech” does not turn into “wreck a nice beach”. But when the recording is silent or full of noise, the picture gives almost no hint. Then the context decides alone, and the model writes a fluent sentence that was never spoken. It does not take this sentence from a store of other recordings, and the microphone cannot add words. Nobody programmed it to be polite, either. Inventing is the other side of guessing well. So a transcript needs a human reader wherever names, numbers or medical details matter.',
      },
      lines: [
        'Why do these voices sound so human today? Ten years ago, they sounded like robots.',
        'The old method glued together small recorded snippets. Every joint could be heard, and the melody was flat.',
        'Today, the composer part has learned from many hours of real speech. Where people pause. Which word they stress. How the voice rises in a question.',
        { text: 'This melody of speech is called prosody. It is what makes a sentence sound meant, and not just read.', de: [['prosody', 'Sprachmelodie (Prosodie)']] },
        'It is still not perfect. Listen closely, and you will notice that I stress some words in odd places.',
      ],
    },
    {
      title: 'Whose voice',
      svg: s12,
      lines: [
        'And whose voice is it? Here, the picture of the music helps once more.',
        'The same notes can be played on a violin or on a flute. The melody is the same. The colour of the sound is different.',
        'A voice is such an instrument. Modern systems describe its colour with a short list of numbers.',
        { text: 'And they can work out these numbers from a short sample. Then they play any text on that instrument. This is voice cloning.', de: [['voice cloning', 'Stimmklon']] },
        'How short? In a test by a security company, three seconds of audio were enough for a rough copy.',
      ],
    },
    {
      title: 'The fake call',
      svg: s13,
      lines: [
        'You can guess what follows. A call comes in. The voice of your daughter, crying: I need money, right now.',
        'In a survey of seven thousand adults in seven countries, one in four said they had met such a fake voice, or knew someone who had.',
        'In the United States, people reported losses of nearly nine hundred million dollars to scams involving AI in twenty twenty-five.',
        'The protection is simple, and you know it from an earlier episode: a family code word. And hang up, then call back on the number you know.',
        'The deeper lesson: a voice is no longer proof of who is speaking.',
      ],
    },
    {
      title: 'A conversation',
      svg: s14,
      lines: [
        'Now put both directions together, and you get a machine you can talk to.',
        'The classic design is a chain of three. One model listens and writes text. A chat model thinks and answers in text. A third model speaks.',
        'It works, but every step takes time. In one measurement, such a chain needed about a second before it began to answer.',
        'People are much faster. In a normal conversation, the gap between two speakers is only about a fifth of a second.',
        'So the chain feels slow. And you cannot interrupt it. It does not hear you while it speaks.',
      ],
    },
    {
      title: 'Without text',
      svg: s15,
      quiz: {
        q: 'How does a machine speak a completely new sentence in the voice of a particular person?',
        options: [
          { text: 'It writes new notes and plays them in that voice colour', correct: true, why: 'A composer part writes the spectrogram for the new text. The sound is then made in the colour of that voice, which was worked out from a short sample.' },
          { text: 'It cuts the words out of old recordings of that person and glues them together', why: 'That was roughly the old method, and it sounded like a robot. Today, nothing is cut out; the sound is newly made.' },
          { text: 'It plays back a stored recording of that sentence', why: 'The sentence is new, so no recording of it exists. The machine can say things the person never said.' },
          { text: 'The person has to read the sentence aloud once', why: 'No. A short sample of any speech is enough. That is exactly what makes fake calls possible.' },
        ],
        explain: 'Think of a melody on a sheet of paper. Give the sheet to a violinist, and you hear a violin. Give the same sheet to a flute player, and you hear a flute. The notes are the same; the colour of the sound comes from the instrument. A speaking machine has these two parts as well. The composer part reads the text and writes the notes: a spectrogram that says which pitches should sound at which moment. Then the sound is produced in the colour of one particular voice. Modern systems can describe this colour with a short list of numbers, and they can work out these numbers from a sample of a few seconds. After that, the machine can “play” any text on this instrument, including sentences the person never said. So it does not glue together old recordings; that was the old method with its robot sound. It does not play back a stored sentence, because the sentence is new. And the person does not have to read anything aloud. This is useful, for example for people who have lost their voice. And it is the reason why a familiar voice on the phone proves nothing any more.',
      },
      lines: [
        'The newest systems try to remove the text in the middle. One single model takes in sound and gives out sound.',
        'It answers faster. You can interrupt it. And it hears what text loses: whether you sound tired, angry or amused.',
        'But it is not yet reliable. In a test by a software company in twenty twenty-six, with background noise and accents, such direct systems completed only about a third of the tasks.',
        'The old chain completed eighty-five percent. So most products still use the chain, or mix both.',
        'Expect this to change. The direction is clear: machines that talk like people, including the pauses and the laughing.',
      ],
    },
    {
      title: 'For you',
      svg: s16,
      lines: [
        'What does this mean for you? Three things.',
        'One: use it. Dictation, subtitles, live translation. For people who cannot see or hear well, it is a real gain in freedom.',
        'Two: check where it counts. Names, numbers, doses. A transcript can contain a sentence that was never said.',
        'Three: do not trust a voice alone. Not on the phone, and not in a voice message.',
        'In the European Union, artificial audio has had to be marked since August twenty twenty-six. But do not count on every tool obeying.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. A computer turns sound into a picture: which pitches sound at which moment.',
        'Listening means reading this picture into text. Speaking means writing the picture and playing it.',
        'The machine guesses from context. That makes it robust, and it lets it invent.',
        'A voice is an instrument that can be copied from seconds of sound. So a voice proves nothing any more.',
        'Tomorrow, in Inventions that shape the future: lab-grown meat. Where it really stands.',
      ],
    },
  ],
  takeaways: [
    'A computer turns sound into a picture, the spectrogram: time from left to right, pitch from bottom to top, brightness for strength. It is a kind of sheet music calculated from the air.',
    'Speech recognition means reading this picture into text, piece by piece, like a chat model that also looks at the sound.',
    'The model guesses from sound and context together. That makes it robust against noise, and it is why it can write sentences nobody said.',
    'Speaking is the same path backwards: one part writes the spectrogram for a text (the composer), a second part turns it into sound (the vocoder, the musician).',
    'A voice is like an instrument: its colour can be worked out from a few seconds of sound, and then any text can be spoken in it. A voice on the phone is no proof.',
    'Voice assistants are mostly still a chain of listening, thinking and speaking. Direct sound-to-sound models are faster, but not yet as reliable.',
  ],
  sources: [
    'OpenAI on the speech recognition model Whisper, and Wikipedia: audio in 30-second pieces at 16,000 values per second, turned into a spectrogram, read by a network that writes the text; 680,000 hours of training audio with text, 96 languages besides English (checked today via search summaries)',
    'Research papers on voice cloning: a speaker encoder turns a few seconds of speech into a list of numbers, a synthesizer writes a spectrogram for the text, a vocoder turns it into a sound wave (search summaries)',
    'Associated Press investigation and studies on invented text in Whisper transcripts: 187 cases in over 13,000 recordings in one study, an invented medication in a medical tool; Stanford study of five commercial systems with almost twice the error rate for Black speakers (search summaries; these sources are from 2020 to 2025)',
    'Voice scams: McAfee survey of 7,054 adults in seven countries and its lab test with three seconds of audio; FBI report with about 893 million dollars of losses in complaints linked to AI in 2025 (search summaries of secondary reports)',
    'Voice assistants: a research paper measuring about 1.1 seconds of delay for a chain of three models; a vendor benchmark from March 2026 in which direct speech-to-speech agents completed 26 to 38 % of tasks under noise and accents against 85 % for a text-based agent (search summaries; the benchmark comes from a company, not from independent research)',
    'EU AI Act, Article 50: artificial audio, images, video and text must be marked in a machine-readable way; applies since 2 August 2026, with a transition until 2 December 2026 for systems already on the market (search summaries of law-firm commentary, not the legal text itself)',
    'From memory, not re-checked today: how sound and microphones work, the length of the time slices, the shapes of vowels and hissing sounds in a spectrogram, the “wreck a nice beach” example, the old snippet method, and the gap of about 0.2 seconds in human conversation',
    'The sheet music, the composer and the musician, the piano with lamps, the violin and the flute and the loud bar are illustrations. The spectrograms on screen are drawn schematically, not measured. The voice of this episode is a free, locally run speech program.',
  ],
};
