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
const head = (n, t, c = 'c') => `<circle cx="46" cy="46" r="20" class="fn s${c} s3"/><text x="46" y="54" class="mid tl tb f${c}">${n}</text><text x="78" y="42" class="ts fm">${c === 'c' ? 'leak' : 'system'} ${n}</text><text x="78" y="62" class="tm tb f${c}">${t}</text>`;
const cmp = (y, t, a, b, l, o = {}) => `
<g ${L(l, 'up', o)}>
  <text x="24" y="${y}" class="ts">${t}</text>
  <rect x="24" y="${y + 8}" width="${a * 3.2}" height="12" rx="4" class="fc"/><text x="${32 + a * 3.2}" y="${y + 19}" class="ts fc tb">with ADHD: about ${a}%</text>
  <rect x="24" y="${y + 26}" width="${b * 3.2}" height="12" rx="4" class="fm"/><text x="${32 + b * 3.2}" y="${y + 37}" class="ts fm">others: about ${b}%</text>
</g>`;

// ---------- 1: The ADHD tax ----------
const s1 = `
${chips([['a forgotten subscription', 24, 186], ['a late fee', 218, 158]], 40, 0, '', 0.4)}
${chips([['a parking fine', 24, 130], ['food thrown away', 162, 214]], 82, 0, '', 3)}
${chips([['the gadget, bought at midnight', 60, 280]], 124, 0, '', 5.5)}
<g ${L(1, 'up')}>
  <text x="200" y="198" class="mid tl tb fc">the ADHD tax</text>
  <text x="200" y="224" class="mid ts fm">money lost to symptoms, not to bad luck</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="266" class="mid ts">one survey: about £1,600 a year</text>
</g>
${box(290, 'today: where it leaks, why, and five systems', 3)}`;

// ---------- 2: What the big data shows ----------
const s2 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>Sweden: health records plus credit records</text>
<g ${L(1, 'up')}>
  <path d="M40 240 H360" class="fn sm"/><path d="M40 60 V240" class="fn sm"/>
  <path d="M40 228 C120 226 200 222 360 214" class="fn sm s3"/>
  <path d="M40 222 C120 208 180 164 230 108 S 320 112 360 126" class="fn sc s3"/>
  <text x="46" y="54" class="ts fm">risk of not paying back a debt</text><text x="360" y="54" class="end ts fm">a sketch</text>
  <text x="360" y="260" class="end ts fm">age</text><text x="270" y="260" class="mid ts fm">40</text>
  <text x="350" y="204" class="end ts fm">others</text><text x="130" y="140" class="mid ts fc tb">with ADHD</text>
</g>
<text x="290" y="82" class="mid ts fc tb" ${L(2, 'up')}>more than 6×</text>
<text x="200" y="296" class="mid ts fc" ${L(3, 'up')}>money trouble: linked to a far higher suicide risk</text>
<text x="200" y="332" class="mid ts fm" ${L(4, 'up')}>medication alone did not improve the finances</text>`;

// ---------- 3: Not a knowledge problem ----------
const s3 = `
<g ${L(0, 'up')}>
  <rect x="60" y="38" width="280" height="42" rx="12" class="fp"/><text x="200" y="64" class="mid ts">“you just need to learn about money”</text><path d="M72 59 H328" class="fn sc"/>
</g>
<text x="200" y="110" class="mid ts" ${L(1, 'up')}>they know: save, pay on time, compare prices</text>
<g ${L(2, 'up')}>
  <text x="200" y="146" class="mid tm tb fb">knowing is not the problem</text>
  <text x="200" y="170" class="mid ts fm">doing it at the right moment is</text>
</g>
${chips([['now beats later', 24, 170], ['the impulse', 206, 170]], 198, 3, 'fc')}
${chips([['forgetting', 24, 170], ['avoiding', 206, 170]], 240, 3, 'fc', 3)}
<text x="200" y="316" class="mid ts fm" ${L(4, 'up')}>four leaks, one after the other</text>`;

// ---------- 4: Leak one ----------
const s4 = `
<g ${L(0, 'up')}>${head(1, 'now beats later')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="88" width="170" height="76" rx="14" class="fp sb"/><text x="109" y="120" class="mid tl tb fb">50</text><text x="109" y="146" class="mid ts">today</text>
  <rect x="206" y="88" width="170" height="76" rx="14" class="fp"/><text x="291" y="120" class="mid tl tb">100</text><text x="291" y="146" class="mid ts fm">in a year</text>
</g>
<text x="200" y="196" class="mid ts" ${L(2, 'up')}>with ADHD: “later” loses its value faster</text>
<g ${L(3, 'up')}>
  <text x="200" y="236" class="mid ts fm">saving means giving up something now</text>
  <text x="200" y="258" class="mid ts fm">for a later that cannot be felt</text>
</g>
${box(286, 'time has two zones: now, and not now', 4)}`;

// ---------- 5: Leak two ----------
const s5 = `
<g ${L(0, 'up')}>${head(2, 'the impulse buy')}</g>
<g ${L(1, 'up')}>
  <rect x="40" y="88" width="120" height="40" rx="12" class="fp"/><text x="100" y="113" class="mid ts">the wish</text>
  ${arrow(166, 108, 234, 108, 'c')}<text x="200" y="98" class="mid ts fc">one click</text>
  <rect x="240" y="88" width="120" height="40" rx="12" class="fp sc"/><text x="300" y="113" class="mid ts fc">bought</text>
</g>
${cmp(160, '“I often buy on the spur of the moment”', 48, 12, 2)}
<text x="200" y="240" class="mid ts" ${L(3, 'up')}>bored, stressed, sad: a purchase lifts the mood</text>
<g ${L(4, 'up')}>
  <text x="200" y="286" class="mid ts fb tb">the thrill is in the buying, not the having</text>
  ${[150, 185, 220, 255].map((x) => `<rect x="${x - 12}" y="304" width="24" height="20" rx="3" class="fp sm"/><path d="M${x - 12} 314 H${x + 12}" class="fn sm s1"/>`).join('')}
  <text x="200" y="346" class="mid ts fm">parcels that are never opened</text>
</g>`;

// ---------- 6: Leak three ----------
const s6 = `
<g ${L(0, 'up')}>${head(3, 'forgetting')}</g>
${chips([['the bill', 24, 80], ['the deadline', 112, 106], ['the return', 226, 94]], 88, 1)}
${chips([['cancelling the free trial', 60, 280]], 130, 1, '', 4.5)}
${cmp(196, '“I have forgotten to pay a bill”', 49, 18, 2)}
<g ${L(3, 'up')}>
  <text x="200" y="278" class="mid ts">each time, a little: a fee, a reminder, interest</text>
</g>
<text x="200" y="320" class="mid ts fc tb" ${L(4, 'up')}>and subscriptions that nobody uses</text>`;

// ---------- 7: Leak four ----------
const s7 = `
<g ${L(0, 'up')}>${head(4, 'avoiding')}</g>
<g ${L(0, 'up', { d: 2.5 })}>
  ${[0, 1, 2, 3].map((i) => `<rect x="${150 + i * 6}" y="${118 - i * 8}" width="100" height="34" rx="4" class="fp si"/><path d="M${150 + i * 6} ${118 - i * 8} l50 18 l50 -18" class="fn si s1"/>`).join('')}
  <text x="200" y="176" class="mid ts fm">the unopened letters</text>
</g>
<g ${L(1, 'up')}>
  <rect x="24" y="196" width="100" height="40" rx="12" class="fp"/><text x="74" y="221" class="mid ts">a letter</text>
  ${arrow(128, 216, 146, 216, 'm', { size: 6 })}
  <rect x="150" y="196" width="100" height="40" rx="12" class="fp sc"/><text x="200" y="221" class="mid ts fc">shame</text>
  ${arrow(254, 216, 272, 216, 'm', { size: 6 })}
  <rect x="276" y="196" width="100" height="40" rx="12" class="fp"/><text x="326" y="221" class="mid ts">put aside</text>
</g>
<g ${L(2, 'up')}>
  <path d="M326 240 C326 276 74 276 74 244" class="fn sc"/>${arrow(74, 252, 74, 240, 'c', { size: 6 })}
  <text x="200" y="290" class="mid ts fc">it gets worse, and the shame grows</text>
</g>
<text x="200" y="322" class="mid ts" ${L(3, 'up')}>small debts grow through fees, not through spending</text>
<text x="200" y="352" class="mid ts fb tb" ${L(4, 'up')}>not careless: they mind too much</text>`;

// ---------- 8: The arithmetic of small leaks ----------
const leak = (y, t, v, l, o = {}) => `<g ${L(l, 'up', o)}><text x="24" y="${y}" class="ts">${t}</text><text x="376" y="${y}" class="end ts tb fc">${v}</text><path d="M24 ${y + 10} H376" class="fn sm s1"/></g>`;
const s8 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>an example year (an illustration)</text>
${leak(70, '3 unused subscriptions, 12 a month each', '432', 1)}
${leak(104, '6 late fees of 25', '150', 2)}
${leak(138, '2 parking fines', '80', 2, { d: 2 })}
${leak(172, 'returns sent back too late', '120', 2, { d: 4 })}
${leak(206, 'food thrown away, 5 a week', '260', 2, { d: 6 })}
<g ${L(3, 'up')}>
  <text x="24" y="252" class="tm tb">in one year</text><text x="376" y="252" class="end tl tb fc">1,042</text>
</g>
<text x="200" y="300" class="mid ts fm" ${L(4, 'up')}>the big losses come on top: interest on debt</text>`;

// ---------- 9: Why willpower fails ----------
const s9 = `
<g ${L(0, 'up')}>
  <rect x="60" y="40" width="280" height="42" rx="12" class="fp"/><text x="200" y="66" class="mid ts">“from now on, I will pay attention”</text><path d="M72 61 H328" class="fn sc"/>
</g>
<text x="200" y="114" class="mid ts" ${L(1, 'up')}>every fix needs remembering at the right moment</text>
<text x="200" y="140" class="mid ts fc" ${L(1, 'up', { d: 3 })}>exactly the weak point</text>
<text x="200" y="184" class="mid tm tb fb" ${L(2, 'up')}>so remove the moment</text>
<g ${L(3, 'up')}>
  <rect x="24" y="206" width="170" height="76" rx="14" class="fp sd"/><text x="109" y="236" class="mid ts tb fd">the good</text><text x="109" y="260" class="mid ts">automatic</text>
  <rect x="206" y="206" width="170" height="76" rx="14" class="fp sc"/><text x="291" y="236" class="mid ts tb fc">the bad</text><text x="291" y="260" class="mid ts">slower, with friction</text>
</g>
<text x="200" y="324" class="mid ts fm" ${L(4, 'up')}>five systems follow</text>`;

// ---------- 10: System one ----------
const s10 = `
<g ${L(0, 'up')}>${head(1, 'automate what has a date', 'd')}</g>
${chips([['rent', 24, 70], ['power', 102, 78], ['insurance', 188, 96], ['phone', 292, 84]], 88, 1)}
<g ${L(2, 'up')}>
  <path d="M40 176 H360" class="fn sm"/>
  <circle cx="70" cy="176" r="9" class="fb"/><text x="70" y="206" class="mid ts fb tb">payday</text>
  ${[110, 140, 170].map((x) => `<circle cx="${x}" cy="176" r="6" class="fd"/>`).join('')}
  <text x="150" y="160" class="mid ts fd">fixed costs go out</text>
  <text x="290" y="160" class="mid ts fm">what is left is yours</text>
</g>
<text x="200" y="250" class="mid ts" ${L(3, 'up')}>one account for fixed costs only</text>
${box(276, 'a bill that arrives: pay it at once, touch it once', 4)}`;

// ---------- 11: System two ----------
const s11 = `
<g ${L(0, 'up')}>${head(2, 'pay yourself first', 'd')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="92" width="130" height="60" rx="14" class="fp"/><text x="89" y="118" class="mid ts fm">payday</text><text x="89" y="138" class="mid ts tb">main account</text>
  ${arrow(160, 122, 238, 122, 'd')}<text x="199" y="112" class="mid ts fd">at once</text>
  <rect x="246" y="92" width="130" height="60" rx="14" class="fp sd"/><text x="311" y="118" class="mid ts fm">another bank</text><text x="311" y="138" class="mid ts tb fd">savings</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="192" class="mid ts">not in your app, no card for it</text>
  <text x="200" y="216" class="mid ts fb tb">what you cannot see, you do not spend</text>
</g>
<text x="200" y="256" class="mid ts fm" ${L(3, 'up')}>out of sight, out of mind: this time for you</text>
${box(280, 'start tiny. The habit counts, not the sum', 4)}`;

// ---------- 12: System three ----------
const s12 = `
<g ${L(0, 'up')}>${head(3, 'one number for the week', 'd')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="92" width="352" height="60" rx="14" class="fp"/>
  <text x="40" y="118" class="ts fm">a monthly budget with ten categories</text><text x="40" y="138" class="ts fc">too abstract, too far away</text>
</g>
<g ${L(2, 'up')}>
  <rect x="110" y="170" width="180" height="96" rx="16" class="fp sd"/>
  <text x="200" y="198" class="mid ts fm">spending account</text><text x="200" y="232" class="mid tx tb fd">120</text><text x="200" y="254" class="mid ts">left this week</text>
</g>
<text x="200" y="298" class="mid ts" ${L(3, 'up')}>a fixed sum every Monday, by standing order</text>
<text x="200" y="330" class="mid ts fb tb" ${L(4, 'up')}>empty means empty, until Monday</text>`;

// ---------- 13: System four ----------
const s13 = `
<g ${L(0, 'up')}>${head(4, 'friction for impulses', 'd')}</g>
${chips([['delete saved cards', 24, 150], ['log out', 182, 78], ['no shop apps', 268, 108]], 88, 1)}
<g ${L(2, 'up')}>
  <rect x="24" y="140" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="168" class="mid tm tb fb">the 48-hour list</text>
  <text x="200" y="194" class="mid ts">write the wish down, with the date</text>
</g>
<text x="200" y="246" class="mid ts fd" ${L(3, 'up')}>after two days, many wishes are simply gone</text>
${chips([['not at night', 24, 108], ['not when sad', 140, 114], ['no sale emails', 262, 114]], 270, 4, 'fc')}`;

// ---------- 14: System five ----------
const s14 = `
<g ${L(0, 'up')}>${head(5, 'the weekly money date', 'd')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="90" width="352" height="56" rx="14" class="fp"/>
  <text x="200" y="114" class="mid ts tb">15 minutes, same day, same time</text><text x="200" y="134" class="mid ts fm">in the calendar, with an alarm</text>
</g>
${chips([['open the post', 24, 112], ['check accounts', 144, 120], ['pay, cancel', 272, 104]], 164, 2)}
<g ${L(3, 'up')}>
  <text x="200" y="240" class="mid ts">not alone: a partner, or a friend on the phone</text>
  <text x="200" y="264" class="mid ts fm">with coffee and music</text>
</g>
${box(288, 'week one: only open the letters. Nothing else', 4)}`;

// ---------- 15: If there is already debt ----------
const s15 = `
<text x="200" y="36" class="mid tm tb" ${L(0, 'up')}>if there is already debt</text>
${row(52, '1', 'one list of everything', 'the hardest step: do it with someone', 1)}
${row(120, '2', 'call the creditors early', 'they prefer a plan to silence', 2)}
${row(188, '3', 'free debt counselling', 'non-profit services, at no cost', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="290" class="mid ts fc">no new loan to pay off an old one</text>
  <text x="200" y="322" class="mid tm tb fb">shame keeps a debt alive</text>
</g>`;

// ---------- 16: In a couple ----------
const s16 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>in a couple: no controller, no controlled</text>
<g ${L(1, 'up')}>
  <rect x="100" y="50" width="200" height="60" rx="14" class="fp sd"/><text x="200" y="76" class="mid ts tb fd">joint account</text><text x="200" y="96" class="mid ts">fixed costs, automated</text>
</g>
<g ${L(2, 'up')}>
  <line x1="150" y1="110" x2="100" y2="140" class="sm s1"/><line x1="250" y1="110" x2="300" y2="140" class="sm s1"/>
  <rect x="24" y="142" width="160" height="60" rx="14" class="fp sa"/><text x="104" y="168" class="mid ts tb fa">my own money</text><text x="104" y="188" class="mid ts fm">no questions asked</text>
  <rect x="216" y="142" width="160" height="60" rx="14" class="fp sb"/><text x="296" y="168" class="mid ts tb fb">your own money</text><text x="296" y="188" class="mid ts fm">no questions asked</text>
</g>
<text x="200" y="244" class="mid ts" ${L(3, 'up')}>above an agreed sum: talk first</text>
${box(270, 'open books, without supervision', 4, {}, 'tm tb fb')}`;

// ---------- 17: Big decisions ----------
const s17 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the other side of the same traits</text>
${chips([['energy', 40, 90], ['courage', 140, 96], ['new ideas', 246, 114]], 50, 1, 'fd')}
<text x="200" y="118" class="mid ts fm" ${L(1, 'up', { d: 4 })}>more often found in founders</text>
<text x="200" y="158" class="mid ts fc tb" ${L(2, 'up')}>but risk and impulse cut both ways</text>
${chips([['a loan', 24, 80], ['an investment', 112, 124], ['quitting a job', 244, 132]], 176, 2, '', 3)}
<g ${L(3, 'up')}>
  <rect x="24" y="234" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="262" class="mid ts tb fb">big decisions: wait two weeks</text>
  <text x="200" y="288" class="mid ts">and ask a second pair of eyes</text>
</g>`;

// ---------- 18: The short version ----------
const s18 = `
${box(34, 'the ADHD tax: symptoms that cost money', 0)}
${box(84, 'four leaks: later, impulse, forgetting, avoiding', 1)}
${box(134, 'automate the good, add friction to the bad', 2)}
${box(184, 'one weekly money date, never alone', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: business</text>
  <text x="200" y="306" class="mid tm tb">the first employees</text>
</g>`;

export default {
  id: '2026-12-05-adhs-06',
  date: '2026-12-05',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 6,
  title: 'ADHD and money: impulse buys, late fees and what helps',
  hook: 'Forgotten subscriptions, late fees, midnight purchases: the “ADHD tax”. It is not a lack of knowledge. Four leaks, and five systems that close them without willpower.',
  level: 2,
  poster: 8,
  voice: 'female',
  scenes: [
    {
      title: 'The ADHD tax',
      svg: s1,
      lines: [
        'A subscription you forgot to cancel. A late fee. A parking fine. Food that went bad in the fridge. And the gadget you ordered at midnight and never used.',
        'People with ADHD have a name for this: the ADHD tax. Money that is lost to symptoms, and not to bad luck or to a low income.',
        { text: 'In a survey by a British bank, people with ADHD put it at about 1,600 pounds a year. That is their own estimate, not a measurement. But it gives an idea of the size.', say: 'In a survey by a British bank, people with ADHD put it at about sixteen hundred pounds a year. That is their own estimate, not a measurement. But it gives an idea of the size.' },
        'Today: where the money leaks, why it leaks, and five systems that close the leaks without relying on willpower.',
      ],
    },
    {
      title: 'What the big data shows',
      svg: s2,
      lines: [
        'How serious is it? The best data comes from Sweden. Researchers combined the health records of the whole population with a large sample of credit records.',
        { text: 'Adults with ADHD failed to pay back debts far more often than others. And the gap grew with age.', de: [['debt', 'Schulden'], ['default', 'Zahlungsausfall']] },
        { text: 'Around the age of 40, their risk was more than 6 times as high.', say: 'Around the age of forty, their risk was more than six times as high.' },
        'And it is not only about money. Among people with ADHD, serious financial trouble was linked to a much higher risk of suicide. So this topic is not about saving on coffee.',
        'One more finding: in this study, medication alone did not improve the financial results. Medicine helps the attention. It does not build the system.',
      ],
    },
    {
      title: 'Not a knowledge problem',
      svg: s3,
      lines: [
        'The usual advice is: learn more about money. For ADHD, it misses the point.',
        'People with ADHD usually know very well what they should do. Save something. Pay on time. Compare prices.',
        'We had this in the first ADHD episode. Knowing is not the problem. Doing it at the right moment is.',
        'There are four ways in which the money gets lost. Later is worth too little. The impulse is too fast. Things are forgotten. And things are avoided.',
        'We go through these four leaks one after the other.',
      ],
    },
    {
      title: 'Leak one: now beats later',
      svg: s4,
      lines: [
        'Leak one: now beats later. Would you rather have fifty euros today, or a hundred in a year?',
        { text: 'Everybody gives the future a discount. But in many studies, people with ADHD give it a much bigger one. Later loses its value faster.', de: [['delay discounting', 'Abwertung der Zukunft']] },
        { text: 'Now think about what saving is. You give up something that you can feel now, for a later that you cannot feel.', de: [['savings', 'Ersparnisse']] },
        'Remember the second ADHD episode. Time has two zones: now, and not now. The pension, the tax bill and the holiday next summer are all in the same fog.',
        'So saving by decision fails, month after month. Not because the person does not want to. Because later has no weight at the moment of choosing.',
      ],
    },
    {
      title: 'Leak two: the impulse buy',
      svg: s5,
      quiz: {
        q: 'Mia (ADHD) orders clothes online late at night, mostly after stressful days. Several parcels are still unopened. What does this pattern suggest?',
        options: [
          { text: 'The buying itself calms her. The things matter little', correct: true, why: 'Two signs point to it: the purchases follow her mood, not her needs. And the parcels stay closed, so the reward was the ordering, not the clothes.' },
          { text: 'She needs the clothes but has no time to try them on', why: 'If she needed them, the parcels would be opened, at least some. And a need does not appear mostly on stressful evenings.' },
          { text: 'She has lost track of how much money is in her account', why: 'That may be true as well. But it does not explain the timing after stress, or the unopened parcels. The driver is the mood, not the balance.' },
          { text: 'Her taste is too expensive, so cheaper shops would help', why: 'The price is not the pattern. In a cheaper shop, she would order just as often on the same evenings, and perhaps even more.' },
        ],
        explain: 'Think of someone who goes to the fridge every evening at ten, opens it, takes something out, and often leaves half of it on the plate. Is he hungry? Probably not. He is tired, or restless, and opening the fridge is a small event that feels good for a moment. The food is almost beside the point. Mia\'s ordering works the same way. The search, the choice and the click give a quick lift after a hard day. When the parcel arrives days later, the mood it was bought for is long gone. That is why the fix is not a cheaper shop and not a look at the bank balance. It is another way to come down in the evening, and a few obstacles between the wish and the click.',
      },
      lines: [
        { text: 'Leak two: the impulse buy. Buying is a quick reward. There is the hunt, the choice, the looking forward to it.', de: [['impulse purchase', 'Spontankauf']] },
        'And online, nothing stands between the wish and the purchase. One click, and it is done.',
        { text: 'In the British survey, about half of the people with ADHD said they often buy on the spur of the moment. Among the others, it was about one in eight.', say: 'In the British survey, about half of the people with ADHD said they often buy on the spur of the moment. Among the others, it was about one in eight.' },
        'Often it is about the mood. Bored, stressed or sad, a purchase lifts the feeling for a moment. It is the same self-calming we met in the last ADHD episode.',
        'A typical sign: the thrill is in the buying, not in the having. Parcels stay unopened. Things are still in their wrapping months later.',
      ],
    },
    {
      title: 'Leak three: forgetting',
      svg: s6,
      lines: [
        'Leak three is forgetting. The bill. The deadline for the tax return. The parcel that should have gone back within two weeks.',
        { text: 'And the classic: the free trial that was never cancelled, and turned into a paid subscription.', de: [['subscription', 'Abo']] },
        'In the same survey, about half of the people with ADHD had forgotten to pay a bill. Among the others, it was fewer than one in five.',
        { text: 'Each time it costs only a little. A late fee, a charge for the reminder, some interest.', de: [['late fee', 'Mahngebühr']] },
        'This is the memory for intentions from the second ADHD episode. The plan to do something later does not come back by itself at the right time.',
      ],
    },
    {
      title: 'Leak four: avoiding',
      svg: s7,
      quiz: {
        q: 'Ben (ADHD) has a drawer full of unopened letters from his bank and his landlord. He earns enough to pay his bills. What is the most likely cause?',
        options: [
          { text: 'Avoiding: each letter brings shame, so it is put away', correct: true, why: 'He sees the letters and puts them into a drawer. That is not forgetting. It is escaping a bad feeling, and each escape makes the next letter worse.' },
          { text: 'Forgetting: he does not notice when letters arrive', why: 'Someone who does not notice letters leaves them lying around. Ben collects them in a drawer. He knows very well that they are there.' },
          { text: 'Carelessness: he simply does not mind owing money', why: 'A person who did not mind would open the letters without trouble. Hiding them shows the opposite: it matters to him so much that he cannot look.' },
          { text: 'Lack of money: he cannot pay, so opening is pointless', why: 'The story says that he earns enough. The money is there. What is missing is the step of opening the envelope.' },
        ],
        explain: 'Imagine a tooth that hurts a little. You know that you should call the dentist. But the thought of the call is unpleasant, so you wait. A month later it hurts more, and now you also feel bad about having waited. The call has become harder, not easier. Another month goes by. People who do this are not careless about their teeth. They are afraid, and the fear grows with every week. A drawer full of letters is the same thing. Each envelope stands for a small moment of shame that was avoided, and all of them together have become a wall. The way out is rarely more discipline. It is opening them together with someone, on one fixed day.',
      },
      lines: [
        { text: 'Leak four is the most expensive, and the least talked about: avoiding.', de: [['avoidance', 'Vermeidung']] },
        'A letter from the bank arrives. It brings a small sting of shame, or fear. So it is put aside, unopened.',
        'Now it gets worse, and the shame grows with it. The next letter is put aside even faster. It is a spiral.',
        'This is how small debts become large ones. Not through spending, but through fees, interest and time.',
        'From outside, it looks like carelessness. From inside, it is the opposite. These people mind so much that they cannot look.',
      ],
    },
    {
      title: 'The arithmetic of small leaks',
      svg: s8,
      quiz: {
        q: 'A forgotten subscription of €15 a month runs for 3 years. In the same 3 years, 4 late fees of €30 come up each year. How much is lost in total?',
        options: [
          { text: '€900', correct: true, why: 'The subscription: 15 times 36 months is 540. The fees: 4 times 30 is 120 a year, so 360 in three years. Together, 900.' },
          { text: '€540', why: 'That is the subscription alone: 15 times 36 months. The late fees of 360 over the three years still have to be added.' },
          { text: '€660', why: 'That adds the fees of only one year. But 120 a year for three years is 360, and 540 plus 360 makes 900.' },
          { text: '€360', why: 'That is only the late fees: 120 a year for three years. The subscription itself, 540 in total, is the larger part.' },
        ],
        explain: 'Take the two leaks separately. The subscription costs 15 a month. Three years have 36 months, so that is 15 times 36, which is 540. The late fees are 4 a year at 30 each, so 120 a year, and 360 in three years. Together: 900. Notice which leak is bigger. The fees feel worse, because each one arrives as an annoying letter. The subscription never makes a sound, and it costs more. It is like a dripping tap and a glass of water knocked over. You notice the glass at once and wipe it up. The tap drips quietly for years, and at the end it is the tap that has filled the bathtub. With money, the quiet leaks are the ones to look for first.',
      },
      lines: [
        'None of these leaks is dramatic alone. Together, they are. Here is an example year. It is an illustration, not a statistic.',
        { text: 'Three subscriptions that nobody uses, at 12 a month each: 432 in a year.', say: 'Three subscriptions that nobody uses, at twelve a month each: four hundred thirty-two in a year.' },
        { text: 'Six late fees. Two parking fines. A few parcels sent back too late. Food for 5 a week in the bin.', say: 'Six late fees. Two parking fines. A few parcels sent back too late. Food for five a week in the bin.' },
        { text: 'Together, that is more than 1,000 a year. And nobody decided to spend it.', say: 'Together, that is more than a thousand a year. And nobody decided to spend it.' },
        'The big losses come on top, when debts pile up. Interest on an overdraft or a credit card can cost more than all the small leaks together.',
      ],
    },
    {
      title: 'Why willpower fails here',
      svg: s9,
      lines: [
        'The usual answer is a promise: from now on, I will pay attention. It fails, and here is why.',
        'Every one of these fixes needs you to remember the right thing at the right moment. That is exactly the weak point.',
        'So the answer is to remove the moment. Build things so that nothing has to be remembered, and nothing has to be resisted.',
        { text: 'There is one rule behind all five systems. Make the good things automatic. And put friction in front of the bad ones.', de: [['friction', 'Hürde (Reibung)']] },
        'You do this once, on a good day. After that, the system works on the bad days too.',
      ],
    },
    {
      title: 'System one: automate what has a date',
      svg: s10,
      lines: [
        { text: 'System one: everything that has a date is paid automatically. Rent, electricity, insurance, phone, the instalment for the car.', de: [['direct debit', 'Lastschrift']] },
        'Set the payments for the days right after your salary arrives. Then the money for them is gone before you can spend it.',
        'It helps to have a separate account for fixed costs only. What is left in the other one is really yours.',
        'And for the few bills that still come by post or by mail: pay them in the minute you open them. Touch each bill only once.',
        'Check the list twice a year. An automatic payment that nobody looks at is how forgotten subscriptions begin.',
      ],
    },
    {
      title: 'System two: pay yourself first',
      svg: s11,
      lines: [
        { text: 'System two: pay yourself first. Saving does not happen at the end of the month, with what is left. Nothing is ever left.', de: [['standing order', 'Dauerauftrag']] },
        'It happens on payday, by standing order, before you have seen the money.',
        'And it goes to an account that is hard to reach. At another bank, without a card, and not in the app on your phone.',
        'Remember: out of sight, out of mind. Here, this weakness finally works for you. What you cannot see, you do not spend.',
        'Start with a sum so small that it does not hurt. The habit counts, not the amount. You can raise it later.',
      ],
    },
    {
      title: 'System three: one number for the week',
      svg: s12,
      lines: [
        'System three replaces the budget. A monthly budget with ten categories is too abstract and too far away. Most people with ADHD give it up within weeks.',
        'What works is one number. Open a separate account with its own card, only for daily spending.',
        'Every Monday, a fixed sum arrives there by standing order. Food, coffee, small purchases, going out: all of it comes from this card.',
        'One look at the app tells you everything: this much is left until Monday. A week is a stretch of time you can feel. A month is not.',
        'And when it is empty, it is empty. That is not a punishment. It is information that arrives in time.',
      ],
    },
    {
      title: 'System four: friction for impulses',
      svg: s13,
      quiz: {
        q: 'Tom (ADHD) keeps buying gadgets with one click on his phone, and regrets it later. Which change fits the logic of this episode best?',
        options: [
          { text: 'Delete the saved card, so each purchase needs typing', correct: true, why: 'It puts a small obstacle between the wish and the purchase. Those two minutes are often enough for the impulse to pass, and it needs no willpower.' },
          { text: 'Promise himself to think twice before every purchase', why: 'A promise has to be remembered at the very moment of temptation. That is exactly the moment in which it is not available.' },
          { text: 'Set up a strict monthly budget in a spreadsheet', why: 'A spreadsheet is consulted afterwards, if at all. It does nothing in the second in which the thumb is over the buy button.' },
          { text: 'Let his wife approve everything that he wants to buy', why: 'It would stop some purchases. But it makes her the controller and him the controlled, which is the parent-child trap from the earlier episode.' },
        ],
        explain: 'Imagine a bowl of sweets on your desk, right next to the keyboard. You can promise yourself not to eat them. You can write down how many you eat. You can ask a colleague to watch you. Or you can put the bowl into a cupboard in another room. Only the last one changes the moment itself. You can still have a sweet, but you have to get up, walk and open a door, and half of the time you do not bother. Deleting the saved card is the cupboard. It forbids nothing. It only makes the impulse wait, and an impulse that has to wait often dies. That is what friction means in this episode, and it is why it works where promises fail.',
      },
      lines: [
        'System four slows the impulse down. The aim is not to forbid buying. It is to put a gap between the wish and the purchase.',
        'Delete the saved cards in your browser and in the shops. Log out after every order. Take the shopping apps off your phone.',
        'And keep a forty-eight-hour list. When you want something, you write it down, with the date. After two days, you may buy it.',
        'Many of these wishes are simply gone by then. You have had the pleasure of choosing, without the bill.',
        'Know your weak moments too. Late at night, after a bad day, in front of a sale. Unsubscribe from the emails that bring the sale to you.',
      ],
    },
    {
      title: 'System five: the weekly money date',
      svg: s14,
      lines: [
        'System five holds the others together: a money date, once a week.',
        'Fifteen minutes, always on the same day at the same time, with an alarm in the calendar. Open the post. Look at the accounts. Pay, cancel, file.',
        'The most important rule: not alone. Do it with your partner, or with a friend on the phone who does their own paperwork at the same time.',
        'Having another person there makes starting much easier. And make it pleasant. Coffee, music, a fixed place.',
        'If the pile is already high, the goal for the first week is tiny: only open the letters. Nothing else. Looking is the hardest part, and after that it gets easier.',
      ],
    },
    {
      title: 'If there is already debt',
      svg: s15,
      lines: [
        'What if there is already debt? Then the same logic applies, with three steps.',
        'One: a single list of everything you owe, with the amounts. It is the most frightening step, so do not do it alone.',
        'Two: contact the creditors early. They hear from people in trouble every day. Almost all of them prefer a payment plan to silence.',
        { text: 'Three: get help. In many countries, there is free debt counselling by non-profit services. They negotiate, and they know the law.', de: [['debt counselling', 'Schuldnerberatung']] },
        'And do not take a new loan to pay an old one. What keeps a debt alive is rarely the sum. It is the shame that stops you from looking.',
      ],
    },
    {
      title: 'In a couple',
      svg: s16,
      lines: [
        'In a couple, money is where the parent-child trap bites hardest. One partner checks, the other is checked. That poisons everything.',
        'A better design: one joint account for the fixed costs, with automatic payments. Both pay in, and nobody has to remember anything.',
        'And each partner has an account of their own, with a fixed sum each month. What happens there is nobody else\'s business.',
        'For larger purchases, agree on a limit. Above that sum, you talk first.',
        'This gives you open books without supervision. The system does the checking, so that neither of you has to.',
      ],
    },
    {
      title: 'Big decisions',
      svg: s17,
      lines: [
        'One more thing, to be fair. The traits that cost money can also earn it.',
        'Energy, courage and a taste for the new are useful when you build something. Studies find ADHD traits more often among founders.',
        'But risk and impulse cut both ways. A loan, an investment that a friend recommends, quitting a job in anger: these are impulse buys too, only larger.',
        'So for big decisions, stretch the waiting rule. Not two days, but two weeks. And show the plan to one calm person before you sign.',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. The ADHD tax is money lost to symptoms. It is real, and in the long run it can be dangerous.',
        'There are four leaks. Later is worth too little, the impulse is too fast, things are forgotten, and things are avoided.',
        'The answer is not more willpower. Make the good things automatic, and put friction in front of the bad ones.',
        'And keep one weekly money date, never alone. If there is debt, look at it together with someone, and get free help.',
        'Tomorrow we turn to business: the first employees, and what founders get wrong when hiring.',
      ],
    },
  ],
  takeaways: [
    'The “ADHD tax” is money lost to symptoms: forgotten subscriptions, late fees, impulse buys. In Swedish data, the risk of not paying back debts was several times higher with ADHD.',
    'It is not a lack of knowledge. Four leaks: later is worth too little, the impulse is too fast, things are forgotten, things are avoided.',
    'Unopened letters are not carelessness. They are avoidance: the shame grows with every letter, and so do the fees.',
    'The rule behind every fix: make the good things automatic, and put friction in front of the bad ones.',
    'Five systems: automatic payments, saving on payday into an account you do not see, one weekly spending sum, obstacles for impulse buys, and a weekly money date.',
    'Do the money date with another person. If there is debt: one list, early contact with creditors, and free debt counselling.',
  ],
  sources: [
    'Beauchaine, Ben-David & Bos (2020): ADHD, financial distress, and suicide in adulthood: a population study, Science Advances',
    'Monzo and YouGov (2022): survey on the extra costs of living with ADHD (about £1,600 a year, self-reported; 506 people with ADHD)',
    'Jackson & MacKillop (2016): ADHD and monetary delay discounting, a meta-analysis',
    'Barkley, Murphy & Fischer (2008): ADHD in Adults: What the Science Says (money management)',
    'Wiklund et al. (2017) and Verheul et al. (2015) on ADHD symptoms and entrepreneurship',
    'The example year and the five systems are practical illustrations, not results of studies',
  ],
};
