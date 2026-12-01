import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts', bc = '') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp ${bc}"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const chips = (items, y, l, c = '', d0 = 0.6) => items.map(([t, x, w], i) => `<g ${L(l, 'pop', { d: d0 + i * 1.2 })}><rect x="${x}" y="${y}" width="${w}" height="34" rx="10" class="fp"/><text x="${x + w / 2}" y="${y + 22}" class="mid ts ${c}">${t}</text></g>`).join('');
const row = (y, n, title, sub, l) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="62" rx="14" class="fp"/>
  <text x="52" y="${y + 42}" class="mid tx tb fb">${n}</text>
  <text x="84" y="${y + 27}" class="tm tb">${title}</text>
  <text x="84" y="${y + 48}" class="ts fm">${sub}</text>
</g>`;
const side = (x, title, c, items, y = 52, h = 150) => `<rect x="${x}" y="${y}" width="170" height="${h}" rx="14" class="fp s${c}"/><text x="${x + 85}" y="${y + 28}" class="mid ts tb f${c}">${title}</text>${items.map((t, i) => `<text x="${x + 85}" y="${y + 62 + i * 28}" class="mid ts">${t}</text>`).join('')}`;
const trend = (y, t, up, c) => `<text x="40" y="${y}" class="ts">${t}</text>${up ? arrow(330, y + 6, 330, y - 16, c) : arrow(330, y - 16, 330, y + 6, c)}<text x="304" y="${y}" class="end ts tb f${c}">${up ? 'more' : 'less'}</text>`;

// ---------- 1: The topic nobody asks about ----------
const s1 = `
<g ${L(0, 'up')}>
  <circle cx="200" cy="80" r="34" class="fn sb s3"/><text x="200" y="92" class="mid tx tb fb">?</text>
  <text x="200" y="142" class="mid ts fm">the topic nobody asks about</text>
</g>
<g ${L(1, 'up')}>
  ${Array.from({ length: 10 }, (_, i) => `<circle cx="${65 + i * 30}" cy="184" r="10" class="${i < 4 ? 'fc' : 'fm'}"${i < 4 ? '' : ' style="opacity:.4"'}/>`).join('')}
  <text x="200" y="222" class="mid ts">about 4 in 10: signs of a sexual problem</text>
  <text x="200" y="246" class="mid ts fc tb">ever diagnosed: one single patient</text>
</g>
<text x="200" y="290" class="mid ts fm" ${L(2, 'up')}>ADHD reaches into this part of life too</text>
${box(312, 'today: what is known, what is not, what helps', 3)}`;

// ---------- 2: Two directions ----------
const s2 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>ADHD can push in both directions</text>
<g ${L(1, 'up')}>${side(24, 'more', 'c', ['more desire', 'more thoughts', 'more risk'])}</g>
<g ${L(2, 'up')}>${side(206, 'less', 'a', ['hard to stay present', 'quickly bored', 'touch is too much'])}</g>
<g ${L(3, 'up')}>
  ${arrow(150, 232, 250, 232, 'm', { size: 7 })}${arrow(250, 232, 150, 232, 'm', { size: 7 })}
  <text x="200" y="258" class="mid ts">often the same person, at different times</text>
</g>
${box(290, 'the common root: regulation', 4, {}, 'tm tb fb')}`;

// ---------- 3: What the reviews found ----------
const s3 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>a review of the studies, 2020: on average</text>
<g ${L(0, 'up', { d: 3 })}><rect x="24" y="50" width="352" height="84" rx="14" class="fp"/>${trend(80, 'desire', true, 'c')}${trend(116, 'masturbation', true, 'c')}</g>
<g ${L(1, 'up')}><rect x="24" y="144" width="352" height="84" rx="14" class="fp"/>${trend(174, 'satisfaction', false, 'a')}${trend(210, 'sexual problems', true, 'c')}</g>
${box(244, 'few, small studies: tendencies, not laws', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="322" class="mid tm tb fb">more wanting, less contentment</text>
  <text x="200" y="348" class="mid ts fm">how does that fit together?</text>
</g>`;

// ---------- 4: The strongest stimulus ----------
const s4 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>one of the strongest natural rewards</text>
${chips([['intense', 44, 92], ['immediate', 148, 104], ['always new', 264, 100]], 50, 0, 'fc')}
<text x="200" y="120" class="mid ts" ${L(1, 'up')}>a magnet for a brain steered by interest</text>
${chips([['calms the body', 24, 128], ['quiets the head', 160, 124], ['sleep', 292, 84]], 144, 2, 'fa')}
<g ${L(3, 'up')}>
  <text x="200" y="228" class="mid tl tb fb">a tool</text>
  <text x="200" y="254" class="mid ts fm">against restlessness, boredom, a racing mind</text>
</g>
${box(288, 'fine. Until it is the only tool', 4)}`;

// ---------- 5: When the tool takes over ----------
const tiles = Array.from({ length: 24 }, (_, i) => `<rect x="${52 + (i % 8) * 38}" y="${98 + Math.floor(i / 8) * 26}" width="30" height="18" rx="4" class="f${'abcde'[(i * 7) % 5]}" style="opacity:.55"/>`).join('');
const s5 = `
<text x="200" y="36" class="mid tm tb" ${L(0, 'up')}>when the tool takes over</text>
<text x="200" y="64" class="mid ts fm" ${L(1, 'up')}>in men: more often with pornography</text>
<g ${L(2, 'up')}>${tiles}<text x="200" y="196" class="mid ts fc tb">endless novelty at one click</text></g>
<g ${L(3, 'up')}>
  <rect x="24" y="216" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="244" class="mid ts tb">do you choose it, or does it choose you?</text>
  <text x="200" y="270" class="mid ts">does it cost sleep, work or closeness?</text>
</g>
<text x="200" y="330" class="mid ts fm" ${L(4, 'up')}>not more willpower: other ways to calm down</text>`;

// ---------- 6: Impulse and risk ----------
const cmp = (y, t, n, c, l) => `
<g ${L(l, 'up')}>
  <text x="24" y="${y}" class="ts tb">${t}</text>
  <text x="24" y="${y + 26}" class="ts fm">others</text><rect x="110" y="${y + 14}" width="38" height="14" rx="4" class="fm"/>
  <text x="24" y="${y + 50}" class="ts fm">with ADHD</text><rect x="110" y="${y + 38}" width="${38 * n}" height="14" rx="4" class="f${c}"/>
  <text x="${118 + 38 * n}" y="${y + 50}" class="ts tb f${c}">${n}×</text>
</g>`;
const s6 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>weaker brakes, in the bedroom too</text>
${cmp(72, 'infections, young people (Taiwan)', 3, 'c', 1)}
${cmp(168, 'births as a teenager (Sweden)', 6, 'c', 2)}
<g ${L(3, 'up')}>
  <rect x="24" y="264" width="352" height="66" rx="14" class="fp sd"/>
  <text x="200" y="290" class="mid ts">young men on ADHD medication:</text>
  <text x="200" y="314" class="mid ts fd tb">clearly fewer infections</text>
</g>`;

// ---------- 7: Not careless: unprepared ----------
const s7 = `
<g ${L(0, 'up')}>
  <text x="200" y="40" class="mid ts fm">not careless</text>
  <text x="200" y="68" class="mid tl tb fb">unprepared</text>
</g>
<g ${L(1, 'up')}>
  <rect x="24" y="88" width="170" height="74" rx="14" class="fp"/><text x="109" y="118" class="mid ts tb">the condom</text><text x="109" y="142" class="mid ts fm">buying it: “later”</text>
  <rect x="206" y="88" width="170" height="74" rx="14" class="fp"/><text x="291" y="118" class="mid ts tb">the daily pill</text><text x="291" y="142" class="mid ts fm">a small task, every day</text>
</g>
<text x="200" y="200" class="mid ts fc" ${L(2, 'up')}>in the moment, “later” does not exist</text>
<g ${L(3, 'up')}>
  <text x="200" y="244" class="mid tm tb">a system, not a lecture</text>
</g>
${chips([['no daily remembering', 24, 170], ['supplies in a fixed place', 202, 174]], 262, 3, 'fd', 2.5)}`;

// ---------- 8: The wandering mind ----------
const bub = (x, y, w, t, d) => `<g ${L(1, 'pop', { d })}><rect x="${x}" y="${y}" width="${w}" height="32" rx="16" class="fp sm"/><text x="${x + w / 2}" y="${y + 21}" class="mid ts fm">${t}</text></g>`;
const s8 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>the other direction: staying with one thing</text>
<g ${L(0, 'up', { d: 3 })}><circle cx="200" cy="112" r="22" class="fn sa s3"/><circle cx="192" cy="108" r="3" class="fa"/><circle cx="208" cy="108" r="3" class="fa"/></g>
${bub(24, 56, 116, 'shopping list', 0.5)}${bub(266, 60, 110, 'that noise', 2.5)}${bub(40, 140, 112, 'the email', 4.5)}
<g ${L(2, 'up')}>
  <path d="M40 250 H360" class="fn sm s1"/>
  <path d="M40 246 L110 196 L118 238 L190 190 L198 236 L270 186 L278 234 L350 190" class="fn sc s3"/>
  <text x="200" y="274" class="mid ts fm">arousal: built up, lost, built up again</text>
</g>
<text x="200" y="312" class="mid ts" ${L(3, 'up')}>the partner reads: “you are not interested”</text>
<text x="200" y="340" class="mid ts fb tb" ${L(4, 'up')}>a symptom, taken as a message</text>`;

// ---------- 9: Too much input ----------
const s9 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>the senses: more comes in, less is filtered</text>
${chips([['a light touch', 24, 108], ['a fabric', 138, 78], ['a smell', 222, 72], ['a sound', 300, 76]], 54, 1)}
<g ${L(2, 'up')}>
  <text x="24" y="134" class="ts fm">how full the system is</text>
  <text x="24" y="162" class="ts">a calm day</text><rect x="150" y="150" width="70" height="14" rx="4" class="fd"/>
  <text x="24" y="190" class="ts">a long, loud day</text><rect x="150" y="178" width="220" height="14" rx="4" class="fc"/>
  <text x="200" y="228" class="mid ts">welcome yesterday, too much today</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="258" width="352" height="66" rx="14" class="fp sa"/>
  <text x="200" y="286" class="mid tm tb fa">not rejection</text><text x="200" y="310" class="mid ts">a nervous system that is already full</text>
</g>`;

// ---------- 10: Routine ----------
const s10 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>when novelty fades, attention moves on</text>
<g ${L(1, 'up')}>
  ${Array.from({ length: 6 }, (_, i) => `<rect x="${30 + i * 58}" y="56" width="50" height="40" rx="10" class="fp sm" style="opacity:${(1 - i * 0.15).toFixed(2)}"/><text x="${55 + i * 58}" y="81" class="mid ts fm" style="opacity:${(1 - i * 0.15).toFixed(2)}">same</text>`).join('')}
  <text x="200" y="124" class="mid ts">the familiar script becomes invisible</text>
</g>
<g ${L(2, 'up')}>
  <text x="40" y="170" class="ts">desire for the partner</text>${arrow(330, 154, 330, 176, 'a')}
  <text x="40" y="206" class="ts">desire in general</text>${arrow(316, 200, 344, 200, 'c')}
  <text x="200" y="240" class="mid ts fm">guilt and confusion, on both sides</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="290" class="mid ts">love is not gone</text>
  <text x="200" y="316" class="mid tm tb fb">the fuel was novelty</text>
</g>`;

// ---------- 11: The parent-child trap ----------
const s11 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>the trap from the last ADHD episode</text>
<g ${L(0, 'up', { d: 2.5 })}>
  <rect x="40" y="56" width="130" height="46" rx="12" class="fp sa"/><text x="105" y="84" class="mid ts">the manager</text>
  <rect x="230" y="56" width="130" height="46" rx="12" class="fp sb"/><text x="295" y="84" class="mid ts">the managed</text>
  ${arrow(176, 70, 224, 70, 'm', { size: 7 })}${arrow(224, 90, 176, 90, 'm', { size: 7 })}
</g>
<text x="200" y="140" class="mid ts fc tb" ${L(1, 'up')}>nobody longs for their supervisor</text>
<text x="200" y="180" class="mid ts" ${L(2, 'up')}>many “sex problems” are really this problem</text>
<g ${L(3, 'up')}>
  <rect x="24" y="210" width="352" height="86" rx="14" class="fp sd"/>
  <text x="200" y="238" class="mid ts fm">the bedroom is the wrong place to start</text>
  <text x="200" y="262" class="mid ts tb fd">a fair split of tasks,</text><text x="200" y="282" class="mid ts tb fd">and a system that does the reminding</text>
</g>`;

// ---------- 12: Medication ----------
const s12 = `
<text x="200" y="36" class="mid tm tb" ${L(0, 'up')}>medication: it depends</text>
${box(52, 'for some: more presence, fewer impulses', 1, {}, 'ts fd')}
${box(100, 'for others: less desire, other side effects', 2, {}, 'ts fc')}
${box(148, 'antidepressants on top: often dampen desire', 2, { d: 5 }, 'ts fc')}
<g ${L(3, 'up')}>
  <text x="24" y="222" class="ts fm">morning</text><text x="376" y="222" class="end ts fm">late evening</text>
  <path d="M24 236 C120 228 240 232 300 250 S 360 270 376 272" class="fn sb s3"/>
  <text x="200" y="296" class="mid ts">the effect has worn off, the mind is restless</text>
</g>
${box(316, 'tell your doctor. Do not stop on your own', 4)}`;

// ---------- 13: Kink and fetish ----------
const s13 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>ADHD and kink or fetishes?</text>
<g ${L(1, 'up')}>
  <text x="200" y="78" class="mid tl tb fb">very little research</text>
  <text x="200" y="104" class="mid ts">nothing shows that ADHD causes a preference</text>
</g>
<g ${L(2, 'up')}>
  <text x="24" y="150" class="ts fm">sensation seeking, on average</text>
  <text x="24" y="176" class="ts">others</text><rect x="110" y="164" width="130" height="14" rx="4" class="fm"/>
  <text x="24" y="202" class="ts">with ADHD</text><rect x="110" y="190" width="190" height="14" rx="4" class="fb"/>
  <text x="200" y="232" class="mid ts fm">a pull towards variety and intensity</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="256" width="352" height="74" rx="14" class="fp sd"/>
  <text x="200" y="284" class="mid ts tb fd">between adults who agree: not a disorder</text>
  <text x="200" y="308" class="mid ts fm">World Health Organization, in force since 2022</text>
</g>`;

// ---------- 14: Why some say it quiets the mind ----------
const s14 = `
<g ${L(0, 'up')}>
  <text x="200" y="38" class="mid tm tb">“it quiets my mind”</text>
  <text x="200" y="62" class="mid ts fc">personal reports, not studies</text>
</g>
${chips([['strong sensation', 24, 138], ['clear roles and rules', 170, 206]], 80, 1, 'fb')}
<g ${L(2, 'up')}>
  <rect x="24" y="130" width="352" height="66" rx="14" class="fp"/>
  <text x="200" y="158" class="mid ts">agreed in words beforehand:</text>
  <text x="200" y="180" class="mid ts tb">what, how, and how to stop</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="232" class="mid ts fm">intensity + impulsivity need brakes from outside</text>
</g>
${chips([['agreed in calm', 24, 112], ['a stop word', 142, 92], ['no surprises', 240, 136]], 250, 3, 'fd', 3)}`;

// ---------- 15: Presence ----------
const s15 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>what helps, 1: staying present</text>
${row(46, '1', 'take away what pulls', 'phone out, door closed, a steady sound', 1)}
${row(114, '2', 'speak', 'saying what feels good holds the attention', 2)}
${row(182, '3', 'touch with no goal', 'practice: back to the body, every time', 3)}`;

// ---------- 16: Planning and novelty ----------
const s16 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>what helps, 2: plan, and invite novelty</text>
${row(46, '1', 'a fixed time', 'planned closeness actually happens', 1)}
${row(114, '2', 'small novelty', 'another room, another time, one new idea', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="210" class="mid ts fm">talk about wishes outside the bedroom</text>
  <rect x="40" y="226" width="100" height="56" rx="12" class="fp sd"/><text x="90" y="260" class="mid tm tb fd">yes</text>
  <rect x="150" y="226" width="100" height="56" rx="12" class="fp sc"/><text x="200" y="260" class="mid tm tb fc">no</text>
  <rect x="260" y="226" width="100" height="56" rx="12" class="fp sb"/><text x="310" y="260" class="mid tm tb fb">maybe</text>
</g>`;

// ---------- 17: The conversation ----------
const s17 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>what helps, 3: the conversation</text>
<g ${L(0, 'up', { d: 3 })}>
  <rect x="24" y="46" width="352" height="50" rx="14" class="fp sb"/><text x="200" y="77" class="mid ts tb">“when I drift away, it is not about you”</text>
</g>
${row(106, '1', 'a signal to come back', 'a word, or a touch on the shoulder', 1)}
${row(174, '2', 'kind ways to say no', 'a no to sex is not a no to the person', 2)}
${row(242, '3', 'tell whoever treats you', 'they rarely ask, but they can help', 3)}`;

// ---------- 18: The short version ----------
const s18 = `
${box(36, 'ADHD can turn desire up or down, often both', 0)}
${box(88, 'reward and calming: a system, not shame', 1)}
${box(140, 'drifting, full senses, routine: plan and vary', 2)}
${box(192, 'kink: little research. Among adults: no disorder', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="284" class="mid ts fm">tomorrow: AI in 5 to 10 years</text>
  <text x="200" y="312" class="mid tm tb">three scenarios</text>
</g>`;

export default {
  id: '2026-12-01-adhs-05',
  date: '2026-12-01',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 5,
  title: 'ADHD and desire: novelty, attention and sexuality',
  hook: 'More wanting, less contentment: ADHD can turn desire up or down, often in the same person. What research knows, where it knows very little, and what helps.',
  level: 2,
  poster: 1,
  voice: 'female',
  scenes: [
    {
      title: 'The topic nobody asks about',
      svg: s1,
      lines: [
        'Today\'s topic is one that almost nobody asks about, not even doctors: ADHD and sexuality.',
        { text: 'In a Dutch clinic for adults with ADHD, about 4 in 10 patients showed signs of a sexual problem. Only one of them had ever received a diagnosis for it.', say: 'In a Dutch clinic for adults with ADHD, about four in ten patients showed signs of a sexual problem. Only one of them had ever received a diagnosis for it.' },
        'That silence is a pity, because ADHD reaches into this part of life as much as into any other.',
        'So today, in plain words: what research knows about ADHD and desire, where it knows very little, and what helps.',
      ],
    },
    {
      title: 'Two directions',
      svg: s2,
      lines: [
        'The first surprise: ADHD does not push sexuality in one direction. It can go both ways.',
        'Some people with ADHD report more desire than others, more thoughts about sex, and more risk.',
        'Others report less. They cannot stay present, they get bored, or touch quickly becomes too much.',
        'And often it is the same person, at different times.',
        'The common root is the one from the first ADHD episode. It is not too much or too little of something. It is regulation: of attention, of impulses and of stimulation.',
        'Keep one thing in mind. Nothing in this episode is true for everyone with ADHD. These are patterns that show up more often, not a description of you.',
      ],
    },
    {
      title: 'What the reviews found',
      svg: s3,
      lines: [
        { text: 'What do the studies say? A review from 2020 put the findings together. On average, adults with ADHD reported more desire and more masturbation.', say: 'What do the studies say? A review from twenty twenty put the findings together. On average, adults with ADHD reported more desire and more masturbation.', de: [['desire', 'Verlangen']] },
        { text: 'But they also reported less satisfaction, and more sexual problems.', de: [['satisfaction', 'Zufriedenheit']] },
        'A word of caution. The studies are few and small, and a later survey did not find more sexual problems at all. So these are tendencies, not laws.',
        'Still, the pattern is interesting. More wanting, and less contentment. How does that fit together? We take the two halves in turn.',
      ],
    },
    {
      title: 'The strongest stimulus',
      svg: s4,
      lines: [
        'Start with the wanting. Sex is one of the strongest natural rewards there is. It is intense, it is immediate, and it can always be new.',
        { text: 'For a brain that is steered by interest and novelty, that is a magnet.', de: [['reward', 'Belohnung']] },
        'And it does more. It calms the body. It switches off the noise in the head. It helps with falling asleep.',
        { text: 'So for many people with ADHD, sex or masturbation becomes a tool: against restlessness, against boredom, against a mind that will not stop.', de: [['self-regulation', 'Selbstregulation']] },
        'There is nothing wrong with that. Everybody uses it this way sometimes. The question is what happens when it becomes the only tool.',
      ],
    },
    {
      title: 'When the tool takes over',
      svg: s5,
      quiz: {
        q: 'Sam (ADHD) watches pornography most nights to fall asleep. He sleeps too little and has tried three times to stop. Which reading fits this episode best?',
        options: [
          { text: 'A tool for calming down has taken over and now runs him', correct: true, why: 'Both tests from the episode apply. He no longer chooses it, because he tried to stop and could not. And it costs him something: his sleep.' },
          { text: 'He has an unusually strong sex drive, and that is his nature', why: 'Drive is not what the story describes. He uses it to fall asleep, and he wants to stop. That points to a calming habit, not to strong desire.' },
          { text: 'It is harmless, because it hurts nobody and helps him sleep', why: 'It would be harmless if he chose it freely and it cost nothing. But he sleeps too little and cannot stop, so by the test of the episode it is a problem.' },
          { text: 'It is a weakness of character that needs more willpower', why: 'He has already tried willpower three times. The episode says this is no moral question. What helps is another way to calm down, and treating the ADHD.' },
        ],
        explain: 'Think of a glass of wine in the evening. For most people it is a pleasure they choose. Now picture someone who cannot fall asleep without it, who has tried to stop three times, and who is tired every morning. Nobody would say: he just loves wine very much. And nobody would be helped by: pull yourself together. The wine has become his only way to switch off, and that is the real problem. The useful question is: what else could do this job? For Sam it is the same. Something has to calm his restless mind at night. As long as there is only one tool for that, the tool decides. So the way out is a second and a third tool, and less restlessness to begin with.',
      },
      lines: [
        'Then the tool can take over. Studies find a moderate link between ADHD symptoms and sexual behaviour that feels out of control, in men and in women.',
        'In men, the link with a problematic use of pornography is stronger.',
        { text: 'That is no surprise. Online pornography offers endless novelty at one click. It is built like a trap for a brain that hunts for the new.', de: [['compulsive', 'zwanghaft']] },
        'This is not a moral question. A more useful test is this. Do you choose it, or does it choose you? And does it cost you sleep, work or closeness?',
        'If so, more willpower is rarely the answer. Other ways to calm down are, and treating the ADHD itself.',
      ],
    },
    {
      title: 'Impulse and risk',
      svg: s6,
      lines: [
        'The second part of the wanting side is risk. The brakes that are weaker in ADHD also work in the bedroom.',
        { text: 'A study with health data from Taiwan found sexually transmitted infections about 3 times as often in young people with ADHD.', say: 'A study with health data from Taiwan found sexually transmitted infections about three times as often in young people with ADHD.' },
        { text: 'And in Sweden, girls with ADHD became mothers as teenagers about 6 times as often as other girls.', say: 'And in Sweden, girls with ADHD became mothers as teenagers about six times as often as other girls.', de: [['contraception', 'Verhütung']] },
        'In the study from Taiwan, young men who took ADHD medication had clearly fewer infections. That fits the idea of the brakes, although it does not prove it.',
        'These numbers come from large health registers, so they are among the more solid findings on this topic.',
      ],
    },
    {
      title: 'Not careless: unprepared',
      svg: s7,
      quiz: {
        q: 'Lea (ADHD) forgets her daily contraceptive pill about once a week. Which change follows the logic of this episode?',
        options: [
          { text: 'A method that needs no daily remembering at all', correct: true, why: 'The weak point is the small daily task at a fixed time. If the task disappears, there is nothing left to forget. That is a system, not a reminder.' },
          { text: 'A serious talk about how important the pill is', why: 'Lea knows that it is important. As the first ADHD episode said, knowing is not the problem. Doing it at the right moment is.' },
          { text: 'Three alarms a day on her phone, instead of one', why: 'Alarms help a little, but they still need her to act in that very moment, every day. And alarms that ring often are soon ignored.' },
          { text: 'Her partner reminds her every evening from now on', why: 'That makes one partner the manager of the other. It is the parent-child trap from the last ADHD episode, and it is bad for desire.' },
        ],
        explain: 'Imagine a plant that needs a little water every day at eight in the morning. Someone with ADHD will forget it, sooner or later. You can lecture them about plants. You can set three alarms. You can ask the flatmate to remind them. Or you can buy a pot with a water tank that only has to be filled every few months. The last answer is of a different kind. It does not try to make the person more reliable. It changes the task so that reliability is no longer needed. For contraception, such methods exist, and a doctor can explain them. The same idea works for other supplies: a fixed place, and a stock that is refilled long before it runs out.',
      },
      lines: [
        'It would be wrong to call this careless. Most of the time it is something else: being unprepared.',
        'The condom is not there, because buying it was a task for later. The pill was forgotten, because a small daily task at a fixed time is the hardest thing there is for an ADHD brain.',
        'And in the moment itself, later does not exist. That is time blindness, from the second ADHD episode.',
        'So the fix is not a lecture. It is a system. Protection that needs no daily remembering, and supplies that have a fixed place.',
      ],
    },
    {
      title: 'The wandering mind',
      svg: s8,
      lines: [
        'Now the other direction, which is talked about much less. Sex needs something that ADHD makes hard: staying with one thing, quietly, for a while.',
        { text: 'The mind drifts. To the shopping list, to a noise in the street, to an email from this afternoon.', de: [['mind wandering', 'Gedankenabschweifen']] },
        'This has nothing to do with attraction. But each time the mind leaves, arousal drops, and it has to be built up again.',
        'The partner sees the absent look, and draws the conclusion we know from the last ADHD episode: you are not interested in me.',
        'It is the same misreading. A symptom is taken as a message.',
        'Many people with ADHD know this from other quiet moments too: in a film, in a conversation, while reading. It is the same mechanism.',
      ],
    },
    {
      title: 'Too much input',
      svg: s9,
      lines: [
        'A second obstacle is the senses. Many people with ADHD take in more than others, and filter less.',
        { text: 'A light touch can tickle or irritate. A certain fabric, a smell or a sound from next door can pull all the attention away.', de: [['sensory overload', 'Reizüberflutung']] },
        'And it changes. A touch that was welcome yesterday is too much today, after a long and loud day.',
        'For the partner, this is confusing. But it is not rejection. It is a nervous system that is already full.',
        'It helps to say it in plain words: not today, my head is full. That is very different from: I do not want you.',
      ],
    },
    {
      title: 'Routine is the enemy',
      svg: s10,
      lines: [
        'The third obstacle is routine. Remember: when novelty fades, ADHD attention moves on.',
        'In a long relationship, sex often follows the same script. For a brain that runs on interest, the familiar script becomes almost invisible.',
        'So desire for the partner can sink, while desire in general stays high. That causes guilt, and confusion on both sides.',
        'It does not mean that love is gone. It means that the fuel was novelty, and novelty does not refill by itself.',
        'Couples without ADHD know this as well. With ADHD, it tends to come earlier, and it is felt more sharply.',
      ],
    },
    {
      title: 'The parent-child trap',
      svg: s11,
      lines: [
        'And there is the trap from the last ADHD episode. One partner manages, the other is managed.',
        'Nobody longs for their supervisor. And nobody longs for someone they have to supervise.',
        'Therapists who work with such couples say that many so-called sex problems are really this problem.',
        'Then the bedroom is the wrong place to start. A fair split of tasks, with a system that does the reminding, can do more for desire than any technique.',
        'It is hard to feel desire for someone you have just reminded three times to take out the rubbish.',
      ],
    },
    {
      title: 'What about medication?',
      svg: s12,
      lines: [
        { text: 'What about medication? The honest answer is: it depends.', de: [['side effect', 'Nebenwirkung']] },
        'For some people, stimulants help. They can stay present, and impulsive decisions become rarer.',
        'For others, the same medicine lowers desire or brings other sexual side effects. And antidepressants, which many take in addition, often dampen desire.',
        'Timing matters as well. Late in the evening, the medication has often worn off, and the mind is at its most restless.',
        'If you notice a change, tell your doctor. There are usually options. Do not stop a medicine on your own.',
      ],
    },
    {
      title: 'Kink and fetish: what is known',
      svg: s13,
      lines: [
        'Now to a question that many people have and few dare to ask. Is there a link between ADHD and kink, or fetishes?',
        'The honest answer: there is very little research. Nothing shows that ADHD causes any particular preference.',
        { text: 'What is known is this. On average, people with ADHD score higher on sensation seeking: a pull towards variety and intensity.', de: [['sensation seeking', 'Reizsuche']] },
        { text: 'And one more fact. Kink between adults who agree to it is not a disorder. The World Health Organization removed it from its list of diagnoses, in force since 2022.', say: 'And one more fact. Kink between adults who agree to it is not a disorder. The World Health Organization removed it from its list of diagnoses, in force since twenty twenty-two.', de: [['consent', 'Einvernehmen']] },
        'So if your tastes are unusual, ADHD is neither the cause nor an excuse. And there is nothing here that needs repair.',
      ],
    },
    {
      title: 'Why some say it quiets the mind',
      svg: s14,
      quiz: {
        q: 'Which statement about ADHD and kink is supported by what this episode said?',
        options: [
          { text: 'ADHD goes with seeking intensity; a link to kink is unproven', correct: true, why: 'This is exactly the line the episode drew. Higher sensation seeking is measured. A specific link to kink has hardly been studied.' },
          { text: 'ADHD causes fetishes, because the brain needs strong stimulation', why: 'It sounds logical, but nothing shows it. A general pull towards intensity is not the same as a cause for one particular preference.' },
          { text: 'Kink is a disorder that often comes together with ADHD', why: 'Between adults who agree to it, kink is not a disorder. The World Health Organization took it off its list of diagnoses.' },
          { text: 'Studies show that kink treats ADHD symptoms effectively', why: 'There are personal reports that it quiets the mind, and they are plausible. But reports are not studies, and nobody has tested it as a treatment.' },
        ],
        explain: 'Keep three kinds of statement apart. The first is what has been measured: on average, people with ADHD look for more variety and intensity. The second is what people report: some say that strong sensation and clear rules calm their mind. The third is what has been shown about causes or effects: here, almost nothing. Think of spicy food. It is measured that some people like stronger tastes. Some of them say that a very hot curry clears their head. But nobody would conclude that a taste for strong flavours causes a love of one particular dish, or that curry treats headaches. A tendency, a personal report and a proven cause are three different things, and only the first two exist here.',
      },
      lines: [
        'Some people with ADHD say that intense or strictly structured play quiets their mind like nothing else. These are personal reports, not studies.',
        'But they are plausible. Strong sensation holds the attention. Clear roles and rules remove the guessing.',
        'And everything is agreed in words beforehand: what, how, and how to stop. That suits a brain that struggles with unspoken signals.',
        'The caution follows from the same logic. Intensity plus impulsivity needs brakes from outside. Agreements made in calm, a stop word, and no new decisions in the heat of the moment.',
      ],
    },
    {
      title: 'What helps: staying present',
      svg: s15,
      lines: [
        'So what helps? First: make it easier to stay present.',
        'Take away what pulls. The phone goes out of the room. The door is closed. A steady sound can cover the noises from outside.',
        'Speak. Saying what feels good, and hearing it, gives the attention something to hold on to.',
        'And there are exercises from sex therapy in which partners simply touch each other slowly, with no goal at all. They train exactly this: coming back to the body when the mind has left.',
        'None of this is special to ADHD. But with ADHD, it makes a bigger difference.',
      ],
    },
    {
      title: 'What helps: planning and novelty',
      svg: s16,
      lines: [
        'Second: plan, and bring novelty back on purpose.',
        'A fixed time sounds unromantic. But spontaneity needs free attention and a feeling for time. Planned closeness happens. Unplanned closeness often does not.',
        'And novelty can be small. A different room, a different time of day, one new idea.',
        'Talk about wishes outside the bedroom, in a calm hour. Some couples use a list with three columns: yes, no and maybe.',
        'A written list has one more advantage. Nobody has to find the words in the moment, and nobody has to guess.',
      ],
    },
    {
      title: 'What helps: the conversation',
      svg: s17,
      quiz: {
        q: 'During sex, Kim (ADHD) suddenly seems far away. Her partner feels unwanted. Which step fits this episode best?',
        options: [
          { text: 'They agree beforehand on a small signal that brings her back', correct: true, why: 'It treats the drifting as what it is: attention that has wandered. A signal brings it back without blame, and the partner knows it is not about them.' },
          { text: 'Her partner says nothing, so that Kim does not feel guilty', why: 'It is meant kindly. But silence leaves the misreading in place. The partner goes on feeling unwanted, and Kim never learns what it looks like.' },
          { text: 'Kim tries harder to concentrate and hides it when she drifts', why: 'Trying to force attention usually pushes it further away. And hiding the drifting means that the two of them can never solve it together.' },
          { text: 'They conclude that the attraction is gone and stop trying', why: 'That takes a symptom for a message. A wandering mind says something about attention. It says nothing about attraction.' },
        ],
        explain: 'Picture two people dancing. One of them sometimes loses the beat, because a sound from the street catches her ear. What can the other one do? He can say nothing and quietly feel hurt. She can clench her teeth and pretend she is still in step. Or they can decide that the evening is ruined. None of that helps. What does help is something they agreed on before the music started: a light squeeze of the hand that means, come back, here is the beat. It carries no reproach, it takes one second, and both of them know what it means. The same goes for the bedroom. The drifting will happen. What matters is that the couple has a friendly, agreed way back.',
      },
      lines: [
        'Third: the conversation. Tell your partner what is going on. When I drift away, it is not about you.',
        'Agree on a small signal that brings you back. A word, or a touch on the shoulder.',
        'And talk about the word no. With a sensitive alarm for rejection, a no to sex can feel like a no to the whole person. Agree on kind ways to say it, and on what is welcome instead.',
        'Last: bring it up with whoever treats your ADHD. They rarely ask. But they can help.',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. ADHD can turn desire up or down, and often both in the same person.',
        'Sex is a strong reward and a way to calm down. That can slide into compulsion and risk. What helps there is a system, not shame.',
        'On the other side stand a wandering mind, full senses and routine. What helps there is less distraction, planned closeness and new ideas.',
        'On kink, research knows little. Among adults who agree to it, it is not a disorder.',
        'Tomorrow we look ahead: AI in five to ten years, in three scenarios.',
      ],
    },
  ],
  takeaways: [
    'ADHD does not push sexuality in one direction. More desire and less presence can occur in the same person, because the root is regulation.',
    'A review of the studies found, on average, more desire but less satisfaction and more sexual problems. The studies are few and small.',
    'Sex is a strong reward and calms the mind. If it becomes the only tool, ask: do I choose it, or does it choose me, and what does it cost?',
    'Risk comes less from carelessness than from being unprepared. What helps is a system: protection that needs no daily remembering.',
    'A wandering mind, full senses and routine lower desire. None of them means a lack of attraction.',
    'On ADHD and kink there is very little research. Higher sensation seeking is measured; a cause is not. Among consenting adults, kink is not a disorder.',
  ],
  sources: [
    'Soldati et al. (2020): Sexual Function, Sexual Dysfunctions, and ADHD: A Systematic Literature Review, Journal of Sexual Medicine',
    'Bijlenga et al. (2018): Prevalence of sexual dysfunctions and other sexual disorders in adults with ADHD (136 patients of one Dutch clinic)',
    'Hertz et al. (2022): online survey that found more hypersexual behaviour but no more dysfunctions',
    'Bőthe et al. (2019): adult ADHD symptoms, hypersexuality and problematic pornography use, Journal of Sexual Medicine',
    'Chen et al. (2018): sexually transmitted infections in young people with ADHD (Taiwan); Skoglund et al. (2019): teenage births (Sweden)',
    'World Health Organization: ICD-11 (in force since 2022), which no longer lists consensual fetishism or sadomasochism as disorders',
    'On kink and ADHD there are personal reports but hardly any studies; that part of the episode is marked as such',
  ],
};
