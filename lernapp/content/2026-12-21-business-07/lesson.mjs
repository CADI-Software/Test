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

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the same service · the same sales work</text>
<g ${L(0, 'up', { d: 2 })}>${card(24, 42, 70, 'm', 'i', 'company A', '+10 customers a month')}${card(206, 42, 70, 'm', 'i', 'company B', '+10 customers a month')}</g>
<g ${L(1, 'up')}>
  <text x="109" y="158" class="mid tx tb fc">≈ 120</text><text x="291" y="158" class="mid tx tb fd">≈ 260</text>
  <text x="200" y="184" class="mid ts fm">customers after three years</text>
</g>
<text x="200" y="216" class="mid ts tb fa" ${L(2, 'up')}>the difference: churn</text>
<g ${L(3, 'up')}>
  <text x="109" y="246" class="mid ts tb fc">loses 8 % a month</text><text x="291" y="246" class="mid ts tb fd">loses 2 % a month</text>
</g>
${chips([['the maths', 40, 100], ['two famous numbers', 148, 212]], 270, 4, 'fb', 0.8, 1.6)}
${chips([['why customers go', 40, 150], ['what keeps them', 198, 162]], 312, 4, 'fb', 4, 1.4)}`;

// ---------- 2 ----------
const s2 = `
<text x="24" y="26" class="ts fm" ${L(0, 'up')}>a bucket with a hole</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M130 44 L150 138 H250 L270 44" class="fn si s3"/>
  ${arrow(200, 22, 200, 56, 'd', { size: 9 })}<text x="376" y="40" class="end ts tb fd">+10 a month</text>
  ${arrow(252, 138, 288, 158, 'c', { size: 8 })}<text x="376" y="176" class="end ts tb fc">−8 % a month</text>
</g>
<g ${L(1, 'up')}>
  <path d="M141 96 L150 138 H250 L259 96 Z" class="fa" style="opacity:.35"/><path d="M141 96 H259" class="fn sa s1 dash"/>
  <text x="24" y="100" class="ts tb fa">in = out</text><text x="24" y="120" class="ts fm">the level stops</text>
</g>
${box(190, 'ceiling = new customers ÷ churn rate', 2, {}, 'ts tb fb', 'sb')}
${who(240, '10 new ÷ 8 % churn', '125 customers', 'c', 3)}
${who(284, '10 new ÷ 2 % churn', '500 customers', 'd', 3, { d: 3.5 })}
<text x="200" y="350" class="mid ts" ${L(4, 'up')}>sales: a bigger tap · retention: a higher ceiling</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>“5 % a month” sounds harmless</text>
<text x="24" y="62" class="ts fm" ${L(1, 'up')}>customers gone after one year:</text>
<g ${L(1, 'up', { d: 1 })}>${bar(74, '5 % a month', 138, 'c', '46 %')}</g>
<g ${L(2, 'up')}>${bar(102, '3 % a month', 93, 'b', '31 %')}${bar(130, '1 % a month', 33, 'm', '11 %')}</g>
<g ${L(3, 'up')}>
  <text x="200" y="190" class="mid ts tb fc">replace almost half of all customers, every year</text>
  <text x="200" y="214" class="mid ts fm">just to stand still</text>
</g>
<g ${L(4, 'up')}>
  ${card(24, 240, 76, 'd', 'd', 'low churn', 'building')}${card(206, 240, 76, 'c', 'c', 'high churn', 'a down escalator')}
</g>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what a customer is worth</text>
${box(40, 'average stay = 1 ÷ churn rate', 0, { d: 3 }, 'ts tb')}
<g ${L(1, 'up')}>${bar(104, '8 % churn', 46, 'c', '12 months', 110)}${bar(132, '2 % churn', 184, 'd', '50 months', 110)}</g>
<g ${L(2, 'up')}>
  <text x="200" y="184" class="mid ts">same customer · same price · 4× the money</text>
  <text x="200" y="210" class="mid ts tb fa">customer lifetime value</text>
</g>
<text x="200" y="250" class="mid ts tb fb" ${L(3, 'up')}>so you can spend more to win each customer</text>
${chips([['better sales people', 24, 146], ['more ads', 176, 80], ['a longer trial', 262, 114]], 270, 4, '', 0.5, 1.5)}`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a famous number</text>
${box(40, '“+5 % retention = +25 to 95 % profit”', 0, { d: 2 }, 'ts tb')}
<text x="200" y="106" class="mid ts fm" ${L(1, 'up')}>Harvard Business Review, 1990</text>
<g ${L(2, 'up')}>
  ${bar(124, 'churn before', 100, 'c', '10 %')}${bar(150, 'churn after', 50, 'd', '5 %')}
  <text x="200" y="194" class="mid ts tb fb">5 percentage points = half the leak</text>
</g>
<text x="200" y="226" class="mid ts fm" ${L(3, 'up')}>a calculation with examples · not a measurement</text>
${who(244, '“winning costs 5–25× more”', 'no solid source', 'c', 4)}
<text x="200" y="318" class="mid ts tb" ${L(4, 'up', { d: 6 })}>the direction is right · the figures are folklore</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the counter-argument · decades of buying data</text>
<g ${L(1, 'up')}>
  <text x="24" y="58" class="ts tb">a small brand</text>
  ${bar(66, 'buyers', 40, 'a', '', 110)}${bar(90, 'loyalty', 100, 'b', '', 110)}
  <text x="24" y="136" class="ts tb">a big brand</text>
  ${bar(144, 'buyers', 220, 'a', '', 110)}${bar(168, 'loyalty', 116, 'b', '', 110)}
  <text x="376" y="58" class="end ts fm">a sketch</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="216" class="mid ts">brands grew by winning more buyers</text>
  <text x="200" y="240" class="mid ts tb fa">market penetration</text>
</g>
${box(258, '“forget loyalty programmes · reach more people”', 3)}
<text x="200" y="338" class="mid tm tb fb" ${L(4, 'up')}>so who is right?</text>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>both, in different kinds of business</text>
<g ${L(0, 'up', { d: 3 })}>${card(24, 42, 96, 'a', 'a', 'on a shelf', 'coffee, shampoo, cars', 'reach matters most')}</g>
<g ${L(2, 'up')}>${card(206, 42, 96, 'b', 'b', 'on a contract', 'software, agency, gym', 'the leak decides')}</g>
<text x="109" y="162" class="mid ts fm" ${L(1, 'up')}>people buy several brands</text>
<text x="291" y="162" class="mid ts fm" ${L(3, 'up')}>churn differs widely</text>
<g ${L(4, 'up')}>
  ${rbox(24, 190, 352, 'acquisition fills the bucket', 'a')}
  ${rbox(24, 238, 352, 'retention sets its size', 'b')}
  <text x="200" y="312" class="mid ts tb fc">a big leak? fix it first</text>
  <text x="200" y="336" class="mid ts fm">then every new customer counts for more</text>
</g>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>leak 1: the very beginning</text>
<g ${L(1, 'up')}>
  <path d="M50 46 V170 H350" class="fn sm s1"/>
  <text x="200" y="190" class="mid ts fm">months since the start (a sketch)</text>
  <text x="346" y="62" class="end ts fa">one cohort: who is still there?</text>
</g>
<g ${L(2, 'up')}>
  <rect x="50" y="46" width="62" height="124" class="fb" style="opacity:.18"/>
  <path d="M50 56 C 74 120, 100 138, 150 144 S 300 150, 346 152" class="fn sa s3"/>
  <text x="120" y="92" class="ts tb fb">the first weeks</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="226" class="mid ts">the early leavers did not judge the product</text>
  <text x="200" y="250" class="mid ts tb fc">most of them never really used it</text>
</g>
${box(274, 'the first 30 days: one visible result', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>leak 2: effort · 97,000 customers asked</text>
<g ${L(1, 'up')}>${card(24, 42, 96, 'm', 'i', 'delight', 'gifts and extras', 'hardly more loyal')}</g>
<g ${L(2, 'up')}>
  ${card(206, 42, 96, 'd', 'd', 'low effort', 'easy to get solved', 'only 9 % disloyal')}
  <text x="200" y="166" class="mid ts tb fa">customer effort</text>
</g>
${chips([['calling twice', 24, 104], ['explaining again', 134, 120], ['passed on', 260, 116]], 184, 3, 'fc', 0.5, 2.2)}
${box(244, 'not “were you happy?” · “how easy was it?”', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>leak 3: nobody decided to leave</text>
<g ${L(1, 'up')}>
  ${rbox(24, 44, 104, 'card expires', 'i')}${arrow(132, 64, 144, 64, 'm', { size: 6 })}
  ${rbox(148, 44, 104, 'payment fails', 'c')}${arrow(256, 64, 268, 64, 'm', { size: 6 })}
  ${rbox(272, 44, 104, 'contract ends', 'c')}
  <text x="200" y="110" class="mid ts tb fa">involuntary churn</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="142" class="mid ts tb fb">a fifth to a half of lost subscriptions</text>
  <text x="200" y="164" class="mid ts fm">estimates by payment firms · read with care</text>
</g>
<g ${L(3, 'up')}>
  ${rbox(24, 188, 150, 'the job is done', 'd')}${arrow(180, 208, 208, 208, 'm', { size: 7 })}${rbox(214, 188, 162, 'two years of silence', 'c')}
</g>
<g ${L(4, 'up')}>
  <text x="200" y="272" class="mid ts">the next need: they search online</text>
  <text x="200" y="300" class="mid ts tb fc">nothing went wrong · you were just not there</text>
</g>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>leak 4: people and fit</text>
${who(44, 'your one contact person', 'changes jobs', 'c', 0, { d: 2.5 })}
${box(92, 'know two people at every important customer', 1, {}, 'ts tb fb', 'sb')}
${who(152, 'came for the discount', 'never fitted', 'c', 2)}
<text x="200" y="220" class="mid ts fm" ${L(3, 'up')}>most support · most complaints · leave anyway</text>
<text x="200" y="246" class="mid ts" ${L(3, 'up', { d: 3.5 })}>losing them is no failure · winning them was</text>
${box(270, 'retention starts with whom you sell to', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 12 ----------
const cell = (x, y, t, c = '') => `<text x="${x}" y="${y}" class="mid ts ${c}">${t}</text>`;
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>one average hides almost everything</text>
<g ${L(1, 'up')}>
  <rect x="24" y="40" width="352" height="112" rx="10" class="fp"/>
  ${cell(70, 60, 'start in', 'fm')}${cell(150, 60, 'start', 'fm')}${cell(214, 60, '1 month', 'fm')}${cell(280, 60, '3', 'fm')}${cell(340, 60, '12', 'fm')}
  ${cell(70, 86, 'January')}${cell(150, 86, '100')}${cell(280, 86, '64')}${cell(340, 86, '51')}
  ${cell(70, 112, 'February')}${cell(150, 112, '100')}${cell(280, 112, '70')}
  ${cell(70, 138, 'March')}${cell(150, 138, '100')}
  <text x="200" y="172" class="mid ts fm">a cohort table (an invented example)</text>
</g>
<g ${L(2, 'up')}>
  ${cell(214, 86, '78', 'tb fd')}${cell(214, 112, '82', 'tb fd')}${cell(214, 138, '88', 'tb fd')}
  <text x="200" y="196" class="mid ts tb fd">the start is getting better</text>
</g>
<g ${L(3, 'up')}>
  ${bar(216, 'a year ago', 100, 'm', '100', 150)}${bar(242, 'the same, today', 110, 'd', '110', 150)}
  <text x="200" y="286" class="mid ts tb fa">net revenue retention: 110 %</text>
</g>
<text x="200" y="326" class="mid ts tb fb" ${L(4, 'up')}>above 100 %: growth without one new customer</text>`;

// ---------- 13 ----------
const light = (y, n, c, t) => `<circle cx="44" cy="${y}" r="8" class="f${c}"/><text x="64" y="${y + 5}" class="ts">${n}</text><text x="360" y="${y + 5}" class="end ts fm">${t}</text>`;
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>customers leave slowly · the signs come early</text>
${chips([['less use', 24, 78], ['smaller orders', 108, 110]], 42, 1, 'fc', 0.3, 1.3)}
${chips([['slower replies', 224, 108]], 42, 1, 'fc', 3, 1)}
${chips([['later payments', 24, 116]], 82, 1, 'fc', 4.4, 1)}
${who(126, 'the complaints stop', 'silence is worse', 'c', 2)}
<g ${L(3, 'up')}>
  <rect x="24" y="180" width="352" height="96" rx="10" class="fp"/>
  ${light(200, 'customer A', 'd', 'fine')}${light(228, 'customer B', 'b', 'call this week')}${light(256, 'customer C', 'c', 'visit')}
  <text x="200" y="298" class="mid ts fm">the 20 most important · once a month</text>
</g>
<text x="200" y="338" class="mid ts tb fb" ${L(4, 'up')}>not to sell · to ask how things are going</text>`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what helps: four things</text>
${q(40, '1', 'design the first 30 days', 0, { d: 3 })}
<text x="200" y="110" class="mid ts fm" ${L(1, 'up')}>which result, by when? · check it · call if not</text>
${q(128, '2', 'remove effort', 2)}
<text x="200" y="198" class="mid ts fm" ${L(2, 'up', { d: 2.5 })}>the 3 most frequent reasons for a problem contact</text>
<text x="200" y="232" class="mid ts tb fb" ${L(3, 'up')}>solve them at the root · that beats every gift</text>
${chips([['one person', 30, 100], ['one conversation', 138, 136], ['no repeating', 282, 94]], 258, 4, 'fd', 0.5, 1.2)}`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what helps: presence, and a fair goodbye</text>
${q(40, '3', 'stay present, with a rhythm', 0, { d: 0.5 })}
${chips([['yearly service', 24, 116], ['check-in', 148, 86], ['a useful tip', 242, 110]], 92, 0, '', 2.5, 1.6)}
<text x="200" y="150" class="mid ts fm" ${L(1, 'up')}>worth something to the customer · not about you</text>
<text x="200" y="178" class="mid ts fd" ${L(2, 'up')}>card expiring? warn · payment failed? retry</text>
${q(196, '4', 'make leaving easy · ask for the main reason', 3)}
<text x="200" y="266" class="mid ts fm" ${L(3, 'up', { d: 5 })}>Germany: cancel button required since 2022</text>
<g ${L(4, 'up')}>
  <text x="200" y="304" class="mid ts fc">a hidden exit: one more month, then gone for good</text>
  <text x="200" y="330" class="mid ts tb fb">their answers: your best market research</text>
</g>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two cautions</text>
${who(42, 'satisfaction surveys', 'the satisfied leave too', 'c', 0, { d: 2 })}
<text x="200" y="108" class="mid ts tb" ${L(1, 'up')}>watch behaviour: use, orders, payments</text>
<g ${L(2, 'up')}>
  <rect x="24" y="130" width="118" height="30" rx="6" class="fb"/><text x="83" y="150" class="mid ts tb fk">one customer</text>
  <rect x="146" y="130" width="230" height="30" rx="6" class="fm" style="opacity:.5"/><text x="261" y="150" class="mid ts">all the others</text>
  <text x="200" y="184" class="mid ts tb fa">a third of revenue from one: cluster risk</text>
</g>
<text x="200" y="216" class="mid ts fm" ${L(3, 'up')}>keeping: survival · winning others: protection</text>
<g ${L(4, 'up')}>
  ${card(24, 240, 76, 'b', 'b', 'retention', 'makes you stable')}${card(206, 240, 76, 'a', 'a', 'new customers', 'make you independent')}
</g>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'ceiling = new customers ÷ churn', 0)}
${box(84, 'shelf goods: reach · contracts: the leak', 1)}
${box(134, 'start · effort · nobody decided · poor fit', 2)}
${box(184, 'first month · less effort · rhythm · fair exit', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Inventions that shape the future</text>
  <text x="200" y="306" class="mid tm tb">robotaxis</text>
</g>`;

export default {
  id: '2026-12-21-business-07',
  date: '2026-12-21',
  area: 'business',
  series: 'Growing a company',
  episode: 7,
  title: 'Keeping customers: when retention beats new sales, and when it does not',
  hook: 'Two companies win ten customers a month. After three years, one has 120 and the other 260. The maths of the leaky bucket, two famous numbers that are half wrong, the four reasons why customers really leave, and what keeps them.',
  level: 2,
  poster: 1,
  voice: 'female',
  scenes: [
    {
      title: 'Two companies',
      svg: s1,
      lines: [
        'Two small companies sell the same kind of service. Each of them wins ten new customers every month, year after year.',
        'After three years, the first one has about a hundred and twenty customers. The second one has about two hundred and sixty.',
        { text: 'The sales work was the same. The difference is how many customers leave. Losing customers has a name: churn.', de: [['churn', 'Abwanderung (Kundenverlust)']] },
        'The first company loses eight percent of its customers every month. The second loses only two percent.',
        'Today: the simple maths of leaving, two famous numbers that are half wrong, why customers really go, and what keeps them.',
      ],
    },
    {
      title: 'The leaky bucket',
      svg: s2,
      lines: [
        'Think of a bucket with a hole. Water runs in from the tap at the top, and leaks out at the bottom.',
        'The more water is in the bucket, the more runs out. At some level, as much leaks out as flows in. Then the level stops rising.',
        { text: 'For a company, this level is easy to work out: new customers per month, divided by the churn rate.', de: [['churn rate', 'Abwanderungsrate']] },
        'Ten new customers and eight percent churn give a ceiling of a hundred and twenty-five. With two percent, the ceiling is five hundred.',
        'So every company with steady sales has a ceiling. Selling harder opens the tap. Keeping customers raises the ceiling itself.',
      ],
    },
    {
      title: 'Small numbers that are not small',
      svg: s3,
      lines: [
        'Monthly numbers hide how big the leak is. Five percent a month sounds harmless.',
        'But it adds up. After twelve months, forty-six percent of the customers you had in January are gone.',
        'With three percent a month, it is still thirty-one percent in a year. With one percent, eleven.',
        'So a company with five percent monthly churn has to replace almost half of its customers every year, just to stand still.',
        'This is why two firms with equally good sales can feel so different. One is building. The other is running up a down escalator.',
      ],
    },
    {
      title: 'What a customer is worth',
      svg: s4,
      lines: [
        'The leak also decides what a customer is worth. On average, a customer stays for one divided by the churn rate.',
        'With eight percent a month, that is about twelve months. With two percent, it is fifty months.',
        { text: 'The same customer, paying the same price, brings four times as much money. This total is called the customer lifetime value.', de: [['customer lifetime value', 'Kundenwert über die Laufzeit']] },
        'And this changes what you can afford. A company whose customers stay four times as long can spend far more to win each one.',
        'It can pay for better sales people, more advertising, a longer trial. Good retention makes the selling easier too.',
      ],
    },
    {
      title: 'A famous number',
      svg: s5,
      lines: [
        'Now a famous number. You find it in almost every text on this topic: five percent more retention raises profit by twenty-five to ninety-five percent.',
        'It comes from an article in the Harvard Business Review from nineteen ninety. Two things about it are rarely mentioned.',
        { text: 'First, the five percent are percentage points. The example is churn falling from ten percent to five. That is not a small step. It cuts the leak in half.', de: [['percentage point', 'Prozentpunkt']] },
        'Second, it was a calculation with examples from a few industries, not a measurement of what happens when firms try.',
        'The same goes for the claim that a new customer costs five to twenty-five times more than keeping one. The direction is right. The exact figures are folklore.',
      ],
    },
    {
      title: 'The counter-argument',
      svg: s6,
      lines: [
        'There is also a serious counter-argument. It comes from a marketing institute in Australia that has studied buying data for decades.',
        'Its finding: in most markets, competing brands hardly differ in loyalty. Big brands simply have many more buyers, and those are only slightly more loyal.',
        { text: 'Nobody in their data became big through loyalty alone. Brands grew by winning more buyers. The technical term is market penetration.', de: [['market penetration', 'Marktdurchdringung']] },
        'Their conclusion is blunt: stop dreaming of loyalty programmes, and reach more people.',
        'So who is right, the bucket or the Australians?',
      ],
    },
    {
      title: 'Both, in different businesses',
      svg: s7,
      quiz: {
        q: 'A company wins 10 new customers every month and loses 5 % of its customers every month. Where does its growth stop?',
        options: [
          { text: 'At about 200 customers', correct: true, why: 'The ceiling is new customers divided by the churn rate: 10 divided by 0.05 is 200. At 200 customers, 5 % are 10, so exactly as many leave as arrive.' },
          { text: 'At about 50 customers', why: 'At 50 customers, 5 % are only 2.5 who leave each month, while 10 arrive. The number keeps rising until 10 leave each month, and that is at 200.' },
          { text: 'At about 500 customers', why: '500 would be right for a churn of 2 %. With 5 %, 25 customers would leave each month at that level, far more than the 10 who arrive.' },
          { text: 'It never stops, it only slows', why: 'It does stop. The more customers there are, the more leave each month. Once 10 leave for every 10 who arrive, the number stays where it is.' },
        ],
        explain: 'Imagine a bathtub with the plug pulled out a little. The tap runs at a steady rate: ten litres a minute. The drain does not run at a steady rate. It takes five percent of whatever is in the tub. When the tub is nearly empty, five percent is almost nothing, so the water rises fast. With fifty litres in the tub, the drain takes two and a half litres a minute. Still less than the ten that flow in, so the level keeps rising. With two hundred litres in the tub, five percent is exactly ten litres. Now as much flows out as flows in, and the level stays where it is. It cannot reach five hundred, because there the drain would take twenty-five litres a minute. That is the whole rule: the ceiling is the inflow divided by the leak. Ten divided by five percent is two hundred.',
      },
      lines: [
        'Both are right, in different kinds of business. The Australian data comes mostly from goods on a shelf: coffee, shampoo, cars.',
        'There, people buy from several brands anyway, and no company can change that much. Reach matters most.',
        'It is different where customers sign up, or come back to one supplier: software, an agency, a tax adviser, a tradesman, a gym.',
        'Here, churn differs widely between competitors, and it depends on what the company does.',
        'The fair summary: acquisition fills the bucket, retention sets its size. If your leak is large, fix it first, because then every new customer counts for more.',
      ],
    },
    {
      title: 'Leak one: the start',
      svg: s8,
      lines: [
        'So why do customers leave? The first leak is at the very beginning.',
        { text: 'Sort your customers by the month in which they started. Such a group is called a cohort. Then follow each group over time.', de: [['cohort', 'Kohorte (Startjahrgang)']] },
        'Almost always, the curve drops steeply in the first weeks, and then becomes flat. Whoever survives the start tends to stay.',
        'The early leavers did not judge your product. Most of them never really used it. They bought, got busy, and nothing happened.',
        { text: 'So the most valuable days are the first thirty. The task is one visible result, as early as possible. This phase is called onboarding.', de: [['onboarding', 'Einführung neuer Kunden']] },
      ],
    },
    {
      title: 'Leak two: effort',
      svg: s9,
      lines: [
        'The second leak is effort. A large study asked ninety-seven thousand customers about their contacts with service departments.',
        'The surprise: delighting customers, with gifts or extras, hardly made them more loyal. What counted was how easy things were.',
        { text: 'Of those who said it took little effort, only nine percent became disloyal. The researchers call this measure customer effort.', de: [['customer effort', 'Kundenaufwand']] },
        'Effort means: calling twice for the same thing. Explaining the problem again to a new person. Being passed from one department to the next.',
        'So the question after a contact is not: were you happy? It is: how easy was it to get this solved?',
      ],
    },
    {
      title: 'Leak three: nobody decided',
      svg: s10,
      lines: [
        'The third leak is strange. Many customers who leave never decided to leave.',
        { text: 'With subscriptions, a card expires or a payment fails, and the contract quietly ends. This is involuntary churn.', de: [['involuntary churn', 'unfreiwillige Abwanderung']] },
        'Payment companies estimate that it makes up between a fifth and a half of all lost subscriptions. They sell the cure, so read the number with care.',
        'Project businesses have their own version. The customer is satisfied, the job is done, and then nobody calls anybody for two years.',
        'When the next need comes up, they have forgotten your name and search online. You did nothing wrong. You were simply not there.',
      ],
    },
    {
      title: 'Leak four: people and fit',
      svg: s11,
      lines: [
        'The fourth leak is about people. In business with companies, the relationship often hangs on one single person.',
        'When this person changes jobs, the successor brings their own suppliers. So know at least two people at every important customer.',
        'And then there are customers who never fitted. They came because of a discount, or because you promised a little too much.',
        'They need the most support, complain the most, and leave anyway. Losing them is not a failure. Winning them was.',
        'This is where retention starts: not in the service department, but in choosing whom you sell to.',
      ],
    },
    {
      title: 'Measuring it',
      svg: s12,
      quiz: {
        q: 'According to the large study of service contacts, what builds customer loyalty most reliably?',
        options: [
          { text: 'Making things easy for the customer', correct: true, why: 'Low effort was the strongest lever: of the customers who found it easy to get their problem solved, only 9 % became disloyal.' },
          { text: 'Surprising customers with gifts and extras', why: 'That was the surprise of the study: delighting customers with extras hardly raised their loyalty, although it costs a lot.' },
          { text: 'Offering a discount after every complaint', why: 'A discount does not remove the effort the customer had. And customers who come or stay for discounts tend to be the first to leave.' },
          { text: 'Calling often to ask whether they are happy', why: 'Frequent calls without a use for the customer are effort too. The study points the other way: less work for the customer, not more contact.' },
        ],
        explain: 'Think of two visits to a public office. At the first office, you get a friendly smile and even a free pen. But you have to queue twice, fill in the same form again, and come back the next day because one paper is missing. At the second office, nobody smiles much and there is no pen. But you are done in ten minutes, in one go. Which office would you choose next time? Nearly everybody picks the second. That is what the study with ninety-seven thousand customers found. Gifts, extras and friendly surprises are nice, but they hardly change whether people stay. A discount after a complaint does not give back the lost time. Calls that only ask about happiness cost the customer time as well. What keeps people is the feeling: with this company, things simply work, and I do not have to fight for it.',
      },
      lines: [
        'How do you measure all this? One average churn number for the whole company hides almost everything.',
        'Better is the cohort table: one row per starting month, and for each row how many are still there after one, three and twelve months.',
        'Then you can see whether the start is getting better, and whether your changes work.',
        { text: 'The second measure looks at money. Take all the customers you had a year ago, and compare what they pay today with what they paid then. This is net revenue retention.', de: [['net revenue retention', 'Netto-Umsatzbindung']] },
        'Above a hundred percent means: those who stayed and bought more outweigh those who left. The company would grow without a single new customer.',
      ],
    },
    {
      title: 'Early warning signs',
      svg: s13,
      lines: [
        'Customers rarely leave suddenly. They leave slowly, and the signs can be seen months before.',
        'They use the product less. They order smaller amounts. They answer more slowly. They pay later.',
        'And one sign is easy to misread: the complaints stop. A customer who complains still wants it to work. Silence is worse.',
        'For a small company, a simple list is enough. The twenty most important customers, checked once a month, each one green, yellow or red.',
        'Yellow means: somebody calls this week. Not to sell. To ask how things are going.',
      ],
    },
    {
      title: 'What helps: start and effort',
      svg: s14,
      lines: [
        'What helps, then? Four things, in the order of the leaks. First: design the first thirty days.',
        'Decide which one result a new customer should see, and by when. Then check for each customer whether it happened, and call if it did not.',
        'Second: remove effort. Write down the three most frequent reasons why customers contact you with a problem.',
        'Then solve these three at the root, so that nobody has to ask any more. That beats every gift.',
        'And make the contacts that remain easy: one person, one conversation, no repeating.',
      ],
    },
    {
      title: 'What helps: presence and goodbye',
      svg: s15,
      lines: [
        'Third: stay present, with a rhythm. The yearly service reminder. A check-in every three months. A useful tip twice a year.',
        'It has to be worth something to the customer. A newsletter about yourself does not count.',
        'And for subscriptions: warn before a card expires, and retry failed payments. It is dull work, and often the cheapest retention there is.',
        { text: 'Fourth: make leaving easy, and ask one question: what was the main reason? In Germany, a cancel button for online contracts has been the law since twenty twenty-two.', de: [['cancel button', 'Kündigungsbutton']] },
        'Hiding the exit keeps a customer for one more month and loses them for good. And their answers are the best market research you will ever get.',
      ],
    },
    {
      title: 'Two cautions',
      svg: s16,
      quiz: {
        q: 'A company reports a net revenue retention of 110 %. What does that mean?',
        options: [
          { text: 'Last year’s customers now pay 10 % more in total', correct: true, why: 'The measure compares the revenue from the same group of customers then and now. 110 % means that upgrades and extra orders outweigh what was lost through leavers.' },
          { text: 'No customer left, and 10 % more of them joined', why: 'New customers do not count in this measure at all, and customers may well have left. It only looks at the revenue from those who were there a year ago.' },
          { text: 'The company won 10 % more new customers than before', why: 'New customers are left out on purpose. The measure asks only what happened to the revenue from the existing customers.' },
          { text: 'All prices were raised by 110 % during the year', why: 'A price rise can be one reason for more revenue, but the measure says nothing about prices directly, and 110 % is a ratio, not an increase.' },
        ],
        explain: 'Picture a landlord with ten flats, all let a year ago, bringing in ten thousand euros a month in total. Now look only at those same ten tenants today, and ignore every newcomer. Two tenants have moved out, so their rent is missing. But several of the others have rented a garage or a bigger flat from the same landlord. If the eight who stayed now pay eleven thousand euros together, the result is one hundred and ten percent. That is net revenue retention: the money from last year’s customers today, divided by the money from the same customers a year ago. It does not say that nobody left. It does not count new tenants. And it does not say that prices went up by a certain amount. It says: the old customers alone bring in ten percent more than before. A company in this position grows even in a year in which it wins nobody new.',
      },
      lines: [
        'Two cautions at the end. First: do not rely on satisfaction surveys alone. Satisfied customers leave too.',
        'What people say and what they do are different things. Watch behaviour: use, orders, payments.',
        { text: 'Second: look at how your revenue is spread. If one customer brings a third of it, you have a cluster risk.', de: [['cluster risk', 'Klumpenrisiko']] },
        'Then keeping this one customer is a question of survival, and winning others is the only real protection.',
        'So the Australians keep a point. Retention makes a company stable. But only new customers make it independent.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. With steady sales, the number of customers stops at new customers divided by churn.',
        'The famous figures are exaggerated, and for goods on a shelf, reach matters more. For contracts and services, the leak decides.',
        'Customers leave at the start, because of effort, without deciding, or because they never fitted.',
        'What helps: a planned first month, less effort, a steady rhythm, and an honest exit.',
        'Tomorrow: robotaxis. Where self-driving cars really stand.',
      ],
    },
  ],
  takeaways: [
    'With steady sales, the customer count stops at new customers per month ÷ monthly churn rate: 10 ÷ 8 % = 125, 10 ÷ 2 % = 500.',
    'Monthly churn adds up: 5 % a month means 46 % of customers gone after a year. Average stay = 1 ÷ churn rate.',
    'The famous “5 % more retention = 25–95 % more profit” means halving churn from 10 % to 5 %, and it was a calculation, not a measurement.',
    'For goods on a shelf, reach matters more than loyalty. For contracts and services, churn differs widely between firms and can be changed.',
    'Four leaks: a start without a result, too much effort, payments that fail or contact that fades, and customers who never fitted.',
    'What helps: a designed first 30 days, removing the top reasons for problem contacts, a useful rhythm of contact, and an easy exit with one question.',
  ],
  sources: [
    'Reichheld & Sasser, “Zero Defections” (Harvard Business Review, 1990) and the critique by Byron Sharp, Ehrenberg-Bass Institute, “Loyalty myths”: the 5 points are a halving of defection from 10 % to 5 % (checked today via search summaries)',
    'Sharp, “How Brands Grow” (2010) and the double jeopardy law; Ehrenberg-Bass work on B2B buying (search summaries, mostly from the institute itself)',
    'Dixon, Freeman & Toman, “Stop Trying to Delight Your Customers” (Harvard Business Review, 2010): 97,000 customers, 9 % of low-effort customers disloyal (search summaries of secondary reports)',
    'Involuntary churn at 20–50 % of subscription churn: estimates by payment and billing firms (Paddle, Solidgate, PYMNTS); vendor figures without published method (search summary)',
    'The claim that a new customer costs 5–25 times more: found only in secondary sources, no primary study',
    'From memory, not re-checked today: the German cancel button rule (§ 312k BGB, in force since July 2022) and the usual shape of cohort curves',
    'Companies A and B, the cohort table and the brand sketch are invented illustrations. The churn arithmetic is my own calculation.',
  ],
};
