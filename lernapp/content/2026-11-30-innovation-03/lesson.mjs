import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts', bc = '') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp ${bc}"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const chips = (items, y, l, c = '') => items.map(([t, x, w], i) => `<g ${L(l, 'pop', { d: 0.6 + i * 1.2 })}><rect x="${x}" y="${y}" width="${w}" height="34" rx="10" class="fp"/><text x="${x + w / 2}" y="${y + 22}" class="mid ts ${c}">${t}</text></g>`).join('');
const row = (y, n, title, sub, l) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="62" rx="14" class="fp"/>
  <text x="52" y="${y + 42}" class="mid tx tb fb">${n}</text>
  <text x="84" y="${y + 27}" class="tm tb">${title}</text>
  <text x="84" y="${y + 48}" class="ts fm">${sub}</text>
</g>`;
const qbox = (y, n, text, l) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="50" rx="14" class="fp sb"/>
  <text x="50" y="${y + 34}" class="mid tl tb fb">${n}</text>
  <text x="76" y="${y + 31}" class="ts tb">${text}</text>
</g>`;
const bot = (x, y, c = 'a') => `<circle cx="${x}" cy="${y}" r="10" class="fn s${c} s3"/><path d="M${x} ${y + 10} V${y + 44} M${x - 18} ${y + 22} H${x + 18} M${x} ${y + 44} L${x - 12} ${y + 70} M${x} ${y + 44} L${x + 12} ${y + 70}" class="fn s${c} s3"/>`;

// ---------- 1: A robot folds a shirt ----------
const vid = (x, t, d) => `<g ${L(0, 'up', { d })}><rect x="${x}" y="46" width="104" height="72" rx="12" class="fp"/><polygon points="${x + 44},68 ${x + 44},96 ${x + 66},82" class="fb"/><text x="${x + 52}" y="140" class="mid ts">${t}</text></g>`;
const s1 = `
${vid(24, 'folds a shirt', 0.4)}${vid(148, 'does kung fu', 3)}${vid(272, 'runs 21 km', 5.5)}
<text x="200" y="186" class="mid ts fm" ${L(1, 'up')}>“soon in every factory, then in every home”</text>
<g ${L(2, 'up')}>
  <text x="200" y="232" class="mid ts">humanoids doing paid work today:</text>
  <text x="200" y="262" class="mid tl tb fc">very few</text>
</g>
${box(292, 'four questions for any robot video', 3)}`;

// ---------- 2: Why a human shape? ----------
const s2 = `
<g ${L(0, 'up')}>${bot(200, 50)}</g>
${chips([['stairs', 24, 72], ['door handles', 102, 112], ['shelves', 220, 76], ['tools', 302, 74]], 138, 1)}
<g ${L(2, 'up')}>
  <text x="200" y="208" class="mid tm tb fb">one robot, many jobs</text>
  <text x="200" y="230" class="mid ts fm">general-purpose</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="266" class="mid ts fc">for one job, a special machine wins</text>
  <text x="200" y="286" class="mid ts fm">a dishwasher has no hands</text>
</g>
${box(308, 'the test: can it really do many things?', 4)}`;

// ---------- 3: What changed ----------
const s3 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>why now? Three things changed</text>
${row(50, '1', 'motors and batteries', 'cheap, thanks to electric cars and drones', 1)}
${row(122, '2', 'walking, learned in simulation', 'millions of virtual falls', 2)}
${row(194, '3', 'AI that links eyes, words, motion', '“pick up the cup” becomes motor commands', 3)}`;

// ---------- 4: Walking is close to solved ----------
const s4 = `
<text x="200" y="38" class="mid tm tb fd" ${L(0, 'up')}>walking: close to solved</text>
${chips([['run', 40, 64], ['dance', 112, 72], ['stairs', 192, 72], ['get up', 272, 88]], 52, 0)}
<g ${L(1, 'up')}>
  <text x="24" y="124" class="ts">best robot, half marathon: 2 h 40 min</text><rect x="24" y="132" width="320" height="14" rx="4" class="fb"/>
  <text x="24" y="172" class="ts fm">a fast human: about 1 h</text><rect x="24" y="180" width="124" height="14" rx="4" class="fm"/>
</g>
<g ${L(2, 'up')}>
  ${Array.from({ length: 20 }, (_, i) => `<circle cx="${38 + i * 17}" cy="232" r="6" class="${i < 6 ? 'fd' : 'fc'}"${i < 6 ? '' : ' style="opacity:.45"'}/>`).join('')}
  <text x="200" y="264" class="mid ts">6 of about 20 reached the finish</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="312" class="mid ts fd tb">ten years ago: impossible</text>
  <text x="200" y="336" class="mid ts fm">today: still with helpers and battery swaps</text>
</g>`;

// ---------- 5: Hands are not ----------
const s5 = `
<text x="200" y="38" class="mid tm tb fc" ${L(0, 'up')}>hands: a different story</text>
<g ${L(1, 'up')}>
  <rect x="24" y="54" width="170" height="72" rx="14" class="fp"/><text x="109" y="84" class="mid ts tb">chess</text><text x="109" y="106" class="mid ts fd">easy for machines</text>
  <rect x="206" y="54" width="170" height="72" rx="14" class="fp sc"/><text x="291" y="84" class="mid ts tb">picking up a toy</text><text x="291" y="106" class="mid ts fc">brutally hard</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="162" class="mid ts fm">the human hand</text>
  <text x="200" y="184" class="mid ts">20+ joints, thousands of touch sensors</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="228" class="mid ts fc tb">most robot hands feel almost nothing</text>
  <text x="200" y="250" class="mid ts fm">like numb fingers in thick gloves</text>
</g>
${chips([['cloth', 60, 84], ['cables', 158, 84], ['food', 256, 84]], 276, 4)}
<text x="200" y="344" class="mid ts fm" ${L(4, 'up', { d: 4.5 })}>soft things are hard to simulate</text>`;

// ---------- 6: The data problem ----------
const s6 = `
<g ${L(0, 'up')}>
  <text x="24" y="48" class="ts">text that language models learned from</text><rect x="24" y="56" width="352" height="14" rx="4" class="fa"/>
</g>
<g ${L(1, 'up')}>
  <text x="24" y="102" class="ts fc">recorded robot movements</text><rect x="24" y="110" width="4" height="14" rx="1" class="fc"/>
</g>
<g ${L(2, 'up')}>
  ${bot(104, 156, 'i')}<rect x="92" y="150" width="24" height="9" rx="3" class="fb"/>
  <path d="M134 190 H258" class="fn sb dash"/>${arrow(250, 190, 264, 190, 'b', { size: 7 })}
  ${bot(296, 156, 'a')}
  <text x="104" y="250" class="mid ts fm">a person</text><text x="296" y="250" class="mid ts fm">the robot</text>
  <text x="200" y="284" class="mid tm tb fb">teleoperation</text>
</g>
<text x="200" y="324" class="mid ts fm" ${L(3, 'up')}>slow and expensive: a drop in a bucket</text>`;

// ---------- 7: Trick one ----------
const s7 = `
<text x="200" y="38" class="mid tm tb" ${L(0, 'up')}>trick 1: a human behind the curtain</text>
<g ${L(1, 'up')}>
  ${bot(96, 74, 'a')}<text x="96" y="168" class="mid ts fm">serves drinks</text>
  <rect x="196" y="56" width="10" height="120" rx="4" class="fm"/><path d="M186 56 H216" class="fn sm s3"/>
  ${bot(304, 74, 'i')}<rect x="292" y="68" width="24" height="9" rx="3" class="fb"/><text x="304" y="168" class="mid ts fm">steers from afar</text>
  <path d="M278 100 H124" class="fn sb dash"/>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="214" class="mid ts">remote control is a tool</text>
  <text x="200" y="238" class="mid ts fc tb">hiding it is the trick</text>
</g>
${qbox(270, '1', 'on its own? And do they say so?', 3)}`;

// ---------- 8: Trick two ----------
const takes = Array.from({ length: 50 }, (_, i) => `<rect x="${62 + (i % 10) * 28}" y="${52 + Math.floor(i / 10) * 20}" width="22" height="14" rx="3" class="${i === 37 ? 'fd' : 'fc'}"${i === 37 ? '' : ' style="opacity:.3"'}/>`).join('');
const s8 = `
<g ${L(0, 'up')}><text x="200" y="36" class="mid tm tb">trick 2: the best of fifty takes</text>${takes}</g>
${chips([['often sped up: 2× to 10×', 100, 200]], 160, 1)}
<text x="200" y="226" class="mid ts fm" ${L(2, 'up')}>at work, the success rate counts</text>
<text x="200" y="256" class="mid tm tb fc" ${L(3, 'up')}>95% of 1,000 grasps: 50 failures a day</text>
${qbox(284, '2', 'one take, real speed? How often?', 4)}`;

// ---------- 9: Trick three ----------
const s9 = `
<g ${L(0, 'up')}>
  <text x="200" y="36" class="mid tm tb">trick 3: the prepared stage</text>
  <polygon points="200,48 138,146 262,146" class="fb" style="opacity:.13"/>
  <rect x="170" y="122" width="60" height="22" rx="4" class="fa"/>
  <path d="M110 146 H290 M124 146 V172 M276 146 V172" class="fn si s3"/>
  <text x="200" y="194" class="mid ts fm">same shirt, same table, same light</text>
</g>
<g ${L(1, 'up')}>
  <rect x="24" y="210" width="170" height="40" rx="12" class="fp sc"/><text x="109" y="235" class="mid ts fc">a towel instead: fails</text>
  <rect x="206" y="210" width="170" height="40" rx="12" class="fp sc"/><text x="291" y="235" class="mid ts fc">table moved: fails</text>
</g>
<text x="200" y="284" class="mid tm tb fb" ${L(2, 'up')}>generalisation</text>
${qbox(300, '3', 'new things, a new place?', 3)}`;

// ---------- 10: Question four ----------
const s10 = `
${qbox(30, '4', 'how long, and at what price?', 0)}
<g ${L(1, 'up')}>
  <text x="24" y="116" class="ts">one battery: about 2 to 4 hours of a day</text>
  <rect x="24" y="124" width="352" height="14" rx="4" class="fm" style="opacity:.3"/><rect x="24" y="124" width="44" height="14" rx="4" class="fb"/>
</g>
<g ${L(2, 'up')}>
  <text x="24" y="176" class="ts fm">time for the same task</text>
  <text x="24" y="200" class="ts">a person</text><rect x="120" y="188" width="90" height="14" rx="4" class="fd"/>
  <text x="24" y="226" class="ts">a humanoid</text><rect x="120" y="214" width="230" height="14" rx="4" class="fc"/>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="260" width="352" height="70" rx="14" class="fp"/>
  <text x="200" y="288" class="mid ts fm">the factory does not ask: can it do this?</text>
  <text x="200" y="312" class="mid ts tb">it asks: what does each finished piece cost?</text>
</g>`;

// ---------- 11: What is real ----------
const pilot = (y, a, b, big, l) => `
<g ${L(l, 'up')}>
  <rect x="24" y="${y}" width="352" height="70" rx="14" class="fp"/>
  <text x="40" y="${y + 28}" class="ts fm">${a}</text><text x="40" y="${y + 50}" class="ts">${b}</text>
  <text x="362" y="${y + 44}" class="end tl tb fd">${big}</text>
</g>`;
const s11 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>real pilot projects, numbers from the makers</text>
${pilot(46, 'a car plant, 11 months', 'metal parts placed', '90,000+', 1)}
${pilot(124, 'a warehouse', 'boxes moved', '100,000+', 2)}
${chips([['one robot', 24, 104], ['one task', 136, 96], ['a tidy place', 240, 136]], 214, 3, 'fb')}
<g ${L(4, 'up')}>
  <text x="200" y="290" class="mid ts fd tb">real, paid work</text>
  <text x="200" y="314" class="mid ts fm">but not general-purpose yet</text>
</g>`;

// ---------- 12: The numbers ----------
const s12 = `
<g ${L(0, 'up')}>
  <text x="24" y="52" class="ts">humanoids, first half of 2026: about 20,000</text>
  <rect x="24" y="60" width="14" height="16" rx="3" class="fb"/>
</g>
<text x="24" y="110" class="ts fm" ${L(1, 'up')}>many go to:</text>
${chips([['universities', 24, 112], ['shows', 144, 76], ['data collection', 228, 148]], 120, 1)}
<g ${L(2, 'up')}>
  <text x="24" y="198" class="ts">ordinary industrial robots, each year: 500,000+</text>
  <rect x="24" y="206" width="352" height="16" rx="4" class="fm"/>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="272" class="mid tm tb fd">steep, and real</text>
  <text x="200" y="298" class="mid ts fm">among working machines, still a rounding error</text>
</g>`;

// ---------- 13: The home ----------
const s13 = `
<text x="200" y="38" class="mid tm tb" ${L(0, 'up')}>the home: the hardest place</text>
${chips([['clutter', 24, 80], ['children', 110, 88], ['pets', 204, 64], ['stairs', 274, 102]], 54, 1)}
<g ${L(2, 'up')}>
  <rect x="24" y="108" width="352" height="66" rx="14" class="fp"/>
  <text x="200" y="134" class="mid ts fm">a home robot from 2025, about $20,000</text>
  <text x="200" y="158" class="mid ts fc tb">hard tasks: a human steers it from afar</text>
</g>
<g ${L(3, 'up')}>
  <ellipse cx="200" cy="212" rx="26" ry="14" class="fn sc"/><circle cx="200" cy="212" r="6" class="fc"/>
  <text x="200" y="250" class="mid ts">a stranger looks into your living room</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="298" class="mid tm tb fc">no power: it falls</text>
  <text x="200" y="322" class="mid ts fm">with the weight of an adult</text>
</g>`;

// ---------- 14: Three camps ----------
const camp = (x, t, a, b, c, l) => `
<g ${L(l, 'up')}>
  <rect x="${x}" y="56" width="110" height="120" rx="14" class="fp s${c}"/>
  <text x="${x + 55}" y="86" class="mid ts tb f${c}">${t}</text>
  <text x="${x + 55}" y="124" class="mid ts">${a}</text><text x="${x + 55}" y="144" class="mid ts">${b}</text>
</g>`;
const s14 = `
<text x="200" y="38" class="mid ts fm" ${L(0, 'up')}>when will they come? Three camps</text>
${camp(24, 'optimists', 'millions', 'by 2030', 'd', 1)}${camp(266, 'sceptics', 'real dexterity:', 'decades', 'c', 2)}${camp(145, 'in between', 'narrow tasks,', 'step by step', 'b', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="220" class="mid ts">a robot that tidies any kitchen, alone and safely:</text>
  <text x="200" y="250" class="mid tm tb fb">ten years would not surprise me</text>
  <text x="200" y="276" class="mid ts fm">my estimate, not a fact</text>
</g>`;

// ---------- 15: The four questions ----------
const s15 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>for the next robot video</text>
${row(38, '1', 'on its own?', 'or is someone steering', 1)}
${row(104, '2', 'one take, real speed?', 'and how often does it work', 2)}
${row(170, '3', 'new things, new place?', 'or a prepared stage', 3)}
${row(236, '4', 'how long, what cost?', 'per finished piece of work', 4)}
<text x="200" y="336" class="mid tm tb fc" ${L(5, 'up')}>no answers? Then it is an advert</text>`;

// ---------- 16: What progress looks like ----------
const s16 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>real progress looks boring</text>
${box(52, 'a customer orders again after the pilot', 1)}
${box(100, 'a published success rate', 1, { d: 3 })}
${box(148, 'a second and a third task at the same site', 1, { d: 5.5 })}
${box(196, 'hands that can feel', 2, {}, 'ts fd tb', 'sd')}
<g ${L(3, 'up')}>
  <text x="200" y="290" class="mid tm tb">the legs are ahead of the hands</text>
  <text x="200" y="318" class="mid ts fm">and the videos are ahead of both</text>
</g>`;

// ---------- 17: The short version ----------
const s17 = `
${box(40, 'the human shape pays off only with many tasks', 0)}
${box(96, 'walking: nearly solved. Hands: not', 1)}
${box(152, 'real pilots: one task in a tidy place', 2)}
${box(208, 'videos: remote control, many takes, a stage', 2, { d: 5 })}
<g ${L(3, 'up')}>
  <text x="200" y="298" class="mid ts fm">tomorrow: the next ADHD episode</text>
  <text x="200" y="326" class="mid tm tb">desire and sexuality</text>
</g>`;

export default {
  id: '2026-11-30-innovation-03',
  date: '2026-11-30',
  area: 'innovation',
  series: 'Inventions that shape the future',
  episode: 3,
  title: 'Humanoid robots: what is real and what is a demo',
  hook: 'They run, dance and fold shirts on video. Hardly any of them do paid work. Why legs are ahead of hands, three tricks in robot videos, and four questions that see through them.',
  level: 2,
  poster: 14,
  voice: 'male',
  scenes: [
    {
      title: 'A robot folds a shirt',
      svg: s1,
      lines: [
        'A humanoid robot folds a shirt. Another one does kung fu. A third one runs a half marathon. The videos get millions of views.',
        'The makers promise robots in every factory within a few years, and in every home soon after.',
        'And yet, the number of humanoid robots that do paid work today is tiny. Most of them are in a handful of pilot projects.',
        'So what is real, and what is a show? Today you get four questions that work for any robot video.',
      ],
    },
    {
      title: 'Why a human shape at all?',
      svg: s2,
      lines: [
        'First: why build a robot in the shape of a human at all? A robot arm on a table is simpler. Wheels are simpler than legs.',
        'The argument goes like this. Our whole world is built for the human body. Stairs, door handles, shelves, tools.',
        { text: 'A machine with our shape could work anywhere, without rebuilding anything. One robot, many jobs. That is called general-purpose.', de: [['general-purpose', 'vielseitig einsetzbar']] },
        'The counter-argument: for any single job, a special machine is cheaper, faster and more reliable. A dishwasher has no hands.',
        'So the human shape only pays off if the robot can really do many different things. Keep that in mind. It is the test for everything that follows.',
      ],
    },
    {
      title: 'What changed',
      svg: s3,
      lines: [
        'Why now? Three things have changed in the last ten years.',
        'One: strong and cheap electric motors and batteries, thanks to electric cars and drones.',
        { text: 'Two: robots learn to walk in simulation. Thousands of virtual robots fall over millions of times, and the result is copied into the real machine.', de: [['reinforcement learning', 'bestärkendes Lernen']] },
        'Three: AI models that connect camera images, language and movement. You say, pick up the cup, and the model turns that into commands for the motors.',
        'None of the three is enough alone. Together they made it possible to build a walking, seeing, listening machine for the price of a car.',
      ],
    },
    {
      title: 'Walking is close to solved',
      svg: s4,
      lines: [
        'The result: walking is close to solved. Humanoids run, dance, climb stairs and get up after a fall.',
        { text: 'In April 2025, about 20 humanoids ran a half marathon in Beijing, next to human runners. The best one finished in 2 hours and 40 minutes.', say: 'In April twenty twenty-five, about twenty humanoids ran a half marathon in Beijing, next to human runners. The best one finished in two hours and forty minutes.' },
        'But only six of them reached the finish. The others fell, overheated or broke. And all had human helpers beside them, who swapped the batteries.',
        'Both halves are true. Ten years ago, no humanoid could have done this at all. And a human amateur is still much faster, and needs no crew.',
        'Why does walking work so well? Because balance is physics, and physics can be copied into a computer quite well.',
      ],
    },
    {
      title: 'Hands are not',
      svg: s5,
      lines: [
        'Hands are a different story. And this is the surprising part.',
        'What is hard for us, like chess, is easy for machines. What a one-year-old does without thinking, like picking up a toy, is brutally hard.',
        { text: 'A human hand has more than twenty joints and thousands of sensors for touch. It feels a grape or a hammer, and adjusts its grip in a split second.', de: [['dexterity', 'Fingerfertigkeit'], ['sense of touch', 'Tastsinn']] },
        'Most robot hands feel almost nothing. They work by camera alone, the way you would with numb fingers in thick gloves.',
        'And soft, slippery, bendable things, like cloth, cables or food, are very hard to copy in a simulation.',
      ],
    },
    {
      title: 'The data problem',
      svg: s6,
      quiz: {
        q: 'Why have robot legs improved so much faster than robot hands?',
        options: [
          { text: 'Walking can be practised in simulation, grasping hardly', correct: true, why: 'Balance and steps follow physics that a computer copies well. Touch, friction and soft objects do not. So hands depend on real data, which is scarce.' },
          { text: 'Leg motors are strong enough, hands still lack the power', why: 'Power is not what is missing. Robot hands can already squeeze hard. What they lack is fine control and the feeling for what they hold.' },
          { text: 'Companies chose legs first, and hands simply come next', why: 'It was not a matter of order. Many teams have worked on hands for decades. Hands are the harder problem, not the later one.' },
          { text: 'Walking is the harder task, so most money went there', why: 'It looks that way to us, because walking feels like an effort and grasping does not. For machines it is the other way round.' },
        ],
        explain: 'Think of learning to fly a plane and learning to knead bread dough. For the plane, there are flight simulators. A pilot can crash a thousand times on a screen, at no cost, and learn from every crash. That works because air and wings follow rules a computer can copy very well. For dough, there is no simulator. It sticks, tears and changes with every touch, and you can only learn it with your hands in real dough. Robot legs are in the lucky position of the pilot. Robot hands are in the position of the baker, and on top of that they wear thick gloves. So the gap is not about effort or money. It is about where practice is cheap.',
      },
      lines: [
        'Behind this is a data problem. Language models learned from trillions of words that people had already written.',
        'For movements, there is no such treasure. Nobody ever wrote down how each finger moved while tying a shoe.',
        { text: 'So the data has to be made. People wear video goggles and steer a robot by hand, hour after hour. This is called teleoperation.', de: [['teleoperation', 'Fernsteuerung']] },
        'That is slow and expensive. Compared with the text that language models learned from, all the robot data in the world is a drop in a bucket.',
        'Some companies now run whole halls where people do nothing but steer robots through everyday tasks, to fill this gap.',
      ],
    },
    {
      title: 'Trick one: a human behind the curtain',
      svg: s7,
      lines: [
        'Now to the videos. There are three classic tricks. The first one: a human behind the curtain.',
        { text: 'At a big show in 2024, humanoid robots served drinks and chatted with the guests. Afterwards it came out that people were steering them from a distance.', say: 'At a big show in twenty twenty-four, humanoid robots served drinks and chatted with the guests. Afterwards it came out that people were steering them from a distance.' },
        'Remote control is not cheating in itself. It is how the training data is made. The problem starts when nobody says so.',
        { text: 'So the first question for any video: is the robot acting on its own? And does the maker say so in plain words?', de: [['autonomous', 'autonom (selbstständig)']] },
      ],
    },
    {
      title: 'Trick two: the best of fifty takes',
      svg: s8,
      quiz: {
        q: 'A robot grasps correctly 98% of the time. In one shift it makes 2,000 grasps, and each failure needs 3 minutes of human help. How much help is that per shift?',
        options: [
          { text: 'About 2 hours', correct: true, why: 'Two percent of 2,000 grasps are 40 failures. Each one takes 3 minutes of help. That makes 120 minutes, so two hours in every shift.' },
          { text: 'About 6 minutes', why: 'That takes the 2 percent as two failures. But 2 percent of 2,000 grasps are 40 failures, not 2. Small percentages grow large with many repeats.' },
          { text: 'About 40 minutes', why: 'The 40 failures are right. But each of them needs 3 minutes of help, not one. So the number has to be multiplied by three.' },
          { text: 'About 1 hour', why: 'That would fit 20 failures, which is one percent. At 98 percent, two in every hundred grasps go wrong, so it is twice as much.' },
        ],
        explain: 'Take it in two steps. First the failures: 98 percent success means 2 out of every 100 grasps fail. In 2,000 grasps there are twenty hundreds, so 20 times 2, which is 40 failures. Then the time: 40 failures times 3 minutes are 120 minutes, two full hours. Think of a new waiter who drops only one plate in fifty. That sounds careful. But on a busy evening he carries a thousand plates, so twenty of them end up on the floor, and each time someone has to stop and clean up. A success rate that sounds excellent in a sentence can be far too low for a job that repeats thousands of times. That is why factories ask for 99.9 percent and more.',
      },
      lines: [
        'The second trick: the best of fifty takes. You see the one attempt that worked. You do not see the forty-nine that failed.',
        'Read the small print as well. Many clips are sped up, two times or even ten times.',
        { text: 'For real work, what counts is the success rate. And numbers that sound good often are not.', de: [['success rate', 'Erfolgsquote']] },
        { text: 'Take 95%. With 1,000 grasps a day, that is 50 failures a day. Fifty times, someone has to walk over and help.', say: 'Take ninety-five percent. With a thousand grasps a day, that is fifty failures a day. Fifty times, someone has to walk over and help.' },
        'So the second question: is it one take, at real speed? And how often does it work, out of a hundred tries?',
      ],
    },
    {
      title: 'Trick three: the prepared stage',
      svg: s9,
      lines: [
        'The third trick: the prepared stage. The same shirt, on the same table, in the same light, practised a thousand times.',
        'Swap the shirt for a towel, or move the table a little to the left, and many robots fail.',
        { text: 'Handling new things in new places is called generalisation. It is exactly what the human shape was supposed to deliver.', de: [['generalisation', 'Verallgemeinerung']] },
        'So the third question: does it also work with objects and in places that the robot has never seen?',
        'A good sign of honesty is a video in which someone hands the robot a random object from the audience.',
      ],
    },
    {
      title: 'Question four: how long, at what price?',
      svg: s10,
      lines: [
        'And the fourth question: how long, and at what price?',
        'Most humanoids run for roughly two to four hours on one battery. Then they have to charge, or the battery is swapped.',
        'They are also slow. For many tasks, a humanoid needs clearly longer than a person.',
        'A factory does not ask: can it do this? It asks: what does each finished piece cost me, compared with a worker or with an ordinary machine?',
        'And a humanoid is not cheap. It has to work for many thousands of hours without failing before it has paid for itself.',
      ],
    },
    {
      title: 'What is real',
      svg: s11,
      quiz: {
        q: 'A maker reports: 11 months in a car plant, 1,250 hours, more than 90,000 parts placed, always the same task. What does this show, and what does it not?',
        options: [
          { text: 'Real endurance at one task, but not that it can do many', correct: true, why: 'Eleven months of the same job on a real line is a serious result. But general-purpose means many different jobs, and only one was shown here.' },
          { text: 'That the robot is general-purpose, as it worked in a real plant', why: 'A real plant proves that it was not a stage. It does not prove variety. The report itself says: always the same task.' },
          { text: 'Nothing at all, because the numbers come from the maker', why: 'Caution is right, but nothing goes too far. The numbers are concrete, they name a real customer, and that customer could contradict them.' },
          { text: 'That humanoids are now cheaper than ordinary factory machines', why: 'The report gives no price and no comparison. Hours and parts say what was done, not what it cost next to a worker or a machine.' },
        ],
        explain: 'Imagine a new cook who is hired as an all-rounder. After eleven months the restaurant reports: he has peeled ninety thousand potatoes, reliably, every day. Is that worthless? No. He turned up, he kept going, and the potatoes were needed. Is he an all-rounder? You cannot tell. You have only ever seen him peel. And you do not know whether a peeling machine would have done it for less. With robots it is the same. A long pilot shows endurance and reliability at one task. Whether the robot can change to a second and a third job, and at what price, are separate questions that this report does not answer.',
      },
      lines: [
        'So what is real? There are pilot projects with honest numbers.',
        { text: 'One maker reports from a car plant in the United States: 11 months, 10-hour shifts, and more than 90,000 metal parts placed into a machine.', say: 'One maker reports from a car plant in the United States: eleven months, ten-hour shifts, and more than ninety thousand metal parts placed into a machine.', de: [['pilot project', 'Pilotprojekt']] },
        { text: 'Another reports from a warehouse: more than 100,000 boxes moved from a shelf to a conveyor belt.', say: 'Another reports from a warehouse: more than a hundred thousand boxes moved from a shelf to a conveyor belt.' },
        'That is real, paid work, without a remote operator. But notice the pattern. One robot, one task, repeated all day, in a tidy place.',
        'That is not general-purpose yet. And it is exactly the kind of task where ordinary machines are strong rivals.',
      ],
    },
    {
      title: 'The numbers',
      svg: s12,
      lines: [
        { text: 'How many are there? Research firms estimate that about 20,000 humanoids were shipped worldwide in the first half of 2026. Most come from Chinese makers.', say: 'How many are there? Research firms estimate that about twenty thousand humanoids were shipped worldwide in the first half of twenty twenty-six. Most come from Chinese makers.' },
        'According to analysts, many of these go to universities, to shows and to data collection. Not to production lines.',
        { text: 'For comparison: more than 500,000 ordinary industrial robots are installed every single year.', say: 'For comparison: more than five hundred thousand ordinary industrial robots are installed every single year.' },
        'The curve is steep, and it is real. But among working machines, humanoids are still a rounding error.',
        'So a headline about thousands of robots sold does not mean thousands of robots at work.',
      ],
    },
    {
      title: 'The home is the hardest place',
      svg: s13,
      lines: [
        'And the home? It is the hardest place of all.',
        'Every home is different. There is clutter, there are children, pets, glasses and stairs. Nothing is where it was yesterday.',
        { text: 'One home robot went on sale in 2025, for about 20,000 dollars. Its maker said openly: for tasks it cannot do yet, a human operator steers it from afar.', say: 'One home robot went on sale in twenty twenty-five, for about twenty thousand dollars. Its maker said openly: for tasks it cannot do yet, a human operator steers it from afar.' },
        'Think about what that means. A stranger looks through a camera into your living room.',
        'And there is safety. A walking robot has to balance all the time. If it loses power, it falls, with the weight of an adult.',
      ],
    },
    {
      title: 'Three camps',
      svg: s14,
      lines: [
        'So when will they come? There are three camps.',
        'The optimists, mostly company founders, speak of millions of robots by the end of this decade.',
        'The sceptics, among them well-known robot researchers, say that real dexterity is still decades away.',
        'My own estimate lies in between, and it is only an estimate. In factories and warehouses, narrow tasks will grow step by step over the next years.',
        'A robot that tidies any kitchen, alone and safely, is much further off. Ten years would not surprise me.',
      ],
    },
    {
      title: 'The four questions',
      svg: s15,
      quiz: {
        q: 'A video shows a humanoid loading a dishwasher: one continuous take, real speed, labelled "autonomous", and the maker says it ran 4 hours. Which question is still open?',
        options: [
          { text: 'Does it also work in a kitchen it has never seen?', correct: true, why: 'This is question three, and nothing in the video answers it. One kitchen and one set of dishes can be a prepared stage, however honest the take is.' },
          { text: 'Is a human steering it from somewhere else?', why: 'That is question one, and the video answers it: it is labelled autonomous. You may doubt a label, but the claim has been made in plain words.' },
          { text: 'Was it cut together from many attempts, or sped up?', why: 'That is question two, and it is answered: one continuous take, at real speed. What is missing there is only how often it works.' },
          { text: 'How long can it keep going before it has to recharge?', why: 'That is question four, and the maker gives a number: four hours. Whether that is cheap enough is another matter, but the runtime is stated.' },
        ],
        explain: 'Go through the four questions like a checklist. One: on its own? The label says autonomous. Tick. Two: one take, real speed? Yes, both are stated. Tick. Four: how long? Four hours. Tick. That leaves number three: new things, new place? The video shows one kitchen, one dishwasher and one set of dishes. Think of a pupil who recites one poem perfectly, in one go, without help, and for a long time. Impressive. But can he read? You only find out when you hand him a text he has never seen. For a robot, the unknown kitchen is that new text. Until it is shown, the most important promise of the human shape is still unproven.',
      },
      lines: [
        'Here are the four questions again, for the next robot video.',
        'One: is it acting on its own, or is someone steering?',
        'Two: is it one take at real speed, and how often does it work?',
        'Three: new things in a new place, or a prepared stage?',
        'Four: how long does it run, and what does the finished work cost?',
        'A video that answers none of them is an advert.',
      ],
    },
    {
      title: 'What real progress looks like',
      svg: s16,
      lines: [
        'And what would real progress look like? Watch for boring news, not for spectacular clips.',
        'A customer who orders again after the pilot. A published success rate. A robot that learns a second and a third task at the same site.',
        'And hands that can feel. Several labs are working on touch sensors, and on learning from videos of human hands.',
        'When these things show up, the story changes. Until then, the legs are ahead of the hands. And the videos are ahead of both.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. The human shape only pays off if a robot can do many things in many places.',
        'Walking is nearly solved, because it can be practised in simulation. Hands are not, because touch and movement data are missing.',
        'Real pilots exist, but they are one task in a tidy place. And videos often hide remote control, many takes and a prepared stage.',
        'Tomorrow, the next ADHD episode: desire and sexuality.',
      ],
    },
  ],
  takeaways: [
    'A human-shaped robot only makes sense if it can do many different jobs. For a single job, a special machine is cheaper and more reliable.',
    'Walking is nearly solved, because it can be practised in simulation. Hands lag behind: touch is missing, and movement data has to be made by hand.',
    'Three tricks in videos: hidden remote control, the best of many takes (often sped up), and a prepared stage.',
    'A success rate that sounds good can be useless: 95% of 1,000 grasps means 50 failures a day.',
    'Real pilots exist (90,000+ parts in a car plant, 100,000+ boxes in a warehouse), but each is one task in a tidy place.',
    'Four questions: On its own? One take at real speed, and how often? New things in a new place? How long, and at what cost?',
  ],
  sources: [
    'Counterpoint Research and Smart Analytics Global (2026): humanoid shipments in the first half of 2026, about 19,000 to 22,000 units',
    'International Federation of Robotics, World Robotics: more than 500,000 industrial robots installed per year',
    'Figure AI (2025): results of the 11-month deployment at BMW Group Plant Spartanburg (company figures)',
    'Agility Robotics (November 2025): Digit moves over 100,000 totes at GXO (company figures)',
    'Axios (October 2024) and IEEE Spectrum on teleoperation in humanoid demos',
    'Reports on the Beijing humanoid half marathon, April 2025; Moravec (1988), Mind Children',
    'Rodney Brooks (2025): Why Today’s Humanoids Won’t Learn Dexterity. The timeline in this episode is our own estimate',
  ],
};
