import { L, arrow, rng } from '../../tools/kit.mjs';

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
const stat = (y, t, s, c, l, o = {}) => `<g ${L(l, 'up', o)}><text x="24" y="${y}" class="ts">${t}</text><rect x="226" y="${y - 18}" width="150" height="28" rx="9" class="fp s${c}"/><text x="301" y="${y}" class="mid ts tb f${c}">${s}</text></g>`;
const lim = (n, t) => `<circle cx="46" cy="46" r="20" class="fn sc s3"/><text x="46" y="54" class="mid tl tb fc">${n}</text><text x="78" y="42" class="ts fm">limit ${n}</text><text x="78" y="62" class="tm tb fc">${t}</text>`;
const brain = (cx, cy, s = 1, cls = 'fp sm s3') => `<path d="M${cx - 60 * s} ${cy} C${cx - 64 * s} ${cy - 40 * s} ${cx - 20 * s} ${cy - 56 * s} ${cx + 10 * s} ${cy - 50 * s} C${cx + 50 * s} ${cy - 48 * s} ${cx + 66 * s} ${cy - 20 * s} ${cx + 60 * s} ${cy + 6 * s} C${cx + 56 * s} ${cy + 30 * s} ${cx + 20 * s} ${cy + 36 * s} ${cx - 10 * s} ${cy + 32 * s} C${cx - 40 * s} ${cy + 34 * s} ${cx - 58 * s} ${cy + 22 * s} ${cx - 60 * s} ${cy} Z" class="${cls}"/>`;
const r = rng(7);
const crowd = Array.from({ length: 110 }, () => [30 + r() * 340, 70 + r() * 150]);

// ---------- 1: A cursor moved by thought ----------
const s1 = `
<g ${L(0, 'up')}>
  <rect x="90" y="44" width="220" height="130" rx="12" class="fp si"/>
  ${Array.from({ length: 16 }, (_, i) => `<rect x="${140 + (i % 4) * 30}" y="${58 + Math.floor(i / 4) * 26}" width="30" height="26" class="${(i + Math.floor(i / 4)) % 2 ? 'fm' : 'fk'}" style="opacity:.5"/>`).join('')}
  <path d="M236 122 l0 22 l6 -6 l5 11 l4 -2 l-5 -11 l8 0 z" class="fb"/>
  <text x="200" y="198" class="mid ts fm">a paralysed man plays chess, by thinking</text>
</g>
${chips([['“telepathy”', 60, 120], ['“merging with AI”', 196, 150]], 216, 1, 'fc')}
<text x="200" y="286" class="mid ts" ${L(2, 'up')}>both are true: it is real, and the headlines are not</text>
${box(308, 'today: what implants can do, and three limits', 3)}`;

// ---------- 2: Not new ----------
const s2 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>electrodes in the nervous system are not new</text>
<g ${L(1, 'up')}>
  <rect x="24" y="50" width="352" height="60" rx="14" class="fp"/>
  <text x="40" y="76" class="ts tb">hearing implants</text><text x="40" y="98" class="ts fm">in the inner ear</text>
  <text x="360" y="88" class="end tm tb fd">1 million+ people</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="120" width="352" height="60" rx="14" class="fp"/>
  <text x="40" y="146" class="ts tb">a pacemaker for the brain</text><text x="40" y="168" class="ts fm">against the tremor of Parkinson’s</text>
  <text x="360" y="158" class="end ts tb fd">100,000s</text>
</g>
<g ${L(3, 'up')}>
  ${arrow(60, 222, 150, 222, 'a')}<text x="105" y="210" class="mid ts fa tb">writing</text><text x="105" y="246" class="mid ts fm">into the body</text>
  ${arrow(340, 222, 250, 222, 'b')}<text x="295" y="210" class="mid ts fb tb">reading</text><text x="295" y="246" class="mid ts fm">out of the brain</text>
</g>
<text x="200" y="290" class="mid ts" ${L(4, 'up')}>first person to move a cursor by thought: 2004</text>
<text x="200" y="320" class="mid ts fm" ${L(4, 'up', { d: 3.5 })}>new today: more electrodes, no cable, better software</text>`;

// ---------- 3: What is being read ----------
const s3 = `
<g ${L(0, 'up')}>
  ${[60, 96, 104, 132, 170, 178, 186, 220, 260, 268, 300, 330].map((x) => `<path d="M${x} 96 V58" class="fn sb s3"/>`).join('')}
  <path d="M30 96 H370" class="fn sm"/>
  <text x="200" y="124" class="mid ts fm">a nerve cell fires: tiny electrical pulses</text>
</g>
<g ${L(1, 'up')}>
  ${brain(110, 210, 0.9)}
  <rect x="96" y="160" width="26" height="60" rx="8" class="fb" style="opacity:.6"/>
  <text x="110" y="270" class="mid ts fb tb">the movement area</text>
</g>
<g ${L(2, 'up')}>
  <text x="290" y="180" class="mid ts">“hand to the right”</text>
  <text x="290" y="204" class="mid ts fm">certain cells fire more</text>
</g>
<g ${L(3, 'up')}>
  <path d="M250 232 H330" class="fn sc s3"/><path d="M282 222 L298 242 M298 222 L282 242" class="fn sc s3"/>
  <text x="290" y="266" class="mid ts fc">the cable is cut lower down</text>
</g>
${box(296, 'the intention is still there, complete', 4, {}, 'ts tb fd', 'sd')}`;

// ---------- 4: Listening to a stadium ----------
const mics = [[90, 120], [200, 92], [310, 130], [150, 180], [260, 186]];
const s4 = `
<g ${L(0, 'up')}>
  ${crowd.map(([x, y]) => `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2.4" class="fm" style="opacity:.6"/>`).join('')}
  <text x="200" y="46" class="mid ts fm">86 billion nerve cells</text>
</g>
<g ${L(1, 'up')}>
  ${mics.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" class="fn sb"/><circle cx="${x}" cy="${y}" r="5" class="fb"/>`).join('')}
  <text x="200" y="248" class="mid ts fb tb">an implant hears a few hundred or thousand</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="284" class="mid ts">a few microphones above a full stadium</text>
</g>
<text x="200" y="316" class="mid ts fd" ${L(3, 'up')}>you hear the goal, not the conversations</text>
<text x="200" y="350" class="mid tm tb fb" ${L(4, 'up')}>patterns, not thoughts</text>`;

// ---------- 5: The decoder ----------
const s5 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>from a pattern to a movement: the decoder</text>
<g ${L(1, 'up')}>
  <rect x="24" y="50" width="100" height="70" rx="12" class="fp"/><text x="74" y="80" class="mid ts">“imagine</text><text x="74" y="98" class="mid ts">moving up”</text>
  ${arrow(128, 85, 148, 85, 'm', { size: 6 })}
  <rect x="152" y="50" width="96" height="70" rx="12" class="fp sb"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${164 + i * 12}" y="${98 - [20, 34, 12, 28, 18, 30][i]}" width="8" height="${[20, 34, 12, 28, 18, 30][i]}" class="fb"/>`).join('')}<text x="200" y="114" class="mid ts fm">pattern</text>
</g>
<g ${L(2, 'up')}>
  ${arrow(252, 85, 272, 85, 'm', { size: 6 })}
  <rect x="276" y="50" width="100" height="70" rx="12" class="fp sd"/><text x="326" y="80" class="mid ts fd tb">software</text><text x="326" y="98" class="mid ts">learns the link</text>
</g>
${chips([['one person', 24, 108], ['one task', 140, 96], ['by examples', 244, 132]], 146, 3)}
<g ${L(4, 'up')}>
  <path d="M40 250 C100 250 140 232 200 236 S 300 262 360 256" class="fn sc s3"/>
  <text x="200" y="290" class="mid ts fc">the signals drift from day to day</text>
  <text x="200" y="316" class="mid ts fm">so it has to be tuned again and again</text>
</g>`;

// ---------- 6: Three ways in ----------
const way = (y, t, a, b, c, l) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="62" rx="14" class="fp s${c}"/>
  <text x="40" y="${y + 26}" class="ts tb f${c}">${t}</text><text x="40" y="${y + 48}" class="ts fm">${a}</text>
  <text x="360" y="${y + 38}" class="end ts">${b}</text>
</g>`;
const s6 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>how do you get close to the cells?</text>
${way(44, 'into the brain', 'fine needles or threads', 'clearest signal', 'c', 1)}
${way(112, 'onto the surface', 'a thin film under the skull', 'less detail', 'b', 2)}
${way(180, 'through a blood vessel', 'a small mesh tube, no open skull', 'few channels', 'd', 3)}
${way(248, 'from outside', 'a cap with sensors on the scalp', 'very blurred', 'm', 4)}`;

// ---------- 7: The trade-off ----------
const s7 = `
<g ${L(0, 'up')}>
  <path d="M50 60 V270 H360" class="fn sm"/>
  <text x="56" y="52" class="ts fm">how clear the signal is</text><text x="360" y="292" class="end ts fm">how deep the surgery goes</text>
</g>
<g ${L(1, 'up')}>
  <path d="M80 236 L150 200 L240 140 L330 90" class="fn sm dash"/>
  <circle cx="80" cy="236" r="8" class="fm"/><text x="94" y="258" class="ts fm">cap</text>
  <circle cx="150" cy="200" r="8" class="fd"/><text x="164" y="218" class="ts fd">blood vessel</text>
  <circle cx="240" cy="140" r="8" class="fb"/><text x="254" y="158" class="ts fb">surface</text>
  <circle cx="330" cy="90" r="8" class="fc"/><text x="318" y="78" class="end ts fc">into the brain</text>
</g>
<text x="200" y="322" class="mid tm tb" ${L(2, 'up')}>closer means clearer, and riskier</text>
<text x="200" y="350" class="mid ts fm" ${L(3, 'up')}>no method escapes this trade</text>
<text x="200" y="374" class="mid ts fm" ${L(4, 'up')}>a sketch, not measured data</text>`;

// ---------- 8: What works today: the cursor ----------
const s8 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>what works today, 1: a computer</text>
${chips([['move a cursor', 24, 120], ['click', 152, 70], ['type', 230, 66], ['play', 304, 72]], 50, 1, 'fd')}
<g ${L(2, 'up')}>
  <rect x="24" y="106" width="352" height="64" rx="14" class="fp"/>
  <text x="200" y="132" class="mid ts fm">the best-known company, early 2026</text><text x="200" y="154" class="mid ts tb">21 people in its trials worldwide</text>
</g>
<g ${L(3, 'up')}>
  ${Array.from({ length: 100 }, (_, i) => `<circle cx="${60 + (i % 20) * 14.7}" cy="${198 + Math.floor(i / 20) * 14}" r="4" class="fb"/>`).join('')}
  <text x="200" y="284" class="mid ts">all teams together: roughly a hundred people</text>
</g>
${box(304, 'still an experiment, not a product', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 9: What works today: speech ----------
const wpm = (y, t, v, c) => `<text x="24" y="${y}" class="ts">${t}</text><rect x="24" y="${y + 8}" width="${v * 2.2}" height="14" rx="4" class="f${c}"/><text x="${32 + v * 2.2}" y="${y + 20}" class="ts tb f${c}">${v}</text>`;
const s9 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>what works today, 2: speech</text>
<g ${L(1, 'up')}>
  <text x="200" y="64" class="mid ts">they try to speak: the implant reads the attempt</text>
</g>
<g ${L(2, 'up')}>${wpm(100, 'speech implants, 2023: words per minute', 62, 'b')}${wpm(144, 'the fastest so far', 78, 'b')}</g>
<g ${L(2, 'up', { d: 5 })}>${wpm(188, 'normal talking', 150, 'm')}</g>
<g ${L(3, 'up')}>
  <rect x="24" y="234" width="352" height="64" rx="14" class="fp sd"/>
  <text x="200" y="260" class="mid ts tb fd">2024: one man, about 97% of words right</text><text x="200" y="282" class="mid ts">used at home, every day</text>
</g>
<text x="200" y="336" class="mid ts fb tb" ${L(4, 'up')}>spoken in his own old voice</text>`;

// ---------- 10: Inner speech, and a password ----------
const s10 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>2025: words that are only thought</text>
<g ${L(1, 'up')}>
  ${brain(110, 110, 0.7)}<text x="110" y="114" class="mid ts fb">“hello”</text>
  ${arrow(164, 110, 216, 110, 'b')}
  <rect x="222" y="88" width="130" height="44" rx="12" class="fp sb"/><text x="287" y="115" class="mid ts tb">hello</text>
  <text x="200" y="172" class="mid ts">four people: up to 74% of words right</text>
</g>
<text x="200" y="206" class="mid ts fc tb" ${L(2, 'up')}>can it read what I do not want to say?</text>
<g ${L(3, 'up')}>
  <rect x="24" y="224" width="352" height="64" rx="14" class="fp sd"/>
  <text x="200" y="250" class="mid ts tb fd">a password, spoken in thought</text><text x="200" y="272" class="mid ts">only then does the decoder switch on</text>
</g>
<text x="200" y="322" class="mid ts fm" ${L(4, 'up')}>still: speech signals, one area, one trained person</text>`;

// ---------- 11: Walking and feeling ----------
const s11 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>single cases: walking, touch, sight</text>
<g ${L(1, 'up')}>
  ${brain(70, 96, 0.5)}
  <path d="M70 116 V250" class="fn sm s3"/>
  <path d="M60 170 H80" class="fn sc s3"/>
  <path d="M100 96 C150 96 150 220 86 220" class="fn sd dash"/>${arrow(96, 220, 82, 220, 'd', { size: 7 })}
  <text x="180" y="110" class="ts tb fd">a bridge over the injury</text>
  <text x="180" y="132" class="ts">the brain says: walk</text><text x="180" y="152" class="ts">a second implant passes it on</text>
</g>
<text x="180" y="184" class="ts fm" ${L(2, 'up')}>2023: one man walks again</text>
<g ${L(3, 'up')}>
  <rect x="24" y="268" width="170" height="60" rx="14" class="fp"/><text x="109" y="294" class="mid ts tb">touch</text><text x="109" y="314" class="mid ts fm">felt from a robot hand</text>
</g>
<g ${L(4, 'up')}>
  <rect x="206" y="268" width="170" height="60" rx="14" class="fp"/><text x="291" y="294" class="mid ts tb">sight</text><text x="291" y="314" class="mid ts fm">so far: dots of light</text>
</g>`;

// ---------- 12: The scoreboard ----------
const s12 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>where each use stands</text>
${stat(72, 'cursor and typing', 'works in trials', 'd', 1)}
${stat(110, 'speech', 'a few people', 'd', 1, { d: 3.5 })}
${stat(148, 'walking', 'single cases', 'b', 2)}
${stat(186, 'touch, sight', 'early lab work', 'b', 2, { d: 3 })}
${stat(224, 'memory, “telepathy”', 'not on the map', 'c', 3)}
${box(262, 'none of the reading implants is on sale', 4)}`;

// ---------- 13: Limit one ----------
const s13 = `
<g ${L(0, 'up')}>${lim(1, 'the body fights back')}</g>
<g ${L(1, 'up')}>
  <path d="M40 150 C120 130 280 130 360 150" class="fn sm s3"/>
  ${[120, 160, 200, 240, 280].map((x) => `<path d="M${x} 96 V150" class="fn sb s3"/><ellipse cx="${x}" cy="150" rx="9" ry="14" class="fn sc dash"/>`).join('')}
  <text x="200" y="190" class="mid ts fc">a scar forms around each electrode</text>
</g>
<g ${L(2, 'up')}>
  <path d="M40 250 H360" class="fn sm s1"/><path d="M40 214 C140 216 220 232 360 246" class="fn sc s3"/>
  <text x="46" y="208" class="ts fm">signal</text><text x="360" y="270" class="end ts fm">months and years</text>
</g>
<text x="200" y="304" class="mid ts" ${L(3, 'up')}>one first patient: most threads slipped out</text>
<text x="200" y="338" class="mid ts fb tb" ${L(4, 'up')}>needed: decades. Shown: a few years</text>`;

// ---------- 14: Limit two ----------
const s14 = `
<g ${L(0, 'up')}>${lim(2, 'the narrow channel')}</g>
<g ${L(1, 'up')}>${wpm(100, 'the best speech implant: words per minute', 78, 'b')}</g>
<g ${L(2, 'up')}>${wpm(144, 'typing with your fingers', 60, 'm')}${wpm(188, 'simply talking', 150, 'm')}</g>
<g ${L(3, 'up')}>
  <rect x="24" y="232" width="170" height="64" rx="14" class="fp sd"/><text x="109" y="258" class="mid ts tb fd">paralysed</text><text x="109" y="280" class="mid ts">from nothing to a lot</text>
  <rect x="206" y="232" width="170" height="64" rx="14" class="fp sc"/><text x="291" y="258" class="mid ts tb fc">healthy</text><text x="291" y="280" class="mid ts">slower, plus surgery</text>
</g>
<text x="200" y="336" class="mid ts fb tb" ${L(4, 'up')}>an upgrade for healthy people is not in sight</text>`;

// ---------- 15: Limit three ----------
const s15 = `
<g ${L(0, 'up')}>${lim(3, 'surgery and upkeep')}</g>
${chips([['infection', 24, 100], ['bleeding', 134, 96], ['a battery to charge', 240, 136]], 90, 1, 'fc')}
<text x="200" y="158" class="mid ts" ${L(2, 'up')}>tuning sessions, updates, repairs: for life</text>
<g ${L(3, 'up')}>
  <rect x="24" y="180" width="352" height="74" rx="14" class="fp sc"/>
  <text x="200" y="208" class="mid ts tb fc">and if the company gives up?</text>
  <text x="200" y="232" class="mid ts">an eye implant maker stopped its support</text>
</g>
<text x="200" y="294" class="mid ts fm" ${L(4, 'up')}>a device in your head needs a maker for decades</text>`;

// ---------- 16: Your brain data ----------
const s16 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>whose data is it?</text>
<g ${L(1, 'up')}>
  <rect x="24" y="52" width="170" height="92" rx="14" class="fp sd"/><text x="109" y="80" class="mid ts tb fd">medical trials</text><text x="109" y="106" class="mid ts">strict rules,</text><text x="109" y="126" class="mid ts">ethics boards</text>
</g>
<g ${L(2, 'up')}>
  <rect x="206" y="52" width="170" height="92" rx="14" class="fp sc"/><text x="291" y="80" class="mid ts tb fc">headbands, earbuds</text><text x="291" y="106" class="mid ts">consumer gadgets,</text><text x="291" y="126" class="mid ts">weak rules</text>
</g>
<text x="200" y="182" class="mid ts" ${L(3, 'up')}>from outside: tired or alert, calm or tense</text>
<text x="200" y="206" class="mid ts fm" ${L(3, 'up', { d: 3 })}>not thoughts. But still very personal</text>
${box(232, 'first laws protect “neural data”', 4)}
<text x="200" y="306" class="mid ts fm" ${L(4, 'up', { d: 3 })}>Chile, and some states of the USA</text>`;

// ---------- 17: Three questions ----------
const s17 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>for the next headline about brain implants</text>
${row(44, '1', 'which function, exactly?', 'a cursor, speech, movement, or a promise', 1)}
${row(112, '2', 'how many people, for how long?', 'one person for weeks, or many for years', 2)}
${row(180, '3', 'better than what they have now?', 'for a paralysed person, or a healthy one', 3)}`;

// ---------- 18: The short version ----------
const s18 = `
${box(34, 'implants read patterns, not thoughts', 0)}
${box(84, 'real today: cursor and speech, in trials', 1)}
${box(134, 'limits: the body, the channel, the upkeep', 2)}
${box(184, 'for the paralysed, not for the healthy', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: AI</text>
  <text x="200" y="306" class="mid tm tb">how a chat assistant is built</text>
</g>`;

export default {
  id: '2026-12-07-innovation-05',
  date: '2026-12-07',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 5,
  title: 'Brain-computer interfaces: what implants can do today',
  hook: 'A paralysed man plays chess by thought. A man with no voice speaks again. Real, and far from telepathy: implants read patterns, not thoughts. What works, and three hard limits.',
  level: 2,
  poster: 3,
  voice: 'female',
  scenes: [
    {
      title: 'A cursor moved by thought',
      svg: s1,
      lines: [
        'A man who is paralysed from the neck down plays chess on a laptop. He moves the cursor without touching anything. He only thinks.',
        'This is real. It was filmed and shown to the world. And the headlines went further at once: telepathy, mind reading, merging with artificial intelligence.',
        'Both things are true at the same time. The demonstration is real, and the headlines are not.',
        'Today: what brain implants can do by now, how they work, and three limits that no announcement mentions.',
      ],
    },
    {
      title: 'Not new at all',
      svg: s2,
      lines: [
        { text: 'First a surprise. Electrodes in the nervous system are nothing new.', de: [['electrode', 'Elektrode'], ['implant', 'Implantat']] },
        'More than a million people hear with an implant in the inner ear. It turns sound into electrical pulses for the hearing nerve.',
        'Hundreds of thousands have a kind of pacemaker for the brain. It calms the tremor of Parkinson\'s disease.',
        'Both of these write signals into the body. Today\'s topic is the other direction: reading signals out of the brain.',
        { text: 'And even that is over 20 years old. The first paralysed person moved a cursor by thought in 2004. What is new is more electrodes, no cable through the skin, and far better software.', say: 'And even that is over twenty years old. The first paralysed person moved a cursor by thought in two thousand four. What is new is more electrodes, no cable through the skin, and far better software.' },
      ],
    },
    {
      title: 'What is being read',
      svg: s3,
      lines: [
        { text: 'So what exactly is read? Nerve cells talk to each other with tiny electrical pulses.', de: [['nerve cell', 'Nervenzelle']] },
        { text: 'One strip of the brain plans movements. It is called the motor cortex.', de: [['motor cortex', 'motorischer Kortex']] },
        'When you decide to move your hand to the right, certain cells there fire faster. For a move to the left, other cells do.',
        { text: 'Now the important point. In most paralysed people, the brain is intact. The cable is cut further down, in the spinal cord.', de: [['spinal cord', 'Rückenmark']] },
        'So the intention is still there, complete, every time they try to move. It just never arrives. An implant picks it up at the source.',
      ],
    },
    {
      title: 'Listening to a stadium',
      svg: s4,
      lines: [
        'How much can an implant hear? The brain has about eighty-six billion nerve cells.',
        'An implant listens to a few hundred of them, or a few thousand at best.',
        'Picture a football stadium that is full to the last seat, with a handful of microphones hanging above the crowd.',
        'You will not catch a single conversation. But you can hear when a goal is scored, and from which end of the stadium the cheering comes.',
        'That is what an implant gets. Patterns of activity that go with an intention. Not thoughts, not sentences, not memories.',
      ],
    },
    {
      title: 'The decoder',
      svg: s5,
      quiz: {
        q: 'An implant with 1,000 electrodes sits in the movement area of the brain. Using the picture of the stadium: what can it pick up?',
        options: [
          { text: 'Patterns of activity that go with an intended movement', correct: true, why: 'A few microphones cannot follow single voices, but they catch the roar and where it comes from. The implant gets such patterns, and software links them to a movement.' },
          { text: 'The words of single thoughts, with one cell for each word', why: 'Thoughts are not stored as one cell per word. And a thousand electrodes among billions of cells are far too few to follow anything that fine.' },
          { text: 'Everything the brain is doing, only in a blurred form', why: 'The microphones hang over one block of seats. What happens in the rest of the stadium, such as memory or sight, does not reach them at all.' },
          { text: 'Memories of earlier movements, stored in that area', why: 'The implant hears what the cells are doing right now. It cannot look up what happened last week, any more than a microphone can hear yesterday\'s match.' },
        ],
        explain: 'Stay with the stadium. Five microphones hang over one block. From their recordings, you can learn to tell a goal from a foul, and the home fans from the away fans, because each of these has its own typical sound. That is real information, and you can build something on it: a scoreboard that follows the cheering. But the microphones do not hear the block on the other side. They do not hear what one fan whispers to another. And they cannot tell you what was shouted at last week\'s match. An implant in the movement area is in the same position. It picks up the rough pattern of the cells around it, at this moment, and software learns which pattern means: move the cursor up.',
      },
      lines: [
        { text: 'How does a pattern become a movement on the screen? Through a piece of software called the decoder.', de: [['decoder', 'Decoder (Entschlüsselung)']] },
        'It is trained like this. The patient is asked to imagine moving the cursor up, then left, then right, again and again. Meanwhile, the implant records.',
        'The software learns which pattern goes with which intention. After that, it can run the other way: it sees a pattern and moves the cursor.',
        'Note what that means. The decoder fits one person and one task. It was learned from examples, and it knows nothing else.',
        'And the signals drift a little from day to day. So the system has to be tuned again and again.',
      ],
    },
    {
      title: 'Three ways in, and one from outside',
      svg: s6,
      lines: [
        'The big technical question is: how do you get close to the cells? There are four answers.',
        { text: 'One: into the brain itself. Fine needles or hair-thin threads are placed in the tissue, through an opening in the skull. This gives the clearest signal.', de: [['skull', 'Schädel']] },
        'Two: onto the surface. A thin film with many contacts is laid on the brain, under the skull. It does not pierce the tissue, and it hears less detail.',
        { text: 'Three: through a blood vessel. A small mesh tube with contacts is pushed up through a vein until it lies next to the movement area. The skull stays closed.', de: [['blood vessel', 'Blutgefäß']] },
        'And four, from outside: a cap with sensors on the scalp. No surgery at all. But the skull blurs everything. It is like listening to the stadium from the car park.',
      ],
    },
    {
      title: 'The trade-off',
      svg: s7,
      lines: [
        'Put the four side by side, and one rule appears.',
        'The closer you get to the cells, the clearer the signal. And the deeper the surgery, the higher the risk.',
        'That is why the most impressive results come from the most invasive devices. And why a cap that you can buy will never do what an implant does.',
        'Every company in this field has picked its place on this line. None has escaped it.',
        'The drawing is a sketch of the idea, not measured data.',
      ],
    },
    {
      title: 'What works today: a computer',
      svg: s8,
      lines: [
        'So what works today? First: using a computer. Moving a cursor, clicking, typing, playing a game.',
        'For someone who cannot move a finger, that means writing messages, reading, working, and being alone in a room without needing help for every click.',
        { text: 'How many people have this? The best-known company reported 21 people in its trials worldwide at the start of 2026.', say: 'How many people have this? The best-known company reported twenty-one people in its trials worldwide at the start of twenty twenty-six.' },
        'Add all the other teams over twenty years, and you arrive at roughly a hundred people. That is a rough estimate.',
        'So this is still an experiment, with volunteers who accept real risks. It is not a product.',
      ],
    },
    {
      title: 'What works today: speech',
      svg: s9,
      lines: [
        { text: 'The second use is the most moving one: speech. Some illnesses take away the ability to speak, while the mind stays clear.', de: [['paralysis', 'Lähmung']] },
        'These patients still try to speak. The implant sits over the area that steers the tongue and the lips, and reads the attempt.',
        { text: 'In 2023, two teams reached 62 and 78 words per minute. Normal talking is about 150.', say: 'In twenty twenty-three, two teams reached sixty-two and seventy-eight words per minute. Normal talking is about a hundred and fifty.' },
        { text: 'In 2024, one man with a nerve disease got about 97% of his words right. He used the system at home, every day, to talk with his family.', say: 'In twenty twenty-four, one man with a nerve disease got about ninety-seven percent of his words right. He used the system at home, every day, to talk with his family.' },
        'And the computer speaks with his own voice, rebuilt from old recordings.',
      ],
    },
    {
      title: 'Inner speech, and a password',
      svg: s10,
      quiz: {
        q: 'A decoder for inner speech only switches on after the user thinks a password. What does this safeguard tell you about the technology?',
        options: [
          { text: 'It can pick up unspoken words, so access is limited', correct: true, why: 'A lock is only built where something could get out. The researchers saw that words which were merely thought can be decoded, so they gave the user the key.' },
          { text: 'It reads nothing unless the user tries to speak aloud', why: 'If that were so, no password would be needed. The study showed that words can be read even when the person only thinks them.' },
          { text: 'It reads all thoughts, and the password hides most of them', why: 'That goes too far. It decodes speech-like signals from one small area, in a trained person. Images, memories and opinions are out of its reach.' },
          { text: 'It makes many errors, and the password checks the accuracy', why: 'The password has nothing to do with accuracy. It is there for privacy: the user decides when the decoder may listen.' },
        ],
        explain: 'Think of a baby monitor in a bedroom. It was made to hear a child cry. Then the parents notice that it also picks up their own quiet talk when they stand near the cot. So they add a switch, and it only transmits when they press it. What does the switch tell you? Not that the device hears everything in the house. It hears one room. And not that the device is faulty. It tells you that it can pick up more than intended, and that the people in the room should decide when. The password in the study is that switch. It shows a real power of the technology, and a sensible limit placed on it by the researchers.',
      },
      lines: [
        { text: 'In 2025 came a result that made many people uneasy. A team decoded words that were only thought, not even attempted.', say: 'In twenty twenty-five came a result that made many people uneasy. A team decoded words that were only thought, not even attempted.', de: [['inner speech', 'innere Sprache']] },
        { text: 'With 4 participants, the system got up to 74% of the words right.', say: 'With four participants, the system got up to seventy-four percent of the words right.' },
        'That raises a fair question. Can such a device read what I do not want to say?',
        'The researchers took it seriously. They built in a password that the user speaks in thought. Only then does the decoder switch on.',
        'Keep the scale in mind, though. These are speech signals from one small area, in a person who trained the system for hours. It is not a window into memories or opinions.',
      ],
    },
    {
      title: 'Walking, touch and sight',
      svg: s11,
      lines: [
        'Beyond the screen, there are single cases that show what may come.',
        'Walking: one implant reads the intention to walk from the brain. A second one, below the injury, passes it on to the spinal cord. It is a bridge over the gap.',
        { text: 'In 2023, a man who had been paralysed for years walked again in this way, with crutches.', say: 'In twenty twenty-three, a man who had been paralysed for years walked again in this way, with crutches.' },
        'Touch: by stimulating the feeling area of the brain, researchers let a patient feel what a robot hand was holding.',
        'And sight: electrodes in the seeing area can produce dots of light. That is very far from seeing a face. This direction is the least developed.',
      ],
    },
    {
      title: 'The scoreboard',
      svg: s12,
      lines: [
        'So here is the scoreboard.',
        'Cursor and typing: they work in trials, in dozens of people. Speech: it works impressively, in a few people.',
        'Walking: single cases. Touch and sight: early laboratory work.',
        'Storing memories, sending thoughts from head to head, merging with a machine: not on the map. Nobody has a method for it.',
        'And as far as I could find, none of the implants that read from the brain can be bought today. All of them are in trials.',
      ],
    },
    {
      title: 'Limit one: the body fights back',
      svg: s13,
      lines: [
        'Now the limits. The first one: the body fights back.',
        { text: 'The brain is soft, and it moves a little with every heartbeat. The body treats an electrode as a splinter and wraps it in scar tissue.', de: [['scar tissue', 'Narbengewebe']] },
        'So the signal gets weaker over months and years.',
        'In the first patient of the best-known company, most of the fine threads slipped out of the tissue within weeks. The team saved the result by changing the software.',
        'A person in their thirties needs an implant that works for fifty years. So far, a few years have been shown.',
      ],
    },
    {
      title: 'Limit two: the narrow channel',
      svg: s14,
      quiz: {
        q: 'Why would today\'s best speech implant not help a healthy person?',
        options: [
          { text: 'Talking and typing are already faster than the implant', correct: true, why: 'The implant reaches at best about half the speed of normal talking. A healthy person would give up a fast channel for a slow one, and have brain surgery on top.' },
          { text: 'A healthy brain sends weaker signals than an injured one', why: 'It is the same brain and the same signals. In paralysis, the damage usually lies further down. The implant would read a healthy person just as well.' },
          { text: 'The decoder only works after an injury to the spinal cord', why: 'The decoder learns from examples and does not care about the reason. An injury is why someone needs it, not what makes it work.' },
          { text: 'Healthy people cannot learn to speak silently in thought', why: 'They can, and most do it all day. Learning is not the obstacle. There is simply nothing to gain compared with speaking aloud.' },
        ],
        explain: 'Imagine a narrow footbridge over a river. For a village that had no crossing at all, it changes everything. People can reach the other side, on foot, a few at a time. Now imagine a town that already has a four-lane road bridge. Would it tear a hole in its town wall to add the footbridge next to it? Nobody would cross it. The implant is the footbridge. For someone who cannot speak or move, any crossing is a gift. A healthy person already has the road bridge: a mouth that manages a hundred and fifty words a minute, and ten fingers. As long as the implant is slower than what you were born with, it is a medical device and not an upgrade.',
      },
      lines: [
        { text: 'The second limit is the narrow channel. How much information gets through per minute?', de: [['bandwidth', 'Bandbreite']] },
        'The best speech implants reach about half the speed of normal talking. The cursor is slower than a hand with a mouse.',
        'For a paralysed person, this is the step from nothing to a lot. It gives back a voice.',
        'For a healthy person, it is the opposite. You already own two fast channels: your mouth and your fingers. An implant would be slower, with brain surgery on top.',
        'That is why the upgrade for healthy people, which the headlines promise, is not in sight.',
      ],
    },
    {
      title: 'Limit three: surgery and upkeep',
      svg: s15,
      lines: [
        'The third limit is everything around the device. It begins with an operation on the brain, with a risk of infection and bleeding.',
        'Then comes the upkeep. A battery that has to be charged. Sessions to tune the decoder. Updates and repairs, for life.',
        'And one question that is rarely asked. What happens if the company gives up?',
        'It has happened. A maker of eye implants ran into money trouble and stopped its support. Patients were left with a device in their body that nobody would repair.',
        'An implant in your head needs a maker that will still be there in thirty years. For a young company, that is a big promise.',
      ],
    },
    {
      title: 'Whose data is it?',
      svg: s16,
      lines: [
        { text: 'And then there is the data. Signals from your brain are about the most private data there is.', de: [['brain data', 'Hirndaten']] },
        'In medical trials, strict rules apply, and ethics boards watch over them.',
        'It is different with consumer gadgets: headbands and earbuds with sensors, sold for sleep, focus or meditation. Their makers often fall under much weaker rules.',
        'From outside the skull, such a gadget cannot read thoughts. It can roughly tell whether you are tired or alert, calm or tense. That is still very personal.',
        'The first laws that protect this kind of data exist, in Chile and in some states of the USA. Most countries have none yet.',
      ],
    },
    {
      title: 'Three questions',
      svg: s17,
      quiz: {
        q: 'A company announces: “Our implant let a patient type by thought.” Which question tells you most about how solid this result is?',
        options: [
          { text: 'How many people have used it, and for how long?', correct: true, why: 'One person for a few weeks shows that it is possible. Many people over years show that it lasts, and lasting is where the first limit strikes.' },
          { text: 'How many electrodes does the implant have?', why: 'A large number sounds impressive, and more electrodes can help. But they say nothing about whether the signal is still there after two years.' },
          { text: 'Is a version for healthy users being planned?', why: 'A plan is not a result. And for healthy users, the narrow channel means there is nothing to gain for the time being.' },
          { text: 'Was the operation carried out by a robot?', why: 'That is a detail of the method. It may make the surgery more precise. It tells you nothing about how well the implant works afterwards.' },
        ],
        explain: 'Suppose a new car maker tells you: our car has driven from Berlin to Rome. What do you want to know before you buy one? Not the number of cylinders, and not whether a robot built it. You want to know how many of these cars are on the road, and how many still run after five years. One trip to Rome shows that the design can work. It does not show that it holds. For a brain implant, this matters even more, because the body slowly pushes the electrodes away. So the first report of success is the easy part. The question that separates a demonstration from a therapy is: how many people, and for how long.',
      },
      lines: [
        'For the next headline about brain implants, three questions help.',
        'One: is it reading or writing, and which function exactly? A cursor, speech and movement are real. Everything else needs proof.',
        'Two: how many people, and for how long? One person for a few weeks is a demonstration. Many people over years would be a therapy.',
        'Three: is it better than what these people have now? For someone who is paralysed, the bar is low. For someone healthy, it is very high.',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. A brain implant listens to a few thousand nerve cells among billions. It reads patterns, not thoughts.',
        'What is real today: paralysed people steer a computer, and people who lost their voice speak again. All of it in trials, with roughly a hundred people worldwide.',
        'Three limits remain: the body pushes the electrodes away, the channel is narrow, and the upkeep lasts a lifetime.',
        'So this is medicine for people who have lost a function. It is not an upgrade for the healthy.',
        'Tomorrow we return to AI: how a chat assistant is built, from the raw model to the helper.',
      ],
    },
  ],
  takeaways: [
    'A brain implant listens to a few hundred or thousand nerve cells among 86 billion. It picks up patterns that go with an intention, not thoughts.',
    'In most paralysed people the brain is intact and the intention to move is still there. The implant reads it at the source, and software links it to an action.',
    'The closer the electrodes are to the cells, the clearer the signal and the riskier the surgery. A cap from outside is far too blurred.',
    'Real today, in trials: steering a computer, and speech at up to about half the speed of talking. Walking, touch and sight are single cases or lab work.',
    'Three limits: scar tissue weakens the signal over years, the channel is narrow, and the device needs surgery and upkeep for life.',
    'For any headline: which function exactly, how many people for how long, and is it better than what they have now?',
  ],
  sources: [
    'Hochberg et al. (2006), Nature: first person with a BrainGate implant (implanted 2004)',
    'Willett et al. (2023) and Metzger et al. (2023), Nature: speech implants at 62 and 78 words per minute',
    'Card et al. (2024), New England Journal of Medicine: accurate and rapidly calibrating speech neuroprosthesis',
    'Kunz et al. (2025), Cell: inner speech in motor cortex (up to 74%, password safeguard)',
    'Lorach et al. (2023), Nature: walking with a brain–spine interface',
    'Neuralink company updates (thread retraction 2024; 21 trial participants reported in January 2026)',
    'The figure of roughly a hundred people with reading implants is our own rough estimate. The trade-off drawing is a sketch',
  ],
};
