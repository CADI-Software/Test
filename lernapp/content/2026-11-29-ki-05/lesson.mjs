import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const row = (y, n, title, sub, l) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="62" rx="14" class="fp"/>
  <text x="52" y="${y + 42}" class="mid tx tb fb">${n}</text>
  <text x="84" y="${y + 27}" class="tm tb">${title}</text>
  <text x="84" y="${y + 48}" class="ts fm">${sub}</text>
</g>`;

// Die Wortreihe: trophy · suitcase · it · big/small, kleine Wörter als Punkte
const WX = { trophy: 70, suitcase: 172, it: 262, last: 338 };
const chip = (x, y, w, t, cls = '', tc = '') => `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="10" class="fp ${cls}"/><text x="${x}" y="${y + 5}" class="mid ts ${tc}">${t}</text>`;
const words = (y, last = 'big', hl = {}) => `
  ${chip(WX.trophy, y, 70, 'trophy', hl.trophy || '')}${chip(WX.suitcase, y, 82, 'suitcase', hl.suitcase || '')}
  ${chip(WX.it, y, 36, 'it', hl.it || 'sb', 'fb tb')}${chip(WX.last, y, last === 'big' ? 44 : 54, last, hl.last || '')}
  ${[120, 224, 296].map((x) => `<circle cx="${x}" cy="${y}" r="4" class="fm"/>`).join('')}`;
const arc = (x1, x2, y, h, cls, sw = '') => `<path d="M${x1} ${y - 20} C${x1} ${y - 20 - h} ${x2} ${y - 20 - h} ${x2} ${y - 20}" class="fn ${cls}"${sw ? ` style="stroke-width:${sw}"` : ''}/>`;

// ---------- 1: A sentence with a trap ----------
const s1 = `
<g ${L(0, 'up')}>
  <text x="200" y="62" class="mid tm">The trophy does not fit in the suitcase</text>
  <text x="200" y="90" class="mid tm">because <tspan class="fb tb">it</tspan> is too big.</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="136" class="mid ts fm">what is too big?</text>
  <text x="200" y="164" class="mid tl tb fd">the trophy</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="216" class="mid tm">… because <tspan class="fb tb">it</tspan> is too <tspan class="fc tb">small</tspan>.</text>
  <text x="200" y="246" class="mid tl tb fa">now it is the suitcase</text>
</g>
${box(274, 'you looked at the other words', 3)}
<text x="200" y="350" class="mid tm tb fb" ${L(4, 'up')}>a model calls this: attention</text>`;

// ---------- 2: A word alone is blurry ----------
const s2 = `
<g ${L(0, 'up')}>${chip(200, 62, 80, 'bank', 'sb', 'fb tb')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="102" width="170" height="64" rx="14" class="fp"/><text x="109" y="130" class="mid ts">sitting on the bank</text><text x="109" y="150" class="mid ts">of a river</text>
  <rect x="206" y="102" width="170" height="64" rx="14" class="fp"/><text x="291" y="130" class="mid ts">an account</text><text x="291" y="150" class="mid ts">at the bank</text>
</g>
<g ${L(2, 'up')}>
  <text x="109" y="192" class="mid ts fd tb">the edge of a river</text><text x="291" y="192" class="mid ts fa tb">a place for money</text>
  <text x="200" y="222" class="mid ts fm">the meaning is in the neighbours</text>
</g>
<g ${L(3, 'up')}>
  <rect x="130" y="244" width="140" height="78" rx="10" class="fk si"/>
  <text x="200" y="268" class="mid ts tb">bank</text>
  <path d="M146 282 H254 M146 296 H240 M146 310 H226" class="fn sm s1"/>
  <text x="286" y="288" class="ts fm">a note card</text>
</g>
<text x="200" y="356" class="mid ts fc" ${L(4, 'up')}>at first, the same card in both sentences</text>`;

// ---------- 3: The old way ----------
const kids = Array.from({ length: 7 }, (_, i) => `<circle cx="${44 + i * 52}" cy="110" r="16" class="fb" style="opacity:${(1 - i * 0.14).toFixed(2)}"/>${i < 6 ? arrow(64 + i * 52, 110, 78 + i * 52, 110, 'm', { size: 6 }) : ''}`).join('');
const s3 = `
<g ${L(0, 'up')}>
  <text x="200" y="48" class="mid ts fm">the old way: one word after the other</text>
  ${kids}
</g>
<g ${L(1, 'up')}>
  <text x="44" y="150" class="mid ts fm">start</text><text x="356" y="150" class="mid ts fm">end</text>
  <text x="200" y="186" class="mid tm tb fb">the telephone game</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="230" class="mid ts">after 200 words:</text>
  <text x="200" y="254" class="mid ts fc tb">the beginning is a blur</text>
</g>
${box(290, 'and nothing can be done at the same time', 3)}`;

// ---------- 4: Everyone can look at everyone ----------
const P = Array.from({ length: 8 }, (_, i) => { const a = ((i * 45 - 90) * Math.PI) / 180; return [200 + 86 * Math.cos(a), 160 + 86 * Math.sin(a)]; });
const all = P.flatMap((p, i) => P.slice(i + 1).map((q) => `<line x1="${p[0].toFixed(0)}" y1="${p[1].toFixed(0)}" x2="${q[0].toFixed(0)}" y2="${q[1].toFixed(0)}" class="sm s1"/>`)).join('');
const s4 = `
<g ${L(0, 'up')}>
  <text x="200" y="40" class="mid ts fm">2017: “Attention Is All You Need”</text>
  ${P.map((p) => `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="11" class="fk si"/>`).join('')}
</g>
<g ${L(1, 'up')}>
  ${P.slice(1).map((q) => `<line x1="${P[0][0].toFixed(0)}" y1="${(P[0][1] + 11).toFixed(0)}" x2="${q[0].toFixed(0)}" y2="${q[1].toFixed(0)}" class="sb"/>`).join('')}
  <circle cx="${P[0][0].toFixed(0)}" cy="${P[0][1].toFixed(0)}" r="11" class="fb"/>
</g>
<g ${L(2, 'up')}>${all}<text x="200" y="284" class="mid ts">a round table, not a queue</text></g>
<g ${L(3, 'up')}>
  <text x="200" y="326" class="mid tl tb fb">the transformer</text>
  <text x="200" y="352" class="mid ts fm">the T in GPT</text>
</g>`;

// ---------- 5: A noisy party ----------
const crowd = [[60, 80], [120, 60], [330, 70], [290, 110], [70, 150], [340, 170], [110, 220], [300, 230], [200, 70], [60, 250], [250, 260], [160, 250]];
const s5 = `
<g ${L(0, 'up')}>
  ${crowd.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" class="fm" style="opacity:.55"/>`).join('')}
  <circle cx="200" cy="160" r="15" class="fb"/><text x="200" y="196" class="mid ts fb tb">you</text>
</g>
<text x="24" y="34" class="ts fm" ${L(1, 'up')}>twenty conversations at once</text>
<g ${L(2, 'up')}>
  <line x1="214" y1="152" x2="322" y2="76" class="sc" style="stroke-width:5"/><circle cx="330" cy="70" r="11" class="fc"/>
  <text x="330" y="48" class="mid ts fc tb">your name</text>
  <line x1="186" y1="164" x2="80" y2="152" class="sb s1"/><line x1="208" y1="174" x2="246" y2="252" class="sb s1"/>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="312" class="mid tm tb">sharing out your listening</text>
  <text x="200" y="338" class="mid ts fm">a lot for what matters, almost nothing for the rest</text>
</g>`;

// ---------- 6: Every word asks ----------
const s6 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>1 of 3: every word asks a question</text>
<g ${L(0, 'up', { d: 3 })}>${words(250)}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="64" width="222" height="56" rx="14" class="fp sb"/>
  <text x="135" y="88" class="mid ts">“I stand for a thing.</text><text x="135" y="106" class="mid ts">Which thing here?”</text>
  <line x1="230" y1="120" x2="258" y2="230" class="sb s1"/>
</g>
<g ${L(2, 'up')}>
  <rect x="280" y="140" width="96" height="56" rx="14" class="fp sm"/>
  <text x="328" y="164" class="mid ts">“What do I</text><text x="328" y="182" class="mid ts">describe?”</text>
  <line x1="338" y1="196" x2="338" y2="230" class="sm s1"/>
</g>
<text x="200" y="322" class="mid tm tb fb" ${L(3, 'up')}>the question = the query</text>`;

// ---------- 7: Every word holds up a sign ----------
const s7 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>2 of 3: every word holds up a sign</text>
<g ${L(0, 'up', { d: 2.5 })}>${words(270)}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="96" width="118" height="56" rx="10" class="fp sd"/><text x="83" y="120" class="mid ts">a thing,</text><text x="83" y="138" class="mid ts">a prize</text>
  <line x1="70" y1="152" x2="70" y2="250" class="sd s1"/>
</g>
<g ${L(1, 'up', { d: 4 })}>
  <rect x="150" y="150" width="118" height="56" rx="10" class="fp sa"/><text x="209" y="174" class="mid ts">a thing,</text><text x="209" y="192" class="mid ts">a container</text>
  <line x1="172" y1="206" x2="172" y2="250" class="sa s1"/>
</g>
<g ${L(2, 'up')}>
  <rect x="282" y="96" width="94" height="36" rx="10" class="fp sm"/><text x="329" y="119" class="mid ts fm">just grammar</text>
  <line x1="298" y1="132" x2="296" y2="264" class="sm s1"/>
</g>
<text x="200" y="340" class="mid tm tb fb" ${L(3, 'up')}>the sign = the key</text>`;

// ---------- 8: The match ----------
const s8 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>3 of 3: question meets sign</text>
<g ${L(0, 'up', { d: 2 })}>${words(250)}</g>
<g ${L(1, 'up')}>
  ${arc(WX.it, WX.trophy, 250, 150, 'sb', 6)}${arc(WX.it, WX.suitcase, 250, 80, 'sb', 2.5)}
  ${arc(WX.it, 224, 250, 30, 'sm s1')}${arc(WX.it, 296, 250, 30, 'sm s1')}
</g>
<g ${L(2, 'up')}>
  <text x="166" y="106" class="mid ts fb tb">most</text><text x="217" y="200" class="mid ts fb">some</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="306" class="mid ts fm">a budget: the shares add up to 100%</text>
  <rect x="24" y="316" width="246" height="16" rx="5" class="fb"/><rect x="272" y="316" width="70" height="16" rx="5" class="fb" style="opacity:.5"/><rect x="344" y="316" width="32" height="16" rx="5" class="fm"/>
  <text x="147" y="354" class="mid ts">trophy</text><text x="307" y="354" class="mid ts">suitcase</text><text x="361" y="354" class="mid ts fm">rest</text>
</g>`;

// ---------- 9: Taking something along ----------
const note = (x, y, title, sub, cls, tc) => `<rect x="${x}" y="${y}" width="150" height="84" rx="10" class="fk ${cls}"/><text x="${x + 75}" y="${y + 30}" class="mid tm tb fb">it</text><text x="${x + 75}" y="${y + 56}" class="mid ts ${tc}">${title}</text><text x="${x + 75}" y="${y + 72}" class="mid ts fm">${sub}</text>`;
const s9 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>then the word takes something home</text>
<g ${L(1, 'up')}>
  ${note(24, 70, 'some thing', 'before', 'si', '')}
  ${arrow(182, 112, 218, 112, 'b')}
  ${note(226, 70, 'the trophy', 'after', 'sd', 'fd tb')}
</g>
<g ${L(2, 'up')}>
  <text x="200" y="196" class="mid ts">the word on the page stays the same</text>
  <text x="200" y="220" class="mid ts fb tb">inside, it now carries its context</text>
</g>
<g ${L(3, 'up')}>
  ${words(280, 'big', { trophy: 'sd', suitcase: 'sd', it: 'sd', last: 'sd' })}
  <text x="200" y="334" class="mid ts fm">every word, at the same time</text>
</g>`;

// ---------- 10: Back to the trap ----------
const s10 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>… because it is too small</text>
<g ${L(0, 'up', { d: 2 })}>${words(230, 'small', { last: 'sc' })}</g>
<g ${L(1, 'up')}>
  <path d="M338 250 C338 286 262 286 262 250" class="fn sc"/>
  <text x="300" y="300" class="mid ts fc">a different signal</text>
</g>
<g ${L(2, 'up')}>
  ${arc(WX.it, WX.suitcase, 230, 80, 'sb', 6)}${arc(WX.it, WX.trophy, 230, 140, 'sm s1')}
  <text x="217" y="186" class="mid ts fb tb">most</text><text x="150" y="96" class="mid ts fm">little</text>
</g>
${box(326, 'nobody wrote this rule: it was learned', 3)}`;

// ---------- 11: Many heads ----------
const headc = (x, a, b, c, l, d) => `
<g ${L(l, 'up', { d })}>
  <rect x="${x}" y="64" width="110" height="130" rx="14" class="fp"/>
  <circle cx="${x + 55}" cy="100" r="18" class="fn s${c} s3"/><circle cx="${x + 49}" cy="97" r="2.5" class="f${c}"/><circle cx="${x + 61}" cy="97" r="2.5" class="f${c}"/>
  <text x="${x + 55}" y="150" class="mid ts">${a}</text><text x="${x + 55}" y="168" class="mid ts">${b}</text>
</g>`;
const s11 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>one question per word is not enough</text>
${headc(24, 'who does', 'what?', 'a', 1, 0.5)}${headc(145, 'what does', '“it” mean?', 'b', 1, 3)}${headc(266, 'what describes', 'what?', 'd', 1, 5.5)}
<text x="200" y="232" class="mid tm tb fb" ${L(2, 'up')}>attention heads, side by side</text>
<g ${L(3, 'up')}>
  <text x="200" y="282" class="mid ts fm">like several people at the same speech:</text>
  <text x="200" y="306" class="mid ts">one for the facts, one for the mood,</text>
  <text x="200" y="326" class="mid ts">one for who is being blamed</text>
</g>`;

// ---------- 12: Layer upon layer ----------
const lay = (i, t, c) => `<rect x="60" y="${250 - i * 54}" width="280" height="42" rx="12" class="fp s${c}"/><text x="200" y="${277 - i * 54}" class="mid ts">${t}</text>`;
const s12 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>repeated in many layers</text>
<g ${L(0, 'up', { d: 2 })}>${lay(0, '', 'm')}${lay(1, '', 'm')}${lay(2, '', 'm')}${lay(3, '', 'm')}</g>
<g ${L(1, 'up')}>${arrow(36, 290, 36, 96, 'b')}</g>
<g ${L(2, 'up')}>
  <text x="200" y="277" class="mid ts">grammar</text><text x="200" y="223" class="mid ts">who does what</text>
  <text x="200" y="169" class="mid ts">the meaning of the sentence</text><text x="200" y="115" class="mid ts fb tb">topic and intent</text>
  <text x="200" y="318" class="mid ts fm">roughly speaking</text>
</g>
<text x="200" y="356" class="mid ts" ${L(3, 'up')}>dozens of layers, each with dozens of heads</text>`;

// ---------- 13: Why it was a breakthrough ----------
const s13 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>two reasons for the breakthrough</text>
<g ${L(1, 'up')}>
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${42 + i * 28.7}" cy="130" r="6" class="${i === 0 || i === 11 ? 'fb' : 'fm'}"/>`).join('')}
  <path d="M358 122 C358 50 42 50 42 122" class="fn sb"/>
  <text x="200" y="164" class="mid ts tb">1 distance no longer matters</text>
</g>
<g ${L(2, 'up')}>
  ${Array.from({ length: 12 }, (_, i) => arrow(42 + i * 28.7, 196, 42 + i * 28.7, 226, 'a', { size: 6 })).join('')}
  <text x="200" y="256" class="mid ts tb">2 all words at the same time</text>
  <text x="200" y="278" class="mid ts fm">a perfect fit for modern chips</text>
</g>
${box(306, 'this made training on huge amounts of text possible', 3)}`;

// ---------- 14: The context window ----------
const blocks = Array.from({ length: 14 }, (_, i) => `<rect x="${24 + i * 25.4}" y="96" width="20" height="44" rx="4" class="${i < 4 ? 'fm' : 'fa'}" style="opacity:${i < 4 ? 0.25 : 0.85}"/>`).join('');
const s14 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>the room has a size</text>
<g ${L(0, 'up', { d: 2 })}>
  ${blocks}
  <rect x="121" y="84" width="258" height="68" rx="10" class="fn sb s3"/>
  <text x="250" y="74" class="mid ts fb tb">the context window</text>
</g>
<g ${L(1, 'up')}>
  <text x="70" y="172" class="mid ts fc tb">outside:</text><text x="70" y="190" class="mid ts fc">gone</text>
  <text x="250" y="176" class="mid ts">inside: everything can be looked at</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="214" width="352" height="74" rx="14" class="fp"/>
  <text x="200" y="242" class="mid ts">a very long chat: the beginning drops out</text>
  <text x="200" y="266" class="mid ts">your last conversation: not in the room</text>
</g>
<text x="200" y="330" class="mid ts fm" ${L(3, 'up')}>large today, whole books. But never endless</text>`;

// ---------- 15: Looking is costly ----------
const gridd = (x0, y0, n, s, c) => Array.from({ length: n * n }, (_, i) => `<circle cx="${x0 + (i % n) * s}" cy="${y0 + Math.floor(i / n) * s}" r="${s / 4}" class="f${c}"/>`).join('');
const s15 = `
<text x="200" y="40" class="mid ts fm" ${L(0, 'up')}>every word looks at every other word</text>
<g ${L(1, 'up')}>
  ${gridd(52, 82, 4, 18, 'a')}<text x="79" y="176" class="mid ts">4 words</text><text x="79" y="194" class="mid ts fa tb">16 looks</text>
  ${gridd(180, 70, 8, 18, 'b')}<text x="243" y="226" class="mid ts">8 words</text><text x="243" y="244" class="mid ts fb tb">64 looks</text>
</g>
<text x="200" y="284" class="mid tm tb" ${L(2, 'up')}>twice the text, four times the looks</text>
${box(306, 'a bigger room is much more work', 3)}`;

// ---------- 16: Two honest limits ----------
const s16 = `
<g ${L(0, 'up')}>
  <text x="200" y="44" class="mid ts fm">the name is misleading</text>
  <text x="200" y="70" class="mid ts">not concentration, not awareness: only weighting</text>
</g>
<g ${L(1, 'up')}>
  <path d="M50 110 V230 H350" class="fn sm"/>
  <path d="M50 124 C130 126 150 204 200 204 S 270 126 350 124" class="fn sb s3"/>
  <text x="58" y="250" class="ts fm">start</text><text x="200" y="250" class="mid ts fm">middle</text><text x="342" y="250" class="end ts fm">end</text>
  <text x="58" y="102" class="ts fm">how well a long text is used</text>
</g>
<text x="200" y="150" class="mid ts fc tb" ${L(2, 'up')}>lost in the middle</text>
${box(280, 'it cannot tell whose text it is looking at', 3)}
<text x="200" y="350" class="mid ts fc" ${L(3, 'up', { d: 4 })}>a hidden instruction is read like yours</text>`;

// ---------- 17: What this means for you ----------
const s17 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>when you use a model</text>
${row(40, '1', 'put it in the room', 'paste the text, the numbers, the background', 1)}
${row(108, '2', 'start or end', 'the key instruction, not in the middle', 2)}
${row(176, '3', 'new topic, new chat', 'old text still pulls on the answer', 3)}
${row(244, '4', 'precise words', 'they are the signs the others look for', 4)}`;

// ---------- 18: The short version ----------
const s18 = `
${box(40, 'a word alone is blurry: its neighbours decide', 0)}
${box(96, 'attention: ask, compare with the signs, take along', 1)}
${box(152, 'many heads, many layers, one room', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="250" class="mid ts fm">tomorrow: innovation</text>
  <text x="200" y="278" class="mid tm tb">humanoid robots: real or demo?</text>
</g>`;

export default {
  id: '2026-11-29-ki-05',
  date: '2026-11-29',
  area: 'ki',
  series: 'Understanding AI',
  episode: 3,
  title: 'Attention: how a language model decides what matters',
  hook: 'One idea, no maths. Every word asks a question into the room, the others hold up signs, and the best matches get listened to. That is the heart of every chat assistant.',
  level: 1,
  poster: 7,
  voice: 'female',
  scenes: [
    {
      title: 'A sentence with a trap',
      svg: s1,
      lines: [
        'Read this sentence. The trophy does not fit in the suitcase, because it is too big.',
        'What is too big? The trophy, of course. You did not even have to think.',
        'Now change one word. The trophy does not fit in the suitcase, because it is too small. Suddenly, it is the suitcase.',
        'You solved this by looking at the other words in the sentence. A language model has to do the same.',
        { text: 'The part that does this is called attention. It is the one idea of today. No formulas, I promise.', de: [['attention', 'Aufmerksamkeit']] },
      ],
    },
    {
      title: 'A word alone is blurry',
      svg: s2,
      lines: [
        'Why is this needed at all? Because a word alone is a blurry thing.',
        'Take the word bank. Sitting on the bank of a river. Or opening an account at the bank. The same four letters, two different things.',
        { text: 'Which one is meant is not in the word. It is in its neighbours. This is called context.', de: [['context', 'Kontext']] },
        'In the first AI episode, we saw that a model turns each word into a list of numbers. Think of it as a note card that describes the word.',
        'At the start, the card for bank is the same in both sentences. Something has to rewrite it, depending on the neighbours.',
        'That rewriting is the job of attention. Without it, the model would treat every bank, every it and every she as the same thing everywhere.',
      ],
    },
    {
      title: 'The old way: whispering down a line',
      svg: s3,
      lines: [
        'Until a few years ago, language models read a text the way we read aloud: one word after the other.',
        { text: 'Each word passed a short summary on to the next one. Like the telephone game, where a message is whispered down a line of children.', de: [['telephone game', 'Stille Post']] },
        'You know how that ends. After twenty children, the message has changed. After two hundred words, the beginning of the text was a blur.',
        'And there was a second problem. One word after the other means that nothing can be done at the same time. So training was slow.',
        'These older models could translate short sentences quite well. But they lost the thread in long ones, exactly where language gets interesting.',
      ],
    },
    {
      title: 'Everyone can look at everyone',
      svg: s4,
      lines: [
        { text: 'In 2017, eight researchers, most of them at Google, published a paper with a bold title: Attention Is All You Need.', say: 'In twenty seventeen, eight researchers, most of them at Google, published a paper with a bold title: Attention Is All You Need.' },
        'Their idea: drop the whispering line. Let every word look directly at every other word, however far away it is.',
        'Picture a round table, not a queue. Everyone can see everyone, and all of them can speak at the same moment.',
        { text: 'This design is called the transformer. It is the T in GPT, and it is inside every large language model today.', say: 'This design is called the transformer. It is the T in G P T, and it is inside every large language model today.', de: [['transformer', 'Transformer-Architektur']] },
        'The title was a small provocation. It said: you can throw away the rest. Looking around is enough. It turned out to be right.',
      ],
    },
    {
      title: 'A noisy party',
      svg: s5,
      lines: [
        'But how does a word know where to look? Here is a picture that helps: a noisy party.',
        'Twenty conversations run at the same time. You cannot follow all of them. And you do not have to.',
        'Someone across the room says your name, and at once you tune in. Most of the noise you ignore. A few voices get nearly all of your listening.',
        'That is all attention means here: sharing out your listening. A lot for what matters to you, and almost nothing for the rest.',
        'Nobody at the party tells you whom to listen to. You do it yourself, depending on what you are looking for. Keep that in mind for the next step.',
      ],
    },
    {
      title: 'Step one: every word asks',
      svg: s6,
      lines: [
        'Now back into our sentence. Every word does three small things. First: it asks a question into the room.',
        'The word it asks something like: I stand for a thing. Which thing here could that be?',
        'The word big asks something else: who or what is being described by me?',
        { text: 'In the technical language, this question is called the query. But a question is all it is.', de: [['query', 'Anfrage']] },
        'Every single word sends out such a question. Even the small ones. And all of them at the same moment.',
      ],
    },
    {
      title: 'Step two: every word holds up a sign',
      svg: s7,
      lines: [
        'Second: every word holds up a sign that says what it has to offer.',
        'The trophy holds up: I am a thing, a prize. The suitcase holds up: I am a thing, a container.',
        'Small words like the, and does, hold up signs too. But theirs say little more than: I am grammar.',
        { text: 'This sign is called the key. Question and sign, query and key. That is all the vocabulary you need.', de: [['key', 'Schlüssel']] },
        'Note that the sign is not the whole word. It is only the part that helps the others to decide: is this what I am looking for?',
      ],
    },
    {
      title: 'Step three: the match',
      svg: s8,
      quiz: {
        q: 'In "The dog chased the cat because it was hungry", the word "it" listens most to "dog". What does that mean in the picture of the room?',
        options: [
          { text: 'The sign held up by "dog" fits the question of "it" best', correct: true, why: 'Listening follows the match between question and sign. The word "it" asks which animal could be the hungry one, and the sign of "dog" answers that best.' },
          { text: 'The word "dog" stands closest to "it" in the sentence', why: 'Distance plays no part at the round table. And here "cat" is in fact closer to "it" than "dog" is. The match decides, not the place.' },
          { text: 'The word "dog" is the most important word of the sentence', why: 'There is no single most important word. Every word shares out its own listening. The word "chased" may listen mostly to quite different words.' },
          { text: 'The word "it" has been swapped for "dog" in the text', why: 'Nothing in the text changes. The word "it" stays where it is. Only its note card inside the model is rewritten, with what it took from "dog".' },
        ],
        explain: 'Go back to the party. You are looking for someone who can help you move house on Saturday. You ask into the room. One person holds up a sign that says: I have a van and I am free on Saturday. Another one holds up: I like dancing. You will listen to the first one, even if that person stands at the far end of the room and the dancer is right next to you. And your friend, who is looking for a dance partner, will listen to the dancer. So there is no best person in the room, only a best match for each question. That is all it means when one word listens most to another: its question and that sign fit.',
      },
      lines: [
        'Third: the match. The question from it is compared with every sign in the room.',
        'Where question and sign fit well, the word listens closely. Where they do not fit, it hardly listens at all.',
        { text: 'So it gives most of its listening to trophy, some to suitcase, and almost nothing to the rest. These shares are called attention weights.', de: [['attention weight', 'Gewichtung']] },
        'The shares always add up to a hundred percent. Attention is a budget. More for one word means less for the others.',
        'Notice that nothing is switched off completely. Even the small words get a tiny share. The model keeps a little of everything, and a lot of what fits.',
      ],
    },
    {
      title: 'Taking something along',
      svg: s9,
      lines: [
        'And then? The word takes something home from those it listened to.',
        'Its note card is rewritten. Before, it said: it, some thing. Now it says: it, meaning the trophy.',
        'The word on the page has not changed. But inside the model, it now carries a piece of its context with it.',
        'This happens for every word in the sentence, all at the same time. After one round, no word is alone any more.',
        'So the model never looks up a word in some dictionary. It builds the meaning fresh, for this one sentence, out of the neighbours.',
      ],
    },
    {
      title: 'Back to the trap',
      svg: s10,
      lines: [
        'Now we can explain the trap from the beginning. Swap big for small.',
        'The word small sends a different signal into the room. With it, the question from it now fits the sign of the suitcase better.',
        'The shares flip. Most of the listening goes to suitcase, and the note card of it is rewritten the other way.',
        'Nobody wrote a rule for this. The questions and the signs were learned in training, by turning billions of dials until the guesses got less wrong.',
        'This is why a model can handle sentences that nobody has ever written before. It does not need to know the sentence. It needs the habit of asking and matching.',
      ],
    },
    {
      title: 'Many heads',
      svg: s11,
      lines: [
        'One question per word is not enough. A word has several things to find out at once.',
        'Who is doing something here? What does this it refer to? Which describing word belongs to which thing?',
        { text: 'So the model runs many of these listening rounds side by side. Each one is called an attention head, and each has learned its own kind of question.', de: [['attention head', 'Aufmerksamkeitskopf']] },
        'Think of several people listening to the same speech. One listens for the facts, one for the mood, one for who is being blamed. Together they catch far more.',
        'Researchers who looked inside such models did find heads with clear jobs. For example, one that links a word like it to the thing it stands for.',
      ],
    },
    {
      title: 'Layer upon layer',
      svg: s12,
      quiz: {
        q: 'Why does a model use many attention heads in each layer, and not just one?',
        options: [
          { text: 'A word has several questions, and each head follows one', correct: true, why: 'One head can share out its listening in only one way. To find out who acts, what "it" means and what describes what, several ways are needed side by side.' },
          { text: 'As a safety copy, in case one of the heads makes a mistake', why: 'Copies would all listen to the same words and add nothing. The heads are useful because they are different: each has learned another kind of question.' },
          { text: 'Each head reads a different part of the text, to save time', why: 'The text is not divided up. Every head sees the whole room. What differs is not where they look from, but what they are looking for.' },
          { text: 'One head per word, so that each word gets its own listener', why: 'The number of heads is fixed and has nothing to do with the length of the text. Every single word uses all of the heads at the same time.' },
        ],
        explain: 'Imagine a detective who enters a room and may ask only one question: who was here last night? He learns something, but not enough. A second detective asks: what is missing? A third one asks: which window was open? Each of them walks through the same room and looks at the same things, but with a different question in mind, so each one notices something else. Afterwards they put their notes together. Attention heads work like this team. They are not copies of one detective, and they do not split the room between them. And the team has the same size, whether the room is small or large.',
      },
      lines: [
        { text: 'And it does not happen only once. The whole thing is repeated in many layers, one on top of the other.', de: [['layer', 'Schicht']] },
        'In each layer, all words look around, rewrite their cards, and pass them up. The next layer works with the richer cards.',
        'Roughly speaking, the lower layers sort out grammar, the middle ones who does what, and the upper ones meaning and intent.',
        'It is like editing a text in several rounds. First the spelling, then the sentences, then the argument. Large models have dozens of layers, each with dozens of heads.',
      ],
    },
    {
      title: 'Why it was a breakthrough',
      svg: s13,
      lines: [
        'Why was this such a breakthrough? For two reasons.',
        'First, distance no longer matters. The last word of a page can look straight at the first one. Nothing is whispered down a line.',
        'Second, all words are handled at the same time. That is a perfect fit for modern chips, which do thousands of small sums in parallel.',
        'Only this made it possible to train on huge amounts of text. Without attention, there would be no chat assistants as we know them.',
        'The older designs are almost gone today. Text, images, sound, even the folding of proteins: the same idea is now used for all of them.',
      ],
    },
    {
      title: 'The room has a size',
      svg: s14,
      quiz: {
        q: 'In a very long chat, a model suddenly ignores a rule you gave at the very beginning. Which explanation fits the picture of the room best?',
        options: [
          { text: 'The beginning has dropped out of the context window', correct: true, why: 'The model can only look at what is in the room. In a very long chat, the oldest text can fall outside. Then the rule is not weaker. It is simply not there.' },
          { text: 'The model has become tired after so many answers', why: 'It feels like that, but nothing wears out. Every answer is worked out afresh from the text in the room. What changes over time is only what that text is.' },
          { text: 'The model decided that the rule was no longer useful', why: 'To weigh a rule, the model would have to look at it. A rule outside the room cannot be weighed, kept or dropped. It plays no part at all.' },
          { text: 'Your later messages have overwritten the rule in its training', why: 'Chatting does not turn any dials. Training happened before, and it is separate. Within a chat, only the text in the room changes, never the model itself.' },
        ],
        explain: 'Picture a meeting in a room with one whiteboard. Whatever is on the board, everyone can look at. The board is full, so to write something new, the oldest lines at the top are wiped off. An hour ago, someone wrote at the very top: please speak English only. Now that line has been wiped. A colleague who arrives and reads the board has no chance of knowing the rule. He is not tired, he is not being stubborn, and nobody changed his mind. The sentence is just not on the board any more. The fix is the same as in the meeting: write the rule onto the board again. In a chat, that means repeating the important instruction, or starting a fresh chat with it at the top.',
      },
      lines: [
        { text: 'The room has a size. It is called the context window: the amount of text the model can look at in one go.', de: [['context window', 'Kontextfenster']] },
        'Whatever is inside, every word can look at. Whatever is outside does not exist for the model. Not faded, not half remembered. Gone.',
        'That is why a model can lose the beginning of a very long chat. And it knows nothing about your last conversation, unless that text is put into the room again.',
        'Today these windows are large. They hold whole books. But they are never endless.',
        'When a chat app seems to remember you, it is because earlier text or notes were quietly placed into the room again.',
      ],
    },
    {
      title: 'Looking is costly',
      svg: s15,
      lines: [
        'Looking has a price. Every word looks at every other word.',
        { text: 'With 4 words, that is 16 looks. With 8 words, it is already 64. With a thousand words, a million.', say: 'With four words, that is sixteen looks. With eight words, it is already sixty-four. With a thousand words, a million.' },
        'Twice as much text means four times as many looks. That is one reason why very long inputs are slower and cost more.',
        'Engineers have found many tricks to soften this. But the basic rule stays: a bigger room is much more work.',
        'It is also why a short, clear question is answered faster than a long, wandering one.',
      ],
    },
    {
      title: 'Two honest limits',
      svg: s16,
      lines: [
        'Two honest limits. First: the name is misleading. This attention is not concentration, and not awareness. It is a way of sharing out weight. Nothing more.',
        'Second: a large room is not used evenly. Studies have found that models often use the start and the end of a long text better than the middle.',
        'Researchers call this lost in the middle. Newer models are better at it, but it is still worth keeping in mind.',
        'And the model cannot tell whose text it is looking at. An instruction hidden in a web page is read just like yours. That is a real security problem.',
      ],
    },
    {
      title: 'What this means for you',
      svg: s17,
      quiz: {
        q: 'You want a model to summarise a 40-page report with a focus on the costs. Where is your instruction placed best, according to this episode?',
        options: [
          { text: 'At the very start or the very end, in clear words', correct: true, why: 'These are the places a model uses most reliably in a long text. And clear words such as costs act as the signs that the rest of the text can match.' },
          { text: 'In the middle of the report, next to the chapter on costs', why: 'It sounds logical to put it where the costs are. But the middle of a long text is the part that models use least reliably. The instruction could get lost.' },
          { text: 'In a separate chat, so that the report stays clean', why: 'A separate chat is a separate room. The model that reads the report there cannot see your instruction, and the other one cannot see the report.' },
          { text: 'Nowhere: the model sees from the report what matters', why: 'The model shares out its listening by what it has learned, not by your goal. It cannot know that you care about the costs unless that is in the room.' },
        ],
        explain: 'Imagine you hand a colleague a thick folder and want only one thing from it: what will this cost us? You would not hide a sticky note with that question on page 23. He might read past it. You would not tell a different colleague in a different office. And you would not say nothing and hope he guesses. You would say it as you hand the folder over, or write it on the cover, or both. The first and the last thing a reader sees stay with him best. For a model, the same holds, for a slightly different reason: the start and the end of a long text are the parts it uses most reliably. So the instruction belongs there, and in plain words.',
      },
      lines: [
        'What does all of this mean when you use such a model? Four practical things.',
        'One: put what matters into the room. The model can only look at what is there. Paste the text, the numbers, the background.',
        'Two: put your most important instruction at the very start or the very end. Not in the middle of a long document.',
        'Three: for a new topic, open a new chat. Old text in the room still gets looked at, and it pulls the answer in old directions.',
        'Four: use precise words. They are the signs that all the other words will look for.',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. A word alone is blurry. Its meaning sits in its neighbours.',
        'Attention lets every word ask a question, compare it with the signs of all the others, and take something along from the best matches.',
        'Many heads ask different questions, and many layers repeat this. The room they look around in is the context window.',
        'Tomorrow we turn to innovation: humanoid robots, and what is real and what is only a demo.',
      ],
    },
  ],
  takeaways: [
    'A word alone is blurry. What it means is decided by its neighbours, the context.',
    'Attention in three steps: every word asks a question, every word holds up a sign, and where the two match, the word listens closely.',
    'The listening is a budget that adds up to 100%. Afterwards the word carries a piece of its context with it.',
    'Many heads ask different questions side by side, and many layers repeat the whole thing. Nobody wrote the rules: they were learned.',
    'The model can only look at what is inside the context window. What is outside does not exist for it.',
    'For you: put what matters into the chat, place the key instruction at the start or the end, and open a new chat for a new topic.',
  ],
  sources: [
    'Vaswani et al. (2017): Attention Is All You Need (the transformer)',
    'Levesque, Davis & Morgenstern (2012): The Winograd Schema Challenge (the trophy and the suitcase)',
    'Liu et al. (2023): Lost in the Middle: How Language Models Use Long Contexts',
    'Clark et al. (2019): What Does BERT Look At? An Analysis of BERT’s Attention (what different heads pick up)',
    'The questions and signs in words are a picture. Inside the model, they are lists of numbers, and the shares shown here are illustrations',
  ],
};
