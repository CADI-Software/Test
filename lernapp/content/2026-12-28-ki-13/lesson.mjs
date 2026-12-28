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

// a tiny pixel picture of a fox in the snow, with adjustable noise
const FOX = ['pppppppppppp', 'ppcppppppcpp', 'ppccppppccpp', 'ppccccccccpp', 'ppccccccccpp', 'ppckcccckcpp', 'ppccccccccpp', 'ppccccccccpp', 'ppiccccccipp', 'iiiickkciiii', 'iiiiicciiiii', 'iiiiiiiiiiii'];
const CL = { p: 'fp', c: 'fc', i: 'fi', k: 'fk' };
const NC = ['fm', 'fa', 'fb', 'fc', 'fd', 'fe', 'fp', 'fi'];
const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pic = (x0, y0, c, level, seed = 7, shift = 0) => {
  const r = mul(seed); const by = {};
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) {
    const a = r(), b = r();
    const ch = j < 9 ? FOX[j][(i - shift + 12) % 12] : FOX[j][Math.min(11, Math.max(0, i - shift))];
    const k = a < level ? NC[Math.floor(b * NC.length)] : CL[ch];
    (by[k] = by[k] || []).push(`M${+(x0 + i * c).toFixed(1)} ${+(y0 + j * c).toFixed(1)}h${c}v${c}h-${c}z`);
  }
  return `<rect x="${x0 - 2}" y="${y0 - 2}" width="${12 * c + 4}" height="${12 * c + 4}" rx="3" class="fk sm s1"/>` + Object.entries(by).map(([k, d]) => `<path d="${d.join('')}" class="${k}" shape-rendering="crispEdges"/>`).join('');
};
const row5 = (y, levels, l, d0 = 0, step = 1.1) => levels.map((lv, i) => `<g ${L(l, 'pop', { d: d0 + i * step })}>${pic(26 + i * 71.5, y, 5.5, lv)}</g>`).join('');

// ---------- 1 ----------
const s1 = `
<g ${L(0, 'up')}>
  <rect x="24" y="30" width="352" height="38" rx="12" class="fp sb"/>
  <text x="200" y="54" class="mid ts tb fb">“a red fox in the snow, oil painting”</text>
  ${pic(232, 90, 9, 0)}
  <text x="286" y="218" class="mid ts">the picture</text>
</g>
<g ${L(2, 'up')}>
  ${pic(60, 90, 9, 1)}
  <text x="114" y="218" class="mid ts fm">pure noise</text>
  ${arrow(176, 144, 224, 144, 'b', { size: 8 })}
</g>
<text x="200" y="246" class="mid ts fm" ${L(1, 'up')}>not searched · not glued together</text>
<text x="200" y="276" class="mid tm tb fa" ${L(3, 'up')}>one idea: an AI that cleans up</text>
${chips([['wrong hands', 24, 104], ['copying?', 136, 84], ['real or not?', 228, 108]], 296, 4, 'fb', 0.4, 1.3)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the restorer</text>
<g ${L(1, 'up')}>
  <rect x="144" y="36" width="112" height="112" rx="4" class="fn sb s3"/>
  ${pic(152, 44, 8, 0.25)}
  <text x="200" y="170" class="mid ts">thousands of paintings seen → a good guess</text>
</g>
${who(184, 'much dust', 'only hints: dark · round', 'm', 2)}
<g ${L(3, 'up')}>
  ${rbox(24, 238, 150, 'clean a little', 'a')}${rbox(226, 238, 150, 'look again', 'm')}
  ${arrow(180, 250, 220, 250, 'm', { size: 6 })}${arrow(220, 266, 180, 266, 'm', { size: 6 })}
</g>
<text x="200" y="318" class="mid ts tb fb" ${L(4, 'up')}>the generator = this restorer, taken further</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>dots and noise</text>
<g ${L(0, 'up', { d: 1.5 })}>${pic(26, 44, 8, 0)}<text x="74" y="162" class="mid ts">a grid of dots</text></g>
<text x="200" y="192" class="mid ts" ${L(1, 'up')}>in a picture, neighbouring dots fit together</text>
<g ${L(2, 'up')}>${pic(278, 44, 8, 1)}<text x="326" y="162" class="mid ts fc">pure noise</text></g>
<g ${L(3, 'up')}>${pic(152, 44, 8, 0.25)}<text x="200" y="162" class="mid ts fb">a little dust</text></g>
<g ${L(4, 'up')}>
  ${arrow(60, 226, 340, 226, 'm', { size: 7 })}
  <text x="200" y="254" class="mid ts tb fb">from clear to noise: a long row of steps</text>
</g>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>training, part 1: adding dust</text>
${box(40, 'hundreds of millions of pictures + descriptions', 0, { d: 1.5 })}
${row5(102, [0, 0.25, 0.5, 0.75, 1], 1, 0.5, 1.4)}
<text x="200" y="196" class="mid ts fm" ${L(2, 'up')}>destroying is easy · like sand over a drawing</text>
<text x="200" y="230" class="mid ts" ${L(3, 'up')}>for every picture: the whole row</text>
${box(250, 'and the answer sheet: which dust was added', 4, {}, 'ts tb fb')}`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>training, part 2: which part is dust?</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${pic(28, 44, 8, 0.4)}
  ${arrow(132, 92, 156, 92, 'm', { size: 7 })}${rbox(162, 72, 100, 'the network', 'a')}
  ${arrow(266, 92, 286, 92, 'm', { size: 7 })}${rbox(292, 72, 84, 'the dust?', 'b')}
</g>
${who(156, 'the answer sheet', 'shows the error', 'b', 1)}
<text x="200" y="218" class="mid ts fm" ${L(1, 'up', { d: 3.5 })}>the network is adjusted a tiny bit</text>
${chips([['faces', 24, 70], ['forests', 102, 80], ['cars', 190, 60], ['cats', 258, 60], ['maps', 326, 50]], 232, 2, '', 1.5, 0.8)}
${chips([['how fur looks', 24, 116], ['how light falls', 148, 120], ['the horizon', 276, 100]], 276, 3, 'fa', 2.5, 1.2)}
<text x="200" y="342" class="mid tm tb fa" ${L(4, 'up')}>one single job: denoising</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the trick: start with nothing</text>
<g ${L(0, 'up', { d: 1.5 })}>${pic(167, 40, 5.5, 1)}<text x="246" y="78" class="ts fm">pure noise</text><text x="246" y="98" class="ts fm">nothing underneath</text></g>
${box(122, '“a very dusty picture · please clean it”', 1)}
${row5(186, [1, 0.75], 2, 0.5, 2)}
<g ${L(3, 'pop', { d: 1 })}>${pic(26 + 2 * 71.5, 186, 5.5, 0.5)}</g>
<g ${L(3, 'pop', { d: 3 })}>${pic(26 + 3 * 71.5, 186, 5.5, 0.25)}</g>
<g ${L(3, 'pop', { d: 5 })}>${pic(26 + 4 * 71.5, 186, 5.5, 0)}</g>
<text x="200" y="276" class="mid ts fm" ${L(3, 'up', { d: 5.5 })}>a few dozen passes</text>
<g ${L(4, 'up')}>
  <text x="200" y="312" class="mid tm tb fa">diffusion model</text>
  <text x="200" y="336" class="mid ts">a painting cleaned that never existed</text>
</g>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why small steps?</text>
<g ${L(1, 'up')}>
  <rect x="158" y="40" width="84" height="84" rx="3" class="fk sm s1"/><rect x="160" y="42" width="80" height="80" class="fm" opacity="0.45"/>
  <text x="200" y="146" class="mid ts fc">one big step: a grey average</text>
</g>
<g ${L(2, 'up')}>${pic(28, 170, 7, 0.75)}<text x="70" y="276" class="mid ts tb fb">layout</text></g>
<g ${L(3, 'up')}>${arrow(118, 212, 150, 212, 'm', { size: 7 })}${pic(158, 170, 7, 0.35)}<text x="200" y="276" class="mid ts tb fb">forms</text></g>
<g ${L(3, 'up', { d: 4.5 })}>${arrow(248, 212, 280, 212, 'm', { size: 7 })}${pic(288, 170, 7, 0)}<text x="330" y="276" class="mid ts tb fb">details</text></g>
<text x="200" y="322" class="mid ts tb" ${L(4, 'up')}>like a sculptor: block → figure → face</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the hint: where the fox comes from</text>
<g ${L(1, 'up')}>
  ${pic(30, 46, 6, 0)}
  <text x="124" y="70" class="ts tb fb">“a red fox in the snow”</text>
  <text x="124" y="94" class="ts fm">every training picture</text>
  <text x="124" y="112" class="ts fm">came with a description</text>
</g>
${who(140, 'the words say “fox”', 'orange · pointed ears', 'b', 2)}
${box(196, 'whisper: “under this dust: a red fox in snow”', 3, {}, 'ts tb fa')}
<g ${L(4, 'up')}>
  <text x="200" y="272" class="mid ts">the words do not paint</text>
  <text x="200" y="298" class="mid tm tb fb">they steer the guessing</text>
</g>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>same text · a different picture each time</text>
<g ${L(1, 'up')}>${pic(26, 46, 5, 1, 3)}${pic(222, 46, 5, 1, 11)}<text x="56" y="128" class="mid ts fm">noise A</text><text x="252" y="128" class="mid ts fm">noise B</text></g>
<g ${L(2, 'up')}>
  ${arrow(92, 76, 112, 76, 'm', { size: 7 })}${pic(120, 46, 5, 0, 7, -1)}
  ${arrow(288, 76, 308, 76, 'm', { size: 7 })}${pic(316, 46, 5, 0, 7, 2)}
  <text x="150" y="128" class="mid ts">fox, left</text><text x="346" y="128" class="mid ts">fox, right</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="168" class="mid tm tb fa">the seed</text>
  <text x="200" y="190" class="mid ts">same seed + same text = the same picture</text>
</g>
<g ${L(4, 'up')}>
  ${pic(64, 212, 4, 0, 7, -2)}${pic(138, 212, 4, 0, 7, 0)}${pic(212, 212, 4, 0, 7, 2)}${pic(286, 212, 4, 0, 7, 1)}
  <text x="200" y="290" class="mid ts tb fb">four noises · four foxes</text>
</g>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>working small</text>
<text x="200" y="52" class="mid ts fc" ${L(0, 'up', { d: 2 })}>a million dots × dozens of passes = expensive</text>
<g ${L(1, 'up')}>
  ${pic(28, 72, 8, 0)}${arrow(130, 120, 174, 120, 'm', { size: 7 })}${pic(182, 102, 3, 0)}
  <text x="152" y="108" class="mid ts fm">shrink</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="166" class="mid ts tb fa">latent space</text>
  <text x="200" y="186" class="mid ts fm">cleaning here</text>
</g>
<g ${L(2, 'up', { d: 4.5 })}>${arrow(226, 120, 270, 120, 'm', { size: 7 })}${pic(278, 72, 8, 0)}<text x="248" y="108" class="mid ts fm">unfold</text></g>
${who(210, 'the result', 'seconds · also on a home computer', 'd', 3)}
<text x="200" y="296" class="mid ts tb fb" ${L(4, 'up')}>same idea · a smaller canvas</text>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>does it copy?</text>
${who(40, 'training pictures', 'hundreds of millions', 'm', 1)}
${who(84, 'the network', 'far too small to store them', 'a', 1, { d: 2.5 })}
<text x="200" y="148" class="mid ts tb fd" ${L(1, 'up', { d: 5 })}>it keeps patterns, not pictures</text>
${box(164, 'but: 100+ near-copies pulled out by researchers', 2, {}, 'ts tb fc')}
<text x="200" y="230" class="mid ts fm" ${L(3, 'up')}>mostly pictures that appeared many times</text>
${who(250, 'copying', 'rare, but real', 'c', 4)}
${who(294, 'style', 'imitated very well', 'b', 4, { d: 3 })}`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the famous mistakes</text>
${chips([['6 fingers', 24, 90], ['melted letters', 122, 118], ['a third arm', 248, 104]], 40, 0, 'fc', 1.5, 1)}
<g ${L(1, 'up')}>${card(24, 92, 76, 'd', 'd', 'it knows', 'how things look')}${card(206, 92, 76, 'c', 'c', 'it does not know', 'how they are built')}</g>
${who(186, 'hands', '“finger shapes, side by side”', 'm', 2)}
${who(230, 'writing', 'the look of letters, not spelling', 'm', 3)}
${who(274, 'counting', '7 apples → 6 or 9', 'm', 3, { d: 4 })}
<text x="200" y="342" class="mid ts tb fb" ${L(4, 'up')}>hands: much better now · text: still weak</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what is new</text>
${who(40, 'a straighter path', 'fewer steps', 'a', 1)}
${who(86, 'piece by piece', 'like words in a sentence', 'a', 2)}
${chips([['diagrams', 24, 84], ['correct text', 116, 104], ['edit one detail', 228, 126]], 142, 3, 'fd', 1.5, 1.5)}
${box(200, 'the core remains', 4, {}, 'tm tb fb')}
<g ${L(4, 'up', { d: 2.5 })}>
  <text x="200" y="270" class="mid ts">learn how pictures look</text>
  <text x="200" y="294" class="mid ts tb">then: a new one from chance and a hint</text>
</g>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>real or not?</text>
${box(40, 'by looking: less and less', 0, { d: 2 }, 'ts tb fc')}
${who(96, 'EU, since Aug 2026', 'machine-readable mark', 'a', 1)}
${who(140, 'deepfakes', 'must be labelled', 'a', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="208" class="mid ts">EU Commission: no single technique is reliable</text>
  <text x="200" y="230" class="mid ts fm">marks can be removed</text>
</g>
${box(250, 'ask the source, not the pixels', 4, {}, 'tm tb fb', 'sb')}
<text x="200" y="318" class="mid ts fm" ${L(4, 'up', { d: 3.5 })}>who published it · where · who confirms it?</text>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>whose pictures?</text>
${who(40, 'the creators', 'almost nobody was asked', 'c', 0, { d: 2 })}
<g ${L(1, 'up')}>
  <text x="200" y="118" class="mid tx tb fb">50+</text>
  <text x="200" y="142" class="mid ts fm">lawsuits against AI companies</text>
</g>
${who(160, 'London, Nov 2025', 'picture agency mostly lost', 'm', 2)}
${who(204, 'was the training legal?', 'still open', 'c', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="276" class="mid ts tb fb">the technology is years ahead of the law</text>
  <text x="200" y="302" class="mid ts fm">for business use: the ground is not firm</text>
</g>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>using it well</text>
${q(40, '1', 'prompt = a picture description', 1)}
${q(94, '2', 'make several · choose', 2)}
${q(148, '3', 'check hands, writing, numbers', 3)}
${q(202, '4', 'no striking picture without a source', 4)}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'one job: removing noise from pictures', 0)}
${box(84, 'pure noise in · a new picture out', 1)}
${box(134, 'text = a hint · chance = variety', 2)}
${box(184, 'looks, not structure · rarely copies', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Inventions that shape the future</text>
  <text x="200" y="306" class="mid tm tb">satellite internet</text>
</g>`;

export default {
  id: '2026-12-28-ki-13',
  date: '2026-12-28',
  area: 'ki',
  series: 'Understanding AI',
  episode: 7,
  title: 'Image generators: how an AI paints a picture out of noise',
  hook: 'You type a sentence, and ten seconds later there is a picture that never existed. It was not searched and not glued together. It began as pure noise. One idea explains it all: an AI that learned to wipe dust off pictures, and now cleans a painting that was never there.',
  level: 1,
  poster: 5,
  voice: 'male',
  scenes: [
    {
      title: 'A picture from nothing',
      svg: s1,
      lines: [
        'You type: a red fox in the snow, as an oil painting. Ten seconds later, there is a picture that has never existed before.',
        'It was not searched on the internet. It was not glued together from photos. So where does it come from?',
        { text: 'The surprising answer: it starts as pure noise. A field of random dots, like an old television without a signal.', de: [['noise', 'Rauschen']] },
        'Today, there is one idea to understand: an AI that has learned to clean up. Everything else follows from it.',
        'And at the end: why hands went wrong, whether it copies, and how to tell what is real.',
      ],
    },
    {
      title: 'The restorer',
      svg: s2,
      lines: [
        'First, a picture for your mind. Imagine a restorer of old paintings.',
        'A painting comes in under a thin layer of dust. She has seen thousands of paintings, so she can guess what is underneath, and wipe a little away.',
        'The more dust, the more she has to guess. Under a thick layer, she sees only hints: something dark here, something round there.',
        'Still, she can clean a little, look again, and clean a little more. With every pass, her guess gets better.',
        'Hold on to this restorer. The image generator is her, taken to the extreme.',
      ],
    },
    {
      title: 'Dots and noise',
      svg: s3,
      lines: [
        { text: 'For a computer, a picture is a grid of tiny dots, the pixels. A million of them or more, each with one colour.', de: [['pixel', 'Bildpunkt (Pixel)']] },
        'In a real picture, neighbouring dots fit together. Blue next to blue makes a sky.',
        'In noise, every dot has a random colour. No dot knows anything about its neighbour.',
        'Dust on a painting is a little noise on a picture. Some dots are changed at random, but you still see what it shows.',
        'So between a clear picture and pure noise, there is a long row of steps.',
      ],
    },
    {
      title: 'Training: adding dust',
      svg: s4,
      lines: [
        'Now the training. It begins with a huge collection: hundreds of millions of pictures from the internet, each with a short description.',
        'The computer takes one picture, and adds a little noise. Then a little more. And more, until nothing is left but noise.',
        'This part is easy. It is like wind blowing sand over a drawing on the beach.',
        'Now the computer has, for every picture, the whole row, from clean to completely buried.',
        'And for every step, it knows exactly which dust was added. That is the answer sheet for the exercise that follows.',
      ],
    },
    {
      title: 'Training: guessing the dust',
      svg: s5,
      lines: [
        { text: 'The exercise goes like this. A neural network gets one of the dusty pictures, and has to say: which part of this is dust?', de: [['neural network', 'neuronales Netz']] },
        'At first, its guesses are useless. But each time, the answer sheet shows how far off it was, and the network is adjusted a tiny bit.',
        'This is repeated many millions of times, with pictures of everything: faces, forests, cars, cats, maps.',
        'To tell dust from picture, the network has to learn what pictures look like. How fur looks. How light falls. Where a horizon usually sits.',
        { text: 'Nobody tells it these things. They are a by-product of one single job: removing noise. The technical word is denoising.', de: [['denoising', 'Entrauschen']] },
      ],
    },
    {
      title: 'The trick',
      svg: s6,
      lines: [
        'And now the trick that turns it into a generator. You give the trained network pure noise. With no picture underneath at all.',
        'And you say: this is a very dusty picture. Please clean it a little.',
        'The network does what it has learned. It finds faint patterns in the randomness, takes them for a picture, and removes some of the rest.',
        'Then the result is cleaned again, a few dozen times. With each pass, the shapes become clearer, until a picture is there.',
        { text: 'The restorer has cleaned a painting that never existed. This is called a diffusion model, and it is the idea behind most image generators.', de: [['diffusion model', 'Diffusionsmodell']] },
      ],
    },
    {
      title: 'Why small steps',
      svg: s7,
      quiz: {
        q: 'In the picture of the restorer: what does the AI practise millions of times during training?',
        options: [
          { text: 'Removing noise from real pictures', correct: true, why: 'Real pictures are covered with noise on purpose, and the network learns to say which part is noise. Everything it knows about pictures is a by-product of this one job.' },
          { text: 'Gluing parts of photos together', why: 'Nothing is cut out or glued. The network never assembles pieces of existing photos; it learns what pictures look like by cleaning them.' },
          { text: 'Searching the internet for a matching picture', why: 'The finished generator does not search anywhere. The pictures from the internet are only used once, as training material.' },
          { text: 'Drawing lines with a digital pen', why: 'There is no pen and no drawing of lines. The network changes all dots of the picture a little at each step.' },
        ],
        explain: 'Think of the restorer once more. She does not learn her job by painting, and she does not learn it by cutting pictures apart. She learns it by cleaning: thousands of dusty paintings, where she must decide again and again what is dust and what is paint. To do that well, she has to know what paintings look like. The AI is trained in exactly this way. The computer takes real pictures and covers them with noise, a little or a lot. A neural network then has to say which part is noise. It gets a correction every time, millions of times over. Nobody explains to it what fur is, or how light falls. It learns these things because it cannot separate noise from picture without them. So the training is not gluing photos, not searching the internet, and not drawing with a pen. It is one single exercise: removing noise. The surprising part comes afterwards, when the network is given nothing but noise.',
      },
      lines: [
        'Why so many small steps? Why not clean everything at once?',
        'From pure noise, one single big guess would be a grey, blurry average of everything possible.',
        'In small steps, decisions are made one after the other. First the rough layout: light on top, dark below, something in the middle.',
        'Then the forms: this is an animal, that is a tree. And only at the end the fine details: fur, eyes, snowflakes.',
        'It works like a sculptor. First the rough block, then the figure, then the face.',
      ],
    },
    {
      title: 'The hint',
      svg: s8,
      lines: [
        'One thing is still missing. How does the fox get into the picture? So far, the network would paint anything.',
        { text: 'Remember: in training, every picture came with a description. The network always saw both.', de: [['description', 'Bildbeschreibung']] },
        'So it learned: when the words say fox, the dust usually hides something orange with pointed ears.',
        { text: 'When you write your text, the prompt, it works like a whisper to the restorer: under this dust, there is a red fox in the snow.', de: [['prompt', 'Prompt (Eingabetext)']] },
        'And at every step, she cleans in that direction. The words do not paint. They steer the guessing.',
      ],
    },
    {
      title: 'The starting noise',
      svg: s9,
      lines: [
        'Now you can explain something odd. The same text gives a different picture every time. Why?',
        'Because the starting noise is different each time. And the first faint patterns that the network sees in it decide the layout.',
        'In one noise, there is by chance a dark spot on the left. There, the fox will sit. In another noise, it is on the right.',
        { text: 'The starting noise comes from one number, the seed. The same seed and the same text give exactly the same picture again.', de: [['seed', 'Startwert (Seed)']] },
        'That is why these tools offer you four versions at once. Four different noises, four different foxes.',
      ],
    },
    {
      title: 'Working small',
      svg: s10,
      lines: [
        'One practical problem remains. Cleaning a million dots, dozens of times, costs a lot of computing power.',
        'So most generators do not work on the full picture. A second network shrinks pictures into a small, dense sketch, and can unfold them again.',
        { text: 'The cleaning happens on this small sketch. Experts call it the latent space. Only at the end, it is unfolded.', de: [['latent space', 'latenter Raum (verdichtete Skizze)']] },
        'That is why a picture can be made in seconds, even on a home computer.',
        'The idea stays the same. Only the canvas is smaller.',
      ],
    },
    {
      title: 'Does it copy?',
      svg: s11,
      quiz: {
        q: 'What does an image generator of this kind start with when it makes a new picture?',
        options: [
          { text: 'Random noise, different every time', correct: true, why: 'There is no picture underneath at all. The network treats pure noise as a very dusty picture and cleans it step by step. Different noise gives a different result.' },
          { text: 'The most similar photo from its training', why: 'The generator does not look anything up. The training pictures are not stored in it as a collection it could pick from.' },
          { text: 'A blank white canvas', why: 'A blank canvas has no random patterns in which the network could “see” the first hints of a picture. And every result would look the same.' },
          { text: 'A rough sketch drawn by a person', why: 'Some tools allow a sketch as an extra hint. But the basic method needs none: it begins with nothing but noise and your text.' },
        ],
        explain: 'Remember lying in the grass and looking at clouds. There is no dragon in the sky. But in the random shapes, your brain finds a hint of a head, and suddenly you see one. An image generator starts in a similar way. It gets a field of completely random dots, pure noise, and treats it as a very dusty picture. In the randomness, it finds faint patterns: a dark area here, a bright one there. It strengthens them a little and removes some of the rest, guided by your text. After a few dozen passes, a picture is there. So it does not begin with a photo from its training: it cannot look anything up. It does not begin with a blank canvas, because a blank canvas offers no patterns to start from, and would give the same result each time. And it needs no sketch from a person. Because the noise is different every time, the same text leads to a new picture every time. Only with the same starting number, the seed, do you get the same picture again.',
      },
      lines: [
        'Now five questions from outside the machine. First: does it copy the pictures it was trained on?',
        'As a rule, no. The finished network is far too small to store them. What it keeps are patterns: how fur looks, not this one fox.',
        'But there is an exception. Researchers managed to pull more than a hundred near-copies of training pictures out of well-known generators.',
        'It happened mostly with pictures that appeared many times in the training data.',
        'So: copying is rare, but it is real. And style is imitated very well.',
      ],
    },
    {
      title: 'Six fingers',
      svg: s12,
      lines: [
        'Second: the famous mistakes. Six fingers, melted letters, a third arm.',
        'With the restorer in mind, they are easy to understand. The network knows how things look. It does not know how they are built.',
        'It has seen hands in a thousand poses, half hidden, holding things. It learned: finger-like shapes, side by side. It never learned: five.',
        'Writing is the same. It learned the look of letters, not spelling. And it cannot count. Ask for seven apples, and you may get six or nine.',
        'Newer models are much better at hands. Text inside pictures is still a weak spot.',
      ],
    },
    {
      title: 'What is new',
      svg: s13,
      lines: [
        'Third: what has changed lately? Two things, and neither breaks the picture you now have.',
        'Many current models use a relative of the method. It learns a straighter path from noise to picture, and needs fewer steps.',
        'And some chat assistants now build pictures in a different way: piece by piece, like words in a sentence. Often, both ways are combined.',
        'This helps where a picture needs understanding: a diagram, a sign with correct text, a change to one single detail.',
        'The core remains. Learn from very many pictures what pictures look like. Then make a new one from chance and a hint.',
      ],
    },
    {
      title: 'Real or not',
      svg: s14,
      lines: [
        'Fourth: how do you know whether a picture is real? Honestly: by looking, less and less.',
        { text: 'Since August twenty twenty-six, a European rule applies. Providers must mark generated pictures so that machines can detect them, for example with a hidden watermark.', de: [['watermark', 'Wasserzeichen']] },
        { text: 'And whoever publishes a deepfake, a generated picture of a real person or event that looks genuine, has to label it.', de: [['deepfake', 'Deepfake (täuschend echte Fälschung)']] },
        'But the European Commission says itself: no single technique is reliable. Marks can be removed.',
        'So the old rule is the best one. Do not ask the pixels. Ask the source: who published this, where, and does anyone else confirm it?',
      ],
    },
    {
      title: 'Whose pictures',
      svg: s15,
      quiz: {
        q: 'Why did image generators so often draw hands with six fingers?',
        options: [
          { text: 'They learn how things look, not how they are built', correct: true, why: 'The network has seen countless hands, but only as shapes in pictures. It learned “finger-like shapes, side by side”, never the rule “five fingers”.' },
          { text: 'Most photos in the training data show six-fingered hands', why: 'The training photos show normal hands. The problem is not wrong examples, but that hands look so different from picture to picture.' },
          { text: 'The makers add errors so that fakes are recognised', why: 'No maker adds such errors on purpose. On the contrary, they work hard to remove them, and newer models are much better at hands.' },
          { text: 'Hands are forbidden content and get blurred on purpose', why: 'Hands are not forbidden. The errors come from the way the network learns, not from a filter.' },
        ],
        explain: 'Imagine someone who has never seen a bicycle in real life, only thousands of photos of bicycles: from the front, from the side, half hidden behind people, leaning against walls. Ask this person to paint one. The result will look like a bicycle at first glance, with wheels, a frame and handlebars. But the chain may lead nowhere, and there may be three pedals. The person knows what bicycles look like, not how they work. An image generator learns in the same way. It has seen hands in endless positions, often small, half hidden, or holding something. From that, it learned a look: several finger-like shapes next to each other. It never learned the rule that a hand has exactly five fingers, because it does not learn rules at all, and it cannot count. So the training photos were not wrong, nobody added errors on purpose, and hands are not blurred by a filter. With more training and better methods, newer models have become much better at this.',
      },
      lines: [
        { text: 'Fifth: whose pictures are these? The training used the work of millions of photographers and artists. Almost nobody was asked.', de: [['copyright', 'Urheberrecht']] },
        'Whether that is allowed is being fought out in court. More than fifty lawsuits against AI companies are running.',
        'In one important case in London, a large picture agency sued the maker of a generator, and lost on most points in November twenty twenty-five.',
        'But the central question, whether the training itself was legal, stayed open.',
        'So the technology is years ahead of the law. Whoever uses such pictures for business should know that the ground is not yet firm.',
      ],
    },
    {
      title: 'Using it well',
      svg: s16,
      lines: [
        'What can you do with all this? Four practical things.',
        'One: write your prompt like a picture description. What is shown, where, in which style, in which light.',
        'Two: make several versions and choose. Luck is part of the method.',
        'Three: do not expect exact numbers or long texts. Check hands, writing and details before you use it.',
        'Four: trust no striking picture without a source. Today, making one takes ten seconds.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. An image generator is a network that has learned one job: removing noise from pictures.',
        'Give it pure noise, and step by step it cleans a picture into existence that was never there.',
        'Your text is a hint that steers the guessing. The random start explains why every result is different.',
        'It knows how things look, not how they are built. It rarely copies, but it can. And the law is still catching up.',
        'Tomorrow, in Inventions that shape the future: satellite internet.',
      ],
    },
  ],
  takeaways: [
    'An image generator of this kind (a diffusion model) is trained on one job: removing noise from pictures that were covered with noise on purpose.',
    'To make a picture, it starts with pure noise and cleans it in a few dozen small steps: first the layout, then the forms, then the details.',
    'Your text (the prompt) is a hint that steers each step. The random starting noise (the seed) is why the same text gives different pictures.',
    'Most generators work on a small, compressed sketch (latent space) and unfold it at the end. That makes them fast.',
    'It knows how things look, not how they are built: hence six fingers, melted text and wrong counts. Copies of training pictures are rare, but possible.',
    'You cannot judge by looking. Ask for the source. In the EU, generated pictures must be marked since August 2026; the copyright question is still open.',
  ],
  sources: [
    'How diffusion models work (learning to reverse a noising process, working in a compressed latent space) and the newer “flow matching” with fewer steps: Wikipedia, IBM and a 2026 survey paper (checked today via search summaries)',
    'Carlini and colleagues, “Extracting Training Data from Diffusion Models” (USENIX Security 2023): more than a hundred near-identical copies of training images extracted from Stable Diffusion and Imagen (search summaries)',
    'Research papers from 2025 and 2026 on combined autoregressive and diffusion models, and on text rendering as a remaining weakness (search summaries)',
    'EU AI Act, Article 50: transparency duties in force since 2 August 2026, machine-readable marking, labelling of deepfakes; the Commission’s guidelines say no single technique is sufficient (search summaries of law firm reports)',
    'Getty Images v Stability AI, High Court in London, judgment of 4 November 2025: Getty lost most claims; the question of training was not decided for lack of proof that it took place in the UK; more than 50 lawsuits against AI companies (search summaries)',
    'From memory, not re-checked today: the size of training collections, how descriptions and prompts steer the model, the seed, the explanation for wrong hands and counting, that repeated training pictures are copied more often, and what picture-making in chat assistants is good at',
    'The restorer, the clouds, the bicycle and the small fox picture are invented illustrations. The fox pictures on screen are drawn by hand, not generated.',
  ],
};
