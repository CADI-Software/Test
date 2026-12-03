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
const say = (y, t, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="14" class="fp s${c}"/><text x="200" y="${y + 28}" class="mid ts f${c === 'm' ? 'm' : 'i'}">${t}</text></g>`;

// ---------- 1: Nobody comes ----------
const s1 = `
<g ${L(0, 'up')}>
  <rect x="110" y="44" width="180" height="110" rx="14" class="fp si"/>
  <path d="M110 70 H290" class="fn si s1"/><circle cx="126" cy="57" r="4" class="fc"/><circle cx="140" cy="57" r="4" class="fb"/><circle cx="154" cy="57" r="4" class="fd"/>
  <text x="200" y="106" class="mid ts fm">orders today</text><text x="200" y="136" class="mid tl tb fc">0</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="192" class="mid ts fm">failed start-ups: the reason named most often</text>
  <text x="200" y="220" class="mid tm tb fc">“nobody needed it”</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="264" class="mid ts">the first ten are not found by adverts</text>
  <text x="200" y="290" class="mid tm tb fb">they are won by hand</text>
</g>
${box(314, 'today: where to find them, how to talk to them', 3)}`;

// ---------- 2: Why the first ten are special ----------
const s2 = `
<g ${L(0, 'up')}>
  <text x="200" y="40" class="mid ts fm">they do something unreasonable</text>
  ${Array.from({ length: 10 }, (_, i) => `<circle cx="${65 + i * 30}" cy="72" r="10" class="fb"/>`).join('')}
  <text x="200" y="108" class="mid ts">half-finished product, unknown company</text>
</g>
<text x="200" y="146" class="mid ts fc" ${L(1, 'up')}>an advert needs trust and data: you have neither</text>
<text x="200" y="184" class="mid ts fm" ${L(2, 'up')}>their real value is not the money</text>
${chips([['what the problem is', 24, 150], ['proof', 182, 72], ['your words', 262, 114]], 200, 3, 'fd', 0.5)}
${box(268, 'only you can collect this', 4, {}, 'tm tb fb')}`;

// ---------- 3: Things that do not scale ----------
const s3 = `
<text x="200" y="38" class="mid tm tb fb" ${L(0, 'up')}>do things that do not scale</text>
${say(56, '“sounds interesting”', 'm', 1)}
<g ${L(2, 'up')}>
  ${arrow(200, 104, 200, 120, 'b', { size: 7 })}
  <rect x="24" y="124" width="352" height="56" rx="14" class="fp sb"/>
  <text x="200" y="148" class="mid ts tb">“give me your laptop”</text><text x="200" y="168" class="mid ts fm">installed on the spot</text>
</g>
<g ${L(3, 'up')}>
  ${[60, 110, 160, 210, 260, 310].map((x) => `<path d="M${x} 236 v-18 l14 -12 l14 12 v18 z" class="fp si"/>`).join('')}
  <text x="200" y="262" class="mid ts">door to door, helping every host in person</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="306" class="mid ts fm">with a thousand customers: impossible</text>
  <text x="200" y="330" class="mid ts fd tb">with none: the only thing that works</text>
</g>`;

// ---------- 4: Who exactly? ----------
const s4 = `
<text x="200" y="38" class="mid tm tb" ${L(0, 'up')}>who exactly?</text>
<g ${L(1, 'up')}>
  <rect x="24" y="54" width="352" height="40" rx="12" class="fp"/><text x="200" y="79" class="mid ts fm">“small companies”</text><path d="M120 74 H280" class="fn sc"/>
  <rect x="24" y="102" width="352" height="44" rx="12" class="fp sd"/><text x="200" y="129" class="mid ts tb fd">dental practices, 3 to 10 staff, in my region</text>
</g>
<g ${L(2, 'up')}>
  <rect x="150" y="166" width="100" height="92" rx="8" class="fk si"/>
  <path d="M164 186 H236 M164 202 H236 M164 218 H236 M164 234 H220" class="fn sm s1"/>
  <text x="270" y="206" class="ts tb">50 real names</text><text x="270" y="226" class="ts fm">one person each</text>
</g>
${chips([['same problem', 24, 116], ['same words', 148, 104], ['know each other', 260, 116]], 276, 3, 'fd')}
<text x="200" y="346" class="mid ts fc" ${L(4, 'up')}>cannot write the list? Still too vague</text>`;

// ---------- 5: Where trust already exists ----------
const ring = (r, c) => `<circle cx="112" cy="166" r="${r}" class="fn s${c} s3"/>`;
const leg = (y, t, c, n) => `<circle cx="244" cy="${y - 5}" r="9" class="f${c}"/><text x="244" y="${y}" class="mid ts tb fk">${n}</text><text x="262" y="${y}" class="ts">${t}</text>`;
const s5 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>start where trust already exists</text>
<g ${L(1, 'up')}><circle cx="112" cy="166" r="22" class="fd"/>${leg(110, 'who know you', 'd', 1)}</g>
<g ${L(2, 'up')}>${ring(48, 'd')}${leg(148, 'introductions', 'd', 2)}</g>
<g ${L(3, 'up')}>${ring(74, 'b')}${leg(186, 'where they meet', 'b', 3)}</g>
<g ${L(3, 'up', { d: 4 })}>${ring(100, 'm')}${leg(224, 'strangers', 'm', 4)}</g>
<g ${L(4, 'up')}>
  <rect x="24" y="298" width="352" height="64" rx="14" class="fp sd"/>
  <text x="200" y="324" class="mid ts fm">ask precisely</text>
  <text x="200" y="346" class="mid ts tb">“do you know two owners who complain about X?”</text>
</g>`;

// ---------- 6: The conversation ----------
const s6 = `
<g ${L(0, 'up')}>
  <text x="200" y="38" class="mid ts fm">the first mistake</text>
  <rect x="80" y="50" width="240" height="40" rx="12" class="fp"/><text x="200" y="75" class="mid ts">“let me present my idea”</text><path d="M96 70 H304" class="fn sc"/>
</g>
<text x="200" y="124" class="mid ts fc" ${L(1, 'up')}>asked nicely, everyone says: “good idea”</text>
${row(142, '1', 'their life, not your idea', 'what is hard for them, and why', 2)}
${row(210, '2', 'the past, not the future', '“when did it last happen? What did you do?”', 3)}
${row(278, '3', 'listen more than you talk', 'otherwise you are selling, not learning', 4)}`;

// ---------- 7: Praise is worthless ----------
const s7 = `
${say(34, '“great idea, I would buy that”', 'm', 0)}
<text x="200" y="104" class="mid tm tb fc" ${L(0, 'up', { d: 4 })}>worth nothing</text>
<text x="200" y="142" class="mid ts" ${L(1, 'up')}>what counts: something that costs them a little</text>
<g ${L(2, 'up')}>
  <rect x="24" y="158" width="110" height="88" rx="14" class="fp sa"/><text x="79" y="186" class="mid ts tb fa">time</text><text x="79" y="212" class="mid ts">a second talk,</text><text x="79" y="230" class="mid ts">with the boss</text>
  <rect x="145" y="158" width="110" height="88" rx="14" class="fp sb"/><text x="200" y="186" class="mid ts tb fb">reputation</text><text x="200" y="212" class="mid ts">an introduction</text><text x="200" y="230" class="mid ts">to a colleague</text>
</g>
<g ${L(3, 'up')}>
  <rect x="266" y="158" width="110" height="88" rx="14" class="fp sd"/><text x="321" y="186" class="mid ts tb fd">money</text><text x="321" y="212" class="mid ts">a deposit,</text><text x="321" y="230" class="mid ts">an order</text>
</g>
${box(270, 'no next step? It was a nice chat, not a sale', 4)}`;

// ---------- 8: A real problem ----------
const s8 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>a real problem, or a polite one?</text>
${row(44, '1', 'they already tried to fix it', 'a spreadsheet, a helper, a tool they dislike', 1)}
<g ${L(2, 'up')}>
  <rect x="24" y="112" width="352" height="62" rx="14" class="fp"/><text x="52" y="154" class="mid tx tb fb">2</text><text x="84" y="139" class="tm tb">they know what it costs</text><text x="84" y="160" class="ts fm">in hours or in money</text>
</g>
${row(180, '3', 'they can decide', 'or bring you to the one who does', 2, { d: 4 })}
${row(248, '4', 'it is urgent', 'among their top three annoyances right now', 3)}
<text x="200" y="344" class="mid ts fc tb" ${L(4, 'up')}>never tried anything? It does not hurt enough</text>`;

// ---------- 9: The numbers game ----------
const fun = (y, w, n, t, c) => `<rect x="${200 - w / 2}" y="${y}" width="${w}" height="34" rx="8" class="f${c}"/><text x="200" y="${y + 23}" class="mid ts tb fk">${n}</text><text x="${200 + w / 2 + 10}" y="${y + 22}" class="ts">${t}</text>`;
const s9 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>honest arithmetic: messages to strangers</text>
<g ${L(1, 'up')}>
  <rect x="40" y="50" width="200" height="34" rx="8" class="fa"/><text x="140" y="73" class="mid ts tb fk">100</text><text x="250" y="72" class="ts">contacted</text>
  <rect x="100" y="92" width="80" height="34" rx="8" class="fa" style="opacity:.8"/><text x="140" y="115" class="mid ts tb fk">10</text><text x="250" y="114" class="ts">reply</text>
  <rect x="116" y="134" width="48" height="34" rx="8" class="fb"/><text x="140" y="157" class="mid ts tb fk">5</text><text x="250" y="156" class="ts">agree to talk</text>
  <rect x="124" y="176" width="32" height="34" rx="8" class="fd"/><text x="140" y="199" class="mid ts tb fk">1</text><text x="250" y="198" class="ts fd tb">buy (1 or 2)</text>
  <text x="140" y="232" class="mid ts fm">a typical picture, not a law</text>
</g>
<text x="200" y="262" class="mid ts fd" ${L(2, 'up')}>warm introductions: several times better</text>
<text x="200" y="296" class="mid ts" ${L(3, 'up')}>20 messages, 2 polite answers: “nobody wants this”</text>
<text x="200" y="332" class="mid tm tb fb" ${L(4, 'up')}>not a product problem. A counting problem</text>`;

// ---------- 10: The first message ----------
const s10 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>a message to a stranger: four short parts</text>
<g ${L(1, 'up')}>
  <rect x="24" y="44" width="352" height="46" rx="12" class="fp"/><text x="48" y="73" class="mid tm tb fb">1</text><text x="72" y="72" class="ts">why exactly this person</text>
  <rect x="24" y="96" width="352" height="46" rx="12" class="fp"/><text x="48" y="125" class="mid tm tb fb">2</text><text x="72" y="124" class="ts">the problem, in their words</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="148" width="352" height="46" rx="12" class="fp"/><text x="48" y="177" class="mid tm tb fb">3</text><text x="72" y="176" class="ts">one line: why you are worth ten minutes</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="200" width="352" height="46" rx="12" class="fp sd"/><text x="48" y="229" class="mid tm tb fd">4</text><text x="72" y="228" class="ts">a small request: “three questions by phone?”</text>
</g>
${chips([['no feature list', 30, 116], ['no attachment', 154, 110], ['no brochure', 272, 98]], 268, 4, 'fc')}
<text x="200" y="338" class="mid ts fm" ${L(4, 'up', { d: 4.5 })}>what looks like work to read is not read</text>`;

// ---------- 11: Sell before it is finished ----------
const s11 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>you do not need a finished product</text>
<g ${L(1, 'up')}>
  <rect x="24" y="50" width="170" height="92" rx="14" class="fp"/><rect x="50" y="66" width="118" height="44" rx="6" class="fn sm dash"/><text x="109" y="130" class="mid ts">a sketch, a few screens</text>
  <rect x="206" y="50" width="170" height="92" rx="14" class="fp"/><text x="291" y="84" class="mid ts tb">done by hand</text><text x="291" y="108" class="mid ts fm">what the product</text><text x="291" y="126" class="mid ts fm">will do later</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="162" width="352" height="74" rx="14" class="fp sd"/>
  <text x="200" y="190" class="mid tm tb fd">a paid pilot</text>
  <text x="200" y="216" class="mid ts">small project, clear goal, fixed price</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="276" class="mid ts">will not pay a small sum now?</text>
  <text x="200" y="302" class="mid ts fc tb">will not pay a large one later</text>
</g>`;

// ---------- 12: Charge from the start ----------
const s12 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>free for the first customers? Usually a mistake</text>
<g ${L(1, 'up')}>
  <rect x="24" y="50" width="170" height="92" rx="14" class="fp sc"/><text x="109" y="78" class="mid ts tb fc">free</text><text x="109" y="104" class="mid ts">friendly feedback</text><text x="109" y="124" class="mid ts fm">the pilot quietly dies</text>
  <rect x="206" y="50" width="170" height="92" rx="14" class="fp sd"/><text x="291" y="78" class="mid ts tb fd">paid</text><text x="291" y="104" class="mid ts">honest feedback</text><text x="291" y="124" class="mid ts fm">someone owns it</text>
</g>
<text x="200" y="178" class="mid ts" ${L(2, 'up')}>a reduced price is fine. Say what you want in return</text>
${chips([['regular feedback', 24, 130], ['their name', 162, 96], ['a written quote', 266, 110]], 196, 3, 'fd')}
<text x="200" y="270" class="mid tm tb fb" ${L(3, 'up', { d: 4.5 })}>a fair deal, and both sides know it</text>`;

// ---------- 13: Do the work for them ----------
const s13 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>a yes is where your work starts</text>
${chips([['set it up for them', 24, 140], ['bring their data in', 172, 136]], 50, 1)}
${chips([['sit next to them the first time', 78, 244]], 92, 1, '', 3.5)}
<g ${L(2, 'up')}>
  <rect x="24" y="146" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="174" class="mid ts fm">your first customers must succeed, visibly</text>
  <text x="200" y="200" class="mid ts tb">your next ten sales depend on their story</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="258" class="mid ts fm">and you see what no survey shows</text>
</g>
${chips([['where they hesitate', 24, 136], ['what they ignore', 168, 118], ['gaps', 294, 82]], 274, 3, 'fa', 2.5)}`;

// ---------- 14: From one to ten ----------
const s14 = `
<g ${L(0, 'up')}>
  <text x="200" y="36" class="mid ts fm">from one customer to ten: through the first one</text>
  <circle cx="200" cy="84" r="16" class="fd"/>
  ${[80, 140, 260, 320].map((x) => `<line x1="200" y1="100" x2="${x}" y2="136" class="sm s1"/><circle cx="${x}" cy="146" r="11" class="fn sd"/>`).join('')}
</g>
<text x="200" y="186" class="mid ts fb tb" ${L(1, 'up')}>ask when something has just worked</text>
<g ${L(2, 'up')}>
  <rect x="24" y="200" width="352" height="64" rx="14" class="fp sd"/>
  <text x="200" y="226" class="mid ts tb">“who else do you know with this problem?”</text>
  <text x="200" y="248" class="mid ts fm">“would you write them two lines?”</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="296" class="mid ts">in writing, with a number: “3 hours saved a week”</text>
</g>
<text x="200" y="340" class="mid ts fd" ${L(4, 'up')}>in a narrow group, the story travels by itself</text>`;

// ---------- 15: What you learn ----------
const s15 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>after every conversation, write down</text>
${chips([['their exact words', 24, 132], ['what they used before', 164, 212]], 50, 1)}
${chips([['why they hesitated', 110, 180]], 92, 1, '', 3.5)}
<g ${L(2, 'up')}>
  <text x="200" y="162" class="mid ts fm">after ten customers: patterns</text>
  <text x="200" y="188" class="mid ts">who buys fastest · which sentence makes them nod</text>
  <text x="200" y="210" class="mid ts">which objection comes every time</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="234" width="352" height="74" rx="14" class="fp sb"/>
  <text x="200" y="262" class="mid tm tb fb">this list is your later marketing</text>
  <text x="200" y="288" class="mid ts fm">website, adverts, the pitch for your first employee</text>
</g>`;

// ---------- 16: Typical mistakes ----------
const s16 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>five common mistakes</text>
${say(48, '“one more feature, then I will sell”', 'c', 1)}
${say(98, 'talking only to friendly people', 'c', 1, { d: 4 })}
${say(148, 'giving it away for free', 'c', 2)}
${say(198, 'taking every customer', 'c', 2, { d: 3 })}
${say(248, 'hiring a sales person too early', 'c', 3)}
<text x="200" y="330" class="mid ts fb tb" ${L(3, 'up', { d: 4 })}>there is no recipe yet. Finding it is your job</text>`;

// ---------- 17: When to stop ----------
const s17 = `
<text x="200" y="38" class="mid tm tb" ${L(0, 'up')}>stop when it has become boring</text>
${chips([['who buys, and why: in two sentences', 40, 320]], 58, 1, 'fd')}
${chips([['the same pitch works again and again', 40, 320]], 100, 1, 'fd', 3)}
${chips([['no objection surprises you', 40, 320]], 142, 1, 'fd', 6)}
<g ${L(2, 'up')}>
  <text x="200" y="216" class="mid tm tb fb">now you have a recipe</text>
  <text x="200" y="242" class="mid ts fm">to hand to an employee, an advert, a website</text>
</g>
${box(274, 'scaling earlier only multiplies the guessing', 3, {}, 'ts fc')}`;

// ---------- 18: The short version ----------
const s18 = `
${box(34, 'the first ten: by hand, by the founder', 0)}
${box(84, 'a narrow group, a list, trust first', 1)}
${box(134, 'ask about their past. Praise counts for nothing', 2)}
${box(184, 'charge, set it up for them, ask for names', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: innovation</text>
  <text x="200" y="306" class="mid tm tb">mRNA beyond vaccines</text>
</g>`;

export default {
  id: '2026-12-03-business-03',
  date: '2026-12-03',
  area: 'business',
  series: 'Growing a company',
  episode: 3,
  title: 'The first ten customers: how founders really sell',
  hook: 'The product is ready and nobody comes. The first ten customers are not found by adverts. They are won by hand. Where to find them, what to ask, and why praise is worth nothing.',
  level: 2,
  poster: 8,
  voice: 'female',
  scenes: [
    {
      title: 'The product is ready. Nobody comes',
      svg: s1,
      lines: [
        'The product is finished. The website is live. And then, nothing happens. No orders, no calls.',
        'This is the most common way for a young company to die. In studies of failed start-ups, the reason named most often is not money, and not the competition. It is: nobody needed it.',
        'The way out is not more marketing. The first ten customers are not found by adverts. They are won by hand, one by one, by the founder.',
        'Today: where to find them, how to talk to them, and why these ten are worth far more than the money they pay.',
        'The examples are about companies that sell to other companies. But most of it holds for any new business.',
      ],
    },
    {
      title: 'Why the first ten are special',
      svg: s2,
      lines: [
        'Why are the first ten so special? Because they do something unreasonable. They buy a half-finished product from a company that nobody knows.',
        'So they cannot be reached like normal customers. An advert needs trust that you do not have yet, and data that you do not have yet.',
        'And their real value is not the money. It is three other things.',
        { text: 'They teach you what the problem really is. They give you proof that you can show to the next customer. And they give you the words that your website will need.', de: [['founder-led sales', 'Vertrieb durch die Gründer']] },
        'Nobody else can collect this. Not an agency, and not a sales person you hire. Only you.',
      ],
    },
    {
      title: 'Things that do not scale',
      svg: s3,
      lines: [
        { text: 'There is a famous piece of advice for founders: do things that do not scale.', de: [['to scale', 'skalieren']] },
        'The founders of the payment company Stripe are the classic example. When someone said, sounds interesting, they did not send a link.',
        'They said: give me your laptop. And they installed the product on the spot.',
        'The founders of Airbnb went from door to door in New York, met their hosts in person, and helped them make their listings better.',
        'With a thousand customers, that is impossible. With none, it is the only thing that works.',
        'It feels embarrassing, and it is slow. That is exactly why your larger competitors will never do it.',
      ],
    },
    {
      title: 'Who exactly?',
      svg: s4,
      lines: [
        'So where do you start? With a decision: who exactly?',
        { text: 'Not small companies. But, for example, dental practices with three to ten staff in your region. That is the positioning from the first business episode.', de: [['target group', 'Zielgruppe']] },
        'Then write a list. Fifty real names, with one person to contact for each.',
        'Narrow has three advantages. They all have the same problem. They describe it in the same words. And they know each other.',
        'If you cannot write the list, the group is still too vague.',
      ],
    },
    {
      title: 'Start where trust already exists',
      svg: s5,
      lines: [
        'Next: in which order do you contact them? Start where trust already exists.',
        'First circle: people who know you. Former colleagues, former clients, people from your field.',
        { text: 'Second circle: people they can introduce you to. A warm introduction opens doors that a cold message never will.', de: [['warm introduction', 'persönliche Empfehlung']] },
        'Third: places where your group meets. Trade fairs, associations, online forums. And only then, fourth: messages to strangers.',
        'When you ask for an introduction, be precise. Not: do you know anyone? But: do you know two practice owners who complain about their scheduling?',
        'Most founders skip the first two circles, because asking people they know feels awkward. It is still by far the shortest way.',
      ],
    },
    {
      title: 'The conversation before the sale',
      svg: s6,
      lines: [
        'Now you sit across from someone on your list. The biggest mistake comes right at the start: you present your idea.',
        'Do not. A well-known little book on this is called The Mom Test. Its point: ask your mother whether your idea is good, and she will say yes. So will most polite people.',
        { text: 'So ask in a way that even your mother could not lie to you. Talk about their life, not about your idea.', de: [['customer interview', 'Kundengespräch']] },
        'Ask about the past, not the future. Not: would you use this? But: when did this last happen, and what did you do then?',
        'And listen more than you talk. As a rule of thumb: if you speak more than a third of the time, you are selling, not learning.',
        'A good sign is when they start to tell stories, with names, dates and numbers. A bad sign is when they talk about what people in general would want.',
      ],
    },
    {
      title: 'Praise is worth nothing',
      svg: s7,
      quiz: {
        q: 'After four talks, a founder has heard these four answers. Which one is the strongest sign of real demand?',
        options: [
          { text: '“Send me the contract for the pilot. I will pay the deposit.”', correct: true, why: 'Money is the hardest commitment. This person gives up something real now, for a product that is not even finished. That is as strong as a signal gets.' },
          { text: '“Come back next week and show it to my business partner.”', why: 'This is a real commitment of time and reputation, and a good result. But it is one step before money. The partner can still say no.' },
          { text: '“This is brilliant. Everyone in our industry needs this.”', why: 'It is praise, and praise costs nothing. Note also that it speaks about everyone else, not about the speaker\'s own problem or wallet.' },
          { text: '“I would definitely use it once it is finished.”', why: 'It is a promise about the future, and it costs nothing today. People are honestly wrong about what they will do later.' },
        ],
        explain: 'Imagine you are planning a party, and you ask four friends whether they will come. The first one says: brilliant idea, everyone will love it. The second: I will definitely come, if I am free. The third: I will ask my wife tonight and tell you tomorrow. The fourth: here are twenty euros for the drinks, and I will bring the speakers. Who will be there? You would bet on the fourth, perhaps on the third, and on nobody else. Words about how good something is, or about what someone will do some day, cost nothing. A step that costs time, reputation or money is different, and money is the clearest. Rank what you hear by what it costs the other person.',
      },
      lines: [
        'At the end of such a talk, you often hear: great idea, I would buy that. It feels wonderful. And it is worth nothing.',
        { text: 'Praise costs nothing. What counts is a commitment: something that costs the other person a little.', de: [['commitment', 'Zusage (Verbindlichkeit)']] },
        'Time: a second meeting, with the boss in the room. Reputation: an introduction to a colleague.',
        { text: 'Or money: a deposit, an advance order, or a signed letter of intent.', de: [['letter of intent', 'Absichtserklärung']] },
        'If a conversation ends without any next step, it was a nice chat. Not a sales talk.',
      ],
    },
    {
      title: 'A real problem, or a polite one?',
      svg: s8,
      quiz: {
        q: 'A café owner says: “Staff planning is a nightmare!” Asked what she does about it, she says: “Nothing, really. We manage.” What does this tell you?',
        options: [
          { text: 'It annoys her, but not enough to pay for a solution', correct: true, why: 'This is the strongest of the four signs, turned around. A problem that really hurts makes people try something. She has tried nothing.' },
          { text: 'She is an ideal first customer: nothing is in your way', why: 'No rival product sounds like an open door. But the real rival here is doing nothing, and she has been choosing it happily for years.' },
          { text: 'You must show her how much money she is losing', why: 'That can work later, with a known product. For your first ten, it is too expensive. Look for people who already feel the pain.' },
          { text: 'She did not understand, so the question should be repeated', why: 'She understood, and she answered honestly. The answer is just not the one a founder hopes for. Asking again would only produce politeness.' },
        ],
        explain: 'Think of a dripping tap. One neighbour says: it drives me mad, it has been dripping for a year. Has he called a plumber? No. Has he bought a new washer? No. He has put a cloth in the sink, and he sleeps fine. Another neighbour has already tried two washers, watched a video, and asked the caretaker twice. Which one will pay a plumber tomorrow morning? Complaining is free, so it tells you little. What people have already done tells you a lot. The café owner is the first neighbour. Her words say nightmare, but her behaviour says: I can live with this. For your first customers, trust the behaviour.',
      },
      lines: [
        'How do you tell a real problem from a polite one? There are four signs.',
        'One: they have already tried to solve it. With a spreadsheet, with an extra helper, with a tool they dislike.',
        'Two: they can tell you what it costs them, in hours or in money. Three: the person you talk to can decide, or can bring you to the one who does.',
        'Four: it is urgent. It is among the three things that annoy them most right now.',
        'The first sign is the strongest. If a problem is real, people do not wait for you. If they have never tried anything, it does not hurt enough.',
      ],
    },
    {
      title: 'The numbers game',
      svg: s9,
      quiz: {
        q: 'Of 80 people contacted, half agree to talk. One talk in four leads to a pilot, and half of the pilots become customers. How many contacts are needed for 10 customers?',
        options: [
          { text: 'About 160 contacts', correct: true, why: '80 contacts give 40 talks, 10 pilots and 5 customers. So one customer takes 16 contacts, and ten customers take 160.' },
          { text: 'About 80 contacts', why: 'That counts the 10 pilots as customers. But only half of the pilots turn into customers, so 80 contacts bring 5, not 10.' },
          { text: 'About 100 contacts', why: 'That assumes one customer for every ten contacts. Here it is one for every sixteen: 80 contacts end in 5 customers.' },
          { text: 'About 320 contacts', why: 'That halves once too often. 80 contacts lead to 5 customers. For 10 customers you need twice as many contacts, not four times.' },
        ],
        explain: 'Walk down the steps one at a time. 80 people are contacted. Half agree to talk: 40 talks. One talk in four leads to a pilot: 10 pilots. Half of the pilots become customers: 5 customers. So 80 contacts bring 5 customers, and 10 customers need twice that, 160. It works like sieving sand for gold. Each sieve keeps only a part of what was in the one above. You cannot make the sieves much finer in a week. But you can decide how much sand you pour in at the top. That is why the number of contacts is the one thing a founder fully controls, and why counting backwards from the goal is so useful.',
      },
      lines: [
        'Now some honest arithmetic. Winning customers by hand is a numbers game.',
        { text: 'A typical picture for messages to strangers, not a law: of 100 people, 10 reply, 5 agree to talk, and 1 or 2 buy.', say: 'A typical picture for messages to strangers, not a law: of a hundred people, ten reply, five agree to talk, and one or two buy.', de: [['conversion rate', 'Abschlussquote']] },
        'With warm introductions, the numbers are several times better. But even then, most conversations do not end in a sale.',
        'So ten customers can mean hundreds of contacts. Most founders write to twenty people, get two polite answers, and conclude: nobody wants this.',
        'They did not have a product problem. They had a counting problem.',
      ],
    },
    {
      title: 'The first message',
      svg: s10,
      lines: [
        'What do you write to a stranger? Four short parts, and nothing else.',
        'One: why you are writing to exactly this person. Two: the problem, in the words that your earlier talks gave you.',
        'Three: one line that shows you are worth ten minutes. A result, a name, your own years in the field.',
        'Four: a small request. Not: buy this. But: could I ask you three questions on the phone next week?',
        'No list of features, no attachment, no brochure. A message that looks like work to read is not read.',
        'And follow up. Many answers come only after the second or third friendly reminder. Silence is not a no.',
      ],
    },
    {
      title: 'Sell before it is finished',
      svg: s11,
      lines: [
        'You do not need a finished product to sell. Often it is better if you do not have one.',
        'Show a sketch, or a few screens. Or do by hand what the product will do later. The customer gets the result, and you learn every step.',
        { text: 'Then ask for a paid pilot. A small project, with a clear goal and a fixed price.', de: [['pilot project', 'Pilotprojekt']] },
        'This is the hardest test, and the most useful one. Someone who will not pay a small sum now will not pay a large one later.',
        'A well-known food delivery company started exactly like this: one simple web page with menus, and the founders drove the meals out themselves.',
      ],
    },
    {
      title: 'Charge from the start',
      svg: s12,
      lines: [
        'Should the first customers get it for free? It is tempting. And it is usually a mistake.',
        'Free users give friendly feedback. Paying users give honest feedback. And a free pilot has no owner on the other side. It quietly dies.',
        'So charge from the start. It can be a reduced price, and you can say openly what you want in return.',
        'Regular feedback, permission to use their name, and a short written statement if it works. That is a fair deal, and both sides know it.',
        'And you learn something that no free pilot can tell you: whether anyone is willing to pay at all.',
      ],
    },
    {
      title: 'Do the work for them',
      svg: s13,
      lines: [
        'When someone says yes, your work is not over. It starts.',
        'Set everything up for them. Bring their data in. Sit next to them the first time they use it. This is the laptop trick from the beginning.',
        'It costs hours that you do not have. But your first customers must succeed, visibly. Your next ten sales depend on their story.',
        'And while you sit there, you see where they hesitate, what they ignore, and what they are missing. No survey gives you that.',
      ],
    },
    {
      title: 'From one to ten',
      svg: s14,
      lines: [
        { text: 'How do you get from one customer to ten? Through the first one.', de: [['referral', 'Weiterempfehlung']] },
        'Ask at the right moment: when something has just worked, and they are pleased.',
        'And ask precisely. Not: tell your friends about us. But: who else do you know with this problem? Would you write them two lines, and put me in copy?',
        { text: 'Then ask for a few sentences in writing, with a number in them if possible. Three hours saved a week says more than: a great tool.', de: [['case study', 'Fallstudie']] },
        'In a narrow group, such a story travels by itself. That is the reward for choosing narrow at the start.',
      ],
    },
    {
      title: 'What you learn',
      svg: s15,
      lines: [
        'After every conversation, write three things down.',
        'The exact words they used for the problem. What they used before you. And the reason why they hesitated.',
        { text: 'After ten customers, you will see patterns. Who buys fastest. Which sentence makes people nod. Which objection comes every time.', de: [['objection', 'Einwand']] },
        'This list is your later marketing. The website, the adverts, the sales pitch for your first employee: all of it is written with these words.',
        'It takes five minutes after each call. After three months, it is worth more than any market study.',
      ],
    },
    {
      title: 'Five common mistakes',
      svg: s16,
      lines: [
        'Five mistakes are especially common in this phase.',
        'Hiding behind the product: one more feature, then I will start selling. And talking only to friendly people who will never buy.',
        'Giving it away for free. And taking every customer, even those who pull the product in ten directions.',
        'And hiring a sales person too early. A sales person repeats a recipe. In the beginning, there is no recipe yet. Finding it is your job.',
        'All five have the same root. They avoid the uncomfortable part, which is asking a stranger for money.',
      ],
    },
    {
      title: 'When to stop doing it by hand',
      svg: s17,
      quiz: {
        q: 'A founder has three paying customers: a bakery, a law firm and a gym. Each one asks for different features. What should she do next?',
        options: [
          { text: 'Pick the group where selling was easiest, and find more', correct: true, why: 'Three customers from three worlds give no pattern. Ten from one world do. With one group, the words, the objections and the features start to repeat.' },
          { text: 'Build all the requested features, so that all three stay', why: 'It keeps three customers happy for now. But it pulls the product in three directions, and the next customer from a fourth world adds a fourth.' },
          { text: 'Hire a sales person to win more customers of every kind', why: 'A sales person needs a recipe to repeat. With three unlike customers, there is no recipe yet, so the hire would only guess, at her cost.' },
          { text: 'Advertise widely, to see which kind of company responds', why: 'It sounds like a test. But adverts need a clear message for a clear group. She already has better evidence: three real sales to compare.' },
        ],
        explain: 'Imagine a cook who has three guests on the first evening. One wants sushi, one wants pizza, one wants a vegan curry. He could try to cook all three, every evening. He would need three sets of ingredients and three kinds of skill, and he would be mediocre at each. Or he could ask himself: which of the three was easy to please, paid gladly, and has friends with the same taste? Then he becomes the best curry place in the street. The other two guests may leave, and that is a real loss. But a kitchen with one clear dish can be learned, repeated, and one day handed to a second cook. That is what a recipe means, in the kitchen and in sales.',
      },
      lines: [
        'When can you stop doing all of this by hand? When it has become boring.',
        'When you can say in two sentences who buys, and why. When the same pitch works again and again. When the objections no longer surprise you.',
        'Then you have a recipe. And a recipe can be handed over: to an employee, to an advert, to a website.',
        'Not before. Whoever scales earlier only multiplies the guessing.',
      ],
    },
    {
      title: 'The short version',
      svg: s18,
      lines: [
        'The short version. The first ten customers are won by hand, by the founder, one by one.',
        'Choose a narrow group, write a list of real names, and start where trust already exists.',
        'In the conversation, ask about their past, not about your idea. Praise is worth nothing. A next step that costs them something is worth a lot.',
        'Charge from the start, do the set-up for them, and ask happy customers for names.',
        'Tomorrow we turn to innovation: mRNA beyond vaccines.',
      ],
    },
  ],
  takeaways: [
    'The first ten customers are won by hand, by the founder. Their value is learning, proof and words, more than money.',
    'Choose a narrow group and write a list of about fifty real names. Start with people who know you, then their introductions, then strangers.',
    'In a conversation, ask about their life and their past, not about your idea or their future. Listen more than you talk.',
    'Praise is worth nothing. Count commitments: time, reputation or money. The strongest sign of a real problem is that they already tried to solve it.',
    'It is a numbers game: count backwards from ten customers to the contacts you need. Most founders stop far too early.',
    'Charge from the start, do the set-up yourself, ask happy customers for names, and write down their exact words.',
  ],
  sources: [
    'Paul Graham (2013): Do Things that Don’t Scale (Stripe, Airbnb)',
    'Rob Fitzpatrick (2013): The Mom Test',
    'CB Insights: analyses of start-up post-mortems (“no market need” named in roughly 35 to 42% of cases, depending on the edition)',
    'Steve Blank (2005): The Four Steps to the Epiphany (customer development)',
    'The funnel numbers, the rule of a third and the list of fifty are rules of thumb and illustrations, not study results',
  ],
};
