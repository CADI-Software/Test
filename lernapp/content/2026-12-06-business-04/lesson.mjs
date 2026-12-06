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
const mist = (n, t) => `<circle cx="46" cy="46" r="20" class="fn sc s3"/><text x="46" y="54" class="mid tl tb fc">${n}</text><text x="78" y="42" class="ts fm">mistake ${n}</text><text x="78" y="62" class="tm tb fc">${t}</text>`;
const person = (x, y, c, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" class="f${c}"/><path d="M${x - r * 1.5} ${y + r * 3} q${r * 1.5} ${-r * 2.4} ${r * 3} 0" class="f${c}"/>`;
const line2 = (y, a, v, c = 'i') => `<text x="24" y="${y}" class="ts">${a}</text><text x="376" y="${y}" class="end ts tb f${c}">${v}</text><path d="M24 ${y + 10} H376" class="fn sm s1"/>`;

// ---------- 1: The most expensive decision ----------
const s1 = `
<g ${L(0, 'up')}>
  ${person(150, 70, 'a', 16)}<text x="150" y="140" class="mid ts fm">you</text>
  <text x="200" y="88" class="mid tl fm">+</text>
  ${person(250, 70, 'b', 16)}<text x="250" y="140" class="mid ts fb">number one</text>
</g>
<text x="200" y="182" class="mid tm tb" ${L(1, 'up')}>one person = half the company</text>
<g ${L(2, 'up')}>
  <rect x="24" y="204" width="170" height="60" rx="14" class="fp sd"/><text x="109" y="230" class="mid ts fd tb">the right one</text><text x="109" y="250" class="mid ts">doubles what you can do</text>
  <rect x="206" y="204" width="170" height="60" rx="14" class="fp sc"/><text x="291" y="230" class="mid ts fc tb">the wrong one</text><text x="291" y="250" class="mid ts">costs you half a year</text>
</g>
${box(290, 'today: when, whom, how to choose, how to start', 3)}`;

// ---------- 2: Mistake one ----------
const s2 = `
<g ${L(0, 'up')}>${mist(1, 'hiring to escape')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="88" width="352" height="46" rx="12" class="fp"/><text x="200" y="116" class="mid ts">“I am drowning. Someone must take this off me”</text>
</g>
<g ${L(2, 'up')}>
  <path d="M40 262 H360" class="fn sm s1"/>
  <path d="M40 216 C90 216 100 250 140 250 S 220 176 360 156" class="fn sb s3"/>
  <text x="130" y="282" class="mid ts fc">first: it costs you time</text><text x="306" y="226" class="mid ts fd">later: it gives time</text>
  <text x="46" y="190" class="ts fm">your free time</text>
</g>
${box(298, 'you can only hand over what you understand', 3)}
<text x="200" y="366" class="mid ts fm" ${L(4, 'up')}>hire for work you have done yourself</text>`;

// ---------- 3: Three questions before hiring ----------
const s3 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>before you hire: three questions</text>
${row(46, '1', 'can it be dropped?', 'some work matters to nobody', 1)}
${row(114, '2', 'can it be automated?', 'a tool is cheaper than a salary', 2)}
${row(182, '3', 'can it be bought by the hour?', 'a freelancer, an agency, a part-timer', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">hire only for work that is</text>
</g>
${chips([['recurring', 30, 92], ['at the core', 130, 100], ['enough for a job', 238, 132]], 290, 4, 'fd', 2)}`;

// ---------- 4: What an employee really costs ----------
const s4 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>what an employee really costs</text>
<g ${L(0, 'up', { d: 1.5 })}>${line2(70, 'the salary', '100%')}</g>
<g ${L(0, 'up', { d: 4 })}>${line2(104, 'employer contributions (Germany)', 'about +20%', 'c')}</g>
<g ${L(1, 'up')}>${line2(138, 'desk, laptop, software, recruiting', 'on top', 'c')}${line2(172, 'your own time, in the first months', 'a lot', 'c')}</g>
<g ${L(2, 'up')}>
  <path d="M40 300 H360" class="fn sm s1"/>
  <path d="M40 300 L40 330 L150 330 L150 300" class="fc" style="opacity:.5"/>
  <path d="M150 300 L360 300 L360 236 Z" class="fd" style="opacity:.5"/>
  <text x="95" y="350" class="mid ts fc">first months: minus</text><text x="230" y="250" class="mid ts fd">then: plus</text>
</g>
<text x="200" y="378" class="mid ts fb tb" ${L(3, 'up')}>can you pay for a year, even without growth?</text>`;

// ---------- 5: Mistake two ----------
const s5 = `
<g ${L(0, 'up')}>${mist(2, 'the vague role')}</g>
<g ${L(0, 'up', { d: 3 })}>
  <rect x="24" y="88" width="352" height="46" rx="12" class="fp"/><text x="200" y="116" class="mid ts">“someone who helps with everything”</text><path d="M60 111 H340" class="fn sc"/>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="166" class="mid ts fm">ask instead</text>
  <text x="200" y="190" class="mid ts tb">what should be true in six months,</text><text x="200" y="210" class="mid ts tb">because this person is here?</text>
</g>
${chips([['outcome 1', 40, 100], ['outcome 2', 150, 100], ['outcome 3', 260, 100]], 228, 2, 'fd')}
<text x="200" y="298" class="mid ts" ${L(3, 'up')}>skills follow from outcomes, not the other way</text>
<text x="200" y="330" class="mid ts fb tb" ${L(4, 'up')}>and the candidate knows what the job is</text>`;

// ---------- 6: Mistake three ----------
const s6 = `
<g ${L(0, 'up')}>${mist(3, 'hiring your mirror')}</g>
<g ${L(1, 'up')}>
  ${person(120, 110, 'a', 14)}${person(200, 110, 'a', 14)}${person(280, 110, 'a', 14)}
  <text x="200" y="176" class="mid ts fm">same background, same humour, same school</text>
</g>
<text x="200" y="206" class="mid ts fc" ${L(2, 'up')}>it feels like “fit”</text>
<g ${L(3, 'up')}>
  <text x="200" y="240" class="mid ts">same strengths, same blind spots</text>
</g>
<g ${L(4, 'up')}>
  ${person(160, 280, 'a', 12)}${person(240, 280, 'b', 12)}
  <text x="200" y="344" class="mid ts fb tb">hire for what you are bad at</text>
</g>`;

// ---------- 7: What predicts good work ----------
const pred = (y, t, w, c) => `<text x="24" y="${y}" class="ts">${t}</text><rect x="210" y="${y - 12}" width="${w}" height="14" rx="4" class="f${c}"/>`;
const s7 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>a century of research: what predicts good work?</text>
<g ${L(1, 'up')}>${pred(74, 'structured interview', 160, 'd')}${pred(102, 'a test of job knowledge', 150, 'd')}${pred(130, 'a work sample', 130, 'd')}</g>
<g ${L(2, 'up')}>${pred(174, 'a free, friendly chat', 70, 'c')}${pred(202, 'years of experience', 30, 'c')}</g>
<text x="200" y="244" class="mid ts fm" ${L(2, 'up', { d: 5 })}>the bars are a sketch of the ranking, not data</text>
${box(266, 'the feeling after a nice talk is a weak guide', 3, {}, 'ts tb fc', 'sc')}
<text x="200" y="344" class="mid ts fm" ${L(4, 'up')}>good news: the better methods are cheap</text>`;

// ---------- 8: The structured interview ----------
const s8 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>the structured interview</text>
${row(50, '1', 'the same questions for everyone', 'five or six, written down before', 1)}
${row(118, '2', 'about the past', '“tell me about a time when …”', 2)}
${row(186, '3', 'score each answer, 1 to 5', 'right away, before you discuss', 3)}
<text x="200" y="288" class="mid ts fb tb" ${L(4, 'up')}>first the scores, then the feeling</text>`;

// ---------- 9: The work sample ----------
const s9 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>the work sample</text>
<g ${L(1, 'up')}>
  <rect x="24" y="52" width="352" height="64" rx="14" class="fp sd"/>
  <text x="200" y="78" class="mid ts tb fd">a small piece of the real job</text><text x="200" y="100" class="mid ts">two to four hours, or one trial day</text>
</g>
${chips([['the same task for all', 24, 170], ['paid', 202, 70], ['no puzzles', 280, 96]], 132, 2)}
<g ${L(3, 'up')}>
  <text x="200" y="204" class="mid ts fm">you see more than the result</text>
</g>
${chips([['which questions they ask', 24, 180], ['how they handle gaps', 212, 164]], 216, 3, 'fa', 2)}
<text x="200" y="296" class="mid ts fb tb" ${L(4, 'up')}>the closest look at real work you can get</text>`;

// ---------- 10: References ----------
const s10 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>references, the right way</text>
<text x="200" y="62" class="mid ts fm" ${L(0, 'up', { d: 2.5 })}>call a former boss. Ask precise questions</text>
<g ${L(1, 'up')}>
  <rect x="24" y="80" width="352" height="44" rx="12" class="fp"/><text x="200" y="107" class="mid ts">“what was this person best at?”</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="132" width="352" height="44" rx="12" class="fp"/><text x="200" y="159" class="mid ts">“where did they need support?”</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="184" width="352" height="44" rx="12" class="fp sb"/><text x="200" y="211" class="mid ts tb fb">“would you hire them again?”</text>
</g>
<text x="200" y="270" class="mid ts" ${L(4, 'up')}>listen for the pause before the answer</text>`;

// ---------- 11: How many interviews? ----------
const s11 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>how many rounds?</text>
<g ${L(1, 'up')}>
  ${[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => `<rect x="${40 + i * 40}" y="${150 - [50, 76, 90, 98, 100, 101, 102, 102][i]}" width="28" height="${[50, 76, 90, 98, 100, 101, 102, 102][i]}" rx="4" class="${i < 4 ? 'fd' : 'fm'}"/><text x="${54 + i * 40}" y="170" class="mid ts fm">${n}</text>`).join('')}
  <text x="200" y="198" class="mid ts">after four interviews, more adds almost nothing</text>
</g>
<text x="200" y="232" class="mid ts fc" ${L(2, 'up')}>long processes lose the best candidates</text>
<g ${L(3, 'up')}>
  <rect x="24" y="252" width="352" height="64" rx="14" class="fp sd"/>
  <text x="200" y="278" class="mid ts tb fd">two talks, one work sample, references</text><text x="200" y="300" class="mid ts">all within two weeks</text>
</g>
<text x="200" y="350" class="mid ts fb tb" ${L(4, 'up')}>speed is the advantage of the small firm</text>`;

// ---------- 12: The offer ----------
const s12 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>the offer</text>
<text x="200" y="64" class="mid ts" ${L(1, 'up')}>pay a fair market salary</text>
<text x="200" y="88" class="mid ts fc" ${L(1, 'up', { d: 3 })}>underpaid people leave as soon as they are trained</text>
<text x="200" y="128" class="mid ts fm" ${L(2, 'up')}>what a small company can offer</text>
${chips([['responsibility', 24, 116], ['learning', 148, 84], ['flexible hours', 240, 136]], 140, 2, 'fd', 2)}
${chips([['close to every decision', 100, 200]], 182, 2, 'fd', 6)}
${box(240, 'a share or a bonus? In writing, and clear', 3)}
<text x="200" y="324" class="mid ts fb tb" ${L(4, 'up')}>a vague promise turns into a grudge</text>`;

// ---------- 13: Mistake four ----------
const s13 = `
<g ${L(0, 'up')}>${mist(4, 'no start')}</g>
<text x="200" y="100" class="mid ts fc" ${L(0, 'up', { d: 3 })}>day one: no laptop, no plan, no time</text>
${row(116, '1', 'a plan for the first week', 'who, what, when: written down', 1)}
${row(184, '2', 'one task with a visible result', 'done by the end of week one', 2)}
${row(252, '3', 'goals for 30, 60 and 90 days', 'and half an hour together every week', 3)}
<text x="200" y="350" class="mid ts fb tb" ${L(4, 'up')}>use the trial period: it is there for this</text>`;

// ---------- 14: Delegating ----------
const s14 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>handing over work: two ways to fail</text>
<g ${L(1, 'up')}>
  <rect x="24" y="48" width="170" height="74" rx="14" class="fp sc"/><text x="109" y="76" class="mid ts tb fc">checking every step</text><text x="109" y="100" class="mid ts">they stop thinking</text>
</g>
<g ${L(2, 'up')}>
  <rect x="206" y="48" width="170" height="74" rx="14" class="fp sc"/><text x="291" y="76" class="mid ts tb fc">“you will figure it out”</text><text x="291" y="100" class="mid ts">they drift</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="140" width="352" height="74" rx="14" class="fp sd"/>
  <text x="200" y="168" class="mid ts tb fd">agree on the result and the date</text><text x="200" y="192" class="mid ts">leave the how. Check at fixed points</text>
</g>
${chips([['1 do as I say', 24, 170], ['2 propose, I decide', 206, 170]], 234, 4, '', 0.5)}
${chips([['3 decide, tell me', 24, 170], ['4 decide alone', 206, 170]], 276, 4, '', 3.5)}
<text x="200" y="346" class="mid ts fb tb" ${L(4, 'up', { d: 7 })}>four levels: say which one applies</text>`;

// ---------- 15: Mistake five ----------
const s15 = `
<g ${L(0, 'up')}>${mist(5, 'waiting too long')}</g>
<text x="200" y="104" class="mid ts" ${L(1, 'up')}>“I knew it weeks before I acted”</text>
<g ${L(2, 'up')}>
  <path d="M40 160 H360" class="fn sm"/>
  <circle cx="110" cy="160" r="8" class="fb"/><text x="110" y="142" class="mid ts fb tb">week 4</text>
  <circle cx="200" cy="160" r="8" class="fb"/><text x="200" y="142" class="mid ts fb tb">week 8</text>
  <text x="200" y="192" class="mid ts">a fixed talk: what is good, what is missing, by when</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="214" width="352" height="64" rx="14" class="fp sb"/>
  <text x="200" y="240" class="mid ts tb fb">no change after a clear talk?</text><text x="200" y="262" class="mid ts">part ways: early, fairly, in person</text>
</g>
<text x="200" y="318" class="mid ts fm" ${L(4, 'up')}>the rules differ by country: get advice first</text>`;

// ---------- 16: The first hire sets the culture ----------
const s16 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the first hire sets the culture</text>
<g ${L(1, 'up')}>
  ${person(80, 80, 'a', 13)}${arrow(110, 96, 150, 96, 'm')}${person(180, 80, 'b', 13)}${arrow(210, 96, 250, 96, 'm')}${person(280, 80, 'b', 11)}${person(320, 80, 'b', 11)}
  <text x="200" y="150" class="mid ts">later hires copy the first one, not your slogans</text>
</g>
${chips([['pay on time', 24, 106], ['honest feedback', 138, 130], ['own up', 276, 100]], 176, 2, 'fd')}
<text x="200" y="250" class="mid ts" ${L(3, 'up')}>what you do with number one becomes</text>
<text x="200" y="278" class="mid tm tb fb" ${L(3, 'up', { d: 2 })}>“how we do things here”</text>`;

// ---------- 17: The short version ----------
const s17 = `
${box(34, 'hire for work you understand, not to escape', 0)}
${box(84, 'outcomes first. Not your mirror', 1)}
${box(134, 'same questions, a work sample, references', 2)}
${box(184, 'a real start, clear hand-overs, early talks', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: innovation</text>
  <text x="200" y="306" class="mid tm tb">brain-computer interfaces</text>
</g>`;

export default {
  id: '2026-12-06-business-04',
  date: '2026-12-06',
  area: 'business',
  series: 'Growing a company',
  episode: 4,
  title: 'The first employees: what founders get wrong when hiring',
  hook: 'Your first hire is half the company. Five mistakes founders make, what a century of research says about choosing people, and how to start someone properly.',
  level: 2,
  poster: 6,
  voice: 'male',
  scenes: [
    {
      title: 'The most expensive decision',
      svg: s1,
      lines: [
        'The first employee changes everything. Until now, you did the work. From now on, part of your job is to make someone else succeed.',
        'And the stakes are high. In a company of two, one person is half the company.',
        'The right one doubles what you can do. The wrong one costs you half a year: the search, the training, the mistakes, and the search again.',
        'Today: when to hire, whom to look for, how to choose, and how to start someone properly. With five mistakes that almost every founder makes.',
      ],
    },
    {
      title: 'Mistake one: hiring to escape',
      svg: s2,
      lines: [
        'Mistake one is hiring to escape. You are drowning in work, and you hope that a new person will take the chaos off your desk.',
        'It does not work that way. In the first weeks, a new employee costs you time. You explain, you check, you correct.',
        'Only later does the curve turn, and you get more time back than you put in.',
        'And you can only hand over what you understand yourself. If you cannot describe the work, you cannot judge whether it is done well.',
        'So the rule is: hire for work that you have done yourself for a while. That is the same lesson as with the sales person in the last business episode.',
      ],
    },
    {
      title: 'Three questions before hiring',
      svg: s3,
      lines: [
        'Before you write a job advert, ask three questions about the work you want to hand over.',
        'One: can it simply be dropped? In every company, some work is done out of habit and matters to nobody.',
        'Two: can it be automated? A tool for fifty euros a month is cheaper than any salary.',
        { text: 'Three: can it be bought by the hour? From a freelancer, an agency or a part-timer, without a lasting commitment.', de: [['freelancer', 'freie Mitarbeiter']] },
        'What is left after these three is the real case for a hire: work that keeps coming, belongs to the core of the business, and is enough to fill a job.',
      ],
    },
    {
      title: 'What an employee really costs',
      svg: s4,
      quiz: {
        q: 'A founder offers €4,000 gross a month. Employer contributions add 20%. Equipment and recruiting cost €5,000 once. What does the first year cost?',
        options: [
          { text: 'About €62,600', correct: true, why: 'The salary with contributions is 4,800 a month, so 57,600 in a year. With the 5,000 for equipment and recruiting, that makes 62,600.' },
          { text: 'About €48,000', why: 'That is only the gross salary: 4,000 times twelve. The contributions of the employer and the one-off costs still have to be added.' },
          { text: 'About €57,600', why: 'That includes the contributions: 4,800 times twelve. But the 5,000 for equipment and recruiting come on top.' },
          { text: 'About €53,000', why: 'That adds the 5,000 to the bare salary of 48,000. The 20 percent in contributions, 9,600 in a year, are missing.' },
        ],
        explain: 'Go step by step. The gross salary is 4,000 a month. The employer adds 20 percent on top of that, which is 800. So each month costs 4,800. Twelve months make 57,600. Then come the costs that arise only once: 5,000 for a laptop, a desk and the search. Together, 62,600. It is like renting a flat. The advert shows the bare rent. What you really pay is the rent, plus heating and service charges, plus the deposit and the removal van in the first year. Nobody is cheated, but the number in the advert is not the number that leaves your account. And one cost is not even in this sum: your own hours in the first months.',
      },
      lines: [
        { text: 'What does an employee cost? More than the salary. In Germany, the contributions of the employer add roughly a fifth.', de: [['payroll costs', 'Lohnnebenkosten']] },
        'Then come the desk, the laptop, the software and the cost of the search. And the biggest item is not on any invoice: your own time.',
        'So in the first months, a new employee is a minus. The plus comes later, if things go well.',
        'One useful test before you sign: could you pay this salary for a full year, even if your income did not grow at all? If not, it is too early.',
      ],
    },
    {
      title: 'Mistake two: the vague role',
      svg: s5,
      lines: [
        { text: 'Mistake two is the vague role. The advert says: we are looking for someone who helps with everything.', de: [['job description', 'Stellenbeschreibung']] },
        'Ask a different question. What should be true in six months, because this person is here?',
        'Write down three outcomes. For example: every customer request is answered within one day. The books are closed by the fifth of each month.',
        'Now the skills follow from the outcomes, and not the other way round. You stop looking for an impressive person, and start looking for someone who can do this job.',
        'And the candidate learns what the job really is. Good people want to know what they will be measured by.',
      ],
    },
    {
      title: 'Mistake three: hiring your mirror',
      svg: s6,
      lines: [
        { text: 'Mistake three: hiring your mirror. We like people who are similar to us.', de: [['bias', 'Voreingenommenheit']] },
        'The same background, the same humour, the same kind of school. The conversation flows, and you think: this one fits.',
        'But what you felt was similarity, not ability.',
        'And a copy of you brings the same strengths and the same blind spots. If you hate paperwork, your mirror hates it too.',
        'The first hire should be good at what you are bad at. That talk may be less cosy. It is worth more.',
      ],
    },
    {
      title: 'What predicts good work',
      svg: s7,
      lines: [
        'How do you find out who will do good work? Researchers have studied this for about a hundred years.',
        { text: 'A large review from 2022 ranked the common methods. Near the top: structured interviews, tests of job knowledge, and work samples.', say: 'A large review from twenty twenty-two ranked the common methods. Near the top: structured interviews, tests of job knowledge, and work samples.', de: [['work sample', 'Arbeitsprobe']] },
        'Clearly weaker: the free, friendly conversation that most founders rely on. And years of experience say surprisingly little.',
        'So the warm feeling after a nice talk is a weak guide. It mostly tells you whether you would enjoy a coffee with this person.',
        'The good news is that the better methods cost almost nothing. They only need a little preparation.',
      ],
    },
    {
      title: 'The structured interview',
      svg: s8,
      quiz: {
        q: 'A founder meets three candidates. With each, he has a pleasant, free-flowing talk. He hires the one he liked most. What is the main weakness of this method?',
        options: [
          { text: 'Each got different questions, so they cannot be compared', correct: true, why: 'A free talk goes somewhere else with every person. In the end, he compares three pleasant feelings, and those depend mostly on similarity and chance.' },
          { text: 'Three candidates are too few to find a good one', why: 'More candidates do not repair the method. With ten free talks, he would still be choosing by sympathy, only with more effort.' },
          { text: 'A pleasant talk makes serious candidates walk away', why: 'A friendly tone is fine, and it helps people to open up. The problem is not the mood. It is the missing structure behind it.' },
          { text: 'He should have asked what they would do in the future', why: 'Questions about the future invite nice promises. The stronger questions are about the past: what someone actually did in a real situation.' },
        ],
        explain: 'Imagine a baking contest in which each baker is given a different task. One makes bread, one a cake, one biscuits. Then the judge picks the winner by what he felt like eating that afternoon. Was that fair? Was it even a contest? To compare bakers, you give them the same recipe, and you taste with the same list in your hand: crust, crumb, taste. A structured interview is just that. The same questions for everyone, about real situations in the past, and a score for each answer before you talk about your impression. It can still be a friendly conversation. But at the end you are comparing answers, and not how much each person reminded you of yourself.',
      },
      lines: [
        { text: 'So what is a structured interview? Three simple rules.', de: [['structured interview', 'strukturiertes Interview']] },
        'One: every candidate gets the same five or six questions, written down in advance and taken from your three outcomes.',
        'Two: the questions are about the past. Not: how would you handle an angry customer? But: tell me about a time when a customer was angry. What did you do?',
        'Three: you give each answer a score from one to five, right away, before you talk to anyone about your impression.',
        'First the scores, then the feeling. The feeling may still break a tie. It should not make the decision.',
      ],
    },
    {
      title: 'The work sample',
      svg: s9,
      lines: [
        'The second strong method is the work sample. Let the candidate do a small piece of the real job.',
        'Two to four hours, or one trial day. Every candidate gets the same task, and it is a real one, not a puzzle.',
        'And pay for it. It is fair, and it shows what kind of employer you are.',
        'You will see more than the result. Which questions do they ask? What do they do when something is unclear? How do they react to a remark?',
        'This is the closest look at real work that you can get before you sign.',
      ],
    },
    {
      title: 'References, the right way',
      svg: s10,
      lines: [
        { text: 'Then the references. Most founders skip them, or ask so vaguely that they learn nothing.', de: [['reference', 'Referenz']] },
        'Call a former boss, and ask precise questions. What was this person best at?',
        'Where did they need support? Everybody needs some, so a good answer to this question is a good sign.',
        'And the most useful one: would you hire them again?',
        'Then listen to the pause before the answer. A quick, warm yes is worth a lot. A careful sentence tells you something too.',
      ],
    },
    {
      title: 'How many rounds?',
      svg: s11,
      lines: [
        'How many rounds do you need? Fewer than you think.',
        'Google once checked its own hiring data. After four interviews, each further one added almost nothing to the quality of the decision.',
        'A long process has a price. The best candidates have other offers, and they are gone after three weeks.',
        'A good plan for a small company: two conversations, one work sample, two phone calls for references. All of it within two weeks.',
        'Speed is one of the few advantages you have over a large employer. Use it.',
      ],
    },
    {
      title: 'The offer',
      svg: s12,
      lines: [
        { text: 'Now the offer. Pay a fair market salary. Trying to save here is one of the most expensive economies there is.', de: [['salary', 'Gehalt']] },
        'People who are underpaid leave as soon as you have trained them. Then you pay for the search and the training a second time.',
        'You cannot outbid a large company. But you can offer things it cannot: real responsibility, fast learning, flexible hours, and a seat close to every decision.',
        'If you promise a share in the company or a bonus, put it in writing, with numbers and conditions.',
        'A vague promise, like, you will share in our success, feels generous today. In two years, it has turned into a grudge.',
      ],
    },
    {
      title: 'Mistake four: no start',
      svg: s13,
      lines: [
        { text: 'Mistake four: no start. The new colleague arrives, and there is no laptop, no plan, and you are in meetings all day.', de: [['onboarding', 'Einarbeitung']] },
        'Prepare three things. First, a written plan for the first week: who explains what, and when.',
        'Second, one task with a visible result by the end of that week. Nothing builds confidence faster than something finished.',
        'Third, goals for thirty, sixty and ninety days, taken from your three outcomes. And half an hour together every week, at a fixed time.',
        { text: 'And use the trial period for what it is: a time in which both sides find out whether it works.', de: [['trial period', 'Probezeit']] },
      ],
    },
    {
      title: 'Handing over work',
      svg: s14,
      quiz: {
        q: 'Lena tells her new employee: “Take care of the customer newsletter. You will figure it out.” Three weeks later, nothing has been sent. Which mistake did Lena make?',
        options: [
          { text: 'No result, no date and no check-in were agreed', correct: true, why: 'The employee did not know what a finished newsletter should look like, by when, or when to show a draft. Freedom without a frame leads to drifting.' },
          { text: 'She gave too much freedom to a person who is lazy', why: 'That puts the blame on character, without any evidence. A capable person can also get stuck when nobody has said what is expected and by when.' },
          { text: 'She should have written each newsletter with him', why: 'That is the opposite mistake: checking every step. He would never learn to do it alone, and Lena would have saved no time at all.' },
          { text: 'She hired the wrong person and should replace him', why: 'That may turn out to be true, but it cannot be judged yet. Nobody has told him what the task was. First the frame, then the verdict.' },
        ],
        explain: 'Picture a taxi. You get in and say: just drive. The driver does not know where to, by when, or which route you like. He might sit there, or drive in circles, and both of you would be annoyed. Now the opposite: you tell him at every corner when to brake and when to turn. You will arrive, but you could have driven yourself. A good passenger does something in between. He says where he wants to go and by when, lets the driver choose the route, and looks out of the window now and then. For Lena, that would have been: first issue out by the fifteenth, show me a draft on Friday, the rest is up to you.',
      },
      lines: [
        { text: 'Handing over work can fail in two opposite ways.', de: [['to delegate', 'delegieren']] },
        'The first is checking every step. Then the employee stops thinking, and waits to be told.',
        'The second is the opposite: you will figure it out. Without a frame, even good people drift.',
        'What works lies in between. Agree on the result and the date. Leave the how to them. And check at points that were fixed in advance, not whenever you get nervous.',
        'It helps to name the level. Do exactly as I say. Propose, and I decide. Decide, and tell me. Or decide alone. Most conflicts come from two people assuming different levels.',
      ],
    },
    {
      title: 'Mistake five: waiting too long',
      svg: s15,
      quiz: {
        q: 'After six weeks, a new employee is friendly but keeps missing deadlines. The founder says nothing and hopes it will improve. What is the best next step?',
        options: [
          { text: 'Say clearly what is missing, and set a date to review', correct: true, why: 'The employee may not even know that there is a problem. A clear talk gives him a fair chance, and it gives the founder a clear basis to decide.' },
          { text: 'Wait until the end of the trial period, and decide then', why: 'Waiting helps nobody. The employee gets no chance to improve, and the founder has to decide at the end without ever having tested a change.' },
          { text: 'Take the urgent tasks back and do them himself again', why: 'It saves this week and costs the whole hire. The founder is back to doing the work, and the employee learns that deadlines do not matter.' },
          { text: 'End the contract at once, without a long conversation', why: 'It is too early for that. Nobody has told the employee what is wrong. Parting comes after a clear talk has changed nothing, not instead of it.' },
        ],
        explain: 'Think of a football coach whose new player keeps standing in the wrong position. The coach can say nothing and fume on the bench. He can run onto the pitch and play the position himself. He can throw the player out after the third match. Or he can take him aside and say: you are standing five metres too far left. In the next two matches, I want to see this, and then we talk again. Only the last one gives the player a chance, and only the last one tells the coach something. If the player changes, the problem is solved. If he does not, the coach knows that it was not a misunderstanding. Then a decision is fair, and it will not come as a surprise.',
      },
      lines: [
        'Mistake five: waiting too long. Ask founders about a hire that went wrong, and you hear the same sentence. I knew it weeks before I acted.',
        { text: 'So plan two fixed talks, in week four and in week eight. What is going well, what is missing, and by when should it be different?', de: [['feedback', 'Rückmeldung']] },
        'Be concrete. Not: you need more drive. But: three of the last five reports came late. I need them by Friday noon.',
        'If nothing changes after a clear talk, part ways. Early, fairly and in person. That is kinder to both sides than a year of quiet disappointment.',
        'One caution: the rules for ending a contract differ a lot from country to country. Get advice before you act.',
      ],
    },
    {
      title: 'The first hire sets the culture',
      svg: s16,
      lines: [
        'One last thought. Your first employee does more than a job. He or she sets the culture.',
        'Every later hire will look at the first one, to learn how things are done here. They copy what they see, not what is written on your website.',
        'So the way you treat number one becomes the rule. Paying on time. Giving honest feedback. Admitting your own mistakes.',
        'You will not write these rules down. You will have lived them, long before the tenth person arrives.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Hire for work that you understand, and not to escape from chaos.',
        'Describe three outcomes before you look at any candidate. And do not hire your mirror.',
        'Choose with the same questions for everyone, a paid work sample and real reference calls. Decide within two weeks.',
        'Then give a real start, hand over work with a clear frame, and talk early when something is wrong.',
        'Tomorrow we turn to innovation: brain-computer interfaces, and what implants can do today.',
      ],
    },
  ],
  takeaways: [
    'Hire for work that you have done yourself and can describe. A new employee costs time first, and saves it only later.',
    'Before hiring, ask: can the work be dropped, automated, or bought by the hour? And can you pay the salary for a year without growth?',
    'Write down three outcomes for the first six months. Skills follow from outcomes. Do not hire a copy of yourself.',
    'Research ranks structured interviews, job knowledge tests and work samples clearly above the free chat. Years of experience say little.',
    'Same questions for all, about the past, scored at once. Add a paid work sample and reference calls. After four interviews, more adds little.',
    'Prepare the start, hand over work with a result and a date, and hold fixed feedback talks in week four and eight.',
  ],
  sources: [
    'Sackett, Zhang, Berry & Lievens (2022): Revisiting meta-analytic estimates of validity in personnel selection, Journal of Applied Psychology',
    'Schmidt & Hunter (1998): The validity and utility of selection methods in personnel psychology',
    'Laszlo Bock (2015): Work Rules! (the “rule of four” interviews at Google)',
    'The bars in the ranking are a sketch of the order, not measured values. The cost example and the four levels of handing over work are illustrations',
    'Employment law differs by country. This episode is no legal advice',
  ],
};
