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
const who = (y, what, by, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="40" rx="10" class="fp"/><text x="40" y="${y + 25}" class="ts">${what}</text><text x="360" y="${y + 25}" class="end ts tb f${c}">${by}</text></g>`;
const tier = (y, w, c, t) => `<rect x="${200 - w / 2}" y="${y}" width="${w}" height="34" rx="10" class="fp s${c}"/><text x="200" y="${y + 22}" class="mid ts">${t}</text>`;
const col = (x, bc, head) => `<rect x="${x}" y="44" width="170" height="150" rx="14" class="fp s${bc}"/><text x="${x + 85}" y="72" class="mid tm tb f${bc}">${head}</text>`;
const li = (x, y, t, cls = '') => `<text x="${x + 85}" y="${y}" class="mid ts ${cls}">${t}</text>`;

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a familiar story (invented, but typical)</text>
<text x="200" y="54" class="mid ts" ${L(0, 'up', { d: 3 })}>a founder: 15 customers won alone · exhausted</text>
<g ${L(1, 'up')}>${rbox(24, 70, 352, 'hires a star from a famous corporation', 'b')}</g>
<g ${L(2, 'up')}>
  <path d="M40 160 H360" class="fn sm s3"/><circle cx="40" cy="160" r="7" class="fb"/><circle cx="360" cy="160" r="7" class="fc"/>
  <text x="34" y="184" class="ts fm">month 0</text><text x="366" y="184" class="end ts fm">month 9</text>
  <text x="366" y="144" class="end tm tb fc">deals: 0</text>
  <text x="200" y="216" class="mid ts fc">a year of salary and a year of growth: gone</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="252" class="mid ts">nobody was lazy</text>
  <text x="200" y="276" class="mid ts tb fb">the mistake came before day one</text>
</g>
${chips([['when', 24, 70], ['whom', 100, 70], ['how to pay', 176, 96], ['what to keep', 278, 98]], 300, 4, 'fb')}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>three wrong reasons to hire</text>
${q(40, '1', '“I hate selling”', 0, { d: 2 })}
${q(90, '2', '“sales are weak, a pro will fix it”', 1)}
${q(140, '3', '“a real company has a sales team”', 2)}
<g ${L(3, 'up')}>
  <text x="200" y="218" class="mid ts">a salesperson repeats a way that works</text>
  <text x="200" y="240" class="mid ts tb fc">and does not invent one</text>
</g>
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fd">a working recipe × a salesperson = more sales</text>
  <text x="200" y="302" class="mid ts fc">no recipe × a salesperson = costs</text>
  <text x="200" y="338" class="mid ts fm">an amplifier needs a song</text>
</g>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the founder’s unfair advantages</text>
<g ${L(0, 'up', { d: 2 })}>${col(24, 'b', 'the founder')}</g>
<g ${L(1, 'up')}>${li(24, 100, 'knows every detail')}${li(24, 124, 'can change the price')}</g>
<g ${L(2, 'up')}>${li(24, 148, 'carries the title')}</g>
<g ${L(3, 'up')}>${li(24, 172, 'believes in it most')}</g>
<g ${L(4, 'up')}>
  ${col(206, 'm', 'a hired seller')}${li(206, 112, 'has the playbook')}${li(206, 136, 'and nothing else', 'fm')}
  <text x="200" y="236" class="mid ts fm">so the real test is:</text>
  <text x="200" y="264" class="mid ts tb fb">can a normal, capable person sell it?</text>
</g>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>three signals that it is time</text>
${row(40, '1', 'deals are repeatable', 'same customer, problem, steps, price', 1)}
${row(108, '2', 'you can write it down', 'how a deal happens, on one page', 3)}
${row(176, '3', 'you are the bottleneck', 'more good leads than hours', 4)}
${box(256, 'rough guide: 10 to 20 customers closed yourself', 2)}`;

// ---------- 5 ----------
const pl = (y, t) => `<circle cx="80" cy="${y - 4}" r="3" class="fb"/><text x="92" y="${y}" class="ts">${t}</text>`;
const s5 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the playbook: one page, written by you</text>
<g ${L(0, 'up', { d: 2 })}><rect x="60" y="38" width="280" height="226" rx="12" class="fp si"/></g>
<g ${L(1, 'up')}>${pl(72, 'the ideal customer')}${pl(96, 'what makes them start looking')}</g>
<g ${L(2, 'up')}>${pl(130, 'the questions you ask')}${pl(154, 'objections, and answers that work')}</g>
<g ${L(3, 'up')}>${pl(188, 'price, and the discount limit')}${pl(212, 'steps to the signature')}${pl(236, 'how long it takes')}</g>
<g ${L(4, 'up')}>
  <text x="200" y="302" class="mid ts fc">hard to write?</text>
  <text x="200" y="328" class="mid ts tb fb">then it is too early to hire</text>
</g>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>whom to hire: not the star</text>
<g ${L(1, 'up')}>${col(24, 'c', 'the star had')}${li(24, 100, 'a brand opens doors')}${li(24, 124, 'leads from marketing')}${li(24, 148, 'finished material')}</g>
<g ${L(2, 'up')}>${li(24, 178, 'with you: none of it', 'fc tb')}</g>
<g ${L(3, 'up')}>${col(206, 'd', 'the builder')}${li(206, 100, 'is curious')}${li(206, 124, 'has sold the unknown')}</g>
<g ${L(4, 'up')}>
  ${li(206, 148, 'finds own leads')}${li(206, 172, 'tells you the truth')}
  <text x="200" y="232" class="mid ts fm">often younger and cheaper than the star</text>
</g>`;

// ---------- 7 ----------
const step = (x, y, n, t, c) => `<rect x="${x}" y="${y}" width="110" height="${250 - y}" rx="10" class="fp s${c}"/><text x="${x + 55}" y="${y + 24}" class="mid tm tb f${c}">${n}</text><text x="${x + 55}" y="${y + 44}" class="mid ts">${t}</text>`;
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>not a boss first, either</text>
<text x="200" y="54" class="mid ts" ${L(1, 'up')}>a head of sales builds a team around a recipe</text>
<text x="200" y="78" class="mid ts fc" ${L(2, 'up')}>no team yet · the recipe is one page old</text>
<g ${L(3, 'up')}>${step(24, 196, '1', 'founder sells', 'm')}${step(145, 150, '2', 'sellers sell', 'b')}</g>
<g ${L(4, 'up')}>
  ${step(266, 104, '3', 'a head of sales', 'a')}
  <text x="200" y="284" class="mid ts tb fb">first sell, then sellers, then a leader</text>
</g>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>two, not one</text>
<text x="200" y="50" class="mid ts" ${L(0, 'up', { d: 2 })}>sounds expensive, saves money</text>
<text x="200" y="84" class="mid ts tb fc" ${L(1, 'up')}>one seller fails: why?</text>
${chips([['the person?', 24, 104], ['the playbook?', 136, 120], ['the market?', 264, 112]], 98, 2)}
<text x="200" y="166" class="mid ts fm" ${L(3, 'up')}>with two, you can compare</text>
${who(178, 'one sells, one does not', 'the person', 'b', 3, { d: 2 })}
${who(224, 'both fail', 'your recipe', 'c', 3, { d: 5 })}
<g ${L(4, 'up')}>
  <text x="200" y="302" class="mid ts">cash for one only? Then hire one</text>
  <text x="200" y="326" class="mid ts fm">but a single result proves little</text>
</g>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>what it really costs</text>
${chips([['salary', 24, 70], ['commission', 100, 96], ['tools', 202, 64], ['your time', 272, 104]], 38, 0, '', 2)}
<g ${L(1, 'up')}>
  <path d="M50 104 V230 H352" class="fn sm s1"/>
  <path d="M50 170 H348" class="fn sc s3"/><text x="58" y="160" class="ts fc">cost per month</text>
</g>
<g ${L(2, 'up')}>
  <path d="M50 228 C150 226 200 190 348 118" class="fn sa s3"/><text x="348" y="106" class="end ts fa">sales</text>
  <path d="M248 172 V230" class="fn sm s1 dash"/><text x="248" y="250" class="mid ts tb">month 6</text>
  <text x="58" y="250" class="ts fm">a sketch</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="290" class="mid tm tb fb">6,000 € × 6 months = 36,000 €</text>
  <text x="200" y="312" class="mid ts fm">an example: paid before the return</text>
</g>
<text x="200" y="344" class="mid ts" ${L(4, 'up')}>a valley you must be able to cross</text>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the target: a quota</text>
<g ${L(1, 'up')}>
  <text x="200" y="52" class="mid ts">derive it from your own results</text>
  ${rbox(24, 64, 352, 'you closed 4 a month → do not demand 12', 'b')}
</g>
<g ${L(2, 'up')}>
  ${rbox(24, 126, 100, 'revenue')}<text x="137" y="152" class="mid tm tb">−</text>${rbox(150, 126, 100, 'delivery cost')}<text x="263" y="152" class="mid tm tb">=</text>${rbox(276, 126, 100, 'gross margin', 'd')}
</g>
<g ${L(3, 'up')}>
  <text x="200" y="208" class="mid ts">gross margin from their deals, per year</text>
  <text x="200" y="236" class="mid tm tb fb">≥ several times their full cost</text>
  <text x="200" y="258" class="mid ts fm">a rule of thumb</text>
</g>
${box(284, 'sum does not work? Fix price or product', 4, {}, 'ts tb fc', 'sc')}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>how to pay</text>
<g ${L(0, 'up', { d: 2 })}>
  <rect x="24" y="40" width="200" height="34" rx="8" class="fb"/><text x="124" y="62" class="mid ts tb fk">fixed base salary</text>
  <rect x="224" y="40" width="152" height="34" rx="8" class="fa"/><text x="300" y="62" class="mid ts tb fk">commission</text>
</g>
<text x="200" y="102" class="mid ts fm" ${L(1, 'up')}>US software: half and half · Germany: more fixed</text>
${q(122, '1', 'simple enough for mental arithmetic', 2)}
${q(172, '2', 'pay for what you want: cash, margin', 3)}
${q(222, '3', 'no ceiling on commission', 4)}`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>the first ninety days</text>
<text x="200" y="48" class="mid ts fc" ${L(0, 'up', { d: 2 })}>worst start: a laptop, a list, good luck</text>
${row(62, '30', 'listen', 'your calls · customers · the product', 1)}
${row(130, '60', 'swap seats', 'they lead, you listen · own pipeline', 2)}
${row(198, '90', 'alone', 'first own deals · improves the playbook', 3)}
<text x="200" y="298" class="mid ts tb fb" ${L(4, 'up')}>write the three steps down as goals</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what you hand over, what you keep</text>
<g ${L(1, 'up')}>${col(24, 'm', 'hand over')}${li(24, 104, 'finding leads')}${li(24, 130, 'first calls')}${li(24, 156, 'standard deals')}</g>
<g ${L(2, 'up')}>${col(206, 'b', 'keep')}${li(206, 104, 'the largest deals')}${li(206, 130, 'the strangest deals')}${li(206, 156, 'weekly customer talks')}</g>
<g ${L(3, 'up')}>
  <text x="200" y="228" class="mid ts">sales = income + truth about the market</text>
  <text x="200" y="252" class="mid ts fc">stop listening: blind within a year</text>
</g>
${box(276, 'handing over ≠ walking away', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="24" class="mid ts fm" ${L(0, 'up')}>reading the early signs</text>
<text x="200" y="48" class="mid ts" ${L(0, 'up', { d: 2 })}>revenue comes late: ramp-up, then sales cycle</text>
<g ${L(1, 'up')}>${tier(64, 320, 'b', 'real conversations per week')}${tier(106, 250, 'b', 'serious opportunities')}</g>
<g ${L(2, 'up')}>${tier(148, 190, 'b', 'moving forward?')}</g>
<g ${L(0, 'up', { d: 5 })}>${tier(190, 130, 'm', 'deals: late')}</g>
<text x="200" y="264" class="mid ts tb fb" ${L(3, 'up')}>month 3 to 4: a clear direction?</text>
<g ${L(4, 'up')}>
  <text x="200" y="298" class="mid ts tb fc">pointing down? Act</text>
  <text x="200" y="322" class="mid ts fm">waiting out of politeness helps nobody</text>
</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>if it fails: which of three?</text>
${chips([['the person', 24, 104], ['the playbook', 136, 116], ['the market', 260, 116]], 42, 1)}
${box(98, 'could I still close these deals myself?', 2, {}, 'ts tb fb', 'sb')}
<g ${L(3, 'up')}>
  <text x="109" y="168" class="mid ts tb fd">yes</text>
  ${card(24, 178, 88, 'd', 'd', 'the person', 'or the onboarding', 'train better, rehire')}
</g>
<g ${L(4, 'up')}>
  <text x="291" y="168" class="mid ts tb fc">no</text>
  ${card(206, 178, 88, 'c', 'c', 'recipe or market', 'do not hire again', 'sell yourself')}
  <text x="200" y="304" class="mid ts fm">until the pattern returns</text>
</g>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="28" class="mid ts fm" ${L(0, 'up')}>other first hires</text>
${row(40, '1', 'a sales assistant', 'offers, follow-ups, appointments', 1, {}, 'a')}
${row(108, '2', 'a door opener', 'books meetings, you still close', 2, {}, 'a')}
${row(176, '3', 'a commercial agent', 'commission only · check the law first', 3, {}, 'a')}
<g ${L(4, 'up')}>
  <text x="200" y="276" class="mid ts tb fb">remove your real bottleneck</text>
  <text x="200" y="300" class="mid ts fm">that is not always closing</text>
</g>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'repeat what works, never search for it', 0)}
${box(84, 'signals: repeatable, written down, bottleneck', 1)}
${box(134, 'a builder, not a star or a boss · two if you can', 2)}
${box(184, 'half a year of cost · simple pay · stay close', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Inventions that shape the future</text>
  <text x="200" y="306" class="mid tm tb">gene editing after CRISPR</text>
</g>`;

export default {
  id: '2026-12-16-business-06',
  date: '2026-12-16',
  area: 'business',
  series: 'Growing a company',
  episode: 6,
  title: 'Hiring a sales person: when selling stops being the founder\'s job',
  hook: 'Many founders hire an experienced sales star, and nine months later have no deals and no star. Three signals that it is time, the type of person who works, what it costs before it pays, and what a founder must never hand over.',
  level: 2,
  poster: 3,
  voice: 'male',
  scenes: [
    {
      title: 'A familiar story',
      svg: s1,
      lines: [
        'Here is a story that happens in thousands of young companies. A founder has won her first fifteen customers alone, and she is exhausted.',
        'So she hires a star: fifteen years of sales at a famous corporation, a high salary, a company car.',
        'Nine months later, the star has closed nothing, and leaves. A year of salary is gone, and so is a year of growth.',
        'Nobody was lazy, and nobody was stupid. The mistake was made before the first day of work.',
        'Today: when to hire your first salesperson, whom to hire, how to pay, and what you must never hand over.',
      ],
    },
    {
      title: 'The wrong reasons',
      svg: s2,
      lines: [
        'First, the wrong reasons to hire. Number one: I hate selling, and I want it off my desk.',
        'Number two: sales are not going well, so a professional should fix it.',
        'Number three: an investor or a friend says that a real company has a sales team.',
        'All three lead to the same result. A salesperson does not invent a way to sell. A salesperson repeats a way that already works.',
        'Think of an amplifier. It makes a good song louder. If there is no song yet, it has nothing to amplify.',
      ],
    },
    {
      title: 'Founder magic',
      svg: s3,
      lines: [
        'Why can a founder sell what a hired professional cannot? Because the founder has unfair advantages.',
        'She knows every detail of the product. She can change the price, or promise a new feature, in the middle of a call.',
        'She carries the title. Customers feel honoured, and they trust the person who owns the problem.',
        'And she believes in it more than anyone else ever will.',
        'A hired person has none of this. So the real question is not: can it be sold? It is: can a normal, capable person sell it, without the magic?',
      ],
    },
    {
      title: 'Three signals',
      svg: s4,
      lines: [
        'So when is the right moment? Look for three signals.',
        { text: 'One: your deals have become repeatable. The last ten looked alike: the same kind of customer, the same problem, similar steps, a similar price.', de: [['repeatable', 'wiederholbar']] },
        'As a rough guide, experienced founders say: close ten to twenty customers yourself first.',
        'Two: you can write it down. If you cannot explain on one page how a deal happens, nobody can copy it.',
        { text: 'Three: you are the bottleneck. There are more good leads than you have hours, and deals die because you answer too late.', de: [['bottleneck', 'Engpass']] },
      ],
    },
    {
      title: 'The playbook',
      svg: s5,
      quiz: {
        q: 'Which is the best sign that it is time to hire a first salesperson?',
        options: [
          { text: 'Your last deals all followed one pattern', correct: true, why: 'A salesperson repeats what works. If your recent deals looked alike, there is a pattern that another person can copy.' },
          { text: 'You dislike selling and want to be rid of it', why: 'That is a wish, not a signal. If there is no proven way to sell yet, a new person has nothing to repeat, and you still have to find it yourself.' },
          { text: 'Sales are weak, so an expert should fix them', why: 'A hired seller rarely discovers how to sell a new product. Without your knowledge and freedom, weak sales usually stay weak, at a higher cost.' },
          { text: 'An investor says that it is about time', why: 'Outside pressure says nothing about your sales process. Only your own deals can show whether there is something to hand over.' },
        ],
        explain: 'Think of a restaurant. The owner has cooked alone for a year, and the guests love one dish. Now she wants a second cook. If she can say exactly how the dish is made, which ingredients, which steps, how long, the new cook can make it tonight, and the kitchen serves twice as many guests. But suppose she still cooks by feeling, and the dish comes out differently every evening. Then the new cook has nothing to follow. He will stand in the kitchen and guess, and the guests will notice. It does not help that she is tired of cooking, or that the food sells badly, or that a friend says a real restaurant has a team. Only one thing matters: is there a recipe that works again and again? In sales, that recipe shows itself when the last deals all look alike.',
      },
      lines: [
        { text: 'That one page has a name: the playbook. Writing it is your job, before anyone is hired.', de: [['playbook', 'Vertriebsleitfaden']] },
        { text: 'It says who your ideal customer is, and what usually makes them start looking for a solution.', de: [['ideal customer profile', 'ideales Kundenprofil']] },
        { text: 'It lists the questions you ask, and the objections you hear again and again, with the answers that work.', de: [['objection', 'Einwand']] },
        'It states the price, and how far a discount may go. And it shows the steps from the first call to the signature, and how long they take.',
        'If writing this page is hard, you have learned something important: it is too early to hire.',
      ],
    },
    {
      title: 'Not the star',
      svg: s6,
      lines: [
        'Now, whom to hire. Back to the star from the famous corporation. Why did she fail?',
        'In her old job, the brand opened every door. Marketing delivered leads. There were brochures, case studies, and a product that everybody knew.',
        'With you, there is none of that. There is a founder, a product with rough edges, and a list of fifteen customers.',
        'You need a different type: a builder. Someone curious, who has already sold something that nobody knew.',
        'Someone who finds their own leads, writes their own emails, and tells you honestly what customers say. This person is often younger and cheaper than the star.',
      ],
    },
    {
      title: 'Not a boss, either',
      svg: s7,
      lines: [
        'A second classic mistake is to hire a head of sales first.',
        'A head of sales is a manager. Their strength is to take a recipe that works, and to build a team around it.',
        'But at this stage there is no team to lead, and your recipe is one page old.',
        'Your first hire must sell personally, every day. The manager comes later, when two or three salespeople are succeeding.',
        'The order is: first the founder sells. Then sellers sell. Then someone leads the sellers.',
      ],
    },
    {
      title: 'Two, not one',
      svg: s8,
      lines: [
        'Here is a piece of advice that sounds expensive and saves money. If you can, hire two salespeople at the same time.',
        'With one person, you run an experiment without a comparison. If she fails, you do not know why.',
        'Was it her? Was it your playbook? Or does the market simply not want this?',
        'With two, you can compare. If one sells and the other does not, it is the person. If both fail, it is your recipe.',
        'If your cash only allows one, hire one. But then remember that a single result proves little.',
      ],
    },
    {
      title: 'What it really costs',
      svg: s9,
      quiz: {
        q: 'Why do many experienced founders advise hiring two salespeople at the same time?',
        options: [
          { text: 'You can compare and see what failed', correct: true, why: 'If one succeeds and one does not, the person was the reason. If both fail, the playbook or the market is the problem. One hire alone cannot show this.' },
          { text: 'Two juniors cost less than one senior', why: 'Cost is not the point, and two people usually cost more. The gain is knowledge: you learn why something works or fails.' },
          { text: 'One of them can manage the other one', why: 'Neither should manage at this stage. Both must sell personally. A manager comes later, when several sellers are succeeding.' },
          { text: 'Customers prefer to meet two people', why: 'They do not sell together. Each works on their own deals, which is exactly what makes the comparison possible.' },
        ],
        explain: 'Imagine you plant one apple tree in a new garden, and after two years it carries no fruit. What do you know? Almost nothing. Maybe this tree was weak. Maybe the soil is wrong. Maybe the garden is too shady for any apple tree. Now imagine you had planted two trees, side by side. If one is full of apples and the other is bare, the garden is fine, and one tree was weak. If both are bare, you need not buy a third tree. You must change the soil. With salespeople, it is the same. One person who fails leaves you with three possible reasons and no way to choose between them. Two people give you a comparison. It is not about saving salary, and it is not about one leading the other or visiting customers together. It is about learning the truth quickly.',
      },
      lines: [
        'Now the money. A salesperson costs more than a salary. Add commission, social contributions, tools, travel, and your own time.',
        { text: 'And the costs start at once, while the sales do not. The time until a new person sells at full speed is called ramp-up time.', de: [['ramp-up time', 'Einarbeitungszeit']] },
        'A large survey of software companies this year found about six months on average. With small, simple deals it is faster. With large ones it is slower.',
        'Do the sum with an example. Six thousand euros a month in total cost, times six months: thirty-six thousand euros, before this person pays for themselves.',
        'You know this picture from the episode on cash flow. It is a valley, and you must be able to cross it.',
      ],
    },
    {
      title: 'The target',
      svg: s10,
      lines: [
        { text: 'How much should a salesperson bring in? That target is called a quota.', de: [['quota', 'Umsatzziel']] },
        'Do not invent it. Derive it from what you achieved yourself. If you closed four deals a month with half of your time, do not demand twelve.',
        { text: 'Then check it against the cost. What matters is not revenue, but what is left after delivering the product: the gross margin.', de: [['gross margin', 'Rohertrag']] },
        'A common rule of thumb: over a year, that margin should be several times the full cost of the person.',
        'If the sum does not work out even with a good salesperson, the problem is your price or your product. It is not the people.',
      ],
    },
    {
      title: 'How to pay',
      svg: s11,
      lines: [
        { text: 'How to pay? Almost always in two parts: a fixed base salary, and a commission on results.', de: [['base salary', 'Fixgehalt'], ['commission', 'Provision']] },
        'In American software firms, half and half is common. In Germany, the fixed part is usually larger.',
        'Three rules. First, keep it so simple that the person can work out their commission in their head.',
        'Second, pay for what you really want. If you need cash, pay when the customer has paid, not when the contract is signed. If discounts hurt you, pay on margin.',
        'Third, put no ceiling on it. If your best seller earns more than you this year, be glad.',
      ],
    },
    {
      title: 'The first ninety days',
      svg: s12,
      quiz: {
        q: 'A new salesperson costs 5,000 euros a month in total and needs 4 months to reach full speed. Roughly how much do you invest before that?',
        options: [
          { text: 'About 20,000 euros', correct: true, why: 'Five thousand euros times four months makes twenty thousand. That is the simple sum, ignoring the few early deals. This money must be available before the return comes.' },
          { text: 'About 5,000 euros', why: 'That is the cost of one month only. The ramp-up lasts four months, and the cost runs in every one of them.' },
          { text: 'About 9,000 euros', why: 'Here the two numbers were added. They must be multiplied: a cost per month, times the number of months.' },
          { text: 'About 40,000 euros', why: 'That would be eight months of cost. With four months of ramp-up, it is half of that.' },
        ],
        explain: 'Think of a new machine in a workshop. You pay the rent for it from the first day. But in the first weeks it is being set up and adjusted, and it produces very little. Only after some time does it run at full speed and earn its rent. Everything you pay until then is your investment. A new salesperson is similar. The cost starts with the first day of work: salary, contributions, tools. The sales come later, because the person must first learn the product, the customers and the playbook. To see how much money you need, multiply. Cost per month, times the months until full speed. Five thousand euros, times four months, makes twenty thousand euros. In real life the person will close a few small deals on the way, so the true figure is a little lower. But for planning your cash, the simple sum is the safe one.',
      },
      lines: [
        'The first weeks decide a great deal. The worst start is a laptop, a list of names, and good luck.',
        'In the first month, the new person listens. They sit in your sales calls, talk to existing customers, and learn the product until they can present it to you.',
        { text: 'In the second month, you swap seats. They lead the calls, you listen and give feedback. And they start to build their own pipeline.', de: [['pipeline', 'Verkaufspipeline']] },
        'In the third month, they close their first deals alone, and they improve your playbook with what they learn.',
        'Write these three steps down as goals. Then both of you know every week whether things are on track.',
      ],
    },
    {
      title: 'What you keep',
      svg: s13,
      lines: [
        'What do you hand over, and what do you keep?',
        'You hand over the daily work: finding leads, first calls, standard deals.',
        'You keep the largest and the strangest deals. And you keep talking to customers every single week.',
        'Because sales is not only income. It is your best source of truth about the market. A founder who stops listening to customers steers blind within a year.',
        'Handing over sales does not mean walking away from it.',
      ],
    },
    {
      title: 'Reading the early signs',
      svg: s14,
      lines: [
        { text: 'How do you know early whether it works? Revenue comes late: first the ramp-up, then the sales cycle.', de: [['sales cycle', 'Verkaufszyklus']] },
        { text: 'So watch leading indicators. How many real conversations per week? How many of them turn into serious opportunities?', de: [['leading indicator', 'Frühindikator']] },
        'Do deals move forward from step to step, or do they get stuck? And how good are the notes and the questions that this person brings back?',
        'After three to four months, you should see a clear direction, even without much revenue.',
        'If it points down, act. Waiting another half year out of politeness helps nobody, least of all a person in the wrong job.',
      ],
    },
    {
      title: 'If it fails',
      svg: s15,
      lines: [
        'And if it fails? Then find out which of three things went wrong.',
        'The person: the wrong type, or too little effort. The playbook: not ready, or badly taught. Or the market: the product is too hard to sell without you.',
        'One question separates them. Could I still close these deals myself, today?',
        'If yes, it was the person or the onboarding. Hire again, and train better.',
        'If no, do not hire again. Go back to selling yourself, until the pattern returns.',
      ],
    },
    {
      title: 'Other first hires',
      svg: s16,
      quiz: {
        q: 'Your new salesperson closes nothing for months. Which question shows best where the problem lies?',
        options: [
          { text: 'Could I still close these deals myself?', correct: true, why: 'If you could, the recipe works and the problem is the person or the training. If you could not, hiring was never the answer.' },
          { text: 'Is the commission rate high enough?', why: 'More commission does not help someone who cannot find a way to sell. Pay steers effort, but it does not create a working recipe.' },
          { text: 'Does the person work enough hours?', why: 'Effort matters, but long hours with a recipe that does not work produce nothing. First check whether the deals can be won at all.' },
          { text: 'Should we lower the price for everyone?', why: 'A price cut is a guess that costs margin on every deal. First find out whether the deals fail because of the seller or because of the offer.' },
        ],
        explain: 'Imagine you lend your car to a friend, and he calls to say that it will not start. Before you blame him, or buy a new battery, or pay him to try harder, there is one simple test. You go there and turn the key yourself. If the engine starts for you, the car is fine, and your friend did something wrong. You show him how. If it does not start for you either, the problem is the car, and no other driver will change that. The same test works in sales. Take a few of the deals that your salesperson could not win, and ask honestly: would I have closed these? If yes, your recipe still works. Then look at the person and at how you trained them. If no, then more commission, longer hours or a lower price will not help. Then the offer itself needs work, and that is your job.',
      },
      lines: [
        'One last thought. A full salesperson is not the only possible first hire.',
        'Often the smartest step is an assistant who takes over offers, follow-ups and appointments. For a small salary, that can double your own selling time.',
        'Or someone who only opens doors and books meetings, while you still close.',
        { text: 'In Germany there is also the commercial agent, paid by commission only. That saves fixed costs. But an agent can have a legal claim to compensation when the contract ends. Get advice first.', de: [['commercial agent', 'Handelsvertreter']] },
        'Choose the form that removes your real bottleneck. That is not always closing.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Hire a salesperson to repeat what works, never to find out what works.',
        'Wait for the three signals: repeatable deals, a written playbook, and you as the bottleneck.',
        'Hire a builder, not a star and not a boss. Two of them, if you can afford it.',
        'Plan for about half a year of cost before the return. Pay simply. And keep talking to customers yourself.',
        'Tomorrow: gene editing after CRISPR. New tools that rewrite single letters of DNA, and the first cures.',
      ],
    },
  ],
  takeaways: [
    'A salesperson repeats a way of selling that already works. If founder sales do not work, a hire will not fix them.',
    'Three signals that it is time: your deals look alike, you can write the process on one page, and you are the bottleneck.',
    'Hire a builder who has sold something unknown, not a corporate star and not a head of sales. Two at once make the result readable.',
    'Plan for the ramp-up: about six months on average in software. Cost per month times months is money you need before the return.',
    'Pay a fixed base plus commission, keep it simple, pay for what you really want (cash, margin), and set no ceiling.',
    'Hand over the daily selling, but keep the big deals and weekly customer conversations. If it fails, ask: could I still close these deals myself?',
  ],
  sources: [
    'SaaStr, “When should I hire my first AE?”: close 10 to 20 customers yourself first; the advice to hire two at once is from the same school of thought (from memory)',
    'First Round Review, Bain Capital Ventures, Heavybit, Techstars, Close.com, Unusual Ventures: guides on the first sales hire and on moving beyond founder-led sales',
    'The Bridge Group, 2026 survey of software sales teams: average ramp-up of about 6.2 months for account executives (as reported by secondary sources)',
    'Pay split, the German habit of a larger fixed part, the margin rule of thumb and the commercial agent’s compensation claim (§ 89b HGB): from general knowledge, not re-checked today. No legal advice',
    'The opening story and all euro figures are invented examples. The cost-and-sales chart is a sketch, not data',
  ],
};
