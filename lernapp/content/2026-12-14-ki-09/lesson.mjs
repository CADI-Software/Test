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
const card = (x, y, h, bc, c, t1, t2, t3 = '') => `
  <rect x="${x}" y="${y}" width="170" height="${h}" rx="14" class="fp s${bc}"/>
  <text x="${x + 85}" y="${y + 30}" class="mid tm tb f${c}">${t1}</text>
  <text x="${x + 85}" y="${y + 56}" class="mid ts">${t2}</text>
  ${t3 ? `<text x="${x + 85}" y="${y + 76}" class="mid ts">${t3}</text>` : ''}`;
const q = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fb">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const who = (y, what, by, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="40" rx="10" class="fp ${c === 'c' ? 'sc' : ''}"/><text x="40" y="${y + 25}" class="ts tb">${what}</text><text x="360" y="${y + 25}" class="end ts f${c}">${by}</text></g>`;
const rbox = (x, y, w, t, c = 'i', h = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="fp s${c}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="mid ts">${t}</text>`;
const tier = (y, w, c, t, sub, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="${200 - w / 2}" y="${y}" width="${w}" height="50" rx="10" class="fp s${c}"/><text x="200" y="${y + 21}" class="mid ts tb f${c}">${t}</text><text x="200" y="${y + 40}" class="mid ts">${sub}</text></g>`;

// ---------- 1 ----------
const s1 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>who says yes before it goes public?</text>
${who(42, 'a new medicine', 'an authority', 'd', 0, { d: 1.5 })}
${who(88, 'a new aircraft', 'an authority', 'd', 0, { d: 6 })}
${who(134, 'a frontier AI model', 'the company itself', 'c', 1)}
<text x="200" y="204" class="mid ts" ${L(2, 'up')}>rules exist: young, with gaps, different everywhere</text>
${chips([['the labs', 24, 100], ['governments', 136, 120], ['chip makers', 268, 108]], 224, 3, 'fb')}
<text x="200" y="304" class="mid ts tb fb" ${L(4, 'up')}>and one lever that nobody holds yet</text>`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>why AI is hard to control</text>
${row(40, '1', 'it is general', 'one model: poems and cyber attacks', 1)}
${row(108, '2', 'it is fast', 'a law: years · a new model: months', 2)}
${row(176, '3', 'it is hard to see', 'a file that can be copied', 3)}
<g ${L(4, 'up')}>
  <text x="24" y="279" class="ts">the labs know</text><rect x="150" y="266" width="210" height="16" rx="4" class="fb"/>
  <text x="24" y="307" class="ts">authorities know</text><rect x="150" y="294" width="60" height="16" rx="4" class="fm"/>
  <text x="200" y="340" class="mid ts fm">knowledge about the models (a sketch)</text>
</g>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>lever 1: the labs</text>
<text x="200" y="50" class="mid ts" ${L(0, 'up', { d: 2 })}>only a handful can build frontier models</text>
${box(64, 'a published safety policy: a promise', 1, {}, 'ts tb fb')}
<g ${L(2, 'up')}>${rbox(24, 124, 100, 'new model')}${arrow(128, 144, 146, 144, 'm', { size: 7 })}${rbox(150, 124, 226, 'test for dangerous abilities', 'b')}</g>
<g ${L(3, 'up')}>${rbox(24, 186, 170, 'safe enough: release', 'd')}${rbox(206, 186, 170, 'too risky: hold back', 'c')}</g>
<g ${L(4, 'up')}>
  <text x="200" y="268" class="mid ts">who wrote the rules? who tests? who decides?</text>
  <text x="200" y="296" class="mid tm tb fc">the same company</text>
</g>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the weak point: marking your own homework</text>
${chips([['writes the rules', 24, 124], ['runs the tests', 154, 112], ['decides', 272, 104]], 40, 0, 'fb', 2)}
<g ${L(1, 'up')}>
  <path d="M344 100 V178" class="fn sm s3 dash"/><text x="376" y="96" class="end ts fm">release</text>
  <text x="24" y="119" class="ts">lab A</text><rect x="70" y="106" width="250" height="16" rx="4" class="fb"/>
  <text x="24" y="145" class="ts">lab B</text><rect x="70" y="132" width="222" height="16" rx="4" class="fa"/>
  <text x="24" y="171" class="ts">lab C</text><rect x="70" y="158" width="196" height="16" rx="4" class="fe"/>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="212" class="mid ts">careful testing costs weeks</text>
  <text x="200" y="236" class="mid ts tb fc">the pressure points one way: faster</text>
</g>
<text x="200" y="272" class="mid ts fm" ${L(3, 'up')}>a voluntary promise can be rewritten</text>
${box(292, '“we cannot solve this alone”', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>lever 2: governments</text>
<text x="200" y="50" class="mid ts" ${L(0, 'up', { d: 2 })}>rules that bind everyone, with penalties</text>
${row(66, 'EU', 'one large rulebook', 'the AI Act', 2, {}, 'a')}
${row(134, 'US', 'a patchwork', 'state laws, no general federal law', 2, { d: 3.5 }, 'b')}
${row(202, 'CN', 'tight state control', 'including what a model may say', 3, {}, 'c')}
<text x="200" y="300" class="mid ts tb fb" ${L(1, 'up')}>three powers, three styles</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the AI Act: sorted by risk</text>
${tier(40, 160, 'c', 'banned', 'social scoring', 2)}
${tier(98, 236, 'b', 'high risk', 'hiring · loans · medicine', 3)}
${tier(156, 300, 'a', 'must be labelled', 'chatbots · deepfakes', 4)}
${tier(214, 352, 'd', 'no duties', 'most of AI', 4, { d: 4 })}
<g ${L(1, 'up')}>
  <text x="200" y="300" class="mid ts tb fb">the question: what is it used for?</text>
  <text x="200" y="324" class="mid ts fm">how badly can it go wrong for people?</text>
</g>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the big general models</text>
<text x="200" y="50" class="mid ts" ${L(0, 'up', { d: 3 })}>no single use → a chapter of their own</text>
<g ${L(1, 'up')}>
  <rect x="24" y="64" width="352" height="54" rx="12" class="fp sa"/>
  <text x="200" y="86" class="mid ts tb fa">all general models</text>
  <text x="200" y="106" class="mid ts">document how it was built · respect copyright</text>
  <path d="M60 226 H340" class="fn sm s3"/><circle cx="110" cy="226" r="7" class="fa"/>
  <text x="110" y="212" class="mid ts tb">Aug 2025</text><text x="110" y="250" class="mid ts fm">duties apply</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="126" width="352" height="54" rx="12" class="fp sc"/>
  <text x="200" y="148" class="mid ts tb fc">the most powerful ones</text>
  <text x="200" y="168" class="mid ts">test serious risks · secure · report incidents</text>
</g>
<g ${L(3, 'up')}>
  <circle cx="290" cy="226" r="7" class="fb"/><text x="290" y="212" class="mid ts tb">Aug 2026</text><text x="290" y="250" class="mid ts fm">fines possible</text>
  <text x="200" y="296" class="mid tm tb fb">up to 3 % of worldwide revenue</text>
</g>
<text x="200" y="332" class="mid ts fm" ${L(4, 'up')}>how strictly? Nobody knows yet</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the delay</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M40 70 H360" class="fn sm s3"/><circle cx="80" cy="70" r="7" class="fm"/>
  <text x="80" y="56" class="mid ts tb">Aug 2026</text><text x="40" y="94" class="ts fm">planned start</text>
</g>
${chips([['standards not ready', 24, 160], ['industry wants time', 192, 160]], 112, 1)}
<g ${L(2, 'up')}>
  <path d="M73 63 L87 77 M87 63 L73 77" class="fn sc s3"/>
  <circle cx="230" cy="70" r="7" class="fb"/><text x="230" y="56" class="mid ts tb fb">Dec 2027</text><text x="230" y="94" class="mid ts fm">new start</text>
  <circle cx="330" cy="70" r="7" class="fb"/><text x="330" y="56" class="mid ts tb fb">Aug 2028</text><text x="330" y="94" class="mid ts fm">in products</text>
</g>
<g ${L(3, 'up')}>
  ${card(24, 164, 92, 'c', 'c', 'critics', 'a retreat', 'under pressure')}
  ${card(206, 164, 92, 'd', 'd', 'supporters', 'unusable rules', 'protect nobody')}
</g>
<text x="200" y="304" class="mid ts tb fb" ${L(4, 'up')}>a law on paper ≠ a law that is enforced</text>`;

// ---------- 9 ----------
const grid = Array.from({ length: 30 }, (_, i) => {
  const c = i % 10, r = Math.floor(i / 10), x = 60 + c * 28, y = 62 + r * 28;
  const hi = (r === 1 && c === 0) ? 'CA' : (r === 0 && c === 9) ? 'NY' : '';
  return hi ? `<rect x="${x}" y="${y}" width="22" height="22" rx="5" class="fb"/><text x="${x + 11}" y="${y + 16}" class="mid ts tb fk">${hi}</text>` : `<rect x="${x}" y="${y}" width="22" height="22" rx="5" class="fp"/>`;
}).join('');
const s9 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the United States: a patchwork</text>
<text x="200" y="48" class="mid ts fc" ${L(0, 'up', { d: 3 })}>no general federal AI law</text>
<g ${L(1, 'up')}>${grid}</g>
${chips([['publish the safety plan', 24, 176], ['report incidents', 208, 130]], 158, 2, 'fb')}
${chips([['protect whistleblowers', 115, 170]], 198, 2, 'fb', 3)}
<g ${L(3, 'up')}>
  ${rbox(24, 248, 150, 'federal government')}${arrow(180, 266, 220, 266, 'c', { size: 7 })}${rbox(226, 248, 150, 'state laws', 'b')}
  <text x="200" y="308" class="mid ts fm">wants to override them · Congress has not agreed</text>
</g>
<text x="200" y="342" class="mid ts tb fb" ${L(4, 'up')}>the real fight: who may make the rules?</text>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>China: state control</text>
<text x="200" y="48" class="mid ts" ${L(0, 'up', { d: 2 })}>a third way, and early</text>
<g ${L(1, 'up')}>${rbox(24, 64, 76, 'model')}${arrow(104, 84, 126, 84, 'm', { size: 7 })}${rbox(130, 64, 168, 'register with the state', 'c')}${arrow(302, 84, 322, 84, 'm', { size: 7 })}${rbox(326, 64, 50, 'public')}</g>
${chips([['AI content: labelled', 24, 170], ['rules for content', 202, 150]], 126, 2)}
<g ${L(3, 'up')}>
  ${card(24, 184, 86, 'a', 'a', 'goal 1', 'safety for users')}
  ${card(206, 184, 86, 'c', 'c', 'goal 2', 'political control', 'of content')}
</g>
<g ${L(4, 'up')}>
  <text x="200" y="306" class="mid ts">who controls AI?</text>
  <text x="200" y="332" class="mid ts tb fb">always also: for what purpose?</text>
</g>`;

// ---------- 11 ----------
const link = (x, t, sub) => `<rect x="${x}" y="84" width="108" height="56" rx="12" class="fp sb"/><text x="${x + 54}" y="107" class="mid ts tb fb">${t}</text><text x="${x + 54}" y="128" class="mid ts">${sub}</text>`;
const s11 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>lever 3: chips</text>
<text x="200" y="48" class="mid ts" ${L(0, 'up', { d: 2 })}>not a law. Hardware</text>
<text x="200" y="72" class="mid ts fm" ${L(1, 'up')}>a frontier model: many thousands of special chips</text>
<g ${L(2, 'up')}>${link(24, 'design', 'one US firm')}${link(146, 'production', 'Taiwan')}${link(268, 'machines', 'one Dutch firm')}</g>
${who(152, 'software', 'copied in seconds', 'm', 3)}
${who(196, 'a chip factory', 'years and billions', 'b', 3, { d: 2.5 })}
<g ${L(4, 'up')}>
  <text x="200" y="262" class="mid ts tb fc">export controls</text>
  ${rbox(24, 274, 130, 'advanced chips', 'b', 36)}${arrow(160, 292, 190, 292, 'm', { size: 7 })}
  <path d="M200 270 V314" class="fn sc s3 dash"/>${rbox(270, 274, 106, 'China', 'i', 36)}
  <text x="200" y="340" class="mid ts fm">the rules: tighter, looser, tighter again</text>
</g>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>one more tool: public testers</text>
<g ${L(1, 'up')}>
  ${rbox(24, 54, 80, 'lab')}${arrow(110, 74, 228, 74, 'm', { size: 7 })}${rbox(236, 54, 140, 'safety institute', 'a')}
  <text x="168" y="64" class="mid ts fm">gives access</text>
  <text x="200" y="122" class="mid ts">UK 2023 · today 10+ countries</text>
</g>
<text x="200" y="154" class="mid ts tb fd" ${L(2, 'up')}>has found real weaknesses</text>
<text x="200" y="188" class="mid ts fc" ${L(3, 'up')}>the lab decides: whether, how early, how deep</text>
<g ${L(4, 'up')}>
  ${card(24, 214, 70, 'd', 'd', 'can warn', 'yes')}
  ${card(206, 214, 70, 'c', 'c', 'can stop a release', 'mostly not')}
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the missing lever: international</text>
${who(38, 'nuclear technology', 'agency + inspectors', 'd', 1)}
${who(84, 'aviation', 'worldwide standards', 'd', 1, { d: 4 })}
${who(130, 'AI', 'summits + declarations', 'b', 2)}
${chips([['Bletchley 2023', 24, 116], ['Seoul 2024', 148, 96], ['Paris 2025', 252, 96]], 180, 2, '', 2)}
${chips([['New Delhi 2026 · about 90 countries', 70, 260]], 220, 2, '', 6)}
<text x="200" y="284" class="mid ts fc" ${L(3, 'up')}>voluntary: no treaty, no inspector, no red line</text>
<g ${L(4, 'up')}>
  ${rbox(84, 300, 70, 'US', 'i', 34)}<text x="200" y="322" class="mid ts fm">rivals</text>${rbox(246, 300, 70, 'China', 'i', 34)}
  <text x="200" y="358" class="mid ts tb fb">neither wants to slow down first</text>
</g>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>the quiet controllers</text>
${row(40, '1', 'courts', 'who pays for the damage?', 1, {}, 'a')}
${row(108, '2', 'insurers and customers', 'hard questions before buying', 2, {}, 'a')}
${row(176, '3', 'employees', 'a public letter by 1,000+ lab staff', 3, {}, 'a')}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts">none of them can stop a model</text>
  <text x="200" y="304" class="mid ts tb fb">together they shift what a company risks</text>
</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>who decides on a release today?</text>
<text x="200" y="64" class="mid tx tb fc" ${L(0, 'up', { d: 4 })}>the company</text>
<text x="24" y="98" class="ts fd" ${L(1, 'up')}>exists</text>
${chips([['duty to disclose', 24, 124], ['voluntary tests', 154, 112], ['chip limits', 272, 104]], 106, 1, 'fd')}
<text x="24" y="166" class="ts fc" ${L(2, 'up')}>missing</text>
${chips([['a licence before release', 24, 180], ['an independent audit', 210, 166]], 174, 2, 'fc')}
<g ${L(3, 'up')}>${card(24, 226, 92, 'd', 'd', 'yes, like medicine', 'the damage could be', 'too large')}</g>
<g ${L(4, 'up')}>${card(206, 226, 92, 'c', 'c', 'careful', 'slows useful progress', 'protects the giants')}
  <text x="200" y="348" class="mid ts fm">both arguments are serious</text></g>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>and for you, in Germany?</text>
${box(40, 'train your staff: AI literacy is a duty today', 1)}
${box(90, 'AI in hiring, credit, safety products? High risk', 2)}
<text x="200" y="160" class="mid ts fm" ${L(3, 'up')}>three signals to watch</text>
${q(172, '1', 'independent audits become mandatory?', 3, { d: 3 })}
${q(222, '2', 'one federal law in America?', 3, { d: 6 })}
${q(272, '3', 'Washington and Beijing talk about limits?', 4)}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'labs: real effort, inside a race', 0)}
${box(84, 'governments: rulebook, patchwork, state control', 1)}
${box(134, 'chips: the hardest lever', 2)}
${box(184, 'missing: a treaty and an independent check', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Understanding ADHD</text>
  <text x="200" y="306" class="mid tm tb">where does ADHD come from?</text>
</g>`;

export default {
  id: '2026-12-14-ki-09',
  date: '2026-12-14',
  area: 'ki',
  series: 'AI risk',
  episode: 3,
  title: 'Who controls AI? Rules, labs and governments',
  hook: 'A new medicine needs approval. The most powerful AI model usually does not. A map of who holds which lever at the end of 2026: the labs, the governments, the chip makers, and the one lever nobody holds.',
  level: 2,
  poster: 5,
  voice: 'male',
  scenes: [
    {
      title: 'Who says yes?',
      svg: s1,
      lines: [
        'A new medicine is tested for years, and an authority must approve it before it is sold. The same is true for a new aircraft.',
        'And the most powerful AI model in the world? In most countries, the company that built it decides alone when it goes public.',
        'There are rules for AI by now. But they are young, they have gaps, and they differ from country to country.',
        'Today, a map of who holds which lever: the labs, the governments, and the makers of chips.',
        'And an honest look at the lever that nobody holds yet.',
      ],
    },
    {
      title: 'Why this is hard',
      svg: s2,
      lines: [
        'Why is AI so hard to control? Three reasons.',
        'One: it is general. The same model writes a birthday poem and helps to find a weakness in software. You cannot ban one without touching the other.',
        'Two: it is fast. A law needs years. A new generation of models arrives every few months.',
        'Three: it is hard to see. A finished model is a file. It can be copied, and nobody can count it from a satellite.',
        'On top of that, the labs know far more about their models than any authority does.',
      ],
    },
    {
      title: 'Lever one: the labs',
      svg: s3,
      lines: [
        'Lever one is held by the labs themselves. Only a handful of companies can build models at the frontier.',
        { text: 'Most of them have published a safety policy. It is a voluntary commitment: a promise, made in public.', de: [['voluntary commitment', 'freiwillige Selbstverpflichtung']] },
        'The pattern is always similar. We test each new model for dangerous abilities, such as help with weapons or with cyber attacks.',
        'If it crosses a line that we defined in advance, we hold it back until stronger protections are in place.',
        'This is real work, and it finds real problems. But look at who wrote the rules, who runs the tests, and who decides.',
      ],
    },
    {
      title: 'Marking your own homework',
      svg: s4,
      lines: [
        { text: 'This is the weak point: a conflict of interest. The lab marks its own homework.', de: [['conflict of interest', 'Interessenkonflikt']] },
        'And the labs are in a race. Whoever releases first wins customers, investors and talent.',
        'Careful testing costs weeks. In a race, weeks are expensive. So the pressure always points one way: faster.',
        'A voluntary promise can also be rewritten by whoever made it. Critics say that some labs have loosened their policies over time.',
        'Even people inside the labs say it openly: we cannot solve this alone. Someone has to set rules for all of us.',
      ],
    },
    {
      title: 'Lever two: governments',
      svg: s5,
      quiz: {
        q: 'Why do many experts say that self-control by the AI labs alone is not enough?',
        options: [
          { text: 'A race rewards whoever tests less', correct: true, why: 'The same company writes the rules, runs the tests and decides. And because it competes with others, every week of careful testing costs it something.' },
          { text: 'The labs do not test their models at all', why: 'They do test, and often seriously. The problem is not missing effort. It is that the tester and the tested are the same company, under pressure from competitors.' },
          { text: 'Their safety policies are kept secret', why: 'Most of these policies are public. Their weakness is that they are voluntary, and that the company can change them by itself.' },
          { text: 'Governments have forbidden such tests', why: 'Governments welcome these tests. Some laws now even require them. The doubt is about who checks the checker.' },
        ],
        explain: 'Picture a football match without a referee. Each team calls its own fouls. Most players are honest, and in a friendly game that works fine. Now make it a cup final, with money and careers at stake. A player who admits every foul will lose to one who does not. Nobody has to be a bad person for this to go wrong. The situation itself pushes everyone in the same direction. The AI labs are in such a final. They do test their models, and their policies are public. But each lab is player and referee at once, and the others are running next to it. A week of extra testing is a week in which a competitor may release first. That is why even people inside the labs ask for a referee from outside: rules that bind all teams equally.',
      },
      lines: [
        'Lever two is held by governments. Only they can make rules that bind everyone, and punish those who break them.',
        'The three big powers have chosen three very different styles.',
        'The European Union wrote one large rulebook. The United States has a patchwork of state laws, and no general federal one.',
        'China has built tight state control, which also covers what a model is allowed to say.',
        'Let us look at each of them.',
      ],
    },
    {
      title: 'Europe: sorted by risk',
      svg: s6,
      lines: [
        { text: 'The European law is called the AI Act. Its core idea is a risk-based approach.', de: [['risk-based approach', 'risikobasierter Ansatz']] },
        'It does not ask: what technology is this? It asks: what is it used for, and how badly can that go wrong for people?',
        'A few uses are banned outright, such as social scoring of citizens.',
        { text: 'Then come high-risk uses: AI that sorts job applicants, decides on loans, or works inside medical devices. These need testing, documentation and human oversight.', de: [['high-risk', 'Hochrisiko'], ['human oversight', 'menschliche Aufsicht']] },
        'Chatbots and deepfakes must be labelled as such. Everything else, which is most of AI, has no duties.',
      ],
    },
    {
      title: 'Europe: the big models',
      svg: s7,
      lines: [
        { text: 'General models like ChatGPT or Claude did not fit this scheme, because they have no single use. So the law got a separate chapter for them.', de: [['general-purpose AI model', 'KI-Modell mit allgemeinem Zweck']] },
        'Since August twenty twenty-five, their makers must document how the models were built, and respect copyright.',
        'The makers of the most powerful models must do more: test for serious risks, secure the model against theft, and report serious incidents.',
        'Since August of this year, the European AI Office can impose fines: up to three percent of worldwide revenue.',
        'How strictly it will use this power, nobody knows yet.',
      ],
    },
    {
      title: 'Europe: the delay',
      svg: s8,
      quiz: {
        q: 'What does the European AI Act look at first when it decides how strict to be?',
        options: [
          { text: 'What the AI is used for', correct: true, why: 'The Act sorts by use. The same technology can be free of duties in a game, and high-risk when it decides about a job or a loan.' },
          { text: 'Which country the maker comes from', why: 'The rules apply to everyone who offers AI in the European Union, wherever the company is based. The origin does not set the level of strictness.' },
          { text: 'How many people use the system', why: 'Size plays a role only for the very largest general models. The basic sorting is by the kind of use and the harm it can do.' },
          { text: 'How new the technology behind it is', why: 'The Act does not care whether the method is new or old. A simple, old algorithm that sorts job applicants is high-risk too.' },
        ],
        explain: 'Think of a kitchen knife. The law does not regulate the steel, and it does not ask how modern the knife is. It asks where the knife is and what it is for. In your kitchen, nobody cares. In a school bag, people start to worry. In the cabin of a plane, it is forbidden. The knife is the same in all three cases. The AI Act treats AI in this way. A language model that suggests recipes has no duties. The same model, used to rank job applicants, falls into the high-risk class, because a mistake there can cost a person a job. And a system built to score citizens on their behaviour is banned outright. So the first question is never: which company, how many users, or how new. It is always: what is this used for, and who can be hurt?',
      },
      lines: [
        'And then something typical happened. The rules for high-risk uses were due to apply in August of this year.',
        'But the technical standards were not ready, and industry pushed hard for more time.',
        'So the Union postponed them: to December twenty twenty-seven, and for AI built into products to August twenty twenty-eight.',
        'Critics call it a retreat under pressure. Supporters say: rules that nobody can follow yet protect nobody.',
        'Either way, it shows a pattern. A law on paper is one thing. A law that is enforced is another.',
      ],
    },
    {
      title: 'America: a patchwork',
      svg: s9,
      lines: [
        'Now the United States, home of most leading labs. It has no general federal AI law.',
        'So the states act. California has had a law for frontier models since January. New York has passed a similar one.',
        { text: 'Both demand transparency. The largest developers must publish their safety plan, report serious incidents, and protect whistleblowers.', de: [['whistleblower', 'Hinweisgeber']] },
        { text: 'The federal government wants to override such state laws. This is called preemption. But Congress has not agreed to it so far.', de: [['preemption', 'Vorrang des Bundesrechts']] },
        'So the fight in America is currently less about which rules, and more about who is allowed to make them.',
      ],
    },
    {
      title: 'China: state control',
      svg: s10,
      lines: [
        'China went a third way, and it acted early.',
        'A company must register its model with the authorities before it offers it to the public.',
        'Content made by AI must be labelled. And a model must not say things the state considers harmful.',
        'So control means two things at once here: safety for users, and political control over content.',
        'That is the lesson of this comparison. The question who controls AI always includes a second one: for what purpose?',
      ],
    },
    {
      title: 'Lever three: chips',
      svg: s11,
      lines: [
        'Lever three is not a law at all. It is hardware.',
        'Training a frontier model takes many thousands of special chips. And the supply chain for them is extremely narrow.',
        'One American company designs most of them. One company in Taiwan produces nearly all of the best ones. One Dutch company builds the key machines for that.',
        { text: 'Software can be copied in seconds. A chip factory cannot. That is why governments use export controls on chips.', de: [['export controls', 'Exportkontrollen']] },
        'The United States has restricted chip sales to China for years. The rules keep changing: tightened, loosened, tightened again.',
      ],
    },
    {
      title: 'The public testers',
      svg: s12,
      quiz: {
        q: 'Why are advanced chips such a useful point of control for governments?',
        options: [
          { text: 'They are physical and few firms make them', correct: true, why: 'A model file can be copied anywhere. The chips to train it come from a very narrow supply chain, and a shipment of hardware can be counted and stopped.' },
          { text: 'Each chip has the safety rules built in', why: 'A chip only calculates. It knows nothing about the rules of the model that runs on it. Its value as a lever is that it is scarce.' },
          { text: 'Chips are cheap and quickly replaced', why: 'The opposite is true. The best chips are expensive, and building a new factory takes years. That is exactly what makes them a lever.' },
          { text: 'Without a chip, a model deletes itself', why: 'A model is just a file and stays where it is. But without large numbers of chips, nobody can train the next, stronger one.' },
        ],
        explain: 'Think of a famous cake. The recipe is like the software. Once someone has photographed it, it is everywhere within a day, and no border guard can stop a photo. Now imagine that this cake can only be baked in a very special oven. Only one company knows how to build that oven, it takes years to build one, and each is as large as a house. If you want to decide who bakes this cake, you do not chase the recipe. You watch the ovens. Advanced chips are these ovens. They contain no rules, and they are neither cheap nor easy to replace. What makes them useful is that they are physical objects from a handful of factories. A shipment can be counted, licensed or stopped at a border. That is why export controls on chips have become one of the strongest tools governments have.',
      },
      lines: [
        'Governments have one more tool: public testers.',
        { text: 'Britain founded the first AI safety institute in twenty twenty-three. Today more than ten countries have one. Their job is evaluation: testing models for dangerous abilities.', de: [['evaluation', 'Prüfung (Evaluierung)']] },
        'They have found real weaknesses, sometimes before a release.',
        'But mostly they depend on the goodwill of the labs. The lab decides whether to give access, how early, and how deep.',
        'And an institute can warn. In most countries, it cannot stop a release.',
      ],
    },
    {
      title: 'The missing lever',
      svg: s13,
      lines: [
        'Now the lever that nobody holds: an international one.',
        { text: 'Nuclear technology has an agency with inspectors, based on a treaty. Aviation has safety standards that apply worldwide.', de: [['treaty', 'völkerrechtlicher Vertrag']] },
        'For AI, there are summits: Bletchley Park, Seoul, Paris, and this February New Delhi, where about ninety countries signed a declaration.',
        'But a declaration is voluntary. There is no binding treaty, no inspector, and no common red line.',
        'The main reason: the two leading powers see each other as rivals in this technology. Neither wants to slow down first.',
      ],
    },
    {
      title: 'The quiet controllers',
      svg: s14,
      lines: [
        'Besides these big levers, there are quieter ones. They are often underestimated.',
        { text: 'Courts. If a company is liable for the damage its model causes, it becomes careful by itself. Many such cases are running.', de: [['liability', 'Haftung']] },
        'Insurers and large customers. A bank or a hospital asks hard questions before it buys.',
        'Employees. This summer, more than a thousand people from AI labs signed a public letter. It asked the American government to prepare for AI that speeds up AI research itself.',
        'None of these can stop a model. But together they shift what a company is willing to risk.',
      ],
    },
    {
      title: 'The honest scoreboard',
      svg: s15,
      lines: [
        'So who decides today whether a new frontier model is released? In most of the world: the company that built it.',
        'Around that decision, there are duties to disclose in Europe and in two American states, voluntary tests, and limits on who gets the chips.',
        { text: 'What does not exist: a licence before release, or a mandatory audit by an independent party.', de: [['licence', 'Zulassung'], ['audit', 'unabhängige Prüfung']] },
        'Should it exist? One side says yes, as for medicines. The possible damage is too large to learn from accidents.',
        'The other side says: strict licences slow down useful progress, and they protect the few giants who can afford the paperwork. Both arguments are serious.',
      ],
    },
    {
      title: 'What it means for you',
      svg: s16,
      quiz: {
        q: 'In most countries today, who decides whether a new frontier AI model is released?',
        options: [
          { text: 'The company that built it', correct: true, why: 'There are duties to disclose, voluntary tests and chip limits. But the decision to release still lies with the company in most of the world.' },
          { text: 'A United Nations agency for AI', why: 'No such agency exists. Internationally there are summits and voluntary declarations, but no body with inspectors or powers.' },
          { text: 'A national licensing authority', why: 'That is how it works for medicines and aircraft. For frontier AI models, hardly any country requires a licence before release.' },
          { text: 'The safety institute, with a veto', why: 'The institutes test and warn, and they depend on access that the labs give them. In most countries they have no power to stop a release.' },
        ],
        explain: 'Imagine a restaurant where the chef alone decides whether the kitchen is clean enough to open. There is a health inspector in town. But he only comes when the chef invites him, he sees the rooms the chef shows him, and at the end he may give advice. He cannot close the kitchen. In addition, the chef must hang a notice on the door that describes his own hygiene plan. That is roughly the situation for frontier AI today. The notice on the door: these are the duties to disclose in Europe and in some American states. The invited inspector: these are the safety institutes. A real licence before opening, as medicines and aircraft need, does not exist. And there is no world authority either. So the last word stays with the chef. In other words, with the company.',
      },
      lines: [
        'What does this mean for you, in Germany?',
        { text: 'If you run a company, parts of the AI Act apply to you already. Staff who work with AI must be trained for it. The law calls this AI literacy.', de: [['AI literacy', 'KI-Kompetenz']] },
        'And check whether you use AI for hiring, for credit decisions, or in safety-critical products. Those are high-risk fields, and their duties are coming.',
        'As a citizen, watch three signals over the next two years. Do independent audits become mandatory? Does America pass one federal law?',
        'And do Washington and Beijing start to talk about common limits? Each of these would change the picture more than any summit.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. The labs control themselves, with real effort, but inside a race.',
        'Governments have started: Europe with a rulebook that is partly delayed, America with a patchwork, China with state control.',
        'Chips are the hardest lever, because they are physical and made by very few.',
        'What is missing is a binding international agreement, and an independent check before release.',
        'Tomorrow, a different subject: where ADHD comes from. Genes, the womb, and what is myth.',
      ],
    },
  ],
  takeaways: [
    'In most of the world, the company that built a frontier model still decides alone whether to release it.',
    'Labs test their own models under voluntary policies. The weakness is a conflict of interest inside a race.',
    'The EU AI Act sorts by use: banned, high-risk, must be labelled, no duties. Duties for big general models apply since 2025, fines since August 2026; the high-risk rules were postponed to 2027/2028.',
    'The US has no general federal AI law. California and New York demand transparency from frontier developers, and Washington argues about overriding state laws.',
    'Advanced chips are the most physical lever: very few firms make them, so export controls work where software rules cannot.',
    'Missing so far: a binding international treaty and a mandatory independent audit before release.',
  ],
  sources: [
    'EU AI Act (Regulation 2024/1689) and the Digital Omnibus on AI: high-risk rules moved to 2 December 2027 and 2 August 2028 (European Parliament Legislative Train; law-firm notes by CMS, DLA Piper)',
    'European Commission, FAQ on the General-Purpose AI Code of Practice: enforcement with fines from 2 August 2026',
    'California SB 53 (Transparency in Frontier AI Act, in effect 1 January 2026) and New York RAISE Act (Future of Privacy Forum, IAPP, Brookings)',
    'US executive order of December 2025 and the White House legislative framework of March 2026 on preempting state AI laws (Ropes & Gray, Morgan Lewis, Bloomberg Government)',
    'AI Impact Summit, New Delhi, February 2026: New Delhi Declaration (Government of India, Fortune); CSIS and Chatham House on global AI governance',
    'China, chip supply chain, safety institutes and the claim about loosened lab policies: from general knowledge, not re-checked today. The bar charts are sketches, not data',
  ],
};
