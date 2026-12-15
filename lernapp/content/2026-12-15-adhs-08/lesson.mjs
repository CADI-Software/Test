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
const rbox = (x, y, w, t, c = 'i', h = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="fp s${c}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="mid ts">${t}</text>`;
const bar = (y, label, w, c, val = '', x0 = 130) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;

// ---------- 1 ----------
const s1 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>where does ADHD come from?</text>
${chips([['too much sugar', 24, 116], ['screens', 146, 76], ['no limits at home', 228, 148]], 42, 0, '', 1.5)}
${chips([['a fashion, invented by industry', 70, 260]], 84, 1)}
<text x="200" y="164" class="mid ts tb fb" ${L(2, 'up')}>research says something else</text>
${chips([['genes', 24, 100], ['before and around birth', 132, 176], ['myths', 316, 60]], 184, 3, 'fb')}
<g ${L(4, 'up')}>
  <text x="200" y="274" class="mid tm tb">nature or nurture?</text>
  <text x="200" y="300" class="mid ts fc">the wrong question</text>
</g>`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>it runs in families</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M172 80 H228 M200 80 V120 M110 120 H290 M110 120 V150 M200 120 V150 M290 120 V150" class="fn sm s3"/>
  <circle cx="150" cy="80" r="22" class="fp si s3"/><circle cx="250" cy="80" r="22" class="fp si s3"/>
  <circle cx="110" cy="170" r="20" class="fp si s3"/><circle cx="200" cy="170" r="20" class="fp si s3"/><circle cx="290" cy="170" r="20" class="fp si s3"/>
</g>
<g ${L(1, 'up')}>
  <circle cx="200" cy="170" r="20" class="fc"/>
  <circle cx="250" cy="80" r="22" class="fn sb s3"/><circle cx="110" cy="170" r="20" class="fn sb s3"/>
  <text x="200" y="216" class="mid ts"><tspan class="fc tb">a child with ADHD</tspan> · relatives: several times more likely</text>
</g>
<text x="200" y="250" class="mid ts fm" ${L(2, 'up')}>a parent in the doctor’s office: “that is me”</text>
${chips([['shared genes', 60, 130], ['a shared home', 210, 130]], 268, 3)}
<text x="200" y="340" class="mid ts tb fb" ${L(4, 'up')}>which of the two is it?</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the twin trick</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <circle cx="60" cy="72" r="18" class="fa"/><circle cx="104" cy="72" r="18" class="fa"/>
  <text x="140" y="68" class="ts tb">identical twins</text><text x="140" y="88" class="ts fm">share nearly all genes</text>
</g>
<g ${L(1, 'up')}>
  <circle cx="60" cy="136" r="18" class="fa"/><circle cx="104" cy="136" r="18" class="fe"/>
  <text x="140" y="132" class="ts tb">fraternal twins</text><text x="140" y="152" class="ts fm">share about half</text>
</g>
<text x="200" y="196" class="mid ts" ${L(2, 'up')}>both kinds: same home, same time</text>
<text x="200" y="226" class="mid ts tb fb" ${L(3, 'up')}>much more alike? Then genes are at work</text>
<g ${L(4, 'up')}>
  ${bar(250, 'identical', 190, 'b')}${bar(278, 'fraternal', 80, 'm')}
  <text x="200" y="324" class="mid ts fm">how often both twins have ADHD (a sketch)</text>
</g>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>heritability</text>
<g ${L(0, 'up', { d: 3 })}><text x="200" y="66" class="mid tx tb fb">74 %</text><text x="200" y="90" class="mid ts fm">mean of dozens of twin studies</text></g>
<g ${L(1, 'up')}>${bar(112, 'body height', 160, 'm', 'about 80 %')}${bar(140, 'ADHD', 148, 'b', 'about 74 %')}${bar(168, 'depression', 80, 'm', 'about 40 %')}</g>
<text x="200" y="224" class="mid ts fc" ${L(2, 'up')}>not: “three quarters of my ADHD”</text>
<text x="200" y="252" class="mid ts" ${L(3, 'up')}>differences between people, in a population</text>
${box(278, 'heritable ≠ fixed: glasses work', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 5 ----------
const grains = [0, 1, 2, 3, 4, 5].map((r) => Array.from({ length: 12 - 2 * r }, (_, i) => `<circle cx="${200 - (11 - 2 * r) * 6 + i * 12}" cy="${326 - r * 10}" r="4" class="fb"/>`).join('')).join('');
const s5 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>no single ADHD gene</text>
<g ${L(0, 'up', { d: 2 })}>
  <rect x="164" y="38" width="72" height="32" rx="16" class="fp sm s3"/><circle cx="218" cy="54" r="10" class="fm"/>
  <path d="M156 74 L244 34" class="fn sc"/>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="104" class="mid ts">DNA of almost 40,000 people with ADHD</text>
  <text x="200" y="124" class="mid ts fm">compared with many more without it</text>
</g>
<g ${L(2, 'up')}><text x="200" y="162" class="mid tl tb fb">27 places</text><text x="200" y="184" class="mid ts">each one: a tiny shift</text></g>
<text x="200" y="218" class="mid ts fm" ${L(3, 'up')}>thousands of variants assumed: polygenic</text>
<g ${L(4, 'up')}>
  <path d="M110 332 H290" class="fn sm s3"/>${grains}
  <text x="200" y="356" class="mid ts tb fb">everyone carries some of these grains</text>
</g>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>what these variants do</text>
<text x="200" y="48" class="mid ts" ${L(0, 'up', { d: 2 })}>active before birth, while the brain wires itself</text>
<text x="200" y="76" class="mid ts tb fb" ${L(1, 'up')}>built differently from the start</text>
${chips([['autism', 40, 90], ['depression', 140, 110], ['dyslexia', 260, 100]], 92, 2)}
<text x="200" y="148" class="mid ts fm" ${L(2, 'up', { d: 4.5 })}>partly the same variants</text>
<g ${L(3, 'up')}>
  <path d="M40 302 H360" class="fn sm s1"/>
  <path d="M40 300 C120 300 140 196 200 196 C260 196 280 300 360 300" class="fn sa s3"/>
  <text x="40" y="324" class="ts fm">few ADHD traits</text><text x="360" y="324" class="end ts fm">many</text>
</g>
<g ${L(4, 'up')}>
  <path d="M290 184 V302" class="fn sc s3 dash"/>
  <text x="376" y="178" class="end ts fc">the line of diagnosis</text>
  <text x="200" y="350" class="mid ts fm">a smooth scale, like blood pressure (a sketch)</text>
</g>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the rest: very early life</text>
<text x="200" y="48" class="mid ts" ${L(0, 'up', { d: 2 })}>even identical twins do not always match</text>
${chips([['in the womb', 70, 120], ['around birth', 210, 120]], 62, 1, 'fb')}
<g ${L(2, 'up')}>
  <text x="264" y="128" class="mid ts tb fc">born before week 34</text>
  <path d="M40 146 H360" class="fn sm s3"/><path d="M216 146 H312" class="fn sc s3"/>
  <text x="40" y="170" class="ts fm">week 0</text><text x="360" y="170" class="end ts fm">week 40</text>
</g>
<g ${L(3, 'up')}>
  ${bar(194, 'on time', 40, 'm')}${bar(220, 'a bit early', 72, 'b')}${bar(246, 'very early', 150, 'c')}
  <text x="200" y="290" class="mid ts fm">how often ADHD occurs (a sketch)</text>
</g>
<text x="200" y="328" class="mid ts tb fb" ${L(4, 'up')}>the last weeks of growth need the womb</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the trap: smoking during pregnancy</text>
<g ${L(1, 'up')}>
  ${rbox(24, 150, 150, 'mother smokes')}${rbox(226, 150, 150, 'child: ADHD', 'c')}
  ${arrow(180, 170, 220, 170, 'm', { size: 7 })}
  <text x="200" y="216" class="mid ts fm">seen together more often: that is solid</text>
</g>
<g ${L(2, 'up')}>
  ${rbox(120, 56, 160, 'mother’s ADHD genes', 'b')}${arrow(160, 100, 112, 144, 'b', { size: 7 })}
  <text x="200" y="246" class="mid ts">stopping is harder with ADHD</text>
</g>
<g ${L(3, 'up')}>${arrow(240, 100, 288, 144, 'b', { size: 7 })}<text x="200" y="270" class="mid ts">and she passes the genes on</text></g>
<g ${L(4, 'up')}>
  <text x="200" y="140" class="mid tm tb fc">?</text>
  <rect x="24" y="292" width="352" height="42" rx="12" class="fp sb"/><text x="200" y="319" class="mid ts tb fb">one source, two effects: confounding</text>
</g>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the sibling test</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M190 86 L120 128 M210 86 L280 128" class="fn sm s3"/>
  <circle cx="200" cy="68" r="20" class="fp si s3"/><text x="232" y="73" class="ts fm">one mother</text>
  ${rbox(40, 130, 140, 'pregnancy 1: smoke', 'c')}${rbox(220, 130, 140, 'pregnancy 2: none', 'd')}
</g>
<text x="200" y="198" class="mid ts" ${L(1, 'up')}>same mother · same family genes · same home</text>
<g ${L(2, 'up')}>
  ${bar(220, 'child 1', 120, 'c', '', 110)}${bar(246, 'child 2', 112, 'd', '', 110)}
  <text x="200" y="288" class="mid ts fm">how often ADHD: almost the same (a sketch)</text>
</g>
<text x="200" y="318" class="mid ts fm" ${L(3, 'up')}>paracetamol: the same picture</text>
<text x="200" y="348" class="mid ts tb fb" ${L(4, 'up')}>smoking still harms. But hardly a main cause</text>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>real, but rare</text>
${row(40, '1', 'alcohol in pregnancy', 'can damage the growing brain', 1, {}, 'c')}
${row(108, '2', 'lead', 'old pipes and paint · a nerve poison', 1, { d: 5 }, 'c')}
${row(176, '3', 'extreme early neglect', 'seen in children from poor orphanages', 2, {}, 'c')}
<text x="200" y="274" class="mid ts" ${L(3, 'up')}>biological or extreme, not everyday parenting</text>
<text x="200" y="304" class="mid ts tb fb" ${L(4, 'up')}>together: a small share of all cases</text>`;

// ---------- 11 ----------
const glass = (x, c) => `<path d="M${x} 50 h50 l-6 60 h-38 z" class="fn si s3"/><path d="M${x + 4} 78 h42 l-3 29 h-36 z" class="f${c}" style="opacity:.6"/>`;
const s11 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>myth 1: sugar</text>
<g ${L(1, 'up')}>
  ${glass(90, 'b')}${glass(260, 'a')}
  <text x="115" y="132" class="mid ts">sugar</text><text x="285" y="132" class="mid ts">sweetener</text>
  <text x="200" y="86" class="mid ts fm">nobody knows</text>
</g>
${box(146, 'behaviour: no difference', 2, {}, 'ts tb fd', 'sd')}
<g ${L(3, 'up')}>
  <text x="200" y="208" class="mid ts fm">another test: no child got any sugar</text>
  ${card(24, 220, 70, 'm', 'i', 'parents told:', '“no sugar”')}${card(206, 220, 70, 'b', 'b', 'parents told:', '“full of sugar”')}
</g>
<g ${L(4, 'up')}>
  <text x="109" y="312" class="mid ts">child seems calm</text><text x="291" y="312" class="mid ts tb fc">child seems restless</text>
  <text x="200" y="346" class="mid ts tb fb">the sugar was in the expectation</text>
</g>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>myth 2: bad parenting</text>
<g ${L(1, 'up')}>
  ${rbox(24, 48, 130, 'parents')}${rbox(246, 48, 130, 'child')}
  ${arrow(160, 60, 240, 60, 'm', { size: 7 })}<text x="200" y="50" class="mid ts tb fm">?</text>
  <text x="200" y="114" class="mid ts fm">more conflict in these families: true</text>
</g>
<g ${L(2, 'up')}>
  ${arrow(240, 78, 160, 78, 'c', { size: 8 })}
  <text x="200" y="144" class="mid ts tb fc">mostly: from the child to the parents</text>
</g>
${chips([['forgets', 60, 80], ['interrupts', 148, 96], ['explodes', 252, 90]], 158, 2, '', 3)}
<text x="200" y="224" class="mid ts fd" ${L(3, 'up')}>treatment calms the child → parents relax too</text>
<g ${L(4, 'up')}>
  ${card(24, 246, 70, 'c', 'c', 'causes ADHD?', 'no')}${card(206, 246, 70, 'd', 'd', 'shapes the rest?', 'yes, a lot')}
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>myth 3: screens · myth 4: a fashion</text>
<text x="200" y="48" class="mid ts tb fb" ${L(0, 'up', { d: 3 })}>screens: not proven</text>
<g ${L(1, 'up')}>
  ${rbox(24, 62, 130, 'screens')}${rbox(246, 62, 130, 'ADHD traits')}
  ${arrow(160, 74, 240, 74, 'm', { size: 7 })}${arrow(240, 92, 160, 92, 'c', { size: 8 })}
  <text x="200" y="126" class="mid ts fm">the arrow may point backwards</text>
</g>
<text x="200" y="156" class="mid ts" ${L(2, 'up')}>screens steal sleep: a reason for limits</text>
${chips([['1798: first description', 24, 176], ['1840s: fidgety Philipp', 208, 168]], 180, 3)}
<text x="200" y="240" class="mid ts fm" ${L(3, 'up', { d: 5 })}>not a modern invention</text>
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts">more diagnoses: adults and women, found late</text>
  <text x="200" y="306" class="mid ts tb fb">late recognition, not a new disease</text>
</g>`;

// ---------- 14 ----------
const kids = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${60 + i * 48}" y="${140 - (40 + i * 8)}" width="28" height="${40 + i * 8}" rx="8" class="${i === 0 ? 'fc' : 'fm'}"/>`).join('');
const s14 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>where criticism is right</text>
<g ${L(1, 'up')}>
  ${kids}
  <text x="74" y="160" class="mid ts fc">youngest</text><text x="314" y="160" class="mid ts fm">oldest</text>
  <text x="200" y="186" class="mid ts">one class, almost a year apart</text>
</g>
<g ${L(2, 'up')}>
  ${bar(206, 'oldest', 100, 'm', '1.0')}${bar(232, 'youngest', 138, 'c', 'about 1.4')}
  <text x="200" y="274" class="mid ts fm">how often diagnosed (review of 32 studies)</text>
</g>
<text x="200" y="304" class="mid ts fc" ${L(3, 'up')}>less mature, not different genes</text>
<text x="200" y="336" class="mid ts tb fb" ${L(4, 'up')}>a real condition · a line drawn by people</text>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>genes are not fate</text>
<g ${L(1, 'up')}>
  ${rbox(24, 46, 150, 'tendency (genes)', 'b')}<text x="187" y="72" class="mid tm tb">×</text>${rbox(200, 46, 176, 'surroundings', 'a')}
  <text x="200" y="114" class="mid ts">= how much trouble grows out of it</text>
</g>
<g ${L(2, 'up')}>
  ${card(24, 136, 88, 'c', 'c', 'poor fit', 'fails at school', 'drowns at work')}${card(206, 136, 88, 'd', 'd', 'good fit', 'does well', 'even shines')}
</g>
<g ${L(3, 'up')}>
  <text x="200" y="256" class="mid ts">parents pass on genes and a household</text>
  <text x="200" y="278" class="mid ts fm">the two mix</text>
</g>
${box(300, 'what does this brain need?', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what you can take from this</text>
${q(40, '1', 'drop the guilt: not character, not sweets', 1)}
${q(90, '2', 'look around your family: who else?', 2)}
${q(140, '3', 'your children: look early, without fear', 3)}
${q(190, '4', 'treatment works, whatever the cause', 4)}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'about 74 % heritable · thousands of variants', 0)}
${box(84, 'the rest: very early biology, like preterm birth', 1)}
${box(134, 'sugar, parenting, screens: not causes', 2)}
${box(184, 'the youngest in class: diagnosed too often', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Growing a company</text>
  <text x="200" y="306" class="mid tm tb">hiring your first sales person</text>
</g>`;

export default {
  id: '2026-12-15-adhs-08',
  date: '2026-12-15',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 8,
  title: 'Where ADHD comes from: genes, the womb and what is myth',
  hook: 'Sugar, screens, bad parenting? Research points elsewhere: to thousands of tiny gene variants and to the weeks before birth. What twin and sibling studies show, which causes are myths, and why the youngest child in a class is diagnosed too often.',
  level: 2,
  poster: 3,
  voice: 'female',
  scenes: [
    {
      title: 'Where does it come from?',
      svg: s1,
      lines: [
        'Ask ten people where ADHD comes from, and you will hear ten answers. Too much sugar. Too many screens. Parents who set no limits.',
        'Or: it is a fashion, invented by the drug industry.',
        'Research gives a different answer, and a much more interesting one. It comes from twins, from siblings, and from the DNA of many thousands of people.',
        'Today: how much is in the genes, what happens before and around birth, and which popular causes are simply myths.',
        'And why the old question, nature or nurture, is asked the wrong way.',
      ],
    },
    {
      title: 'It runs in families',
      svg: s2,
      lines: [
        'Start with something every specialist knows. ADHD runs in families.',
        'If a child has it, the chance that a parent or a sibling has it too is several times higher than in the general population.',
        'Many adults find their own ADHD this way. They sit in the doctor\'s office with their child, listen to the description, and think: that is me.',
        'But a family shares two things: genes, and a home. The same habits, the same food, the same chaos at breakfast.',
        'So which of the two is it? To separate them, researchers use a trick of nature.',
      ],
    },
    {
      title: 'The twin trick',
      svg: s3,
      lines: [
        { text: 'The trick is twins. Identical twins come from one egg, and share practically all of their genes.', de: [['identical twins', 'eineiige Zwillinge']] },
        { text: 'Fraternal twins come from two eggs. They share about half, like ordinary brothers and sisters.', de: [['fraternal twins', 'zweieiige Zwillinge']] },
        'Both kinds grow up in the same home, at the same time. What differs between the two kinds is only the amount of shared genes.',
        'So if identical twins are much more alike in a trait than fraternal twins, genes must be the reason.',
        'For ADHD, they are much more alike. If one identical twin has it, the other very often has it too.',
      ],
    },
    {
      title: 'Seventy-four percent',
      svg: s4,
      lines: [
        { text: 'Across dozens of twin studies, the result is stable: a heritability of about seventy-four percent.', de: [['heritability', 'Erblichkeit']] },
        'That is one of the highest values in all of psychiatry. It lies in the same range as body height, and far above depression.',
        'But be careful with this number. It does not mean that three quarters of your own ADHD come from your genes.',
        'It describes a whole population. Of all the differences between people in this trait, about three quarters go back to differences in their genes.',
        'And heritable does not mean fixed. Short sight is highly heritable too, and glasses work perfectly well.',
      ],
    },
    {
      title: 'No ADHD gene',
      svg: s5,
      quiz: {
        q: 'Twin studies put the heritability of ADHD at about 74 percent. What does this number say?',
        options: [
          { text: 'Genes explain most differences between people', correct: true, why: 'Heritability describes a population. Of all the differences between people in ADHD traits, about three quarters go back to differences in genes.' },
          { text: 'Three of four children of a parent inherit it', why: 'Heritability is not an inheritance rate. The chance for a child is clearly raised, but it cannot be read from this number.' },
          { text: 'Three quarters of each person\'s ADHD is genetic', why: 'The number cannot be cut into pieces inside one person. It only describes how differences in a large group come about.' },
          { text: 'ADHD cannot be changed by anything in life', why: 'Heritable does not mean fixed. Short sight is highly heritable, and glasses still work. The same holds for ADHD and its treatment.' },
        ],
        explain: 'Think of a field of sunflowers that all grow in the same soil, with the same water and the same sun. Some are taller, some are shorter. Because the conditions are equal for all, nearly all of these differences must come from the seeds. In this field, height is highly heritable. That is what the number describes: where the differences in a group come from. It does not say that seventy-four centimetres of one flower were made by its seed and the rest by the rain. Each flower needs both, completely. And it does not say that nothing can be changed. Take the same seeds to poor, dry soil, and all of them stay small. So a high heritability tells you why people differ from each other. It tells you nothing about one single person, and nothing about what help can do.',
      },
      lines: [
        'So where is the ADHD gene? There is none.',
        'The largest study so far compared the DNA of almost forty thousand people with ADHD with that of many more people without it.',
        'It found twenty-seven places in the genome that differ. Each of them shifts the chance by a tiny amount. Together, they explain only a small part of the heritability so far.',
        { text: 'Researchers assume that thousands of such variants are involved. The word for this is polygenic.', de: [['polygenic', 'polygen (viele Gene)']] },
        'So do not picture a switch that is on or off. Picture thousands of grains of sand on a scale. Each of us carries some of these grains.',
      ],
    },
    {
      title: 'What these genes do',
      svg: s6,
      lines: [
        'What do these variants do? Many of them are active in the brain before birth, while nerve cells grow and connect.',
        'So ADHD is not damage that happens later in life. The brain is built a little differently from the very beginning.',
        'Partly the same variants also raise the chance of autism, depression and dyslexia. That is why these so often appear together, in one person or in one family.',
        { text: 'And because everyone carries some grains, ADHD traits form a continuum, like blood pressure.', de: [['continuum', 'Kontinuum']] },
        'There are not two kinds of people. There is a smooth scale, and at some point on it, medicine draws a line.',
      ],
    },
    {
      title: 'The rest: early life',
      svg: s7,
      lines: [
        'Genes explain a lot, but not everything. Even identical twins do not always match.',
        'What is the rest? Not what most people think. The best documented influences act very early: in the womb, and around birth.',
        { text: 'The clearest one is preterm birth. Children who are born very early, or very small, have ADHD clearly more often.', de: [['preterm birth', 'Frühgeburt']] },
        'And the earlier the birth, the higher the chance. That is the kind of pattern you expect from a real cause.',
        'In the last weeks, the brain normally still grows inside the protected womb. Outside, this growth is disturbed more easily.',
      ],
    },
    {
      title: 'The trap',
      svg: s8,
      lines: [
        'With other influences, it gets tricky. Take smoking during pregnancy.',
        'Children of mothers who smoked have ADHD more often. That is solid. For years, it was read as cause and effect.',
        'But think about who keeps smoking during pregnancy. Stopping is especially hard for people with ADHD. Nicotine even calms their symptoms a little.',
        'So a mother who smokes carries ADHD genes more often herself. And she passes them on.',
        { text: 'The smoke and the diagnosis may both come from the same source. This is called confounding.', de: [['confounding', 'Störfaktor (Confounding)']] },
      ],
    },
    {
      title: 'The sibling test',
      svg: s9,
      lines: [
        { text: 'How do you find out? With a sibling comparison. Researchers look for families in which the mother smoked during one pregnancy, and not during another.', de: [['sibling comparison', 'Geschwistervergleich']] },
        'Same mother, same family genes, same home. Only the smoke differs. If smoke were the cause, the child from the smoke-free pregnancy should be better off.',
        'In a very large Swedish study, the difference almost disappeared. The sibling without the smoke had ADHD about as often.',
        'A Norwegian study found the same picture for the painkiller paracetamol.',
        'To be clear: smoking harms an unborn child in many proven ways. But it is probably not a main cause of ADHD.',
      ],
    },
    {
      title: 'Real, but rare',
      svg: s10,
      quiz: {
        q: 'Why do researchers compare siblings to test whether smoking in pregnancy causes ADHD?',
        options: [
          { text: 'Siblings share the mother and her genes', correct: true, why: 'If the mother, the family genes and the home are the same, and only the smoking differs, a remaining difference between the children would point to the smoke.' },
          { text: 'Siblings always get the same diagnosis', why: 'They do not. Siblings share only about half of the gene variants, so one can have ADHD and the other not.' },
          { text: 'Younger siblings are easier to examine', why: 'Age plays no role in this method. Its strength is that everything in the family stays equal except the one thing being tested.' },
          { text: 'Twins are too rare for such a study', why: 'Twins would not help here anyway. They share one pregnancy, so the smoke would be the same for both of them.' },
        ],
        explain: 'Imagine you want to know whether a certain fertiliser makes tomatoes sweeter. You notice that gardeners who use it have sweeter tomatoes. But maybe these gardeners simply have better soil, or more sun, or buy better seeds. You cannot tell. So you do something smarter. You go to one gardener who used the fertiliser on one bed and not on the bed beside it. Same soil, same sun, same seeds, same gardener. If the tomatoes now taste the same, the fertiliser was not the reason. The sibling comparison is this second garden. One mother, one family, one home, but two pregnancies, one with smoke and one without. Everything that could mislead us stays equal. When researchers did this, the two children had ADHD about equally often. So the earlier link came mostly from the family, not from the smoke.',
      },
      lines: [
        'A few other early influences have held up better.',
        'Alcohol during pregnancy can damage the growing brain, and the result often looks like ADHD. Lead, from old water pipes or paint, is a nerve poison that is linked to attention problems.',
        { text: 'And extreme neglect in the first years of life. Children who grew up in very poor orphanages showed attention problems far more often, even as adults.', de: [['neglect', 'Vernachlässigung']] },
        'Notice what kind of influences these are. They are biological, or they are extreme. They are not everyday parenting.',
        'And all of them together explain only a small share of all cases. Most people with ADHD never met any of them.',
      ],
    },
    {
      title: 'Myth: sugar',
      svg: s11,
      lines: [
        'Now the myths. Number one, and the most popular: sugar.',
        'It has been tested many times, in the cleanest way. Children get a drink with sugar, or with a sweetener. Nobody knows which one, not even the parents.',
        'The result: no difference in behaviour. Not even in children whose parents were sure that sugar makes them wild.',
        'One experiment went further. No child got any sugar at all. But half of the parents were told that the drink was full of it.',
        'Those parents then rated their own child as clearly more restless. The sugar was not in the child. It was in the expectation.',
      ],
    },
    {
      title: 'Myth: bad parenting',
      svg: s12,
      lines: [
        'Myth number two hurts the most: bad parenting.',
        'It is true that there is more shouting and more conflict in families with ADHD. But which way does the arrow point?',
        { text: 'Mostly from the child to the parents. A child who forgets, interrupts and explodes ten times a day wears down even patient people. This is reverse causation.', de: [['reverse causation', 'umgekehrte Kausalität']] },
        'When treatment calms the child\'s symptoms, the behaviour of the parents often relaxes as well.',
        'Parenting does not cause ADHD. But it matters a great deal for what comes after: self-esteem, conflict, and how a child learns to live with it.',
      ],
    },
    {
      title: 'Myths: screens, and a fashion',
      svg: s13,
      lines: [
        'Myth number three: screens. Here the honest answer is: not proven.',
        'Heavy screen use and attention problems do go together. But children with ADHD are drawn to fast, rewarding screens more strongly. The arrow may point backwards again.',
        'Screens can steal sleep, and too little sleep makes any attention worse. That is a reason for limits. It is not the origin of the disorder.',
        'Myth number four: a modern invention. A Scottish doctor described the pattern in seventeen ninety-eight. The German picture book about fidgety Philipp is from the eighteen forties.',
        'What has risen is the number of diagnoses, above all in adults and in women. That is mostly late recognition, not a new disease.',
      ],
    },
    {
      title: 'The youngest in the class',
      svg: s14,
      quiz: {
        q: 'In careful experiments, what happened when children got sugar and nobody knew who had it?',
        options: [
          { text: 'Their behaviour did not change', correct: true, why: 'When neither children nor parents knew who got sugar, no difference in behaviour could be measured, even in children said to be sensitive to sugar.' },
          { text: 'They became clearly more restless', why: 'That is what many parents expect. But it only shows up when parents believe that their child had sugar. In blind tests, it disappears.' },
          { text: 'Only the children with ADHD reacted', why: 'Children with ADHD were tested too, and they did not react to sugar either. The idea has not held up in any group.' },
          { text: 'They could not concentrate for hours', why: 'Attention and learning were measured as well, and sugar made no difference to them in these experiments.' },
        ],
        explain: 'Think of a children\'s birthday party. There is cake, there are sweets, and after an hour the children run screaming through the flat. The explanation seems obvious: the sugar. But look at what else is there. Ten friends in one room. Games, presents, music. No fixed routine, and it is late in the afternoon. Any of these alone would make children wild. To find out what sugar itself does, researchers removed everything else. Ordinary days, the same drink for all, with sugar or with a sweetener, and nobody knew who got which. Then they measured behaviour and attention. There was no difference, also not for children with ADHD. And when parents were only told that their child had been given sugar, they saw restlessness that was not there. What we blame on sugar is the party, and our own expectation.',
      },
      lines: [
        'But there is one place where criticism is justified. It concerns who gets the diagnosis.',
        { text: 'In every school class, some children are almost a year younger than others. And this matters. It is called the relative age effect.', de: [['relative age effect', 'relativer Alterseffekt']] },
        'A review of thirty-two studies found that the youngest children in a class are diagnosed almost forty percent more often than the oldest. The pattern appears in many countries.',
        'Their genes are not different. They are simply less mature, and that is mistaken for ADHD. The effect shows up in the ratings of teachers, but not in those of parents.',
        'So two things are true at once. The condition is real and biological. But the line of diagnosis is drawn by people, and people make mistakes.',
      ],
    },
    {
      title: 'Genes are not fate',
      svg: s15,
      lines: [
        'So is everything decided at birth? No. And this is the part that matters most.',
        'Genes set a tendency. How much trouble grows out of it depends on the surroundings: on school, on work, on sleep, and on the people around you.',
        'The same restless child can fail in one school and do well in another. The same adult can drown in one job and shine in another. You heard this in the episode about work.',
        'Parents with ADHD pass on their genes, and often a turbulent household as well. The two mix. That is why nature or nurture is the wrong question.',
        'The better question is: what does this brain need, so that a tendency does not turn into a disaster?',
      ],
    },
    {
      title: 'What it means for you',
      svg: s16,
      quiz: {
        q: 'Why are the youngest children in a school class diagnosed with ADHD more often?',
        options: [
          { text: 'Their immaturity is mistaken for ADHD', correct: true, why: 'A child who is almost a year younger is naturally more restless and less focused than the classmates. Compared with them, that can look like ADHD.' },
          { text: 'Being born in summer harms attention', why: 'The month itself does nothing. In countries with a different cut-off date for school, other birth months are affected. It is always the youngest.' },
          { text: 'Younger children inherit more risk genes', why: 'Genes do not depend on the birth month. The youngest and the oldest in a class carry the same variants on average.' },
          { text: 'They get less sleep than their classmates', why: 'There is no sign of that. The simple explanation is the comparison: they are measured against children who are up to a year older.' },
        ],
        explain: 'Picture a race between six-year-olds and seven-year-olds. Nobody would be surprised that the six-year-olds are slower, and nobody would call them ill. In a school class, exactly this happens, only less visibly. Depending on the cut-off date, the oldest child can be almost a full year older than the youngest. At the age of six, one year is a sixth of a whole life. The youngest sit still for a shorter time, are distracted faster and need more help. Measured against their own age, that is completely normal. Measured against the oldest in the room, it can look like a disorder. Studies show it clearly: the youngest are diagnosed and medicated more often, in many countries. It has nothing to do with the birth month, with genes or with sleep. It is a comparison with the wrong group.',
      },
      lines: [
        'What can you take from all this?',
        'First: drop the guilt. It was not your character, not your upbringing, and not the sweets. Nobody chose this, and nobody caused it by living wrongly.',
        'Second: look around your family. With this heritability, you are probably not the only one. A parent, a sibling, perhaps a child. Old family conflicts can suddenly make sense.',
        'Third: if you have children, their chance is clearly raised. That is no reason for fear. It is a reason to look early, and to spare them years of feeling wrong.',
        'And fourth: a cause in the genes says nothing against treatment. Medication, structure, sleep and the right surroundings work, wherever the ADHD came from.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. ADHD is one of the most heritable conditions we know: about three quarters, spread over thousands of tiny gene variants.',
        'The rest comes mostly from very early biology, above all from being born much too early.',
        'Sugar, parenting and screens do not cause it. Often, the arrow points the other way.',
        'The diagnosis itself is made by people, and the youngest in a class get it too often.',
        'Tomorrow, business: hiring your first sales person, and the moment when selling stops being the founder\'s job.',
      ],
    },
  ],
  takeaways: [
    'Twin studies put the heritability of ADHD at about 74 %: genes explain most of the differences between people. That is a statement about populations, not about one person.',
    'There is no ADHD gene. Thousands of variants each add a tiny amount; the largest study so far found 27 places in the genome.',
    'The best documented non-genetic influence is very preterm birth. Alcohol, lead and extreme early neglect are real but rare.',
    'Smoking in pregnancy goes together with ADHD, but sibling comparisons suggest the link comes mostly from the family, not from the smoke.',
    'Sugar and parenting do not cause ADHD, and for screens there is no proof. Often the child’s behaviour is the cause, not the result.',
    'The youngest children in a class are diagnosed almost 40 % more often: the condition is real, but the line of diagnosis is drawn by people.',
  ],
  sources: [
    'Faraone & Larsson (2019), Genetics of attention deficit hyperactivity disorder, Molecular Psychiatry: mean heritability of 74 % across 37 twin studies',
    'Demontis et al. (2023), Nature Genetics: 38,691 people with ADHD, 186,843 controls, 27 genome-wide significant loci',
    'Skoglund et al. (2014), Familial confounding of the association between maternal smoking during pregnancy and ADHD in offspring (Swedish sibling comparison)',
    'Gustavson et al., Acetaminophen use during pregnancy and offspring ADHD: a longitudinal sibling control study (Norway, MoBa); Norwegian sibling study on early preterm birth',
    'Systematic review of 32 studies on relative age and ADHD (European Child & Adolescent Psychiatry, 2024): relative risk 1.38 for diagnosis',
    'Sugar experiments (Wolraich 1994/1995; Hoover & Milich 1994), orphanage studies, lead, history (Crichton 1798) and the comparison values for height and depression: from general knowledge, not re-checked today. Bar charts marked as sketches are not data',
  ],
};
