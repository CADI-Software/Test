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
const step = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="30" rx="8" class="fp"/><text x="44" y="${y + 20}" class="mid ts tb fb">${n}</text><text x="64" y="${y + 20}" class="ts">${t}</text></g>`;

// ---------- 1 ----------
const px = i => 53 + i * 42;
const s1 = `
<g ${L(0, 'up')}>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${px(i)} 58 L200 118" class="fn sm s1"/>`).join('')}
  ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${px(i)}" cy="50" r="10" class="fp sa"/>`).join('')}
  <circle cx="200" cy="130" r="20" class="fb"/>
  <text x="200" y="174" class="mid ts tb fb">the founder</text>
</g>
<text x="200" y="200" class="mid ts fc" ${L(1, 'up')}>there is always someone waiting</text>
<g ${L(2, 'up')}><text x="200" y="236" class="mid tm tb fa">the bottleneck</text></g>
<g ${L(3, 'up')}>
  <text x="200" y="264" class="mid ts">the way out: delegating</text>
  <text x="200" y="284" class="mid ts fm">known by all · done well by few</text>
</g>
${chips([['why it is hard', 24, 120], ['what first', 152, 92], ['how it sticks', 252, 112]], 300, 4, 'fb', 0.4, 1.5)}`;

// ---------- 2 ----------
const s2 = `
<g ${L(0, 'up')}>
  <path d="M150 34 h100 v56 l-32 26 v28 h-36 v-28 l-32 -26 z" class="fp sa"/>
  <circle cx="200" cy="158" r="4" class="fa"/><circle cx="200" cy="174" r="4" class="fa"/>
  <text x="200" y="200" class="mid ts fm">speed = width of the neck, not size</text>
</g>
<text x="200" y="226" class="mid ts tb" ${L(1, 'up')}>every decision → one desk</text>
${chips([['people wait', 24, 100], ['“quick question”', 132, 134], ['ill = stop', 274, 94]], 240, 2, 'fc', 0.6, 2.2)}
<text x="200" y="304" class="mid ts fm" ${L(3, 'up')}>from inside, it feels like being important</text>
<text x="200" y="334" class="mid ts tb fb" ${L(4, 'up')}>your hours do not grow · the work does</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reason 1: “I am faster myself”</text>
${who(40, 'doing it yourself', '30 minutes', 'd', 1)}
${who(84, 'explaining it once', '3 hours', 'c', 1, { d: 3.5 })}
<g ${L(2, 'up')}>
  <text x="24" y="150" class="ts">the task returns every week</text>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<rect x="${24 + i * 29.5}" y="160" width="26" height="18" rx="4" class="${i < 6 ? 'fc' : 'fd'}"/>`).join('')}
  <text x="24" y="198" class="ts fc">weeks 1–6: paid back</text><text x="376" y="198" class="end ts fd">after that: pure gain</text>
  <text x="200" y="224" class="mid ts tb fd">after a year: 20+ hours won</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="262" class="mid tm tb fa">an investment</text>
  <text x="200" y="284" class="mid ts fm">costs time now · pays back later</text>
</g>
${box(302, 'comparing today with today: never hand over', 4, {}, 'ts tb fc')}`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reason 2: “nobody does it as well”</text>
<g ${L(1, 'up')}>${rbox(24, 42, 170, 'students as managers', 'm')}${rbox(206, 42, 170, 'task: a watch advert', 'a')}</g>
<g ${L(2, 'up')}>
  <text x="24" y="110" class="ts">how the managers rated the result</text>
  ${bar(120, 'little involved', 80, 'm', '', 140)}${bar(144, 'much involved', 150, 'b', '', 140)}
  <text x="376" y="133" class="end ts fm">a sketch</text>
  <text x="200" y="186" class="mid ts fm">observers: “closely supervised” = rated higher</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="226" class="mid tm tb fa">a bias</text>
  <text x="200" y="248" class="mid ts">work looks better when our hands were in it</text>
</g>
${box(266, 'a real feeling · not a reliable measurement', 4, {}, 'ts tb fb')}`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>reason 3: being needed</text>
${box(40, '“without me, nothing works here”', 0, { d: 2 }, 'ts tb fb')}
<text x="200" y="112" class="mid ts" ${L(1, 'up')}>the company began as your own two hands</text>
${chips([['a mistake reaches a customer', 24, 214], ['“what am I for?”', 246, 130]], 128, 2, 'fc', 1.5, 3)}
${box(182, 'guilt: “I am loading my work onto others”', 3)}
<text x="200" y="246" class="mid ts fm" ${L(3, 'up', { d: 3 })}>found more often among women who lead</text>
<g ${L(4, 'up')}>
  <text x="200" y="290" class="mid ts">not silly feelings</text>
  <text x="200" y="314" class="mid ts tb fb">they explain why advice alone changes little</text>
</g>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>does it pay?</text>
<g ${L(1, 'up')}>
  <text x="200" y="72" class="mid tx tb fb">143</text>
  <text x="200" y="96" class="mid ts fm">heads of very fast-growing US companies</text>
</g>
<g ${L(2, 'up')}>
  ${bar(118, 'weak delegators', 120, 'm', '$6 m', 150)}${bar(144, 'strong delegators', 160, 'd', '$8 m', 150)}
  <text x="200" y="186" class="mid ts fm">revenue in one year (2013) · faster growth too</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="224" class="mid tm tb fa">a correlation</text>
  <text x="200" y="246" class="mid ts">goes together ≠ causes · the firm’s own test</text>
</g>
${who(264, 'owners with little of this talent', '3 of 4', 'c', 4)}
<text x="200" y="332" class="mid ts tb fb" ${L(4, 'up', { d: 4 })}>rare, and therefore an advantage</text>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>where to begin: a list</text>
${box(40, 'one week · write down what you do', 1)}
${who(96, 'question 1', 'does it need me?', 'a', 2)}
${who(142, 'question 2', 'does it repeat?', 'a', 2, { d: 3.5 })}
<g ${L(3, 'up')}>${card(24, 198, 90, 'd', 'd', 'hand over first', 'repeats', 'does not need you')}</g>
<text x="200" y="312" class="mid ts fm" ${L(3, 'up', { d: 4 })}>invoices · appointments · standard offers</text>
<g ${L(4, 'up')}>${card(206, 198, 90, 'b', 'b', 'stays with you', 'rare', 'needs you')}</g>
<text x="200" y="340" class="mid ts" ${L(4, 'up', { d: 3 })}>in between: the training ground</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what stays with the founder</text>
${chips([['direction', 24, 90], ['key people', 122, 100], ['values', 230, 76]], 40, 1, 'fa', 0.6, 2.5)}
<text x="24" y="100" class="ts fm" ${L(2, 'up')}>decisions that could sink the company</text>
${chips([['large loan', 24, 96], ['big contract', 128, 108], ['the good name', 244, 120]], 110, 2, 'fc', 2.5, 1.5)}
<g ${L(3, 'up')}>
  <text x="200" y="182" class="mid tm tb fa">accountability</text>
  <text x="200" y="204" class="mid ts">if it goes wrong, the founder answers for it</text>
</g>
${who(226, 'the work', 'can be given away', 'd', 4)}
${who(270, 'the decision', 'can be given away', 'd', 4, { d: 1.5 })}
${who(314, 'answering for the result', 'cannot', 'c', 4, { d: 3.5 })}`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>three steps of handing over</text>
${q(40, '1', 'a task: “send these invoices”', 1)}
${q(94, '2', 'a result: “every invoice paid in 30 days”', 2)}
${q(148, '3', 'an area: “our money coming in is yours”', 3)}
<text x="200" y="216" class="mid ts fm" ${L(3, 'up', { d: 4 })}>steps 2 and 3: the other person thinks</text>
<g ${L(4, 'up')}><text x="200" y="258" class="mid ts">handing over only tasks:</text></g>
${box(272, 'still the brain · still the bottleneck', 4, { d: 2 }, 'ts tb fc')}`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the handover in five sentences</text>
${step(42, '1', 'the result: what does “finished” look like?', 1)}
${step(80, '2', 'the reason: why, and for whom?', 1, { d: 4 })}
${step(118, '3', 'the limits: money · no-gos · who to inform', 2)}
${step(156, '4', 'the dates: due date + looks in between', 3)}
${step(194, '5', 'the level: who decides?', 4)}
${box(252, 'then: “tell me in your own words”', 4, { d: 5 }, 'ts tb fb', 'sb')}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>how much freedom? · Andy Grove’s answer</text>
<g ${L(1, 'up')}>
  <text x="200" y="60" class="mid tm tb fa">task-relevant maturity</text>
  <text x="200" y="82" class="mid ts fm">how often has the person done exactly this?</text>
</g>
<g ${L(2, 'up')}>${card(24, 100, 96, 'c', 'c', 'new to the task', 'what · how · when', 'look often')}<text x="109" y="216" class="mid ts fm">not distrust: training</text></g>
<g ${L(3, 'up')}>${card(206, 100, 96, 'd', 'd', 'experienced', 'agree on the goal', 'look rarely')}</g>
${box(238, 'star seller + first budget = a beginner', 4)}
<text x="200" y="310" class="mid ts tb fb" ${L(4, 'up', { d: 4.5 })}>freedom belongs to the task, not the person</text>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>checking without hovering</text>
<g ${L(0, 'up', { d: 1.5 })}>${card(24, 40, 76, 'c', 'c', 'micromanaging', 'checks every step')}</g>
<g ${L(1, 'up')}>${card(206, 40, 76, 'c', 'c', 'dumping', 'never looks again')}</g>
${q(138, '1', 'agreed in advance: no surprises', 2)}
${q(192, '2', 'early: the first draft, not the last', 3)}
${q(246, '3', 'about the result, not every step', 4)}`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>how the work comes back</text>
${box(40, '“We have a problem. What should I do?”', 0, { d: 1.5 })}
${box(90, '“Let me think about it.”', 1, {}, 'ts tb fc')}
<text x="200" y="152" class="mid ts fm" ${L(1, 'up', { d: 3 })}>the problem has a new owner: you</text>
<g ${L(2, 'up')}>
  <circle cx="110" cy="198" r="15" class="fp sa"/><circle cx="290" cy="198" r="15" class="fp sb"/>
  ${arrow(132, 186, 262, 176, 'b', { size: 7 })}
  <circle cx="281" cy="166" r="4" class="fb"/><circle cx="299" cy="166" r="4" class="fb"/><circle cx="290" cy="173" r="9" class="fb"/>
  <text x="110" y="232" class="mid ts">employee</text><text x="290" y="232" class="mid ts">founder</text>
  <text x="200" y="262" class="mid tm tb fa">reverse delegation</text>
</g>
<text x="200" y="288" class="mid ts fm" ${L(3, 'up')}>by evening: a dozen monkeys · a waiting team</text>
${box(304, '“What do you suggest? Two options.”', 4, {}, 'ts tb fd', 'sd')}`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the first results arrive</text>
<g ${L(1, 'up')}>${card(24, 40, 96, 'b', 'b', 'only different', 'is normal', 'sometimes better')}</g>
<g ${L(2, 'up')}>${card(206, 40, 96, 'c', 'c', 'really worse', 'do not grab it back', 'ask first:')}</g>
${box(150, '“was my handover clear?”', 2, { d: 4 }, 'ts tb fb')}
${who(206, 'they fix it themselves', 'they learn', 'd', 3)}
${who(250, 'the boss fixes it', 'they learn to wait', 'c', 3, { d: 3.5 })}
<g ${L(4, 'up')}>
  <text x="200" y="320" class="mid ts">take it back only if the damage is serious</text>
  <text x="200" y="344" class="mid ts fm">and say openly why</text>
</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the other danger · “founder mode” (2024)</text>
${box(40, '“hire good people and leave them alone”', 1)}
<text x="200" y="104" class="mid ts fc" ${L(1, 'up', { d: 4 })}>founders lose touch with their own company</text>
${who(122, 'work and decisions', 'hand over', 'd', 2)}
${who(166, 'knowing what goes on', 'keep', 'b', 2, { d: 3.5 })}
${chips([['customer mails', 24, 116], ['real work', 148, 84], ['two levels down', 240, 126]], 222, 3, 'fa', 1.5, 1.5)}
${box(278, '“not doing it myself” ≠ “not looking”', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a plan for one month</text>
${who(40, 'week 1', 'the list · mark what repeats', 'a', 1)}
${who(86, 'week 2', 'one task · one person · two dates', 'a', 2)}
${who(132, 'weeks 3–4', '“what do you suggest?” · task 2', 'a', 3)}
<text x="200" y="212" class="mid ts" ${L(4, 'up')}>after a month, measure one number</text>
${box(226, 'decisions that waited for you this week', 4, { d: 2.5 }, 'ts tb fb', 'sb')}
<text x="200" y="298" class="mid ts tb fd" ${L(4, 'up', { d: 5 })}>↓ it should fall</text>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'you decide everything = you set the speed', 0)}
${box(84, 'slower at first · bias · being needed', 1)}
${box(134, 'first: what repeats · then results, areas', 2)}
${box(184, 'five sentences · check early · no monkeys', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Understanding ADHD</text>
  <text x="200" y="306" class="mid tm tb">friendship</text>
</g>`;

export default {
  id: '2026-12-26-business-08',
  date: '2026-12-26',
  area: 'business',
  series: 'Growing a company',
  episode: 8,
  title: 'Delegating: how a founder stops being the bottleneck',
  hook: 'Eight people, and each needs a decision from you every day. From the inside, that feels like being important. In truth, you set the speed limit of your company. Why letting go is so hard, what to hand over first, and how to do it so the work does not come back.',
  level: 2,
  poster: 12,
  voice: 'male',
  scenes: [
    {
      title: 'Everything goes through you',
      svg: s1,
      lines: [
        'A company with eight people. Each of them needs a decision from the founder at least once a day. An offer, a price, a complaint.',
        'The founder answers until late in the evening. And still, there is always someone waiting.',
        { text: 'There is a word for this. The founder has become the bottleneck: the narrowest point, which everything has to pass.', de: [['bottleneck', 'Engpass (Flaschenhals)']] },
        { text: 'The way out is called delegating: handing over work and decisions. Every founder knows it, and few do it well.', de: [['to delegate', 'delegieren (übertragen)']] },
        'Today: why letting go is so hard, what to hand over first, and how the work does not come back.',
      ],
    },
    {
      title: 'The neck of the bottle',
      svg: s2,
      lines: [
        'Think of a bottle turned upside down. How fast it empties does not depend on its size, but on the width of its neck.',
        'A company works the same way. If every decision passes one desk, the company moves as fast as that desk.',
        'You see it in small signs. People wait at your door. Messages begin with: quick question. And when you are ill, things stand still.',
        'The cruel part: the day is full, and every answer is needed. From inside, a bottleneck feels like being important.',
        'But the hours of one person do not grow with the company. The work does.',
      ],
    },
    {
      title: 'Reason one: faster',
      svg: s3,
      lines: [
        'So why do founders hold on? There are three reasons. The first sounds like common sense: I am faster if I do it myself.',
        'Today, that is true. A task that takes you thirty minutes may cost three hours to explain, to watch, and to correct.',
        'But the task returns every week. After six weeks, the explaining has paid for itself. After a year, you have won more than twenty hours.',
        { text: 'Teaching is an investment. It costs time now, and pays it back later, again and again.', de: [['investment', 'Investition']] },
        'Whoever only compares today with today will never hand over anything.',
      ],
    },
    {
      title: 'Reason two: better',
      svg: s4,
      lines: [
        'The second reason: nobody does it as well as I do. Here, research has an uncomfortable finding.',
        'In an experiment, business students played managers and employees, and designed an advertisement for a watch.',
        'Then the managers judged the result. The more they had been involved themselves, the better they rated it.',
        { text: 'And observers rated the same work higher when they heard that a boss had supervised it closely. This is a bias, a built-in error of judgment.', de: [['bias', 'Verzerrung (Denkfehler)']] },
        'So the feeling, it is only good when I am involved, is real. But it is not a reliable measurement.',
      ],
    },
    {
      title: 'Reason three: being needed',
      svg: s5,
      lines: [
        'The third reason is the quietest. Being asked all day feels good. It says: without me, nothing works here.',
        'For many founders, the company began as their own two hands. Handing work over feels like giving a part of themselves away.',
        'There is fear, too. Fear that a mistake reaches a customer. And the question: what am I here for, if they can do it without me?',
        { text: 'And some feel guilt about loading work onto others. One series of studies found this more often among women in leading roles.', de: [['guilt', 'Schuldgefühl']] },
        'None of these feelings is silly. But they explain why good advice alone changes so little.',
      ],
    },
    {
      title: 'Does it pay?',
      svg: s6,
      lines: [
        'Does delegating really make a company grow? There is one much-quoted study.',
        'A polling firm tested the heads of one hundred and forty-three very fast-growing American companies for their talent to delegate.',
        'Those with a strong talent had grown faster, and had about a third more revenue than the others.',
        { text: 'A warning. This is a correlation, measured with the firm’s own test. It shows that the two go together, not that one causes the other.', de: [['correlation', 'Korrelation (Zusammenhang)']] },
        'And in a second survey, three out of four company owners showed little of this talent. Doing it well is rare.',
      ],
    },
    {
      title: 'What to hand over first',
      svg: s7,
      quiz: {
        q: 'In the experiment with the watch advertisement: when did the managers rate the result higher?',
        options: [
          { text: 'When they had been more involved in it', correct: true, why: 'The more a manager had taken part in the work, the better it looked to that manager. This is why “only I do it well” is not a reliable measurement.' },
          { text: 'When it was finished faster than planned', why: 'Speed was not what the experiment looked at. The finding was about involvement: one’s own part in the work makes it look better.' },
          { text: 'When the employee had more years of experience', why: 'The participants were students playing roles; experience was not compared. What changed the rating was how involved the manager had been.' },
          { text: 'When nobody had supervised the work at all', why: 'It was the other way round: work was rated higher when a boss had been closely involved, even when the work itself was the same.' },
        ],
        explain: 'Think of a cake you baked yourself. It tastes better to you than the same cake from a shop, and not because of the recipe. You know how much work went in, and it is yours. Psychologists find the same effect at work. In the experiment, business students played managers and employees and produced an advertisement for a watch. Afterwards, the managers judged the result. The more a manager had been involved, the higher the rating. And outside observers also rated the same work higher when they were told that a boss had supervised it closely. Nothing in this had to do with speed, or with years of experience, and unsupervised work was rated lower, not higher. For a founder, this is an uncomfortable message. The strong feeling, “it only turns out well when I take part”, is partly produced by taking part. It is a real feeling, but it is no proof that the others do it worse.',
      },
      lines: [
        'So where do you begin? Not with a big reorganisation. Begin with a list.',
        'For one week, write down what you do, in rough blocks. Then ask two questions about every line.',
        'Does this really need me: my knowledge, my name, my judgment? And does it come back regularly?',
        { text: 'What repeats and does not need you goes first: invoices, appointments, standard offers, routine questions. These are the recurring tasks.', de: [['recurring task', 'wiederkehrende Aufgabe']] },
        'What is rare and does need you stays with you. Everything in between is the training ground.',
      ],
    },
    {
      title: 'What stays with you',
      svg: s8,
      lines: [
        'What should a founder not hand over? Surprisingly little. But these few things completely.',
        'The direction: where the company is going. The choice of the key people. And the values that are lived every day.',
        'Then the few decisions that could sink the company: a large loan, a very big contract, a risk to its good name.',
        { text: 'And one thing can never be handed over. If something goes wrong, the founder still answers for it. This is called accountability.', de: [['accountability', 'Gesamtverantwortung']] },
        'You can give away the work and the decision. You cannot give away answering for the result.',
      ],
    },
    {
      title: 'Tasks, results, areas',
      svg: s9,
      lines: [
        'There are three steps of handing over, and most founders stop at the first.',
        'Step one is a task: please send these invoices. You still do the thinking. The other person carries it out.',
        { text: 'Step two is a result: make sure every invoice is paid within thirty days. Now the other person has to think, and may choose the way.', de: [['outcome', 'Ergebnis (Wirkung)']] },
        'Step three is a whole area: you are responsible for our money coming in. With its own goals, decisions and budget.',
        'Whoever hands over only tasks stays the brain of the company. And remains the bottleneck, just with more hands.',
      ],
    },
    {
      title: 'Five sentences',
      svg: s10,
      quiz: {
        q: 'A founder has written down a week of work. Which kind of task should be handed over first?',
        options: [
          { text: 'One that repeats and does not need the founder', correct: true, why: 'Recurring tasks pay back the effort of explaining week after week, and if they do not need the founder’s own judgment, the risk is small.' },
          { text: 'One that is rare and decides the company’s future', why: 'These are exactly the few things that stay with the founder: direction, key people, and decisions that could sink the company.' },
          { text: 'One that the founder dislikes most, whatever it is', why: 'Dislike is a poor guide. A disliked task may still need the founder, for example a hard talk with a key customer.' },
          { text: 'One that nobody in the team has ever seen', why: 'That is the hardest start: everything must be taught from zero. Begin where explaining is quick and the task comes back often.' },
        ],
        explain: 'Imagine you want to teach someone to drive. You do not start on the motorway at night, and you do not start with a route you will drive only once. You start on a quiet road that you drive every day. With handing over work, it is the same. The founder’s list of one week is sorted by two questions: does it come back regularly, and does it really need me? A task that repeats pays back the time for explaining again and again: thirty minutes saved every week add up quickly. And a task that does not need the founder’s special knowledge, name or judgment carries little risk. Invoices, appointments and standard offers are typical. Rare decisions about the company’s future are the opposite: they stay with the founder. What the founder dislikes is not a useful test, because some disliked things do need the founder. And a task that nobody has ever seen is a poor first step, because it takes the longest to teach.',
      },
      lines: [
        'A good handover fits into five sentences. We met the core in the episode on first employees.',
        'One: the result. What does finished look like? Two: the reason. Why does it matter, and for whom?',
        'Three: the limits. How much money, what must not happen, and who has to be informed.',
        'Four: the dates. When is it due? And at which points in between do we look at it together?',
        'Five: the level. Do you propose, and I decide? Or do you decide, and tell me? Then let the other person repeat it in their own words.',
      ],
    },
    {
      title: 'Freedom fits the task',
      svg: s11,
      lines: [
        'How much freedom should you give? Andy Grove, a famous manager from the chip industry, had a clear answer.',
        { text: 'It depends on how often the person has done exactly this kind of task. He called it task-relevant maturity.', de: [['task-relevant maturity', 'Reifegrad für diese Aufgabe']] },
        'New to the task: say precisely what, how and by when, and look at it often. That is not distrust. It is training.',
        'Experienced in the task: agree on the goal, and look at it rarely.',
        'Note the trap. A brilliant salesperson who writes a budget for the first time is a beginner again. Freedom belongs to the task, not to the person.',
      ],
    },
    {
      title: 'Checking without hovering',
      svg: s12,
      lines: [
        { text: 'Many founders fear becoming a micromanager, a boss who checks every step. So they hand something over, and never look again.', de: [['micromanagement', 'Mikromanagement']] },
        'That is the opposite mistake. Handing over without ever looking is not trust. It is dumping.',
        'Good checking follows three rules. First, it is agreed in advance, so it surprises nobody.',
        'Second, it happens early, when a wrong direction is still cheap to correct. Look at the first draft, not only at the finished thing.',
        'And third, it asks about the result, not about every step on the way.',
      ],
    },
    {
      title: 'The monkey',
      svg: s13,
      lines: [
        'Now the most common way in which work comes back. An employee stops you in the corridor: we have a problem. What should I do?',
        'You answer: let me think about it. In this second, the problem has changed its owner.',
        { text: 'A classic article describes it as a monkey, jumping from the employee’s back onto yours. The name for it is reverse delegation.', de: [['reverse delegation', 'Rückdelegation']] },
        'By the evening, a founder carries a dozen monkeys, and the team waits.',
        'The cure is one question: what do you suggest? Bring me two options and your recommendation. Then the monkey stays where it belongs.',
      ],
    },
    {
      title: 'When it goes wrong',
      svg: s14,
      lines: [
        'And then the first results arrive. They will look different from what you would have done.',
        'First check: is it worse, or only different? Different is the price of not doing it yourself. And sometimes, different is better.',
        'If it is really worse, resist the reflex to take it back. First ask yourself: was my handover clear? Usually, the gap is there.',
        'Then let the person fix it. Whoever repairs their own mistake learns. Whoever watches the boss repair it learns to wait.',
        'Take a task back only when the damage would be serious. And say openly why.',
      ],
    },
    {
      title: 'The other danger',
      svg: s15,
      quiz: {
        q: 'An employee says: “We have a problem with the supplier. What should I do?” Which reply keeps the task with the employee and still moves it forward?',
        options: [
          { text: '“What do you suggest? Bring me two options.”', correct: true, why: 'The employee keeps thinking and owning the problem, and the founder only has to choose or confirm. The monkey stays where it belongs.' },
          { text: '“Leave it with me, I will think about it.”', why: 'With this sentence, the problem changes its owner. Now the employee waits, and the founder has one more open task.' },
          { text: '“Send me everything, I will call them myself.”', why: 'That solves it once, but the founder does the work, and the employee learns that problems are to be passed upwards.' },
          { text: '“Write it all down. I will decide tonight.”', why: 'The writing stays with the employee, but the thinking and the decision move to the founder. That is still reverse delegation.' },
        ],
        explain: 'Imagine a colleague hands you a suitcase and says: could you hold this for a moment? If you take it, you are the one standing there with a suitcase, and the colleague walks on with free hands. With problems at work, it is the same. “Leave it with me”, “I will call them myself” and “I will decide tonight” are three ways of taking the suitcase. In each case, the founder now has to think, act or decide, and the employee waits. Multiply this by eight employees, and the founder is the bottleneck again. The fourth answer does something different. “What do you suggest? Bring me two options” gives the suitcase back, politely. The employee, who knows the supplier and the details best, has to think the problem through. The founder still helps, by choosing or by asking questions, but does not carry the problem. And next time, the employee will come with a suggestion straight away.',
      },
      lines: [
        'One warning from the other side. In twenty twenty-four, an essay called founder mode was widely discussed.',
        'Its point: founders who are told to hire good people and leave them alone often lose touch with their own company.',
        'That does not contradict this lesson. It sharpens it. You hand over work and decisions. You do not hand over knowing what is going on.',
        'So stay close to the details. Read real customer mails. Look at real work. Talk to people two levels away from you.',
        'Delegating means: I do not do it myself. It does not mean: I do not look.',
      ],
    },
    {
      title: 'A plan for one month',
      svg: s16,
      lines: [
        'How do you start? Here is a plan for one month.',
        'Week one: write the list of your time. Mark what repeats and does not need you.',
        'Week two: choose one task and one person. Hand it over with the five sentences, and fix two dates for looking at it.',
        'Weeks three and four: answer every, what should I do, with, what do you suggest? And hand over the second task.',
        'After a month, measure one thing: how many decisions waited for you this week? This number should fall.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. A founder who decides everything sets the speed limit of the company.',
        'Letting go is hard: it is slower at first, our own work looks better to us than it is, and being needed feels good.',
        'Hand over first what repeats and does not need you. Then move from tasks to results, and to whole areas.',
        'Say the result, the reason, the limits, the dates and the level. Check early, as agreed. And keep the monkeys off your back.',
        'Tomorrow, in Understanding ADHD: friendship. Why contact fades without bad intent.',
      ],
    },
  ],
  takeaways: [
    'If every decision passes one desk, the company moves as fast as that desk. From inside, being the bottleneck feels like being important.',
    'Three reasons make letting go hard: it is slower at first, we overrate work we were involved in (a measured bias), and being needed feels good.',
    'Start with a one-week list. Hand over first what repeats and does not need you; keep direction, key people, values and company-risking decisions.',
    'Move from tasks to results to whole areas. A handover names the result, the reason, the limits, the dates and the decision level.',
    'Fit the freedom to the person’s experience with this task. Check early and as agreed: neither every step nor never.',
    'Answer “what should I do?” with “what do you suggest?”. And keep knowing the details: delegating is not disappearing.',
  ],
  sources: [
    'Gallup study of 143 Inc. 500 chief executives: those with high “Delegator” talent had faster growth and about a third more revenue (8 versus 6 million dollars in 2013); in a second Gallup survey of 1,446 entrepreneurs, about 75 percent had little of this talent (checked today via search summaries; a correlation, measured with Gallup’s own assessment)',
    'Jeffrey Pfeffer and colleagues, Stanford: experiment with 282 MBA students and a watch advertisement, showing a self-enhancement effect and a “faith in supervision” effect (search summary of a Stanford report)',
    'Akinola, Martin and Phillips (2018), “To Delegate or Not to Delegate”, Academy of Management Journal: more guilt and more negative associations with delegating among female leaders (search summaries)',
    'Andrew Grove, “High Output Management” (1983): task-relevant maturity (search summaries of secondary sources, not the book itself)',
    'From memory, not re-checked today: the article by Oncken and Wass, “Who’s Got the Monkey?” (Harvard Business Review, 1974), and Paul Graham’s essay “Founder Mode” (2024)',
    'The company with eight people, the example with thirty minutes and three hours, the five sentences and the plan for one month are my own illustrations and suggestions, not study results. The bars are sketches.',
  ],
};
