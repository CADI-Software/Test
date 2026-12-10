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

// chart of the bank balance: x = end of month, y = thousand euros
const py = (v) => 190 - v * 1.3;
const axes = (l, note = true) => `
<g ${L(l, 'up')}>
  <rect x="60" y="190" width="280" height="76" class="fc" style="opacity:.10"/>
  <path d="M60 190 H340" class="fn sm s1"/><path d="M60 100 V266" class="fn sm s1"/>
  ${['start', '1', '2', '3', '4'].map((t, i) => `<text x="${60 + i * 70}" y="286" class="mid ts fm">${t}</text>`).join('')}
  <text x="50" y="194" class="end ts fm">0</text>
  ${note ? '<text x="200" y="306" class="mid ts fm">end of month</text>' : ''}
</g>`;

// ---------- 1: The best order of her life ----------
const s1 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>Lena's furniture workshop</text>
${chips([['six people', 40, 150], ['40,000 € in the bank', 206, 154]], 50, 0, '', 2.5)}
<g ${L(1, 'up')}>
  <rect x="24" y="100" width="352" height="84" rx="14" class="fp sd"/>
  <text x="200" y="128" class="mid ts fm">the biggest order of her life</text>
  <text x="200" y="166" class="mid tx tb fd">100,000 €</text>
</g>
<text x="200" y="210" class="mid ts" ${L(1, 'up', { d: 5 })}>profit after all costs: 20,000 €</text>
<text x="200" y="250" class="mid tm tb fc" ${L(2, 'up')}>two months later: no money for wages</text>
<text x="200" y="278" class="mid ts fm" ${L(3, 'up')}>and nothing went wrong</text>
${box(298, 'today: why profit is not money', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 2: Profit and cash ----------
const s2 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>two words that sound like the same thing</text>
<g ${L(1, 'up')}>${card(24, 54, 92, 'b', 'b', 'profit', 'counted on paper,', 'at the invoice')}</g>
<g ${L(2, 'up')}>${card(206, 54, 92, 'd', 'd', 'cash', 'counted in the bank,', 'when money moves')}</g>
<g ${L(3, 'up')}>
  ${arrow(120, 176, 280, 176, 'm', { size: 7 })}
  <text x="200" y="166" class="mid ts fm">weeks or months</text>
  <text x="200" y="206" class="mid ts">wages and rent do not accept paper profit</text>
</g>
${box(236, 'profit is an opinion, cash is a fact', 4, {}, 'tm tb fb', 'sb')}`;

// ---------- 3: Follow the money ----------
const cx = [24, 114, 204, 294];
const ev = (i, y, t, c, l, o = {}) => `<g ${L(l, 'pop', o)}><rect x="${cx[i] + 4}" y="${y}" width="74" height="30" rx="8" class="fk s${c}"/><text x="${cx[i] + 41}" y="${y + 20}" class="mid ts f${c}">${t}</text></g>`;
const s3 = `
<g ${L(0, 'up')}>
  ${cx.map((x, i) => `<text x="${x + 41}" y="48" class="mid ts fm">month ${i + 1}</text><rect x="${x}" y="58" width="82" height="170" rx="12" class="fp"/>`).join('')}
  <text x="200" y="330" class="mid ts fm">in thousand euros · an invented example</text>
</g>
${ev(0, 70, 'wood −50', 'c', 1)}
${ev(0, 110, 'wages −15', 'c', 2)}
${ev(1, 110, 'wages −15', 'c', 2, { d: 2.5 })}
${ev(1, 150, 'delivery', 'b', 3)}
${ev(1, 188, 'invoice', 'b', 3, { d: 2 })}
<text x="200" y="258" class="mid ts fb tb" ${L(3, 'up', { d: 4 })}>on paper: 20 profit, made in month 2</text>
<text x="245" y="146" class="mid ts fm" ${L(3, 'up', { d: 8 })}>waiting</text>
${ev(3, 110, '+100', 'd', 4)}
<text x="200" y="286" class="mid ts fd tb" ${L(4, 'up', { d: 1.5 })}>the money: at the end of month 4</text>`;

// ---------- 4: The cash valley ----------
const s4 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>Lena's bank account, in thousand euros</text>
${axes(0)}
<g ${L(0, 'pop', { d: 3 })}><circle cx="60" cy="${py(40)}" r="5" class="fd"/><text x="72" y="${py(40) - 8}" class="ts tb fd">40</text></g>
<g ${L(1, 'up')}><path d="M60 ${py(40)} L130 ${py(-25)}" class="fn sc s3"/><circle cx="130" cy="${py(-25)}" r="5" class="fc"/><text x="142" y="${py(-25) - 6}" class="ts tb fc">−25</text></g>
<g ${L(2, 'up')}><path d="M130 ${py(-25)} L200 ${py(-40)} H270" class="fn sc s3"/><circle cx="200" cy="${py(-40)}" r="5" class="fc"/><circle cx="270" cy="${py(-40)}" r="5" class="fc"/><text x="200" y="${py(-40) + 20}" class="mid ts tb fc">−40</text></g>
<g ${L(3, 'up')}><path d="M270 ${py(-40)} L340 ${py(60)}" class="fn sd s3"/><circle cx="340" cy="${py(60)}" r="5" class="fd"/><text x="336" y="${py(60) - 12}" class="end ts tb fd">+60</text></g>
<text x="224" y="${py(-40) - 12}" class="mid ts tb fc" ${L(4, 'up')}>the valley</text>
<text x="200" y="336" class="mid ts tb fb" ${L(4, 'up', { d: 3 })}>a company dies at the lowest point</text>`;

// ---------- 5: What really ends a company ----------
const s5 = `
<text x="200" y="36" class="mid ts fm" ${L(0, 'up')}>what really ends a company</text>
<g ${L(0, 'up', { d: 2 })}>${card(24, 52, 74, 'd', 'd', 'losses', 'can go on for years')}</g>
<g ${L(1, 'up')}>${card(206, 52, 74, 'c', 'c', 'no cash', 'ends it within weeks')}</g>
${box(146, 'insolvent: cannot pay the bills that are due', 2)}
<g ${L(3, 'up')}>
  <rect x="24" y="204" width="352" height="66" rx="14" class="fp sb"/>
  <text x="200" y="230" class="mid ts fm">Germany, limited company</text>
  <text x="200" y="254" class="mid ts tb fb">file within three weeks at the latest</text>
</g>
<text x="200" y="312" class="mid ts" ${L(4, 'up')}>not: are we profitable?</text>
<text x="200" y="338" class="mid ts tb fb" ${L(4, 'up', { d: 3 })}>but: can we pay what is due this month?</text>`;

// ---------- 6: Growth eats cash ----------
const bar = (y, lab, v, l, o = {}) => `<g ${L(l, 'up', o)}><text x="24" y="${y + 16}" class="ts">${lab}</text><rect x="110" y="${y}" width="${v * 0.9}" height="22" rx="5" class="fb" style="opacity:.8"/><text x="${118 + v * 0.9}" y="${y + 16}" class="ts tb fb">${v}</text></g>`;
const s6 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>cash needed before any money comes back</text>
${bar(80, '1 order', 80, 1)}
${bar(118, '2 orders', 160, 2)}
${bar(156, '3 orders', 240, 2, { d: 4 })}
<g ${L(1, 'up', { d: 3 })}><path d="M146 66 V190" class="fn sd dash"/><text x="146" y="58" class="mid ts fd">she has 40</text></g>
${box(214, 'overtrading: growing faster than the cash allows', 3)}
<text x="200" y="292" class="mid ts tb fc" ${L(3, 'up', { d: 5 })}>full order books, empty account</text>
<text x="200" y="326" class="mid ts tb fb" ${L(4, 'up')}>sometimes more sales are the disease</text>`;

// ---------- 7: Three clocks ----------
const s7 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>three clocks decide how deep the valley is</text>
${row(44, '1', 'stock days', 'from buying materials to delivery', 1, {}, 'b')}
${row(112, '2', 'customer days', 'from your invoice to the money', 2, {}, 'c')}
${row(180, '3', 'supplier days', 'how long you may wait to pay', 3, {}, 'd')}
${box(258, 'stock + customer − supplier = your cash cycle', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 8: An example ----------
const d = 2.4;
const s8 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>a wholesaler of bicycle parts</text>
<g ${L(0, 'up', { d: 2 })}><text x="24" y="76" class="ts">in stock</text><rect x="110" y="58" width="${30 * d}" height="28" rx="6" class="fb"/><text x="${110 + 15 * d}" y="77" class="mid ts tb fk">30</text></g>
<g ${L(1, 'up')}><text x="24" y="114" class="ts">customers</text><rect x="${110 + 30 * d}" y="96" width="${60 * d}" height="28" rx="6" class="fc"/><text x="${110 + 60 * d}" y="115" class="mid ts tb fk">60 days</text></g>
<g ${L(2, 'up')}><text x="24" y="152" class="ts">supplier</text><rect x="110" y="134" width="${30 * d}" height="28" rx="6" class="fd"/><text x="${110 + 15 * d}" y="153" class="mid ts tb fk">30</text></g>
<g ${L(3, 'up')}>
  <path d="M${110 + 30 * d} 54 V206" class="fn sm dash"/>
  <text x="24" y="196" class="ts fb">you finance</text><rect x="${110 + 30 * d}" y="178" width="${60 * d}" height="28" rx="6" class="fn sb s3"/><text x="${110 + 60 * d}" y="197" class="mid ts tb fb">60 days</text>
  <text x="200" y="240" class="mid tm tb">90 − 30 = 60</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="280" class="mid ts">5,000 € of goods a day × 60 days</text>
  <text x="200" y="308" class="mid tm tb fc">= 300,000 € tied up</text>
</g>`;

// ---------- 9: The other way round ----------
const s9 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the other way round: a supermarket</text>
<g ${L(0, 'up', { d: 2 })}>
  <path d="M60 100 H340" class="fn sm s3"/><circle cx="60" cy="100" r="8" class="fd"/>
  <text x="40" y="128" class="ts fd">day 0: you pay</text>
</g>
<g ${L(1, 'up')}>
  <circle cx="340" cy="100" r="8" class="fc"/>
  <text x="360" y="128" class="end ts fc">day 30+: the dairy is paid</text>
  <text x="200" y="84" class="mid ts tb fb">the money waits in the till</text>
</g>
${chips([['supermarkets', 40, 150], ['online shops', 206, 154]], 156, 2, 'fd')}
${chips([['subscriptions paid a year ahead', 70, 260]], 198, 2, 'fd', 3.5)}
${box(254, 'growth brings cash in, instead of eating it', 3, {}, 'ts tb fd', 'sd')}`;

// ---------- 10: What the data says ----------
const s10 = `
<g ${L(0, 'up')}>
  <text x="90" y="70" class="mid tx tb fm">82 %</text><path d="M48 60 H132" class="fn sc s3"/>
  <text x="156" y="54" class="ts">quoted everywhere,</text><text x="156" y="76" class="ts fc">no study to be found</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="118" class="mid ts fm">survey 2026: 8,385 firms, 20 countries</text>
  <text x="200" y="160" class="mid tx tb fb">12 %</text>
  <text x="200" y="184" class="mid ts">of all revenue arrives late</text>
</g>
<text x="200" y="220" class="mid ts" ${L(2, 'up')}>paid 20 days later than agreed (2023: 16)</text>
<g ${L(3, 'up')}>
  ${[['big customer', 24], ['you', 148], ['your supplier', 272]].map(([t, x]) => `<rect x="${x}" y="240" width="104" height="34" rx="10" class="fp"/><text x="${x + 52}" y="262" class="mid ts">${t}</text>`).join('')}
  ${arrow(130, 257, 146, 257, 'c', { size: 6 })}${arrow(254, 257, 270, 257, 'c', { size: 6 })}
  <text x="200" y="300" class="mid ts fc">6 in 10 pass the delay on to their suppliers</text>
</g>
<text x="200" y="338" class="mid ts tb fb" ${L(4, 'up')}>plan with the day the money really comes</text>`;

// ---------- 11: Lever 1 ----------
const s11 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>lever 1: get paid sooner</text>
${row(44, '1', 'ask for a deposit', 'a third or a half, before you start', 1, {}, 'd')}
${row(112, '2', 'invoice on delivery day', 'not at the end of the month', 2, {}, 'd')}
${row(180, '3', 'bill in stages', 'one invoice per finished step', 3, {}, 'd')}
${row(248, '4', 'remind at once', 'on the first day, friendly and firm', 4, {}, 'd')}`;

// ---------- 12: Levers 2 and 3 ----------
const s12 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>lever 2: pay later · lever 3: hold less</text>
${row(44, '2', 'pay later, by agreement', 'ask for 30 days before you order', 0, { d: 2 }, 'a')}
${box(114, 'never by simply not paying', 1, {}, 'ts tb fc', 'sc')}
${row(170, '3', 'hold less stock', 'buy when the order is signed', 2, {}, 'e')}
<g ${L(3, 'up')}>
  ${Array.from({ length: 7 }, (_, i) => `<rect x="${66 + i * 40}" y="246" width="30" height="22" rx="4" class="fn sm"/>`).join('')}
  <text x="200" y="292" class="mid ts">every pallet in the warehouse is money that sleeps</text>
</g>`;

// ---------- 13: Lever 4 ----------
const s13 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>lever 4: build a bridge</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <path d="M30 80 H120 C150 80 150 160 200 160 S250 80 280 80 H370" class="fn sm s3"/>
  <text x="200" y="130" class="mid ts fc">the valley</text>
</g>
<g ${L(1, 'up')}><path d="M112 80 H288" class="fn sb s3"/><path d="M130 80 V92 M270 80 V92" class="fn sb s3"/></g>
<g ${L(1, 'up', { d: 2 })}>${card(24, 184, 74, 'b', 'b', 'credit line', 'interest while in use')}</g>
<g ${L(2, 'up')}>${card(206, 184, 74, 'a', 'a', 'factoring', 'sell the invoice')}</g>
<text x="200" y="292" class="mid ts tb fc" ${L(3, 'up')}>a bridge, not a home</text>
${box(308, 'arrange it while the sun shines', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 14: The cash forecast ----------
const rows14 = [[1, 20, 38, 22], [2, 10, 24, 8], [3, 30, 20, 18], [4, 5, 15, 8], [5, 12, 14, 6]];
const s14 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>the tool: a cash forecast for 13 weeks</text>
<g ${L(0, 'up', { d: 2 })}>
  <text x="60" y="60" class="mid ts fm">week</text><text x="150" y="60" class="mid ts fm">in</text><text x="230" y="60" class="mid ts fm">out</text><text x="320" y="60" class="mid ts fm">balance</text>
  <path d="M24 70 H376" class="fn sm s1"/>
  <text x="200" y="330" class="mid ts fm">in thousand euros · invented · start: 40</text>
</g>
<g ${L(1, 'up')}>${rows14.map(([w, i, o], k) => `<text x="60" y="${94 + k * 26}" class="mid ts">${w}</text><text x="150" y="${94 + k * 26}" class="mid ts fd">${i}</text><text x="230" y="${94 + k * 26}" class="mid ts fc">${o}</text>`).join('')}</g>
<g ${L(2, 'up')}>${rows14.map(([, , , b], k) => `<text x="320" y="${94 + k * 26}" class="mid ts tb">${b}</text>`).join('')}</g>
<g ${L(3, 'up')}>
  <rect x="24" y="206" width="352" height="28" rx="8" class="fp sc"/>
  <text x="60" y="225" class="mid ts">6</text><text x="150" y="225" class="mid ts fd">4</text><text x="230" y="225" class="mid ts fc">30</text><text x="320" y="225" class="mid ts tb fc">−20</text>
  <text x="200" y="262" class="mid ts tb fb">seen six weeks early: time to act</text>
</g>
<text x="200" y="292" class="mid ts fm" ${L(4, 'up')}>seen on the day: no choices left</text>`;

// ---------- 15: Runway ----------
const s15 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>fixed costs: due every month, sales or not</text>
${chips([['wages', 24, 76], ['rent', 108, 64], ['insurance', 180, 96], ['loans', 284, 72]], 48, 0, '', 2.5)}
<text x="200" y="122" class="mid tm tb fb" ${L(1, 'up')}>cash ÷ fixed costs = runway</text>
<g ${L(2, 'up')}>
  <text x="200" y="158" class="mid ts">Lena: 40,000 € ÷ 30,000 € a month</text>
  ${Array.from({ length: 6 }, (_, i) => `<rect x="${29 + i * 58}" y="174" width="50" height="26" rx="6" class="fn sm"/>`).join('')}
  <rect x="29" y="174" width="50" height="26" rx="6" class="fc"/><rect x="87" y="174" width="17" height="26" rx="4" class="fc"/>
  <text x="200" y="226" class="mid ts tb fc">about six weeks</text>
</g>
<g ${L(3, 'up')}>
  <path d="M145 244 H369" class="fn sd s3"/>
  <text x="257" y="266" class="mid ts fd">often advised: 3 to 6 months</text>
</g>
<text x="200" y="312" class="mid ts tb fb" ${L(4, 'up')}>know the number, and watch its direction</text>`;

// ---------- 16: Warning signs ----------
const warn = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fc">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const s16 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>four warning signs</text>
${warn(42, '1', 'suppliers are paid later every month', 1)}
${warn(92, '2', 'the credit line is always at its limit', 1, { d: 4 })}
${warn(142, '3', 'tax money is used to pay wages', 2)}
${warn(192, '4', 'one customer is a third of all sales', 3)}
<text x="200" y="274" class="mid ts fm" ${L(4, 'up')}>invisible in the profit</text>
<text x="200" y="300" class="mid ts tb fb" ${L(4, 'up', { d: 2 })}>visible in the cash forecast</text>`;

// ---------- 17: The same order, done differently ----------
const s17 = `
<text x="200" y="30" class="mid ts fm" ${L(0, 'up')}>the same order, done differently</text>
${axes(0, false)}
<g ${L(0, 'up', { d: 2 })}><path d="M60 ${py(40)} L130 ${py(-25)} L200 ${py(-40)} H270 L340 ${py(60)}" class="fn sc dash"/><text x="235" y="${py(-40) + 20}" class="mid ts fc">−40</text></g>
${chips([['half up front', 40, 150], ['the rest after 30 days', 206, 154]], 44, 1, 'fd')}
<g ${L(2, 'up')}>
  <path d="M60 ${py(40)} L130 ${py(25)} L200 ${py(10)} L270 ${py(60)} H340" class="fn sd s3"/><circle cx="200" cy="${py(10)}" r="5" class="fd"/>
  <text x="200" y="312" class="mid ts tb fd">lowest point: +10 instead of −40</text>
</g>
<text x="200" y="336" class="mid ts" ${L(3, 'up')}>same order, same price, same profit</text>
<text x="200" y="360" class="mid ts tb fb" ${L(4, 'up')}>ask before the contract is signed</text>`;

// ---------- 18: The short version ----------
const s18 = `
${box(34, 'profit: at the invoice. Cash: when money arrives', 0)}
${box(84, 'growth makes the valley deeper', 1)}
${box(134, 'sooner in, later out, less stock, a bridge', 2)}
${box(184, 'one table: the 13-week cash forecast', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: innovation</text>
  <text x="200" y="306" class="mid tm tb">quantum computers: hype and reality</text>
</g>`;

export default {
  id: '2026-12-10-business-05',
  date: '2026-12-10',
  area: 'business',
  series: 'Growing a company',
  episode: 5,
  title: 'Cash flow: why profitable companies still go bankrupt',
  hook: 'The best order of her life nearly kills Lena\'s company, although nothing goes wrong. Why profit is not money, why growth makes it worse, and the one table that shows the danger weeks ahead.',
  level: 2,
  poster: 3,
  voice: 'male',
  scenes: [
    {
      title: 'The best order of her life',
      svg: s1,
      lines: [
        'Meet Lena. She runs a small workshop that builds office furniture. Six people, a good name, and forty thousand euros in the bank.',
        'One day she wins the biggest order of her life: a hundred thousand euros, for a new office building. After all costs, twenty thousand will be left as profit.',
        'Two months later, she cannot pay her staff. The bank account is deep in the red.',
        'Nothing went wrong. Nobody cheated her, and the customer is happy.',
        'Today: why profit is not money, and how to see this trap months before it closes.',
      ],
    },
    {
      title: 'Profit and cash',
      svg: s2,
      lines: [
        { text: 'The trap begins with two words that sound like the same thing: profit and cash.', de: [['profit', 'Gewinn'], ['cash flow', 'Geldfluss (Cashflow)']] },
        { text: 'Profit is counted on paper. The moment Lena delivers and writes the invoice, her books say: a hundred thousand earned.', de: [['invoice', 'Rechnung']] },
        'Cash is counted in the bank account. It only changes when money really moves in or out.',
        'Between these two moments, weeks or months can pass. And wages and rent do not accept paper profit.',
        'An old saying among accountants puts it like this: profit is an opinion, cash is a fact.',
      ],
    },
    {
      title: 'Follow the money',
      svg: s3,
      lines: [
        'Let us follow the money, month by month. The figures are invented, and kept simple.',
        'In month one, Lena buys wood and fittings for fifty thousand euros. The supplier wants the money at once.',
        'In month one and in month two, her team builds the furniture. That costs fifteen thousand in wages each month.',
        'At the end of month two, she delivers and writes the invoice. On paper, the profit is now made. But the customer has sixty days to pay, and uses every one of them.',
        'The hundred thousand arrive at the end of month four.',
      ],
    },
    {
      title: 'The cash valley',
      svg: s4,
      quiz: {
        q: 'On paper, Lena\'s order brings twenty thousand euros of profit. Why is her account at minus forty thousand after month two?',
        options: [
          { text: 'She has paid the costs, but the customer has not paid yet', correct: true, why: 'Wood and wages went out in months one and two. The hundred thousand only come in at the end of month four. In between, the account is far below zero.' },
          { text: 'The order was priced too low and makes a loss in the end', why: 'In the end, the order leaves twenty thousand euros of profit, and the account stands at plus sixty. The price is fine. The timing is the problem.' },
          { text: 'Her team worked too slowly, so the wages ran over budget', why: 'The wages were exactly as planned: fifteen thousand in each of two months. Everything went according to plan, and that is what makes this trap so nasty.' },
          { text: 'The customer was unhappy and has refused to pay the bill', why: 'The customer is happy and pays in full. He simply uses the sixty days that the contract allows him, which is his right.' },
        ],
        explain: 'Think of a long hike with a river in the middle. At the start, you have a full bottle. You know for certain that there is a hut with plenty of water at the end of the path, and even more than you started with. But the hut is four days away, and your bottle lasts for one. On the map, the trip looks fine: at the end you have more water than before. Your body does not live on the map. It needs water on day two and day three. Lena\'s order is this hike. The hut is the customer\'s payment at the end of month four. The bottle is her forty thousand euros. The wood and the wages are the thirst on the way. The order is good, and the profit is real. But it arrives after the point at which she runs dry.',
      },
      lines: [
        'Now watch the bank account. Lena starts with forty thousand euros.',
        'After month one, the wood and the first wages are paid. The account stands at minus twenty-five thousand.',
        { text: 'After month two, it is at minus forty thousand. And there it stays, through all of month three, while she waits.', de: [['liquidity', 'Liquidität (flüssige Mittel)']] },
        'Then the customer pays, and the account jumps to plus sixty thousand: her forty from the start, plus twenty of profit.',
        'But the paper never showed the valley in between. And a company does not die at the end of the road. It dies at the lowest point.',
      ],
    },
    {
      title: 'What really ends a company',
      svg: s5,
      lines: [
        'Here is something many founders learn too late. A company can live with losses for years, as long as someone keeps putting money in.',
        'But without cash, it ends within weeks.',
        { text: 'And the law steps in. A company that cannot pay the bills that are due is insolvent, however good its order book looks.', de: [['insolvent', 'zahlungsunfähig'], ['insolvency', 'Insolvenz']] },
        'In Germany, for example, the managers of a limited company must then file for insolvency within three weeks at the latest. Waiting longer can be a crime.',
        'So the question that decides survival is not: are we profitable? It is: can we pay what is due this month?',
      ],
    },
    {
      title: 'Growth eats cash',
      svg: s6,
      lines: [
        'Now comes the cruel part. The first order goes well, and two more customers call. Lena says yes to both.',
        'Each order needs eighty thousand euros up front, for materials and wages, before a single euro comes back.',
        'With one order, she was forty thousand short. Three orders at once need two hundred and forty thousand. Now she is two hundred thousand short: five times as much.',
        { text: 'This is called overtrading: growing faster than your cash allows. Companies in this trap have full order books right up to the day they fail.', de: [['overtrading', 'Wachstumsfalle (zu schnelles Wachstum)']] },
        'So more sales are not always the cure. Sometimes, more sales are the disease.',
      ],
    },
    {
      title: 'Three clocks',
      svg: s7,
      lines: [
        'How deep is the valley in your own company? Three clocks decide.',
        { text: 'Clock one: stock days. How long does money sit in materials and half-finished work before you can deliver?', de: [['stock', 'Lagerbestand']] },
        { text: 'Clock two: customer days. How long after the invoice does the money arrive?', de: [['receivables', 'Forderungen (offene Rechnungen)']] },
        { text: 'Clock three runs the other way: supplier days. How long may you wait before you pay your own bills?', de: [['payables', 'Verbindlichkeiten']] },
        'Add the first two, and take away the third. The result is the number of days you must finance yourself. It is called the cash cycle.',
      ],
    },
    {
      title: 'An example with numbers',
      svg: s8,
      quiz: {
        q: 'A coffee wholesaler: the goods sit in stock for twenty days. Customers pay after forty days. It pays its own supplier after thirty days. How long is its cash cycle?',
        options: [
          { text: 'Thirty days', correct: true, why: 'Twenty days in stock plus forty days of waiting for the customer make sixty. For thirty of them, the supplier waits. Sixty minus thirty leaves thirty days.' },
          { text: 'Sixty days', why: 'Sixty is stock days plus customer days. But the supplier also waits for thirty days, and during that time it is his money that is tied up, not yours. Take those away.' },
          { text: 'Ninety days', why: 'Here all three numbers were added. The supplier days work in your favour, so they are taken away, not added.' },
          { text: 'Ten days', why: 'Forty minus thirty is ten, but the twenty days in stock are missing. The goods are bought and lie in the warehouse before the customer even gets an invoice.' },
        ],
        explain: 'Picture a relay race with money as the baton. First leg: you buy the goods, and they lie in the warehouse. That takes twenty days. Second leg: you sell them, and wait for the customer to pay. That takes forty days. Together, sixty days pass between buying the goods and getting money for them. Now the good news. You did not have to pay for the goods on the day you bought them. Your supplier gave you thirty days. So for the first thirty of those sixty days, it was the supplier who carried the cost. Only for the remaining thirty days is it your own money that is out on the track. That is the cash cycle: stock days plus customer days, minus supplier days. Twenty plus forty, minus thirty, makes thirty.',
      },
      lines: [
        'An example. A wholesaler buys bicycle parts, and they sit in the warehouse for thirty days before they are sold.',
        'Its customers, the bike shops, pay sixty days after the invoice. So ninety days pass between buying and being paid.',
        'The wholesaler\'s own supplier grants thirty days. For that first month, the supplier carries the cost.',
        { text: 'Ninety minus thirty leaves sixty. For sixty days, every euro of goods is the wholesaler\'s own money, tied up and out of reach.', de: [['cash cycle', 'Geldumschlagsdauer'], ['tied-up capital', 'gebundenes Kapital']] },
        'If it buys goods for five thousand euros a day, that is three hundred thousand euros, tied up all the time.',
      ],
    },
    {
      title: 'The other way round',
      svg: s9,
      lines: [
        'Some companies turn the whole thing around. Think of a supermarket. You pay at the checkout today.',
        'The supermarket pays the dairy thirty or sixty days later. In between, it holds money that it will have to pass on.',
        'Its cash cycle is negative: the customers finance the business. Large online shops grew this way for years. So does every service that sells a yearly subscription, paid in advance.',
        'For such a company, growth brings cash in, instead of eating it up.',
      ],
    },
    {
      title: 'What the data says',
      svg: s10,
      lines: [
        'You may have read that eighty-two percent of small firms fail because of cash flow. The number is quoted everywhere, but the study behind it cannot be found.',
        { text: 'Here is something more solid. A survey of more than eight thousand European companies in 2026 found that about twelve percent of all revenue arrived late.', say: 'Here is something more solid. A survey of more than eight thousand European companies in twenty twenty-six found that about twelve percent of all revenue arrived late.' },
        'Between companies, the money came on average twenty days later than agreed. Three years earlier, it was sixteen.',
        'And six in ten said: because we are paid late, we pay our own suppliers late. The valley is handed down the chain, usually to the smallest.',
        'So plan with the day the money really comes, not with the date on the invoice.',
      ],
    },
    {
      title: 'Lever one: get paid sooner',
      svg: s11,
      lines: [
        'What can you do? There are four levers. Lever one is the strongest: get paid sooner.',
        { text: 'Ask for a deposit. A third or a half before you start is normal in many trades.', de: [['deposit', 'Anzahlung']] },
        'Write the invoice on the day you deliver, not at the end of the month. Every day you wait is a day you lend money for free.',
        'For long projects, bill in stages: one invoice for each finished step.',
        'And remind on the first day a payment is late. Friendly, firm, and every time.',
      ],
    },
    {
      title: 'Levers two and three',
      svg: s12,
      lines: [
        'Lever two: pay later yourself. Ask your suppliers for thirty days. Many agree, if you ask before you order and not after.',
        'But do it by agreement, never by simply not paying. A supplier who has to wait for his money delivers to others first. And you need him most when things are tight.',
        'Lever three: hold less stock. Buy materials when the order is signed, not in advance because the price was good.',
        'Every pallet in the warehouse is money that sleeps.',
      ],
    },
    {
      title: 'Lever four: build a bridge',
      svg: s13,
      lines: [
        'Lever four: build a bridge across the valley.',
        { text: 'The classic bridge is a credit line at the bank. You may go below zero up to a fixed limit, and you pay interest only while you do.', de: [['credit line', 'Kreditlinie (Kontokorrent)']] },
        { text: 'The second is factoring. A finance company pays you most of an invoice at once, and collects from your customer later. For that, it keeps a small share.', de: [['factoring', 'Factoring (Forderungsverkauf)']] },
        'Both cost money. They are a bridge, not a home for a company that loses money.',
        'And arrange them while things look good. A bank lends you an umbrella when the sun shines, and wants it back when it rains.',
      ],
    },
    {
      title: 'The cash forecast',
      svg: s14,
      quiz: {
        q: 'Which tool shows Lena earliest that she will run out of money six weeks from now?',
        options: [
          { text: 'A cash forecast, week by week', correct: true, why: 'It lists what will really come in and go out in each of the coming weeks. A negative balance in week six is visible today.' },
          { text: 'The profit and loss account for last year', why: 'It looks backwards, and it counts invoices, not payments. Lena\'s order appears there as a profit, even while her account is empty.' },
          { text: 'The list of signed orders for this year', why: 'A full order book is good news for profit. But each order first costs money, so a long list can even mean a deeper valley.' },
          { text: 'Today\'s balance in the bank account', why: 'It shows where she stands now, not where she is heading. On the day before the wood is paid, the balance still looks healthy.' },
        ],
        explain: 'Think of driving at night. The fuel gauge tells you how much is in the tank right now. That is the bank balance. The logbook tells you how far you drove last year. That is the profit and loss account. The list of places you still want to visit is the order book. None of them answers the question that matters on a dark road: will the fuel last until the next petrol station? For that, you need a simple calculation: how far is it, how much do I use, where can I fill up on the way? That is the cash forecast. It is the only one of the four that looks ahead and counts real money. And it warns you while there is still a station within reach.',
      },
      lines: [
        { text: 'How do you see the valley before you are in it? With the most useful table in any small company: a cash forecast for the next thirteen weeks.', de: [['cash forecast', 'Liquiditätsplan']] },
        'One row per week. What is in the account at the start? What will really come in? What must go out: wages, rent, suppliers, taxes?',
        'The last column is the balance at the end of each week. Update the table every Monday. It takes half an hour.',
        'If a row turns negative, you know it weeks ahead. That is enough time to call a customer, move a purchase, or talk to the bank.',
        'The same news on the day itself leaves you no choices at all.',
      ],
    },
    {
      title: 'How long could you survive?',
      svg: s15,
      lines: [
        { text: 'One more number tells you how safe you are. Add up what you must pay every month, even if nothing is sold: wages, rent, insurance, loans.', de: [['fixed costs', 'Fixkosten']] },
        { text: 'Then divide your cash by that sum. The result is your runway: how many months you survive with no income at all.', de: [['runway', 'Reichweite (Runway)']] },
        'Lena has forty thousand euros, and fixed costs of thirty thousand a month. Her runway is about six weeks. That is thin.',
        'Advisers often recommend three to six months. That is a rule of thumb, not a law.',
        'The point is to know your number, and to watch whether it is growing or shrinking.',
      ],
    },
    {
      title: 'Four warning signs',
      svg: s16,
      quiz: {
        q: 'A company has full order books and a rising profit. Still, it runs out of money. What is the most likely cause?',
        options: [
          { text: 'It grows faster than its cash allows', correct: true, why: 'Every new order must be paid for in advance. The more orders, the more money is out on the road, and the profit only arrives later.' },
          { text: 'Its prices are too low to cover the costs', why: 'Then the profit would not be rising. Prices that are too low show up as a loss on paper. Here, the paper looks good.' },
          { text: 'Its customers are unhappy and are leaving', why: 'Then the order books would be getting emptier. Here they are full. The demand is there, and that is part of the problem.' },
          { text: 'Its accountant has made a calculation error', why: 'No error is needed. Profit and cash are counted at different moments, so both numbers can be correct and still point in opposite directions.' },
        ],
        explain: 'Think of a baker who becomes famous. On Monday he sells a hundred loaves, on Tuesday two hundred, on Wednesday four hundred. Every loaf is sold at a good price. But his customers are cafés, and they pay at the end of the month. The flour, however, he must pay for when it is delivered. Each morning he needs twice as much flour as the day before, paid for out of his own pocket. By Thursday, the pocket is empty. He is not a bad baker. His prices are right, his customers love him, and his books are correct. He is simply growing faster than the money comes back. The cure is not to sell more. It is to be paid sooner, to pay for the flour later, or to grow at the speed his cash can carry.',
      },
      lines: [
        'Four warning signs show that the valley is getting close.',
        'One: you pay your suppliers a little later every month. Two: the credit line is always at its limit, and no longer swings back.',
        { text: 'Three: you use tax money to pay wages. The value-added tax on your invoices was never yours. You only hold it for the state.', de: [['value-added tax', 'Umsatzsteuer']] },
        'Four: a single customer makes up a third of your sales, or more. If that one pays late, everything stops.',
        'None of these shows up in the profit. All of them show up in the cash forecast.',
      ],
    },
    {
      title: 'The same order, done differently',
      svg: s17,
      lines: [
        'Back to Lena. Suppose she had seen the valley before signing. What could she have changed?',
        'Two sentences in the contract. Half of the price is due when the order is placed. And the rest is due thirty days after delivery, not sixty.',
        'Now the wood is paid for with the customer\'s money. The account never falls below ten thousand euros, and all the money is in a month earlier.',
        'It is the same order, the same price and the same profit. Only the timing has changed.',
        'Most customers accept such terms, if you ask before the contract is signed.',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. Profit is counted when the invoice is written. Cash is counted when the money arrives. Companies die in the gap between the two.',
        'Growth makes the gap deeper, because every new order must be paid for in advance.',
        'Four levers make it shallower: get paid sooner, pay later by agreement, hold less stock, and build a bridge before you need it.',
        'And one table lets you see it coming: a cash forecast for thirteen weeks, updated every Monday.',
        'Tomorrow we look at quantum computers: what they really can do, and what they cannot.',
      ],
    },
  ],
  takeaways: [
    'Profit is counted when the invoice is written, cash when the money arrives. A company dies at the lowest point of its account, not at the end.',
    'A company that cannot pay its due bills is insolvent, however profitable it is on paper.',
    'Growth eats cash: every new order must be paid for first. Growing faster than the cash allows is called overtrading.',
    'Cash cycle = stock days + customer days − supplier days. That is how long you finance the business yourself.',
    'Four levers: get paid sooner (deposit, prompt invoice, stages), pay later by agreement, hold less stock, arrange a credit line early.',
    'A 13-week cash forecast, updated weekly, shows a gap while there is still time to act. Know your runway: cash divided by monthly fixed costs.',
  ],
  sources: [
    'Intrum: European Payment Report 2026 (8,385 companies in 20 countries; about 12 % of revenue received late; payment gap 20 days; 62 % pay suppliers late as a result)',
    'German Insolvency Code (InsO), section 15a: duty to file within three weeks of becoming unable to pay',
    'The widely quoted figure "82 % of small businesses fail because of cash flow" is attributed to a U.S. Bank study that could not be traced; it is mentioned here only as a warning',
    'Lena, the wholesaler and the baker are invented examples with simplified figures',
    'This episode is no legal, tax or financial advice',
  ],
};
