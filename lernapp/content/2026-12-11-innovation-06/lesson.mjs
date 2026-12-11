import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts', bc = '') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp ${bc}"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const chips = (items, y, l, c = '', d0 = 0.6) => items.map(([t, x, w], i) => `<g ${L(l, 'pop', { d: d0 + i * 1.2 })}><rect x="${x}" y="${y}" width="${w}" height="34" rx="10" class="fp"/><text x="${x + w / 2}" y="${y + 22}" class="mid ts ${c}">${t}</text></g>`).join('');
const use = (n, t, c = 'b') => `<circle cx="46" cy="46" r="20" class="fn s${c} s3"/><text x="46" y="54" class="mid tl tb f${c}">${n}</text><text x="78" y="42" class="ts fm">use ${n}</text><text x="78" y="62" class="tm tb f${c}">${t}</text>`;
const q = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fb">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const wave = (x, y, a, cls, n = 4) => `<path d="M${x} ${y} q15 ${-a} 30 0${' t30 0'.repeat(n - 1)}" class="fn ${cls} s3"/>`;

// ---------- 1: Two true statements ----------
const s1 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>a headline</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <rect x="24" y="40" width="352" height="70" rx="14" class="fp sb"/>
  <text x="200" y="68" class="mid ts">“five minutes, instead of longer</text><text x="200" y="92" class="mid ts">than the age of the universe”</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="140" class="mid ts fm">and no headline</text>
  <text x="200" y="178" class="mid tx tb fc">21 = 3 × 7</text>
  <text x="200" y="202" class="mid ts">about the record for splitting numbers</text>
</g>
<text x="200" y="240" class="mid tm tb" ${L(2, 'up')}>both are true</text>
${box(262, 'not a faster computer: a different one', 3, {}, 'ts tb fb', 'sb')}
<text x="200" y="336" class="mid ts fm" ${L(4, 'up')}>the trick · the uses · the limits · today</text>`;

// ---------- 2: The myth ----------
const s2 = `
<g ${L(0, 'up')}>
  <rect x="40" y="40" width="320" height="66" rx="14" class="fp"/>
  <text x="200" y="66" class="mid ts">“0 and 1 at once: it tries</text><text x="200" y="90" class="mid ts">all answers at the same time”</text>
</g>
<g ${L(1, 'up')}><path d="M56 98 L344 48" class="fn sc s3"/><text x="200" y="132" class="mid ts tb fc">badly misleading</text></g>
<g ${L(2, 'up')}>
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${46 + i * 28}" cy="166" r="8" class="${i === 7 ? 'fb' : 'fm'}"${i === 7 ? '' : ' style="opacity:.35"'}/>`).join('')}
  <text x="200" y="200" class="mid ts">you look: one answer, picked at random</text>
</g>
<g ${L(3, 'up')}>
  <rect x="180" y="220" width="40" height="40" rx="8" class="fn si"/><circle cx="190" cy="230" r="3" class="fi"/><circle cx="200" cy="240" r="3" class="fi"/><circle cx="210" cy="250" r="3" class="fi"/>
  <text x="200" y="284" class="mid ts fm">a very expensive way to roll dice</text>
</g>
<text x="200" y="326" class="mid ts tb fb" ${L(4, 'up')}>the power comes from somewhere else</text>`;

// ---------- 3: Bit and qubit ----------
const s3 = `
<g ${L(0, 'up')}>
  <rect x="24" y="44" width="170" height="126" rx="14" class="fp"/>
  <rect x="84" y="68" width="50" height="26" rx="13" class="fn sm s3"/><circle cx="121" cy="81" r="9" class="fb"/>
  <text x="109" y="128" class="mid tm tb">bit</text><text x="109" y="152" class="mid ts fm">on or off</text>
</g>
<g ${L(1, 'up')}>
  <rect x="206" y="44" width="170" height="126" rx="14" class="fp sa"/>
  <circle cx="291" cy="82" r="24" class="fn sm s3"/>${arrow(291, 82, 306, 64, 'a', { size: 7 })}
  <text x="291" y="134" class="mid tm tb fa">qubit</text><text x="291" y="156" class="mid ts fm">any direction</text>
</g>
<text x="200" y="202" class="mid ts" ${L(2, 'up')}>superposition: a direction, not a secret</text>
<text x="200" y="232" class="mid ts tb fb" ${L(3, 'up')}>computing = turning the needles</text>
${chips([['one atom', 24, 84], ['a particle of light', 116, 144], ['a cold circuit', 268, 108]], 258, 4)}`;

// ---------- 4: Measuring ----------
const s4 = `
<g ${L(0, 'up')}>
  <circle cx="80" cy="90" r="30" class="fn sm s3"/>${arrow(80, 90, 98, 67, 'a', { size: 7 })}
  ${arrow(122, 90, 166, 90, 'm', { size: 7 })}<text x="144" y="78" class="mid ts fm">look</text>
  <rect x="180" y="50" width="80" height="34" rx="10" class="fp"/><text x="220" y="73" class="mid tm tb">0</text>
  <rect x="180" y="96" width="80" height="34" rx="10" class="fp"/><text x="220" y="119" class="mid tm tb">1</text>
</g>
<g ${L(1, 'up')}>
  <text x="274" y="72" class="ts fd">likely</text><text x="274" y="118" class="ts fm">unlikely</text>
  <text x="200" y="162" class="mid ts fm">the odds depend on the direction</text>
</g>
<text x="200" y="198" class="mid ts tb fc" ${L(2, 'up')}>after one look, the direction is gone</text>
<g ${L(3, 'up')}><text x="200" y="236" class="mid ts">turn the needles in the dark,</text><text x="200" y="258" class="mid ts">look once, at the very end</text></g>
${box(284, 'the art: make that one look count', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 5: The real trick ----------
const s5 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>the real trick: waves that cancel</text>
<g ${L(1, 'up')}>
  ${wave(40, 62, 36, 'sc')}${wave(40, 98, -36, 'sa')}
  ${arrow(174, 80, 210, 80, 'm', { size: 7 })}<path d="M224 80 H314" class="fn sm s3"/>
  <text x="100" y="136" class="mid ts fm">peak meets valley</text><text x="346" y="85" class="mid ts">silence</text>
</g>
<g ${L(2, 'up')}>
  ${wave(40, 172, 36, 'sc')}
  ${arrow(174, 172, 210, 172, 'm', { size: 7 })}${wave(220, 172, 64, 'sb', 3)}
  <text x="100" y="208" class="mid ts fm">peak meets peak</text><text x="350" y="177" class="mid ts fb">stronger</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="228" width="170" height="44" rx="12" class="fp sc"/><text x="109" y="255" class="mid ts fc">wrong answers cancel</text>
  <rect x="206" y="228" width="170" height="44" rx="12" class="fp sd"/><text x="291" y="255" class="mid ts fd">the right one adds up</text>
</g>
<text x="200" y="310" class="mid ts tb fb" ${L(4, 'up')}>look once: the right answer is the likely one</text>`;

// ---------- 6: Linked qubits ----------
const nodes = [[120, 70], [160, 50], [200, 74], [240, 50], [280, 70]];
const s6 = `
<g ${L(0, 'up')}>
  ${nodes.flatMap((a, i) => nodes.slice(i + 1).map((b) => `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" class="fn sa s1"/>`)).join('')}
  ${nodes.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" class="fa"/>`).join('')}
  <text x="200" y="110" class="mid ts">linked qubits: one shared state</text>
</g>
<g ${L(1, 'up')}>
  <rect x="24" y="126" width="352" height="34" rx="10" class="fp"/><text x="40" y="148" class="ts">10 linked qubits</text><text x="360" y="148" class="end ts tb fb">about 1,000 numbers</text>
  <rect x="24" y="166" width="352" height="34" rx="10" class="fp"/><text x="40" y="188" class="ts">20 linked qubits</text><text x="360" y="188" class="end ts tb fb">about 1,000,000</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="206" width="352" height="56" rx="12" class="fp sc"/>
  <text x="200" y="228" class="mid ts">300 linked qubits</text><text x="200" y="250" class="mid ts tb fc">more numbers than atoms in the universe</text>
</g>
<text x="200" y="294" class="mid ts" ${L(3, 'up')}>a normal computer runs out of memory</text>
<text x="200" y="328" class="mid ts tb fb" ${L(4, 'up')}>good for problems where nature is this rich</text>`;

// ---------- 7: A specialist ----------
const s7 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>what the headlines rarely say</text>
${box(44, 'the trick needs a hidden pattern in the problem', 1)}
${chips([['email', 40, 90], ['video', 146, 90], ['spreadsheets', 252, 110]], 102, 2, 'fm')}
<g ${L(2, 'up', { d: 4.5 })}>
  <path d="M50 120 H120 M156 120 H226 M262 120 H352" class="fn sc s1"/>
  <text x="200" y="160" class="mid ts fc">slower and worse than a laptop</text>
</g>
<g ${L(3, 'up')}>
  <path d="M60 190 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" class="fn sm s1"/>
  <ellipse cx="200" cy="224" rx="56" ry="15" class="fn sa s3"/><path d="M190 209 V198 H210 V209" class="fn sa s3"/>
  <text x="200" y="266" class="mid ts">not a faster ship: a different vehicle</text>
</g>
<g ${L(4, 'up')}>
  ${[150, 200, 250].map((x, i) => `<circle cx="${x}" cy="304" r="16" class="fn sb s3"/><text x="${x}" y="310" class="mid tm tb fb">${i + 1}</text>`).join('')}
  <text x="200" y="346" class="mid ts fm">three kinds of problems</text>
</g>`;

// ---------- 8: Use 1 ----------
const atoms = [[120, 130, 14, 'fa'], [170, 108, 10, 'fb'], [215, 138, 16, 'fc'], [265, 112, 10, 'fb'], [300, 142, 12, 'fa']];
const s8 = `
<g ${L(0, 'up')}>${use(1, 'simulate nature itself', 'd')}</g>
<g ${L(1, 'up')}>
  <path d="M${atoms.map(([x, y]) => `${x} ${y}`).join(' L')}" class="fn sm s3"/>
  ${atoms.map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`).join('')}
  <text x="200" y="186" class="mid ts">linked electrons: too rich for supercomputers</text>
</g>
<text x="200" y="216" class="mid ts fm" ${L(2, 'up')}>Feynman, early 1980s: use a quantum machine</text>
${chips([['batteries', 40, 100], ['fertiliser', 150, 100], ['medicines', 260, 100]], 236, 3, 'fd')}
<text x="200" y="312" class="mid ts tb fc" ${L(4, 'up')}>a hope, not yet a result</text>`;

// ---------- 9: Use 2 ----------
const s9 = `
<g ${L(0, 'up')}>${use(2, 'break encryption', 'c')}</g>
<g ${L(1, 'up')}>
  <text x="200" y="104" class="mid ts tb fd">prime × prime → product: easy</text>
  <text x="200" y="130" class="mid ts tb fc">product → the two primes: hopeless</text>
</g>
<g ${L(2, 'up')}>
  <circle cx="120" cy="178" r="18" class="fa"/><text x="155" y="184" class="mid tm fm">+</text><circle cx="190" cy="178" r="18" class="fb"/>
  ${arrow(220, 178, 246, 178, 'm', { size: 7 })}<circle cx="280" cy="178" r="22" class="fd"/>
  <text x="200" y="224" class="mid ts fm">mixing paint is easy, unmixing is not</text>
</g>
<text x="200" y="258" class="mid ts" ${L(3, 'up')}>Peter Shor, 1994: waves find the hidden repeat</text>
${box(282, 'broken on paper. The machine is missing', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 10: Use 3 ----------
const s10 = `
<g ${L(0, 'up')}>${use(3, 'search and optimise', 'e')}</g>
<g ${L(1, 'up')}>
  <text x="24" y="102" class="ts">normal</text><rect x="100" y="88" width="270" height="20" rx="5" class="fm"/><text x="235" y="103" class="mid ts tb fk">1,000,000 steps</text>
  <text x="24" y="132" class="ts">quantum</text><rect x="100" y="118" width="9" height="20" rx="3" class="fe"/><text x="118" y="133" class="ts tb fe">1,000 steps</text>
</g>
<text x="200" y="168" class="mid ts fc" ${L(2, 'up')}>but every quantum step is far slower</text>
${chips([['logistics', 40, 100], ['finance', 150, 100], ['AI', 260, 100]], 186, 3, 'fm')}
<text x="200" y="246" class="mid ts" ${L(3, 'up', { d: 4 })}>no clear advantage shown so far</text>
<g ${L(4, 'up')}>
  <text x="200" y="282" class="mid ts fd">1 nature: the strong candidate</text>
  <text x="200" y="306" class="mid ts fc">2 encryption: proven on paper</text>
  <text x="200" y="330" class="mid ts fm">3 optimising: an open question</text>
</g>`;

// ---------- 11: Fragile ----------
const s11 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>why we do not have them yet</text>
${chips([['heat', 40, 90], ['vibration', 140, 100], ['magnetic fields', 250, 126]], 44, 1, 'fc')}
<g ${L(2, 'up')}>
  <rect x="150" y="96" width="100" height="84" rx="10" class="fn sm"/><rect x="165" y="108" width="70" height="60" rx="8" class="fn sa"/><rect x="176" y="120" width="48" height="36" rx="6" class="fn sa s3"/>
  <text x="200" y="143" class="mid ts fa">qubits</text>
  <text x="200" y="204" class="mid ts">colder than outer space</text>
</g>
<text x="200" y="244" class="mid tm tb fc" ${L(3, 'up')}>about 1 error in 1,000 steps</text>
<g ${L(4, 'up')}>
  <text x="200" y="280" class="mid ts">needed: millions to billions of steps</text>
  <text x="200" y="306" class="mid ts tb fb">without a fix: pure noise</text>
</g>`;

// ---------- 12: Error correction ----------
const s12 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>error correction: spread it over many</text>
<g ${L(1, 'up')}>
  ${Array.from({ length: 25 }, (_, i) => `<circle cx="${60 + (i % 5) * 22}" cy="${60 + Math.floor(i / 5) * 22}" r="7" class="fa" style="opacity:.8"/>`).join('')}
  ${arrow(176, 104, 232, 104, 'm', { size: 7 })}
  <circle cx="290" cy="104" r="34" class="fn sd s3"/>
</g>
<g ${L(2, 'up')}>
  <text x="104" y="186" class="mid ts fa">many physical qubits</text><text x="290" y="186" class="mid ts fd">one logical qubit</text>
</g>
<text x="200" y="230" class="mid ts tb fc" ${L(3, 'up')}>the price: hundreds to a thousand for one</text>
${box(256, 'in the news, always ask: physical or logical?', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 13: The turning point ----------
const s13 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>more qubits: better or worse? (a sketch)</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M60 50 V200 H350" class="fn sm s1"/><text x="68" y="62" class="ts fm">errors</text><text x="205" y="220" class="mid ts fm">qubits working together →</text>
  <path d="M70 170 L330 76" class="fn sc dash"/><text x="340" y="60" class="end ts fc">noisy qubits: worse</text>
</g>
<text x="200" y="246" class="mid ts" ${L(1, 'up')}>below a certain error rate, the balance tips</text>
<g ${L(2, 'up')}>
  <path d="M70 122 L330 176" class="fn sd s3"/><text x="78" y="104" class="ts tb fd">good qubits: better</text>
  <text x="200" y="270" class="mid ts tb fd">shown on a real chip: December 2024</text>
</g>
${chips([['cold circuits', 24, 112], ['single atoms', 144, 112], ['charged atoms', 264, 112]], 286, 3)}
<text x="200" y="350" class="mid ts tb fb" ${L(4, 'up')}>this was the real news</text>`;

// ---------- 14: Where we stand ----------
const s14 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>physical qubits: have and need</text>
<text x="200" y="50" class="mid ts fm" ${L(0, 'up', { d: 2 })}>scale: each step to the right is ×10</text>
<g ${L(1, 'up')}><text x="24" y="84" class="ts fd">today: up to about 1,000</text><rect x="24" y="92" width="132" height="18" rx="4" class="fd"/></g>
<g ${L(2, 'up')}><text x="24" y="140" class="ts fm">to break encryption, 2019 estimate: 20 million</text><rect x="24" y="148" width="321" height="18" rx="4" class="fm" style="opacity:.5"/></g>
<g ${L(2, 'up', { d: 5 })}><text x="24" y="196" class="ts fc">same task, 2025 estimate: under 1 million</text><rect x="24" y="204" width="264" height="18" rx="4" class="fc"/></g>
<g ${L(3, 'up')}>
  <text x="200" y="256" class="mid ts">machines grow, requirements shrink</text>
  <text x="200" y="280" class="mid ts tb fb">gap: about ×1,000, closing from both sides</text>
</g>
<text x="200" y="320" class="mid ts fm" ${L(4, 'up')}>roadmaps say: around 2030. A promise, not a fact</text>`;

// ---------- 15: Harvest now ----------
const st = (x, a, b, c) => `<rect x="${x}" y="56" width="104" height="60" rx="12" class="fp s${c}"/><text x="${x + 52}" y="80" class="mid ts fm">${a}</text><text x="${x + 52}" y="102" class="mid ts tb f${c}">${b}</text>`;
const s15 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>the machine is years away. Why care today?</text>
<g ${L(1, 'up')}>${st(24, 'today', 'copy, store', 'c')}<text x="200" y="146" class="mid ts tb fc">harvest now, decrypt later</text></g>
<g ${L(2, 'up')}>${arrow(130, 86, 146, 86, 'm', { size: 6 })}${st(148, 'years', 'wait', 'm')}${arrow(254, 86, 270, 86, 'm', { size: 6 })}${st(272, 'later', 'open it all', 'c')}</g>
${chips([['health records', 24, 130], ['state secrets', 162, 120], ['plans', 290, 86]], 170, 3)}
${box(250, 'for long-lived secrets, the clock is running', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 16: The defence ----------
const s16 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>the defence: new locks</text>
<g ${L(0, 'up', { d: 2 })}>
  <rect x="180" y="58" width="40" height="30" rx="6" class="fd"/><path d="M188 58 v-8 a12 12 0 0 1 24 0 v8" class="fn sd s3"/>
  <text x="200" y="112" class="mid ts">post-quantum cryptography, on normal devices</text>
</g>
<text x="200" y="140" class="mid ts fm" ${L(1, 'up')}>problems where the wave trick finds no pattern</text>
<text x="200" y="172" class="mid ts tb fd" ${L(2, 'up')}>standards since 2024 · already in some apps</text>
<g ${L(3, 'up')}>
  <path d="M60 216 H340" class="fn sm s3"/>
  ${[[60, 'fd'], [200, 'fb'], [340, 'fc']].map(([x, c]) => `<circle cx="${x}" cy="216" r="7" class="${c}"/>`).join('')}
  <text x="60" y="202" class="mid ts tb">2024</text><text x="200" y="202" class="mid ts tb">2030</text><text x="340" y="202" class="mid ts tb">2035</text>
  <text x="36" y="240" class="ts fd">standards</text><text x="200" y="240" class="mid ts fb">old locks phased out</text><text x="364" y="240" class="end ts fc">forbidden</text>
  <text x="200" y="264" class="mid ts fm">(a draft plan, USA)</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="302" class="mid ts">you: install updates</text>
  <text x="200" y="328" class="mid ts tb fb">companies: start with the long-lived secrets</text>
</g>`;

// ---------- 17: Reading headlines ----------
const s17 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>four questions for any quantum headline</text>
${q(42, '1', 'a useful task, or a show test?', 1)}
${q(92, '2', 'physical or logical qubits?', 1, { d: 5 })}
${q(142, '3', 'compared with the best normal method?', 2)}
${q(192, '4', 'a checked result, or a press release?', 3)}
<text x="200" y="276" class="mid ts fm" ${L(4, 'up')}>most of the hype falls apart</text>
<text x="200" y="302" class="mid ts tb fb" ${L(4, 'up', { d: 2.5 })}>what remains is still remarkable</text>`;

// ---------- 18: The short version ----------
const s18 = `
${box(34, 'not all answers at once: wrong ones cancel', 0)}
${box(84, 'for molecules and code-breaking, not email', 1)}
${box(134, 'the obstacle is errors. Correction now works', 2)}
${box(184, 'to do now: change the locks', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: AI</text>
  <text x="200" y="306" class="mid tm tb">AI agents: when a model can act</text>
</g>`;

export default {
  id: '2026-12-11-innovation-06',
  date: '2026-12-11',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 6,
  title: 'Quantum computers: what they can and cannot do',
  hook: 'They do not try all answers at once, and they will never speed up your laptop. What the real trick is, the two things it is good for, and why banks are changing their locks before the machine exists.',
  level: 2,
  poster: 4,
  voice: 'female',
  scenes: [
    {
      title: 'Two true statements',
      svg: s1,
      lines: [
        'You have seen headlines like this one. A quantum computer solves in five minutes a task that would take a supercomputer longer than the age of the universe.',
        'Here is a fact that gets no headline. Ask such machines to split a number into its prime factors, and the honest record is tiny: numbers like fifteen and twenty-one.',
        'Both statements are true. How can that be?',
        'Because a quantum computer is not a faster computer. It is a very different one, with one special trick.',
        'Today: what the trick is, what it is good for, and why your bank is already preparing for it.',
      ],
    },
    {
      title: 'The myth',
      svg: s2,
      lines: [
        { text: 'First, the usual explanation. A normal bit is zero or one. A quantum bit, a qubit, can be both at once. So the machine tries all answers at the same time.', de: [['qubit', 'Qubit (Quantenbit)']] },
        'It sounds wonderful. It is also badly misleading.',
        'Here is the catch. At the end, you have to read out the result. And when you look at qubits, you do not see all the answers. You see exactly one, picked at random.',
        'If that were the whole story, a quantum computer would be a very expensive machine for rolling dice.',
        'So the power cannot come from trying everything. It comes from something more subtle.',
      ],
    },
    {
      title: 'Bit and qubit',
      svg: s3,
      lines: [
        'Start with the difference. A normal bit is like a light switch. It is on or off, and nothing in between.',
        'A qubit is more like the needle of a compass. It can point up, or down, or in any direction in between.',
        { text: 'This in-between state is called superposition. It does not mean the qubit is secretly up or down. It has a direction, and that direction can be turned, gently and exactly.', de: [['superposition', 'Überlagerung']] },
        'Computing with qubits means turning these needles, step by step.',
        'In practice, a qubit is something very small: a single atom, a particle of light, or a tiny, very cold electric circuit.',
      ],
    },
    {
      title: 'Looking destroys',
      svg: s4,
      lines: [
        { text: 'Now the strange rule. As soon as you measure a qubit, the needle snaps. It jumps to up or to down, and you read zero or one.', de: [['measurement', 'Messung']] },
        'Which of the two is a matter of chance. But the chance depends on the direction. A needle that points almost up will nearly always give up.',
        'After the measurement, the old direction is gone for good. You cannot look twice, and you cannot peek in the middle of a calculation.',
        'So a quantum computer works blind. It turns its needles in the dark, and only at the very end does it look, once.',
        'The whole art is to make sure that this one look shows something useful.',
      ],
    },
    {
      title: 'The real trick',
      svg: s5,
      quiz: {
        q: 'Why can a quantum computer not simply try all passwords at once and then show you the right one?',
        options: [
          { text: 'Looking gives only one answer, picked at random', correct: true, why: 'Holding all passwords at once is possible in a sense. But the readout shows just one of them, by chance, and it is almost certainly a wrong one.' },
          { text: 'It has too few qubits to hold so many passwords', why: 'Even with plenty of qubits, the problem stays the same: the single look at the end returns one random candidate, not the right one.' },
          { text: 'It can hold only zeros and ones, like a normal PC', why: 'It can hold much more than that. The in-between states are real. The limit is the readout, which gives only one plain answer.' },
          { text: 'Its qubits are too slow to test each password', why: 'Speed is not the point here. The machine does not test passwords one after another. The limit is that a look returns just one random result.' },
        ],
        explain: 'Picture a huge lottery drum with a million balls. One of them is golden: the right password. A quantum computer can, in a sense, put all the balls into the drum at once. That is the part the headlines talk about. But at the end, you may reach in exactly once, with your eyes closed. Your chance of grabbing the golden ball is one in a million. Having all the balls in the drum did not help at all. The real trick is a special way of shaking the drum, so that the ordinary balls cancel each other out and the golden one rises to the top. Then one blind grab is enough. But such a shaking method exists only when the problem has a hidden pattern. For plain password guessing, the shaking helps a little, and not nearly enough.',
      },
      lines: [
        { text: 'Here is the real trick. Qubits behave like waves. And waves can do something that ordinary chances cannot: they can cancel each other out.', de: [['interference', 'Interferenz (Überlagerung von Wellen)']] },
        'Think of noise-cancelling headphones. They play a second sound wave, the exact mirror image of the noise. Peak meets valley, and there is silence.',
        'Where peak meets peak, the opposite happens: the wave gets stronger.',
        'A quantum algorithm is a careful choreography of such waves. All the paths that lead to wrong answers cancel out. The paths to the right answer add up.',
        'Then, when you finally look, the right answer is by far the most likely one. That is the whole idea. Everything else is engineering.',
      ],
    },
    {
      title: 'A specialist',
      svg: s7,
      lines: [
        'What follows from all this? Something the headlines rarely say.',
        'The wave trick only works when a problem has a hidden pattern that the choreography can use. For most everyday tasks, nobody knows such a pattern.',
        'So a quantum computer will not make your email faster, or your video sharper, or your spreadsheet bigger. For those jobs, it is slower and worse than a laptop.',
        'Think of a submarine. It is not a faster ship. It is a different vehicle, and useless for most transport.',
        'There are three kinds of problems where we know, or hope, that it helps.',
      ],
    },
    {
      title: 'Use one: simulate nature',
      svg: s8,
      lines: [
        'Use number one, and the most promising: simulating nature itself.',
        'Molecules and materials follow quantum rules. Their electrons are linked with each other in a very rich way. So even supercomputers can calculate only small molecules exactly.',
        'A quantum computer speaks the same language. The physicist Richard Feynman proposed this in the early nineteen-eighties: to simulate quantum nature, build a quantum machine.',
        { text: 'The hope: better materials for batteries, catalysts that make fertiliser with far less energy, and a faster search for new medicines.', de: [['catalyst', 'Katalysator'], ['fertiliser', 'Dünger']] },
        'This is a hope, not a result. As far as is publicly known, no quantum computer has yet solved a chemistry problem of practical value that normal computers could not.',
      ],
    },
    {
      title: 'Use two: break encryption',
      svg: s9,
      lines: [
        { text: 'Use number two is the famous one: breaking encryption.', de: [['encryption', 'Verschlüsselung']] },
        { text: 'Much of today\'s internet security rests on one fact. Multiplying two huge prime numbers is easy. Finding them again from the result is practically impossible.', de: [['prime number', 'Primzahl']] },
        'It is like mixing two paints. Stirring them together takes a second. Separating them again is hopeless.',
        'In nineteen ninety-four, the mathematician Peter Shor found a quantum method that does this separation fast. The numbers hide a repeating pattern, and waves are good at finding repeats.',
        'On paper, the lock on online banking, software updates and many secret messages is broken. What is missing is a machine big enough.',
      ],
    },
    {
      title: 'Use three: search and optimise',
      svg: s10,
      quiz: {
        q: 'Which of these tasks is a quantum computer most likely to do better than a normal computer one day?',
        options: [
          { text: 'Calculating a new battery material', correct: true, why: 'A material is made of linked electrons that follow quantum rules. This is exactly the kind of problem with a structure the machine can use.' },
          { text: 'Streaming a film in higher picture quality', why: 'Streaming is moving and unpacking a lot of data. There is no hidden pattern for the wave trick, and normal chips do this very well.' },
          { text: 'Opening a very large spreadsheet more quickly', why: 'That is everyday computing: reading data and adding it up. A quantum computer would be slower and far more expensive here.' },
          { text: 'Storing all the photos of a large company', why: 'Quantum computers are bad at storing data. Qubits lose their state within moments, and reading them destroys it.' },
        ],
        explain: 'Think of a wind tunnel. It is a wonderful tool if you want to know how air flows around a new car, because inside the tunnel, real air does what real air does. You do not calculate the flow, you let nature show it. But a wind tunnel is useless for writing a letter, watching a film or storing your photos. A quantum computer is a kind of wind tunnel for the world of atoms and electrons. Inside it, quantum things behave like the quantum things in a battery material or a medicine. That is why chemistry and materials are its natural home. Films, spreadsheets and photo archives are ordinary data, and for ordinary data an ordinary computer is the better tool, today and in the future.',
      },
      lines: [
        'Use number three is the weakest: searching and optimising. Finding the best route, the best schedule, the best mix of investments.',
        { text: 'For searching without any pattern, there is a proven gain, but a modest one. A search that takes a million steps takes about a thousand quantum steps.', de: [['optimisation', 'Optimierung']] },
        'That sounds great. But quantum steps are far slower and more expensive than normal ones, so most of the gain is eaten up again.',
        'And for logistics, finance or artificial intelligence, a clear advantage has not been shown so far.',
        'So we have one strong candidate, one threat that is proven on paper, and one open question.',
      ],
    },
    {
      title: 'Fragile',
      svg: s11,
      lines: [
        { text: 'So why do we not have these machines yet? Because qubits are among the most fragile things engineers have ever tried to control.', de: [['noise', 'Rauschen (Störungen)']] },
        'A little heat, a vibration, a stray magnetic field, and the needle drifts. The delicate wave pattern is gone.',
        { text: 'This is why one common type sits in a fridge that is colder than outer space: a small fraction of a degree above absolute zero.', de: [['absolute zero', 'absoluter Nullpunkt']] },
        'Even so, today\'s best qubits make an error roughly once in every thousand steps. A normal computer chip practically never does.',
        'A useful calculation needs millions or billions of steps. With one error per thousand, the result would be pure noise.',
      ],
    },
    {
      title: 'Error correction',
      svg: s12,
      lines: [
        { text: 'The answer is error correction. Do not trust a single qubit. Spread the information over many of them.', de: [['error correction', 'Fehlerkorrektur']] },
        'It is like sending an important message with many messengers instead of one. If a few get lost or confused, the message still arrives.',
        { text: 'Many fragile physical qubits together form one reliable logical qubit. Helper qubits keep checking for errors, without ever looking at the data itself.', de: [['logical qubit', 'logisches Qubit']] },
        'The price is high. Depending on the design, one good logical qubit costs hundreds, or even a thousand, physical ones.',
        'So when you read a qubit number in the news, always ask: physical or logical?',
      ],
    },
    {
      title: 'The turning point',
      svg: s13,
      quiz: {
        q: 'What was the real breakthrough at the end of twenty twenty-four?',
        options: [
          { text: 'Adding qubits made the errors fewer, not more', correct: true, why: 'For the first time on a real chip, a bigger group of qubits was more reliable than a smaller one. That is the condition for error correction to work at all.' },
          { text: 'A quantum computer broke the encryption of a bank', why: 'That has not happened. The machines are still about a thousand times too small for it, even by the newest estimates.' },
          { text: 'Quantum chips started to work at room temperature', why: 'No. The common chip type still needs a fridge close to absolute zero, and other types need vacuum chambers and lasers.' },
          { text: 'A quantum computer designed a new medicine alone', why: 'Simulating molecules is the great hope, but no practical chemistry problem has been solved this way so far.' },
        ],
        explain: 'Imagine a choir in which every singer is slightly out of tune. If the singers are bad, a bigger choir just makes a bigger mess: more voices, more wrong notes. But if each singer is good enough, something changes. The small mistakes of one voice are covered by the others, and the bigger the choir, the cleaner the sound. Somewhere between these two cases lies a threshold. For thirty years, quantum engineers were on the wrong side of it: more qubits, more mess. At the end of twenty twenty-four, a chip crossed the line for the first time. Each time the group of qubits was made bigger, the error rate fell by half. Nothing useful was calculated that day. But it showed that the road to large machines is open.',
      },
      lines: [
        'For decades, this plan had a nasty problem. More qubits also meant more places where errors happen. Adding qubits made things worse, not better.',
        { text: 'Unless each single qubit is good enough. Below a certain error rate, the balance tips, and every extra qubit makes the whole more reliable.', de: [['threshold', 'Schwellenwert']] },
        { text: 'In December 2024, a team at Google showed exactly this on a real chip. Each time they made the group of qubits bigger, the error rate fell by half.', say: 'In December twenty twenty-four, a team at Google showed exactly this on a real chip. Each time they made the group of qubits bigger, the error rate fell by half.' },
        'Since then, other groups have reported the same with very different hardware: with single atoms held by laser light, and with electrically charged atoms.',
        'This was the real news. The headline about the age of the universe came from a test task that has no practical use.',
      ],
    },
    {
      title: 'Where we stand',
      svg: s14,
      lines: [
        'Where do we stand at the end of twenty twenty-six? It helps to keep two numbers apart.',
        'The largest machines have between a hundred and about a thousand good physical qubits. Companies report the first few dozen logical qubits.',
        'To break today\'s standard encryption, an estimate from twenty nineteen said: twenty million physical qubits. A new estimate from twenty twenty-five says: fewer than one million.',
        'So the machines are growing, and the requirements are shrinking. The gap is still about a factor of a thousand. But it is closing from both sides.',
        'Company roadmaps promise useful, error-corrected machines around twenty thirty. Remember: a roadmap is a promise, not a fact.',
      ],
    },
    {
      title: 'Harvest now, decrypt later',
      svg: s15,
      lines: [
        'If the machine is years away, why should anyone care today? Because of a simple and nasty strategy.',
        { text: 'It is called: harvest now, decrypt later. An attacker copies encrypted data today, and simply stores it. He cannot read it yet.', de: [['to decrypt', 'entschlüsseln']] },
        'Then he waits. On the day a big enough quantum computer exists, he opens everything he has collected.',
        'For a chat about dinner, that does not matter. But some data must stay secret for twenty or thirty years: health records, state secrets, construction plans.',
        'For such data, the clock is already running.',
      ],
    },
    {
      title: 'The defence',
      svg: s16,
      quiz: {
        q: 'A big enough quantum computer does not exist yet. Why are banks and states changing their encryption already?',
        options: [
          { text: 'Data stolen today can be opened later', correct: true, why: 'Encrypted data can be copied now and stored. If it must stay secret for decades, it has to be protected with the new locks before the machine arrives.' },
          { text: 'Quantum computers are already reading bank data', why: 'They are not. Today\'s machines are about a thousand times too small. The danger lies in the future, but the copying can happen now.' },
          { text: 'The new encryption makes payments much faster', why: 'Speed is not the reason. The new methods are about as fast as the old ones, sometimes a little slower. The reason is safety.' },
          { text: 'The old encryption stops working after ten years', why: 'It does not wear out. It keeps working exactly as before. It only becomes breakable on the day a large quantum computer exists.' },
        ],
        explain: 'Imagine you write a letter today that must stay secret until the year twenty fifty. You lock it in a box. A thief cannot open the box, but he can carry it away and put it on a shelf. Now suppose everyone knows that in ten or fifteen years, a tool will exist that opens this kind of box easily. Then the box is only safe for ten or fifteen years, no matter how well it holds today. The thief just has to be patient. That is why the lock must be changed before the tool exists, not after. And changing every lock in a bank or a government takes many years. So the people who look after long-lived secrets have to start now, although the tool is still on the drawing board.',
      },
      lines: [
        { text: 'The good news: there is a defence, and it needs no quantum technology at all. It is called post-quantum cryptography.', de: [['post-quantum cryptography', 'Post-Quanten-Kryptografie']] },
        'These are new locks, built on mathematical problems where the wave trick finds no pattern, as far as anyone knows. They run on normal computers and phones.',
        'The first official standards were published in the United States in twenty twenty-four. Some browsers and messengers already use the new locks, and you never noticed.',
        'A draft plan of the American standards office says: the old methods should be phased out after twenty thirty, and forbidden after twenty thirty-five.',
        'For you, this means: install updates. For a company: find out where encryption is used, and start with the data that must stay secret longest.',
      ],
    },
    {
      title: 'How to read the headlines',
      svg: s17,
      lines: [
        'Finally, four questions that let you judge any quantum headline within a minute.',
        'One: was the task useful, or was it a test built to make the machine look good? Two: are the qubits physical or logical?',
        'Three: was the comparison fair? Often, someone later finds a better normal method, and the advantage melts away.',
        'Four: is it a published and checked result, or a press release from a company that needs investors?',
        'With these four questions, most of the hype falls apart. And what remains is still remarkable.',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. A quantum computer does not try all answers at once. It lets wrong answers cancel out like waves, and that works only for special problems.',
        'The best candidates are simulating molecules and materials, and breaking today\'s encryption. For everyday computing, it will not replace your laptop.',
        'The big obstacle is errors. Since twenty twenty-four we know that error correction works in practice. But useful machines are still years away.',
        'The one thing to do now is to change the locks, because secrets stolen today can be opened tomorrow.',
        'Tomorrow: AI agents. What happens when a model can act, and not only answer?',
      ],
    },
  ],
  takeaways: [
    'A quantum computer does not try all answers at once. A readout gives one answer. The trick is interference: wrong answers cancel, the right one adds up.',
    'This works only for problems with a hidden pattern. For email, video and spreadsheets, a quantum computer is slower and worse than a laptop.',
    'Best candidates: simulating molecules and materials (a hope, no practical result yet) and breaking today\'s encryption (proven on paper since 1994).',
    'Qubits are fragile: about one error per thousand steps. Error correction bundles many physical qubits into one logical qubit. Always ask which kind is meant.',
    'End of 2024: for the first time, more qubits meant fewer errors. Machines are still about a thousand times too small to break encryption, but the gap is closing.',
    'Data copied today can be decrypted later. The defence, post-quantum cryptography, runs on normal devices and is being rolled out now.',
  ],
  sources: [
    'Google Quantum AI (Nature, December 2024): Quantum error correction below the surface code threshold',
    'Gidney (2025), arXiv 2505.15917: How to factor 2048 bit RSA integers with less than a million noisy qubits; Gidney & Ekerå (2019): 20 million noisy qubits',
    'Shor (1994): Algorithms for quantum computation; Feynman (1982): Simulating physics with computers; Grover (1996) on quantum search',
    'NIST post-quantum standards FIPS 203 to 205 (August 2024) and draft report IR 8547 (phase-out after 2030, disallowed after 2035)',
    'IEEE Spectrum (2026): Next-level quantum computers will almost be useful; company roadmaps (IBM, Quantinuum, Microsoft and others) are announcements, not checked results',
    'The curves in the scene "The turning point" are a sketch, not data. Qubit counts are rounded orders of magnitude',
  ],
};
