import { L, arrow } from '../../tools/kit.mjs';

const box = (y, text, l, o = {}, cls = 'ts', bc = '') => `
<g ${L(l, 'up', o)}>
  <rect x="24" y="${y}" width="352" height="42" rx="12" class="fp ${bc}"/>
  <text x="200" y="${y + 27}" class="mid ${cls}">${text}</text>
</g>`;
const chips = (items, y, l, c = '', d0 = 0.6, step = 1.2) => items.map(([t, x, w], i) => `<g ${L(l, 'pop', { d: d0 + i * step })}><rect x="${x}" y="${y}" width="${w}" height="34" rx="10" class="fp"/><text x="${x + w / 2}" y="${y + 22}" class="mid ts ${c}">${t}</text></g>`).join('');
const card = (x, y, h, bc, c, t1, t2, t3 = '', t4 = '') => `
  <rect x="${x}" y="${y}" width="170" height="${h}" rx="14" class="fp s${bc}"/>
  <text x="${x + 85}" y="${y + 30}" class="mid tm tb f${c}">${t1}</text>
  <text x="${x + 85}" y="${y + 56}" class="mid ts">${t2}</text>
  ${t3 ? `<text x="${x + 85}" y="${y + 78}" class="mid ts">${t3}</text>` : ''}
  ${t4 ? `<text x="${x + 85}" y="${y + 100}" class="mid ts">${t4}</text>` : ''}`;
const q = (y, n, t, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="44" rx="12" class="fp"/><text x="48" y="${y + 29}" class="mid tm tb fb">${n}</text><text x="72" y="${y + 28}" class="ts">${t}</text></g>`;
const rbox = (x, y, w, t, c = 'i', h = 40) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="fp s${c}"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" class="mid ts">${t}</text>`;
const who = (y, what, by, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="40" rx="10" class="fp"/><text x="40" y="${y + 25}" class="ts">${what}</text><text x="360" y="${y + 25}" class="end ts tb f${c}">${by}</text></g>`;
const bar = (y, label, w, c, val = '', x0 = 130) => `<text x="24" y="${y + 13}" class="ts">${label}</text><rect x="${x0}" y="${y}" width="${w}" height="16" rx="4" class="f${c}"/>${val ? `<text x="${x0 + w + 8}" y="${y + 13}" class="ts tb f${c}">${val}</text>` : ''}`;

const net = (cx, cy, r, n, c) => {
  const p = Array.from({ length: n }, (_, i) => [Math.round(cx + r * Math.cos(2 * Math.PI * i / n - Math.PI / 2)), Math.round(cy + r * Math.sin(2 * Math.PI * i / n - Math.PI / 2))]);
  let s = '';
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) s += `<line x1="${p[i][0]}" y1="${p[i][1]}" x2="${p[j][0]}" y2="${p[j][1]}" class="s${c} s1"/>`;
  return s + p.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="fi"/>`).join('');
};
const cal = (() => {
  const blocks = [[0, 0, 3], [0, 4, 2], [0, 7, 3], [1, 1, 2], [1, 3, 3], [1, 7, 2], [2, 0, 2], [2, 2, 2], [2, 5, 4], [3, 0, 4], [3, 5, 2], [3, 8, 2], [4, 1, 3], [4, 4, 2], [4, 6, 3]];
  let s = '';
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].forEach((d, i) => { s += `<text x="${69 + i * 66}" y="52" class="mid ts fm">${d}</text><rect x="${40 + i * 66}" y="60" width="58" height="110" rx="6" class="fp"/>`; });
  blocks.forEach(([d, st, len]) => { s += `<rect x="${43 + d * 66}" y="${63 + st * 10.4}" width="52" height="${len * 10.4 - 2}" rx="3" class="fc"/>`; });
  return s;
})();

// ---------- 1 ----------
const s1 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a week in a growing company</text>
<g ${L(0, 'up', { d: 1 })}>${cal}</g>
<text x="200" y="198" class="mid ts tb fc" ${L(1, 'up')}>the real work: at night</text>
<g ${L(2, 'up')}>
  <text x="200" y="244" class="mid tx tb fb">≈ 50 %</text>
  <text x="200" y="268" class="mid ts fm">of meeting time is well used (an estimate)</text>
</g>
<text x="200" y="298" class="mid ts tb" ${L(3, 'up')}>a tool · the most expensive one</text>
${chips([['why they multiply', 24, 132], ['the cost', 164, 80], ['five rules', 252, 92]], 318, 4, 'fb', 0.6, 1.5)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why growth creates meetings</text>
<g ${L(1, 'up')}>${net(100, 110, 52, 5, 'a')}<text x="100" y="196" class="mid ts tb fa">5 people · 10 links</text></g>
<g ${L(2, 'up')}>${net(300, 110, 52, 10, 'c')}<text x="300" y="196" class="mid ts tb fc">10 people · 45 links</text></g>
${who(214, '20 people', '190 links', 'c', 2, { d: 3 })}
<text x="200" y="286" class="mid ts" ${L(3, 'up')}>team × 2 → links × 4</text>
<text x="200" y="308" class="mid ts fm" ${L(3, 'up', { d: 3 })}>information no longer flows by itself</text>
<text x="200" y="342" class="mid tm tb fb" ${L(4, 'up')}>the easy fix: call a meeting</text>`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>cost 1: the simple sum</text>
${who(40, 'one weekly meeting', '8 people × 1 hour', 'm', 1)}
${who(86, 'per year', 'about 400 hours', 'c', 2)}
${who(132, 'that is', '10 working weeks', 'c', 2, { d: 3.5 })}
${who(178, 'at €60 per hour (example)', '€24,000', 'c', 3)}
${who(244, 'a chair for €500', 'needs approval', 'm', 4)}
${who(290, 'a meeting for €500', 'one click', 'b', 4, { d: 4 })}`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>cost 2: broken time</text>
${who(40, 'managers', 'live in one-hour slots', 'a', 1)}
${who(86, 'makers', 'need long, unbroken stretches', 'd', 1, { d: 3 })}
<g ${L(2, 'up')}>
  <text x="24" y="165" class="ts">free morning</text><rect x="130" y="152" width="230" height="18" rx="4" class="fd"/>
  <text x="24" y="201" class="ts">one meeting</text><rect x="130" y="188" width="96" height="18" rx="4" class="fd"/><rect x="230" y="188" width="34" height="18" rx="4" class="fc"/><rect x="268" y="188" width="92" height="18" rx="4" class="fd"/>
  <text x="247" y="226" class="mid ts fc">10:00</text>
</g>
${who(244, 'half of all meetings', '9–11 and 1–3 o’clock', 'c', 3)}
<text x="200" y="324" class="mid ts tb fb" ${L(4, 'up')}>30 minutes can cost a whole morning</text>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>cost 3: the hangover</text>
${who(40, 'after a bad meeting', 'the annoyance stays', 'c', 1)}
<text x="200" y="110" class="mid tm tb fa" ${L(1, 'up', { d: 5 })}>meeting recovery</text>
<g ${L(2, 'up')}>
  <text x="200" y="168" class="mid tx tb fb">every 2 minutes</text>
  <text x="200" y="192" class="mid ts fm">an interruption · Microsoft data, 2025</text>
</g>
${who(214, '48 % of employees', '“work feels chaotic”', 'm', 3)}
<text x="200" y="300" class="mid tm tb fd" ${L(4, 'up')}>the goal: fewer, and better</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>rule 1: does it need a meeting?</text>
<g ${L(1, 'up')}>${card(24, 44, 118, 'd', 'd', 'good for', 'deciding a dispute', 'solving a hard problem', 'building trust')}</g>
<g ${L(2, 'up')}>${card(206, 44, 118, 'c', 'c', 'bad for', 'passing on information', 'status updates', 'reading slides aloud')}</g>
${who(180, '8 people talk for 1 hour', 'read in 10 minutes', 'b', 3)}
${box(240, 'information: write it down', 4, {}, 'ts tb fb')}
${box(290, 'meetings: for decisions and for people', 4, { d: 2.5 }, 'ts tb fd')}`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>write first, then talk</text>
<g ${L(0, 'up', { d: 1.5 })}>
  <rect x="40" y="44" width="70" height="90" rx="6" class="fi"/>
  ${[58, 72, 86, 100, 114].map((y, i) => `<rect x="50" y="${y}" width="${i === 4 ? 30 : 50}" height="4" rx="2" class="fm"/>`).join('')}
  <text x="130" y="70" class="ts tb fb">one page</text>
  <text x="130" y="94" class="ts">the situation · the options</text>
  <text x="130" y="116" class="ts">a proposal</text>
</g>
${who(150, 'Amazon', 'meetings start with silent reading', 'b', 1)}
${chips([['thinking done before', 24, 156], ['same facts', 188, 86], ['quiet voices', 282, 94]], 204, 2, 'fd', 0.8, 2.4)}
<text x="200" y="272" class="mid ts tb" ${L(3, 'up')}>often, the page replaces the meeting</text>
<text x="200" y="306" class="mid ts fm" ${L(4, 'up')}>half a page is enough for a small company</text>`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>rule 2: few people</text>
<g ${L(0, 'up', { d: 1.5 })}>${Array.from({ length: 10 }, (_, i) => `<circle cx="${56 + i * 32}" cy="62" r="10" class="${i < 4 ? 'fd' : 'fm'}"/>`).join('')}</g>
<g ${L(1, 'up')}>
  <text x="104" y="96" class="mid ts tb fd">decide or contribute</text>
  <text x="280" y="96" class="mid ts fm">get the notes</text>
</g>
${who(116, 'Amazon', 'teams that two pizzas can feed', 'b', 2)}
${who(162, 'Shopify, 2023', 'big recurring meetings deleted', 'b', 3)}
${box(228, 'not needed? you may leave', 4, {}, 'ts tb fb')}
<text x="200" y="298" class="mid ts fm" ${L(4, 'up', { d: 4 })}>not rude · respectful of the work</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>rule 3: an agenda of questions</text>
<g ${L(0, 'up', { d: 3 })}>${card(24, 44, 118, 'c', 'c', 'topics', 'sales', 'budget', 'various')}</g>
<g ${L(1, 'up')}>${card(206, 44, 118, 'd', 'd', 'a question', 'do we hire a second', 'sales person', 'in spring?')}</g>
${who(180, 'no question?', 'no meeting', 'c', 2)}
${who(226, 'the hardest question', 'first', 'b', 3)}
<text x="200" y="300" class="mid ts tb" ${L(4, 'up')}>all questions answered = the meeting is over</text>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>rule 4: short by default</text>
${who(40, 'why 30 or 60 minutes?', 'the calendar suggests it', 'm', 0, { d: 2.5 })}
<g ${L(1, 'up')}>
  <text x="200" y="112" class="mid ts tb fa">Parkinson’s law</text>
  <text x="200" y="134" class="mid ts">work expands to fill the time available</text>
</g>
<g ${L(2, 'up')}>
  ${bar(160, '60 minutes', 200, 'm')}${bar(182, 'better', 150, 'd', '45')}
  ${bar(220, '30 minutes', 100, 'm')}${bar(242, 'better', 83, 'd', '25')}
</g>
<text x="200" y="294" class="mid ts" ${L(3, 'up')}>the spare minutes: a break before the next task</text>
<text x="200" y="330" class="mid ts tb fb" ${L(4, 'up')}>ending early is a success</text>`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>rule 5: who does what by when</text>
<g ${L(0, 'up', { d: 2 })}>
  ${rbox(24, 44, 88, 'decision', 'd')}${rbox(142, 44, 88, 'owner', 'b')}${rbox(260, 44, 116, 'date', 'a')}
  ${arrow(116, 64, 136, 64, 'm', { size: 7 })}${arrow(234, 64, 254, 64, 'm', { size: 7 })}
</g>
${who(104, 'the owner', 'one person, by name', 'b', 1)}
${who(150, '“the team”', 'owns nothing', 'c', 1, { d: 3.5 })}
${who(196, 'the notes (minutes)', '3 lines · within the hour', 'a', 2)}
${who(242, 'not invited?', 'you get the notes', 'm', 3)}
<text x="200" y="320" class="mid ts tb fc" ${L(4, 'up')}>no owner, no date → the same meeting again</text>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the biggest thief: the recurring meeting</text>
${who(40, 'set up once', 'weekly · no end date', 'c', 0, { d: 2.5 })}
<text x="200" y="110" class="mid ts" ${L(1, 'up')}>the reason is gone · the meeting lives on</text>
<g ${L(2, 'up')}>
  <text x="200" y="162" class="mid tx tb fb">12,000</text>
  <text x="200" y="186" class="mid ts fm">events deleted at once · Shopify, Jan 2023</text>
</g>
${who(204, 'later', 'the cost shown on the invitation', 'b', 3)}
${box(262, 'delete all · bring back what is missed', 4, {}, 'ts tb fb')}
<text x="200" y="332" class="mid ts fm" ${L(4, 'up', { d: 4 })}>once or twice a year</text>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the meeting-free day</text>
<g ${L(0, 'up', { d: 1.5 })}>
  ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => rbox(24 + i * 73, 44, 60, i === 2 ? 'free' : d, i === 2 ? 'd' : 'm')).join('')}
  <text x="200" y="108" class="mid ts fm">nobody may book a meeting</text>
</g>
${who(124, 'study: 76 companies', 'best: about 3 days a week', 'd', 1)}
${who(170, 'caution', 'a survey · numbers vary', 'm', 2)}
<text x="200" y="242" class="mid ts" ${L(3, 'up')}>it protects the long stretches of time</text>
${box(264, 'a start: two fixed half-days without meetings', 4)}`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>a small, fixed rhythm</text>
${who(40, 'weekly · short', 'numbers · blockers · decisions', 'a', 1)}
${who(86, 'one-on-one · regular', 'person before status', 'd', 2)}
${who(132, 'monthly or quarterly', 'step back · look ahead', 'e', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="216" class="mid tm tb fb">everything else</text>
  <text x="200" y="242" class="mid ts">only with a real question · then gone again</text>
</g>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the founder’s part</text>
${who(40, 'why founders call meetings', 'to stay informed', 'c', 1)}
${who(86, 'better', 'a written update · a dashboard', 'd', 2)}
${who(132, 'your calendar', 'is copied by the whole team', 'b', 3)}
${box(198, '“you decide, and tell me afterwards”', 4, {}, 'ts tb fb', 'sb')}
<text x="200" y="268" class="mid ts fm" ${L(4, 'up', { d: 3 })}>staying away on purpose</text>`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>three traps</text>
${q(40, '1', 'cut everything → people feel alone', 1)}
${q(94, '2', 'the meetings move into the chat', 2)}
${q(148, '3', 'unplanned calls: 57 % of all meetings', 3)}
${box(218, 'fewer meetings, not less talking', 4, {}, 'ts tb fb')}
<text x="200" y="288" class="mid ts fm" ${L(4, 'up', { d: 3 })}>a short call: ask first</text>`;

// ---------- 17 ----------
const s17 = `
${box(34, 'growth multiplies links · meetings fill the gap', 0)}
${box(84, 'the cost: broken focus time + a hangover', 1)}
${box(134, 'write information · meet for decisions', 2)}
${box(184, 'decision + owner + date · clear out regularly', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Understanding ADHD</text>
  <text x="200" y="306" class="mid tm tb">exercise, focus and mood</text>
</g>`;

export default {
  id: '2026-12-30-business-09',
  date: '2026-12-30',
  area: 'business',
  series: 'Growing a company',
  episode: 9,
  title: 'Meetings: how a growing company keeps them few, short and useful',
  hook: 'Five people have ten links between them. Twenty people have one hundred and ninety. That is why a growing company drowns in meetings. They are its most expensive tool, and almost nobody controls it. Five rules change that.',
  level: 2,
  poster: 1,
  voice: 'male',
  scenes: [
    {
      title: 'The full calendar',
      svg: s1,
      lines: [
        'Monday morning. You open your calendar, and it is full. Meeting after meeting, until six in the evening.',
        'Your real work, the thinking and the building, happens at night. And your team looks the same.',
        'One researcher who studies meetings estimates that only about half of meeting time is well used.',
        'Meetings are not evil. They are a tool. But they are the most expensive tool a company has, and almost nobody controls it.',
        'Today: why meetings multiply with growth, what they really cost, and five rules against it.',
      ],
    },
    {
      title: 'Why they multiply',
      svg: s2,
      lines: [
        'First, why does this happen? With five people in one room, you hardly need meetings. Everyone hears everything.',
        'But count the connections. Five people have ten possible links between them.',
        'Ten people have forty-five. Twenty people have one hundred and ninety.',
        'The team doubles, and the links grow about four times. Information no longer flows by itself.',
        'So people start to move it by hand. And the easiest way to do that is to call a meeting.',
      ],
    },
    {
      title: 'The simple sum',
      svg: s3,
      lines: [
        'Now the cost. Start with the simple sum.',
        'Take one weekly meeting: eight people, one hour. That looks harmless.',
        'Over a year, it adds up to about four hundred hours. Ten full working weeks of one person.',
        'At a full cost of sixty euros per hour, an example figure, that is twenty-four thousand euros.',
        'And notice: to buy a chair for five hundred euros, you need approval. A meeting for five hundred euros is one click.',
      ],
    },
    {
      title: 'Broken time',
      svg: s4,
      lines: [
        'The second cost is hidden, and it is bigger. A meeting does not only take its own time. It breaks the time around it.',
        { text: 'A manager lives in one-hour slots. But people who write, design or program need long, unbroken stretches. That is called focus time.', de: [['focus time', 'Fokuszeit (ungestörte Arbeitszeit)']] },
        'Put one meeting at ten o’clock, and a free morning becomes two small pieces. Too small to start anything hard.',
        'Data from Microsoft shows the problem: half of all meetings fall into the hours from nine to eleven and from one to three. Exactly the best hours for focused work.',
        'So a thirty-minute meeting can easily cost a whole morning.',
      ],
    },
    {
      title: 'The hangover',
      svg: s5,
      lines: [
        'And there is a third cost: the hangover.',
        { text: 'After a bad meeting, people do not simply go back to work. The annoyance stays, sometimes for hours. Researchers call this meeting recovery.', de: [['meeting recovery', 'Erholung nach Besprechungen']] },
        'Add the constant small interruptions. In the Microsoft data, an average employee is interrupted about every two minutes.',
        'No wonder that nearly half of the employees in that survey say their work feels chaotic and fragmented.',
        'So the goal is clear: fewer meetings, and better ones. Here is how.',
      ],
    },
    {
      title: 'Rule one: needed at all?',
      svg: s6,
      lines: [
        'Rule one comes before the meeting. Ask: does this need a meeting at all?',
        'Meetings are good for three things. Deciding something people disagree about. Solving a hard problem together. And building trust.',
        { text: 'They are bad for one thing that fills most calendars: passing on information. The classic is the status update, where everyone reports in turn and the others wait.', de: [['status update', 'Statusbericht']] },
        'Reading is faster than listening. What takes eight people an hour to say can be read in ten minutes.',
        'So the rule of thumb: information is written down. Meetings are for decisions and for people.',
      ],
    },
    {
      title: 'Write first',
      svg: s7,
      quiz: {
        q: 'Every Monday, eight people report in turn what they did last week. What is the better tool for this?',
        options: [
          { text: 'A short written update that everyone reads', correct: true, why: 'This is pure information, and reading is much faster than listening. Meeting time is then free for decisions, hard problems and the people themselves.' },
          { text: 'A longer meeting, so that everyone can report without rushing', why: 'That makes the most expensive part even more expensive. The problem is not the hurry, but that seven people wait while one reports.' },
          { text: 'The same meeting, but standing up', why: 'Standing can shorten a meeting a little. But it is still eight people listening to reports that they could read in a few minutes.' },
          { text: 'The same round every morning instead', why: 'Then the waiting happens five times a week instead of once. More frequent reporting does not turn information into a reason to meet.' },
        ],
        explain: 'Imagine a village where the news is not printed. Instead, every morning, all the people must come to the market square, and each one tells aloud what happened in their street. It would take hours, and most of it would not concern you. That is why notice boards and newspapers exist: everyone reads what matters to them, when it suits them, in a few minutes. A status round in a company is that market square. While one person reports, seven others wait. Eight people for one hour is eight hours of work, and in a year about 400 hours. Written down, the same content takes each person perhaps ten minutes to read. Making the meeting longer, holding it standing up or holding it every day does not change the basic problem: it is information, and information does not need a room. What does need a room is different: a decision that people disagree about, a problem nobody can solve alone, and trust between people. So write the status, and use the Monday meeting for the two or three questions that came out of it.',
      },
      lines: [
        'The alternative is to write first. Before a meeting, one person writes one page: the situation, the options, and a proposal.',
        { text: 'Amazon is famous for this. There, meetings begin in silence. Everyone reads a written memo of up to six pages, and only then the discussion starts.', de: [['memo', 'schriftliche Vorlage (Memo)']] },
        'This has three effects. The thinking is done before the meeting, not in it. Everyone has the same facts. And quiet people are heard.',
        'Often, a fourth thing happens. People read the page, agree in two lines, and the meeting is not needed at all.',
        'A small company does not need six pages. Half a page is enough. The point is: write, then talk.',
      ],
    },
    {
      title: 'Rule two: few people',
      svg: s8,
      lines: [
        'Rule two: few people. Every extra person makes a meeting more expensive, and each one says less.',
        'Invite only those who decide or who must contribute. Everyone else gets the notes.',
        'Amazon has a well-known rule of thumb for teams: no bigger than two pizzas can feed.',
        'The shop software company Shopify went further. In twenty twenty-three, it deleted all recurring meetings with more than three people.',
        'And give everyone permission: if you are not needed, you may leave. That is not rude. It is respectful of the work.',
      ],
    },
    {
      title: 'Rule three: questions',
      svg: s9,
      lines: [
        { text: 'Rule three: an agenda made of questions. Most agendas are lists of topics: sales, budget, various.', de: [['agenda', 'Tagesordnung']] },
        'A topic invites talking. A question demands an answer. Not just “sales”, but: do we hire a second sales person in spring?',
        'This comes from the meeting researcher Steven Rogelberg. His test: if you cannot find a single question, you do not need the meeting.',
        'And put the hardest question first. Research shows that the first topic gets the most attention, whether it deserves it or not.',
        'With questions, everyone can also see when the meeting is over: when the questions are answered.',
      ],
    },
    {
      title: 'Rule four: short',
      svg: s10,
      lines: [
        'Rule four: short by default. Why are meetings thirty or sixty minutes long? Because the calendar software suggests it.',
        { text: 'And work expands to fill the time that is available. This is known as Parkinson’s law. A one-hour meeting takes one hour, whatever is in it.', de: [['Parkinson’s law', 'Parkinsonsches Gesetz']] },
        'So change the default. Twenty-five minutes instead of thirty. Forty-five instead of sixty. A little pressure makes people come to the point.',
        'The spare minutes are not lost. They are the break before the next task.',
        'And when the questions are answered after fifteen minutes, stop. Ending early is a success.',
      ],
    },
    {
      title: 'Rule five: who, what, when',
      svg: s11,
      quiz: {
        q: 'Which agenda line is the most useful one, according to meeting research?',
        options: [
          { text: '“Do we hire a second sales person in spring?”', correct: true, why: 'A question demands an answer. Everyone can prepare for it, and everyone can see when the point is finished: when the question is answered.' },
          { text: '“Sales”', why: 'A bare topic invites everyone to talk about anything connected with it. Nobody knows what should be decided, or when the point is done.' },
          { text: '“Sales: update and open discussion of all current topics”', why: 'This is longer, but it is still a topic, and “update” signals pure information. That part belongs in writing, not in the meeting.' },
          { text: '“Various”', why: 'This is the weakest line of all: nobody can prepare, and it tends to swallow whatever time is left.' },
        ],
        explain: 'Imagine two shopping lists. On the first one, there is a single word: “food”. On the second one: “What do we cook on Saturday for six guests, and who buys it?” With the first list, you walk through the shop for an hour and come home with things that do not fit together. With the second one, you know what to look for, and you know when you are done. An agenda works in the same way. A topic like “sales” or “various” only names an area. Everyone talks about what comes to mind, and the meeting ends when the time is over, not when something is settled. A longer line such as “sales: update and open discussion” is no better: it is still a topic, and the word “update” shows that information is being passed on, which belongs in writing. A question is different. It can be prepared, it can be answered, and it shows when the point is finished. The researcher Steven Rogelberg adds a simple test: if you cannot write a single question for a meeting, you probably do not need the meeting. And the hardest question goes first, because the first point gets the most attention.',
      },
      lines: [
        'Rule five: no meeting ends without three things. What was decided. Who owns it. And by when.',
        { text: 'The owner is one person with a name, not “the team”. If two people own a task, nobody owns it.', de: [['owner', 'Verantwortliche(r)']] },
        { text: 'Write these three things down and send them within the hour. Such notes are called minutes. Three lines are enough.', de: [['minutes', 'Protokoll']] },
        'The notes also inform everyone who was not invited. That is what makes small meetings possible.',
        'Without an owner and a date, you will sit in the same meeting again next week, with the same people and the same question.',
      ],
    },
    {
      title: 'The recurring meeting',
      svg: s12,
      lines: [
        { text: 'Now the biggest time thief: the recurring meeting. Someone sets it up once, weekly, without an end date.', de: [['recurring meeting', 'Serientermin']] },
        'A year later, the reason is gone, but the meeting lives on. Nobody dares to cancel it.',
        'Shopify solved this in a radical way. In January twenty twenty-three, the company deleted about twelve thousand events from its calendars in one go.',
        'Later, it added a small tool that shows the estimated cost of a meeting on the invitation. Suddenly, the price is visible.',
        'You can copy the idea in small. Once or twice a year, delete all recurring meetings. Bring back only those that someone really misses.',
      ],
    },
    {
      title: 'Meeting-free days',
      svg: s13,
      lines: [
        { text: 'Another tool: the meeting-free day. One or more fixed days per week on which nobody may book a meeting.', de: [['meeting-free day', 'besprechungsfreier Tag']] },
        'A study of seventy-six large companies reported clear gains in productivity and lower stress. The best results came at about three such days per week.',
        'A caution: this was a survey, not an experiment, and the summaries I found give different numbers.',
        'The logic is sound, though. It protects exactly the long stretches of time that hard work needs.',
        'For a small company, a simple start: two fixed half-days per week without meetings, the same for everyone.',
      ],
    },
    {
      title: 'A small rhythm',
      svg: s14,
      lines: [
        'So what does a growing company really need? A small, fixed rhythm. Three meetings.',
        'One: a weekly team meeting of thirty to forty-five minutes. The numbers, what is blocked, and what must be decided.',
        { text: 'Two: a regular one-on-one between each employee and their boss. It is about the person first and the status second.', de: [['one-on-one', 'Zweiergespräch']] },
        'Three: once a month or once a quarter, a longer look ahead. Where are we, and what do we change?',
        'Everything else happens only when there is a real question. And it disappears again when the question is answered.',
      ],
    },
    {
      title: 'The founder’s part',
      svg: s15,
      quiz: {
        q: 'Why is it worth deleting all recurring meetings from time to time and bringing back only some of them?',
        options: [
          { text: 'They go on by habit, even when the reason is gone', correct: true, why: 'A recurring meeting has no end date, and nobody dares to cancel it. Deleting everything turns the question around: a meeting must now earn its place again.' },
          { text: 'Recurring meetings are always worse than single ones, whatever their purpose', why: 'Not always: a weekly team meeting or a regular one-on-one is useful. The point is to test them, not to forbid them.' },
          { text: 'Calendar software gets slow with too many entries', why: 'This has nothing to do with software. The cost is human time: every series takes hours from several people, week after week.' },
          { text: 'People should not know in advance when they meet', why: 'Knowing in advance is helpful. A small, fixed rhythm is exactly what a growing company needs. The clean-up only removes what no longer serves a purpose.' },
        ],
        explain: 'Think of subscriptions. At some point, you signed up for a streaming service, a magazine and a gym. Each one made sense on that day. Since then, the money leaves your account every month, without anyone asking whether you still use them. Nobody decides to keep them; they simply continue. A recurring meeting is a subscription on the time of several people. It was set up once, for a good reason, without an end date. A year later, the project is finished or the team has changed, but the hour is still in eight calendars every week. Cancelling it feels impolite, so nobody does. That is why a regular clean-up works so well. When everything is deleted, the question is no longer “may I cancel this?” but “does anyone miss this enough to set it up again?” Shopify did this with about 12,000 calendar events in January 2023. It does not mean that recurring meetings are bad in general: a weekly team meeting and regular one-on-ones are the backbone of a good rhythm. They simply have to earn their place again from time to time.',
      },
      lines: [
        'One uncomfortable point is left. In a growing company, the founder is often the main cause of meetings.',
        'Founders call meetings to stay informed. It feels like leadership. For the team, it is an hour of reporting upwards.',
        'If you only want to know, ask for a written update or a simple dashboard. It costs the team minutes, not hours.',
        'And your own calendar is a signal. If you are always in meetings, your team learns that this is what important people do.',
        'The strongest move is to stay away on purpose and say: you decide, and tell me afterwards.',
      ],
    },
    {
      title: 'Three traps',
      svg: s16,
      lines: [
        'Three traps on the way.',
        'Trap one: cutting everything. Then people feel alone, and decisions drift into private chats. Fewer meetings must not mean less talking.',
        'Trap two: the meetings move into the chat. Fifty messages instead of one conversation, and an interruption every two minutes.',
        'Trap three: the unplanned call. In the Microsoft data, more than half of all meetings have no invitation at all. They just happen.',
        'So agree on a rule for those too: a short call is fine, but ask first.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. Growth multiplies the links between people, and meetings fill the gap.',
        'They cost more than their length: they break focus time and leave a hangover.',
        'Write information down. Meet for decisions and for people: few participants, questions instead of topics, short by default.',
        'End with a decision, an owner and a date. And clear out the recurring meetings regularly.',
        'Tomorrow, in Understanding ADHD: exercise. What movement does for focus and mood.',
      ],
    },
  ],
  takeaways: [
    'Meetings multiply with growth because the links between people grow much faster than the team: 5 people have 10 links, 20 people have 190.',
    'A meeting costs more than its length: the hours of everyone in the room, the broken focus time around it, and the recovery after a bad one.',
    'Rule 1: information is written down (half a page, read in advance). Meetings are for disputed decisions, hard problems and trust.',
    'Rules 2 to 4: invite only those who decide or contribute; write the agenda as questions, hardest first; make 25 and 45 minutes the default.',
    'Rule 5: every meeting ends with a decision, one owner by name and a date, sent as three lines of notes within the hour.',
    'Clear out recurring meetings once or twice a year, protect meeting-free time, and keep a small rhythm: weekly team meeting, regular one-on-ones, a longer look ahead.',
  ],
  sources: [
    'Microsoft Work Trend Index special report on the “infinite workday” (June 2025): half of all meetings between 9–11 and 1–3 o’clock, 57 % of meetings without a calendar invitation, an interruption about every two minutes, 48 % of employees call their work chaotic and fragmented (checked today via search summaries, mostly of news coverage)',
    'Steven Rogelberg, “The Surprising Science of Meetings” and articles: only about half of meeting time is well used, agendas as questions, “no question, no meeting”, the first topic gets the most attention; research on “meeting recovery” (search summaries)',
    'Shopify: about 12,000 recurring calendar events removed in January 2023, recurring meetings with more than three people cancelled, a meeting cost calculator added in July 2023 (search summaries of Fortune, Axios and others)',
    'Laker, Pereira, Budhwar and Malik, “The Surprising Impact of Meeting-Free Days”, MIT Sloan Management Review: survey of 76 companies, best results at about three days per week; the summaries give conflicting figures, so no exact numbers are used here (search summaries)',
    'Amazon: written memos of up to six pages read in silence at the start of a meeting, and the “two-pizza” rule for team size (search summaries of secondary reports)',
    'From memory, not re-checked today: the difference between a manager’s and a maker’s schedule (an essay by Paul Graham), Parkinson’s law, the advice on owners, notes, default lengths, the meeting rhythm and the founder’s role',
    'The yearly sum (8 people, 1 hour a week, 60 euros per hour), the chair comparison, the village market, the shopping lists and the subscriptions are invented examples.',
  ],
};
