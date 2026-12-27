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
<g ${L(0, 'up')}>
  <rect x="24" y="34" width="250" height="44" rx="14" class="fp sa"/>
  <text x="40" y="61" class="ts">How are you? It’s been a while!</text>
  <text x="376" y="104" class="end ts fm">“I’ll answer properly tonight”</text>
</g>
<g ${L(1, 'up')}>
  <text x="200" y="146" class="mid tl tb fc">3 weeks later</text>
  <text x="200" y="168" class="mid ts fm">still unanswered · harder every day</text>
</g>
<g ${L(2, 'up')}>${card(24, 186, 76, 'c', 'c', 'what she sees', '“I am not important”')}</g>
<g ${L(3, 'up')}>${card(206, 186, 76, 'd', 'd', 'what is true', 'thought of her often')}</g>
${chips([['why it fades', 24, 106], ['the research', 138, 108], ['what helps', 254, 96]], 288, 4, 'fb', 0.4, 1.5)}`;

// ---------- 2 ----------
const s2 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>it starts early</text>
${box(40, '24 studies: fewer friends · lower quality', 1)}
<g ${L(2, 'up')}>
  <text x="24" y="108" class="ts">rejected by classmates (one large US study)</text>
  ${bar(120, 'with ADHD', 156, 'c', '52 %', 120)}${bar(146, 'classmates', 42, 'm', '14 %', 120)}
</g>
${who(180, 'no mutual friend at all', 'about twice as often', 'c', 3)}
${who(236, 'medication + training', 'helped a lot', 'd', 4)}
${who(280, 'being liked by classmates', 'did not improve', 'c', 4, { d: 3.5 })}`;

// ---------- 3 ----------
const s3 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>later in life</text>
${box(40, '20 studies · young people with ADHD: lonelier', 0, { d: 1.5 })}
<g ${L(1, 'up')}>
  <text x="200" y="108" class="mid ts">a clear difference, not a huge one</text>
  <text x="200" y="130" class="mid ts tb fd">a higher risk · not a fate</text>
</g>
${who(148, 'adults', 'thin research · many reports', 'b', 2)}
<text x="200" y="210" class="mid ts fm" ${L(2, 'up', { d: 4 })}>the hard part: keeping friendships going</text>
${box(226, 'what follows: explanation, not hard data', 3, {}, 'ts tb fb')}
<g ${L(4, 'up')}>${rbox(24, 290, 170, 'making friends: fine', 'd')}${rbox(206, 290, 170, 'keeping them: hard', 'c')}</g>`;

// ---------- 4 ----------
const s4 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>why friendship, of all things?</text>
${who(40, 'work', 'deadlines · a boss', 'm', 1)}
${who(84, 'partner', 'in the same home', 'm', 1, { d: 3 })}
${who(128, 'family', 'birthdays · holidays', 'm', 1, { d: 6 })}
${who(180, 'friendship', 'nothing · voluntary', 'c', 2)}
<text x="200" y="242" class="mid ts fc" ${L(2, 'up', { d: 5 })}>it does not end with a bang · it goes quiet</text>
${chips([['urgent', 24, 76], ['visible', 108, 80], ['someone waiting', 196, 128]], 258, 3, 'fa', 2, 1.3)}
<text x="200" y="328" class="mid ts tb fb" ${L(4, 'up')}>the relationship with the least support</text>`;

// ---------- 5 ----------
const s5 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>small and regular</text>
<g ${L(1, 'up')}>
  ${bar(44, 'casual friend', 38, 'm', '≈ 50 h', 130)}${bar(70, 'friend', 68, 'a', '≈ 90 h', 130)}${bar(96, 'close friend', 150, 'b', '200+ h', 130)}
  <text x="200" y="134" class="mid ts fm">hours spent together (study, 2018)</text>
</g>
<g ${L(2, 'up')}>
  <path d="M184 204 h32 l-5 22 h-22 z" class="fp sb"/>
  <path d="M200 204 V172" class="fn sd s3"/>
  <path d="M200 188 q-16 -10 -22 4 q14 6 22 -4 z" class="fd"/><path d="M200 180 q16 -10 22 4 q-14 6 -22 -4 z" class="fd"/>
  <circle cx="236" cy="158" r="3" class="fa"/><circle cx="244" cy="172" r="3" class="fa"/><circle cx="232" cy="182" r="3" class="fa"/>
  <text x="200" y="250" class="mid ts">closeness fades without contact</text>
</g>
${chips([['small', 56, 70], ['regular', 134, 84], ['never urgent', 226, 118]], 266, 3, 'fc', 1, 1.5)}
<text x="200" y="332" class="mid ts tb fb" ${L(4, 'up')}>nothing pushes it into the present</text>`;

// ---------- 6 ----------
const s6 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>mechanism 1: out of sight, out of mind</text>
${chips([['not in the room', 24, 124], ['not in the chat on top', 156, 174]], 40, 1, '', 1, 2)}
${chips([['not in today’s calendar', 24, 180]], 82, 1, '', 5, 1)}
${box(128, '“object permanence”: the wrong term', 2, {}, 'ts fc')}
<text x="200" y="190" class="mid ts fm" ${L(2, 'up', { d: 3.5 })}>that is what babies learn</text>
<g ${L(3, 'up')}>${card(24, 206, 76, 'a', 'a', 'working memory', 'holds little at once')}${card(206, 206, 76, 'a', 'a', 'prospective', 'memory: do it later')}</g>
<g ${L(4, 'up')}>
  <text x="200" y="314" class="mid ts tb fb">not out of the heart</text>
  <text x="200" y="338" class="mid ts fm">the thought does not come up by itself</text>
</g>`;

// ---------- 7 ----------
const s7 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>mechanism 2: the reply trap</text>
${q(40, '1', 'read at a bad moment', 1)}
${q(94, '2', '“she deserves a proper answer” → later', 2)}
${q(148, '3', 'read = the reminder is gone', 3)}
<text x="200" y="216" class="mid ts fm" ${L(3, 'up', { d: 4 })}>no red dot · “later” has no alarm</text>
${box(238, 'the more she matters, the longer it waits', 4, {}, 'ts tb fc')}`;

// ---------- 8 ----------
const s8 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>mechanism 3: time blindness</text>
<g ${L(1, 'up')}>${card(24, 40, 76, 'b', 'b', 'it feels like', '“recently”')}${card(206, 40, 76, 'm', 'i', 'the calendar', '“in spring”')}</g>
<g ${L(2, 'up')}>
  ${rbox(24, 134, 170, 'now', 'd')}${rbox(206, 134, 170, 'not now', 'm')}
  <text x="200" y="196" class="mid ts fm">in “not now”, a friendship does not age</text>
</g>
<g ${L(3, 'up')}>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${24 + i * 35.6}" y="214" width="30" height="18" rx="4" class="fc"/>`).join('')}
  <text x="200" y="254" class="mid ts">for the friend, every week counts: “still nothing”</text>
</g>
<text x="200" y="302" class="mid ts tb fb" ${L(4, 'up')}>the same silence · two different lengths</text>`;

// ---------- 9 ----------
const s9 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>mechanism 4: the shame spiral</text>
<g ${L(0, 'up', { d: 2 })}>${rbox(24, 44, 160, 'silence', 'm')}</g>
<g ${L(1, 'up')}>${arrow(188, 64, 210, 64, 'm', { size: 7 })}${rbox(216, 44, 160, '“I owe an apology”', 'c')}</g>
<g ${L(2, 'up')}>${arrow(296, 88, 296, 118, 'm', { size: 7 })}${rbox(216, 124, 160, 'writing = a big task', 'c')}</g>
<g ${L(3, 'up')}>
  ${arrow(212, 144, 190, 144, 'm', { size: 7 })}${rbox(24, 124, 160, 'avoid it', 'b')}${arrow(104, 120, 104, 90, 'm', { size: 7 })}
  <text x="200" y="196" class="mid ts fm">alarm for rejection: “she must be angry”</text>
</g>
${box(222, 'not indifference · caring too much', 4, {}, 'ts tb fb')}
<text x="200" y="296" class="mid ts fm" ${L(4, 'up', { d: 3 })}>the silence feeds itself</text>`;

// ---------- 10 ----------
const s10 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>when you are together</text>
${chips([['interrupting', 24, 104], ['drifting off', 136, 100], ['long monologues', 244, 128]], 40, 1, '', 0.6, 2.5)}
${chips([['late', 24, 60], ['cancelled', 92, 88], ['birthday forgotten', 188, 148]], 86, 2, '', 0.6, 2.5)}
<text x="200" y="156" class="mid ts" ${L(3, 'up')}>each one is small · each is read the same way</text>
${box(170, '“you are not really interested in me”', 3, { d: 3 }, 'ts tb fc')}
${who(234, 'interrupting', 'often: excitement', 'd', 4)}`;

// ---------- 11 ----------
const s11 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>what the friend sees</text>
${chips([['silence', 24, 80], ['lateness', 112, 86], ['forgotten things', 206, 130]], 40, 0, 'fm', 1.5, 1.2)}
${box(92, 'intentions are invisible', 1)}
<text x="200" y="156" class="mid ts fm" ${L(1, 'up', { d: 3.5 })}>“I am not important to you”: a normal reading</text>
<g ${L(2, 'up')}>${card(24, 172, 76, 'd', 'd', 'the intent', 'good')}${card(206, 172, 76, 'c', 'c', 'the effect', 'hurtful')}</g>
${who(264, 'ADHD', 'an explanation · not an excuse', 'b', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="330" class="mid ts">“this is how it works with me,</text>
  <text x="200" y="350" class="mid ts tb fb">and this is what I do about it”</text>
</g>`;

// ---------- 12 ----------
const s12 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>the other side</text>
${chips([['full attention', 24, 116], ['spontaneous', 148, 104], ['warm · funny', 260, 108]], 40, 1, 'fd', 0.6, 1.8)}
${box(92, 'in a crisis: there at once', 2, {}, 'ts tb fd')}
<text x="200" y="156" class="mid ts fm" ${L(2, 'up', { d: 4 })}>urgency is what this brain answers well</text>
${box(174, '6 months of silence · and it picks up again', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="252" class="mid ts fm">reports, not measurements</text>
  <text x="200" y="278" class="mid ts tb fb">often worth extra effort, on both sides</text>
</g>`;

// ---------- 13 ----------
const s13 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>help 1: outside your head</text>
${box(40, 'a list: the 5–10 people who matter', 1)}
${who(96, 'every two weeks', 'write to one of them', 'a', 2)}
${who(140, 'birthdays', 'alarm one week before', 'a', 2, { d: 3.5 })}
${box(196, '“a real friend needs no reminder”', 3, {}, 'ts fm')}
${box(252, 'a reminder = caring with unreliable memory', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 14 ----------
const s14 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>help 2: lower the bar</text>
<g ${L(1, 'up')}>${card(24, 40, 76, 'd', 'd', 'short, now', 'two lines · a photo')}${card(206, 40, 76, 'c', 'c', 'perfect, never', 'the long letter')}</g>
${box(132, '“got it · thinking of you · more on Sunday”', 2, {}, 'ts tb fa')}
<text x="200" y="196" class="mid ts fm" ${L(2, 'up', { d: 4 })}>ten seconds · she knows where she stands</text>
${who(212, 'cannot answer now?', 'do not open it', 'b', 3)}
${who(256, 'opened anyway?', 'mark as unread', 'b', 3, { d: 3.5 })}
<text x="200" y="326" class="mid ts tb fb" ${L(4, 'up')}>many small signs · not rare big letters</text>`;

// ---------- 15 ----------
const s15 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>help 3: build structure</text>
<g ${L(1, 'up')}>${card(24, 40, 76, 'c', 'c', 'not a plan', '“some time soon”')}${card(206, 40, 76, 'd', 'd', 'a plan', '“every 1st Thursday”')}</g>
${chips([['weekly walk', 24, 104], ['game night', 136, 96], ['a regular call', 240, 120]], 134, 2, 'fa', 1.5, 1.5)}
${who(194, 'doing together', 'sport · cooking · errands', 'a', 3)}
${box(252, 'never part without fixing the next date', 4, {}, 'ts tb fb', 'sb')}`;

// ---------- 16 ----------
const s16 = `
<text x="200" y="26" class="mid ts fm" ${L(0, 'up')}>help 4: say it · restart small</text>
${box(40, '“If I go quiet, it is never about you.”', 1)}
${box(88, '“Just nudge me. I will be glad.”', 1, { d: 4 }, 'ts tb fa')}
<text x="200" y="160" class="mid ts fm" ${L(2, 'up')}>after a long silence: one honest line</text>
${box(172, '“I miss you. Coffee next week?”', 2, { d: 2.5 }, 'ts tb fd', 'sd')}
<text x="200" y="244" class="mid ts" ${L(3, 'up')}>the big apology was mostly in your own head</text>
${who(264, 'for the friend', 'a nudge is not begging', 'a', 4)}
${who(308, 'for both', 'say what you need', 'a', 4, { d: 3 })}`;

// ---------- 17 ----------
const s17 = `
${box(34, 'not a fight · a slow silence', 0)}
${box(84, 'no structure · small, regular, never urgent', 1)}
${box(134, 'out of sight · reply trap · time · shame', 2)}
${box(184, 'reminders · short replies · rituals · say it', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: Understanding AI</text>
  <text x="200" y="306" class="mid tm tb">image generators</text>
</g>`;

export default {
  id: '2026-12-27-adhs-11',
  date: '2026-12-27',
  area: 'adhs',
  series: 'Understanding ADHD',
  episode: 11,
  title: 'ADHD and friendship: why contact fades without bad intent',
  hook: 'A message read with a smile, and never answered. Three weeks later, the friend thinks: I am not important. In ADHD, friendships rarely end in a fight. They fade in silence. Why that happens, what research knows, and what helps on both sides.',
  level: 2,
  poster: 8,
  voice: 'female',
  scenes: [
    {
      title: 'The answer in your head',
      svg: s1,
      lines: [
        'A friend writes to you: how are you? It has been a while. You read it, you smile, and you think: I will answer properly tonight.',
        'Three weeks later, the message is still there. Unanswered. And with every day, answering has become a little harder.',
        'Your friend draws a simple conclusion: I am not that important to her. And from the outside, this is a fair reading.',
        'From the inside, it is false. You have thought of this friend many times. Warmly. Just never at a moment when you could write.',
        'Today: why contact fades in ADHD without any bad intent, what research knows about it, and what helps. For both sides.',
      ],
    },
    {
      title: 'It starts early',
      svg: s2,
      lines: [
        'This is not just a feeling. The pattern is visible early, in studies with children.',
        'A review of twenty-four studies found: children and teenagers with ADHD have fewer friends, and their friendships are of lower quality on average.',
        { text: 'In one large American study, classmates named whom they like and whom they do not. About half of the children with ADHD were rejected. Among the others, it was one in seven.', de: [['peer rejection', 'Ablehnung durch Gleichaltrige']] },
        'And they were about twice as likely to have no friend at all who also named them as a friend.',
        'One detail matters for later. Medication and training helped with a lot in that study. But not with how much the classmates liked them.',
      ],
    },
    {
      title: 'Later in life',
      svg: s3,
      lines: [
        { text: 'What happens later? A summary of twenty studies shows that young people with ADHD feel lonelier than others of the same age.', de: [['loneliness', 'Einsamkeit']] },
        'The difference is clear, but not huge. Many people with ADHD have good, lasting friendships. It is a higher risk, not a fate.',
        'For adults, research is thin. There are small studies and many personal reports. They point in one direction: keeping friendships going is the hard part.',
        'So be aware. Much of what follows is explanation. It fits what we know about ADHD, and what people describe. It is not measured as well as I would like.',
        'Making friends is often not the problem. People with ADHD can be quick, warm and funny. The problem comes afterwards.',
      ],
    },
    {
      title: 'No structure',
      svg: s4,
      lines: [
        'Why friendship, of all things? Compare it with the other relationships in a life.',
        'Work has deadlines and a boss. A partner lives with you, and notices at once when you drift away. Family has birthdays and holidays.',
        { text: 'Friendship has none of this. It is voluntary. No date, no reminder, nobody who complains. It does not end with a bang. It just goes quiet.', de: [['voluntary', 'freiwillig']] },
        'An ADHD brain works best with structure from outside: something urgent, something visible, somebody waiting.',
        'So friendship is the relationship with the least support. Everything depends on remembering by yourself. And that is the weak spot.',
      ],
    },
    {
      title: 'Small and regular',
      svg: s5,
      lines: [
        'And friendship needs a lot of exactly that. One researcher counted the hours that people spend together.',
        'About fifty hours until an acquaintance becomes a casual friend. More than two hundred hours until someone is a close friend.',
        { text: 'And closeness is not a possession. Without contact, it slowly fades. Friendships must be maintained, like a plant that needs a little water again and again.', de: [['to maintain', 'pflegen']] },
        'Now look at what kind of task this is. Small. Regular. Never urgent. And with no visible result on the same day.',
        'That is the profile of the tasks that ADHD makes hardest. Not because they are difficult. Because nothing pushes them into the present.',
      ],
    },
    {
      title: 'Out of sight',
      svg: s6,
      lines: [
        'Now the mechanisms, one by one. The first: out of sight, out of mind. We met it in the episode on love.',
        'A friend who is not in the room, not at the top of the chat list, not in today’s calendar, is simply not in active attention.',
        { text: 'Online, this is often called a lack of object permanence. That term is wrong. It describes what babies learn: that hidden things still exist.', de: [['object permanence', 'Objektpermanenz']] },
        { text: 'The better explanation has two parts. Working memory, which holds little at once. And prospective memory: remembering to do something later.', de: [['working memory', 'Arbeitsgedächtnis'], ['prospective memory', 'Gedächtnis für Vorhaben']] },
        'So the friend is not out of the heart. The thought of her just does not come up by itself, at a moment when acting on it is possible.',
      ],
    },
    {
      title: 'The reply trap',
      svg: s7,
      quiz: {
        q: 'Why does ADHD often hit friendships harder than work or family life?',
        options: [
          { text: 'Friendship has no built-in structure', correct: true, why: 'Work has deadlines, a partner is in the same home, family has fixed dates. Friendship has no reminder and nobody who complains, so everything depends on remembering alone.' },
          { text: 'People with ADHD care less about friends', why: 'The feeling is not weaker. Many think of their friends often and warmly, just not at a moment when they can act on it.' },
          { text: 'Friends are less patient than colleagues', why: 'Friends are often very patient. The difference is that a colleague or a boss reminds you, and a friend usually just goes quiet.' },
          { text: 'Friends need more hours than a job', why: 'A job takes far more hours. What friendship needs is small, regular contact that is never urgent, and that is the hard kind of task.' },
        ],
        explain: 'Think of two plants. One stands in an office, where a cleaning service waters it every Monday. The other stands on a shelf at home, and gets water only when you happen to think of it. Which one dries out? Not the one you love less. The one that nobody reminds you of. Work, a partnership and family all come with a kind of watering service: deadlines, a boss, a person in the same home who notices at once when something is off, birthdays and holidays that return every year. Friendship has none of that. It is voluntary, and it has no date and no alarm. When it is neglected, nobody complains. It simply goes quiet. For a brain that works best when something is urgent, visible, or when somebody is waiting, this is the relationship with the least support. So it is not that people with ADHD care less, that friends are less patient, or that friendship takes more hours than a job. It is about who does the reminding. In a friendship, nobody does.',
      },
      lines: [
        'The second mechanism is the reply trap from the beginning. It has three steps.',
        'Step one: the message arrives at a bad moment. In the queue at the shop, or between two tasks. You read it anyway.',
        'Step two: you want to answer well. This friend deserves more than two words. So you move it to later.',
        'Step three: by reading it, you have removed the only reminder. The little red dot is gone. And later has no alarm.',
        'Good intentions make it worse. The more a friend matters, the better the answer should be. And the longer it waits.',
      ],
    },
    {
      title: 'Time blindness',
      svg: s8,
      lines: [
        { text: 'The third mechanism is time blindness: the weak sense for how much time has passed.', de: [['time blindness', 'Zeitblindheit']] },
        'Ask someone with ADHD when they last spoke to a good friend. The honest feeling is: recently. The calendar says: in spring.',
        'For many, there are only two times: now, and not now. A friendship in not now does not feel older each week. It feels the same.',
        'For the friend, the weeks are counted. Each one is a small piece of information: still nothing.',
        'So two people live in the same silence, and experience two different lengths of it.',
      ],
    },
    {
      title: 'The shame spiral',
      svg: s9,
      lines: [
        { text: 'The fourth mechanism turns a pause into an ending. It is a spiral of shame.', de: [['shame', 'Scham']] },
        'After a long silence, a simple hello no longer feels like enough. It seems to need an explanation, and an apology.',
        'The longer the silence, the bigger the apology that seems to be owed. So the message turns into a large, unpleasant task.',
        { text: 'And unpleasant tasks get avoided. Add the sensitive alarm for rejection from the last ADHD episode: she must be angry with me by now.', de: [['avoidance', 'Vermeidung']] },
        'So the silence feeds itself. Not from indifference. From caring too much about having failed.',
      ],
    },
    {
      title: 'In the room',
      svg: s10,
      lines: [
        'The fifth area is not about absence. It is about the time together.',
        { text: 'Interrupting, because the thought will be gone in ten seconds. Drifting off in the middle of a story. Talking for a long time about a current passion.', de: [['to interrupt', 'unterbrechen (ins Wort fallen)']] },
        'Arriving late. Cancelling at the last minute, because the day fell apart. Forgetting the birthday, or the job interview the friend was so nervous about.',
        'Each of these is small. And each can be read in the same way: you are not really interested in me.',
        'The irony: interrupting is often a sign of excitement about the conversation, not of the opposite.',
      ],
    },
    {
      title: 'What the friend sees',
      svg: s11,
      quiz: {
        q: '“Out of sight, out of mind” in ADHD: which description fits best?',
        options: [
          { text: 'Liked, but not in active attention', correct: true, why: 'The feeling is intact. The friend is just not present in working memory, and the plan to write does not come up by itself at a usable moment.' },
          { text: 'The brain never learned that absent things exist', why: 'That would be missing object permanence, which babies acquire. Adults with ADHD know perfectly well that their friends exist.' },
          { text: 'The feeling for the friend has become weaker', why: 'Nothing has cooled. As soon as the friend is mentioned or seen, the warmth is back at once. The problem is recall, not affection.' },
          { text: 'A decision that other people matter more', why: 'No decision is made at all. That is the point: the thought simply does not appear, so there is nothing to decide about.' },
        ],
        explain: 'Think of a book you love, standing on a shelf in another room. You have not forgotten that it exists, and you do not love it less than last year. You simply do not think of it while you are cooking, working or looking for your keys. If somebody mentions it, everything is back at once: the story, the feeling, the wish to read it again. This is how many people with ADHD describe friends who are not around. Online, this is often called a lack of “object permanence”. But that is the wrong term. It describes a step in the development of babies, who learn that a hidden toy still exists. Adults with ADHD know that. What is weaker is working memory, which holds only a little at once, and prospective memory, the ability to remember to do something later. So the feeling has not become weaker, and nobody has decided that other people matter more. The friend is liked. She is just not in active attention.',
      },
      lines: [
        'Now change sides. What does the friend have? Only behaviour. Silence, lateness, forgotten things.',
        'Nobody can see intentions. So the friend’s conclusion, I am not important to you, is not unfair. It is the normal reading of the facts.',
        'Both things are true at once. The intent was good. And the effect was hurtful.',
        'ADHD is an explanation, not an excuse. An explanation says why it happened. It does not make the other person’s hurt disappear.',
        'What helps a friendship is neither, I cannot help it, nor, I am a terrible friend. It is: this is how it works with me, and this is what I do about it.',
      ],
    },
    {
      title: 'The other side',
      svg: s12,
      lines: [
        'It would be wrong to paint only problems. Friends of people with ADHD describe another side, too.',
        'Full attention, when the interest is there. Spontaneous ideas. Warmth, humour, and honest words.',
        'Many say: when it counts, in a crisis, in the middle of the night, this friend is there at once. Urgency is something this brain answers well.',
        'And there is a kind of friendship that suits ADHD very well: the one that picks up after six months as if no time had passed.',
        'These are reports, not measurements. But they explain why such friendships are often worth some extra effort, on both sides.',
      ],
    },
    {
      title: 'Make it visible',
      svg: s13,
      lines: [
        'So what helps? Four things. The first: do not rely on remembering. Put the friendship outside your head.',
        'Write a short list of the people who matter. Five to ten names. Put it where you see it, or into your calendar as a repeating entry.',
        'A reminder every two weeks: write to one person from the list. And birthdays with an alarm one week before, not on the day.',
        'Some people find this cold. A real friend does not need a reminder, they say.',
        'Turn it around. A reminder is not a sign that you do not care. It is what caring looks like when memory is not reliable.',
      ],
    },
    {
      title: 'Lower the bar',
      svg: s14,
      lines: [
        'The second: lower the bar for a reply. Radically.',
        'A short, imperfect answer now beats a perfect one that is never sent. Two lines are enough. A voice message. A photo of what you are looking at.',
        'Or an honest holding message: got it, thinking of you, proper answer on Sunday. It takes ten seconds, and the friend knows where she stands.',
        'And a small rule against the trap: do not open personal messages when you cannot answer. Or mark them as unread again right away.',
        'Contact is made of many small signs. Not of rare, big letters.',
      ],
    },
    {
      title: 'Build structure',
      svg: s15,
      quiz: {
        q: 'After five months of silence, Sam wants to contact a friend again. What is the most helpful first step?',
        options: [
          { text: 'A short, honest message, sent today', correct: true, why: 'It is small enough to actually get done, and it ends the silence. One honest line is usually all the friend needs.' },
          { text: 'A long letter with all the reasons', why: 'A long letter is a big, unpleasant task, and big unpleasant tasks get postponed. It feeds the same spiral that caused the silence.' },
          { text: 'Waiting until it feels less awkward', why: 'It will not feel less awkward. The longer the silence, the bigger the apology that seems to be owed. Waiting makes the first step harder.' },
          { text: 'Waiting until the friend writes first', why: 'The friend has probably concluded that Sam is not interested, and has stopped trying. Somebody has to break the silence.' },
        ],
        explain: 'Imagine a door that sticks a little. Every week it stays shut, it sticks a little more. Waiting for the day when it opens easily makes no sense: that day moves further away. Silence in a friendship works like this door. After five months, a simple hello feels too small, and it seems that a full explanation and a big apology are needed. That is the trap. A long letter is a large and unpleasant task, and such tasks are exactly the ones that get postponed, so the silence grows. Waiting until it feels less awkward does not work either, because the awkward feeling grows with time. And waiting for the friend to write first ignores what the friend has seen: months of nothing, which usually reads as “not interested”. What works is small and happens today. One honest line, for example: “I have been bad at keeping in touch, and I miss you. Coffee next week?” Most people are simply glad to hear it.',
      },
      lines: [
        'The third: give the friendship the structure that it does not have by nature.',
        'We should meet some time is not a plan. Every first Thursday of the month is one.',
        'Fixed rituals take remembering and deciding out of the game. A weekly walk. A phone call on the way home. A game night.',
        'Doing things together works better than only talking. Sport, cooking, even errands or tidying up side by side.',
        'And one habit that costs nothing: never part without fixing the next date.',
      ],
    },
    {
      title: 'Say it, and restart',
      svg: s16,
      lines: [
        'The fourth: say it out loud. Friends cannot look inside you, but they can listen to an explanation.',
        'For example: if I go quiet, it is never about you. Please just nudge me. I will be glad, not annoyed.',
        'And after a long silence, restart small. One honest line, no essay: I have been bad at keeping in touch, and I miss you. Coffee next week?',
        'Most people are simply glad. The big apology that seemed necessary was mostly in your own head.',
        'And if you are the friend: a nudge is not begging. But say what you need, too. A friendship may ask something of both.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. In ADHD, friendships rarely end in a fight. They fade in silence.',
        'The reason is not a lack of feeling. Friendship has no structure from outside, and it needs small, regular contact that is never urgent.',
        'Out of sight, the reply trap, time blindness and shame turn a pause into an ending. And the friend sees only the silence.',
        'What helps: reminders outside your head, short imperfect replies, fixed rituals, and saying openly how it works with you.',
        'Tomorrow, in Understanding AI: image generators. How an AI paints a picture out of noise.',
      ],
    },
  ],
  takeaways: [
    'Children and young people with ADHD have fewer friends and feel lonelier on average. For adults, the research is thin; it is a higher risk, not a fate.',
    'Friendship is voluntary: no deadline, no reminder, nobody who complains. It needs small, regular, never urgent contact, the hardest kind of task in ADHD.',
    '“Out of sight, out of mind” is about working memory and prospective memory, not about weaker feelings. “Object permanence” is the wrong term.',
    'The reply trap, time blindness and a spiral of shame turn a pause into an ending. The friend sees only silence, and reads it as “not important”.',
    'ADHD is an explanation, not an excuse: good intent and a hurtful effect are both true.',
    'What helps: a list and reminders, short imperfect replies, fixed rituals, telling friends how it works, and restarting with one honest line.',
  ],
  sources: [
    'Systematic review (2023) of 24 studies on the friendships of children and youth with ADHD: fewer friends, lower friendship quality (checked today via search summaries)',
    'MTA study (Hoza and colleagues): 52 percent of the children with ADHD rejected by classmates versus 14 percent of other classmates; about twice as likely to have no reciprocated friendship; treatment did not improve peer acceptance (search summaries)',
    'Jong and colleagues (2024), Journal of Attention Disorders: meta-analysis of 20 studies, young people under 25 with ADHD are lonelier, small to medium effect (search summaries)',
    'Adults: only smaller studies and qualitative reports were found; “object permanence” is described by several health sites as a popular metaphor, not a clinical term, with working memory and prospective memory as better explanations (search summaries)',
    'Jeffrey Hall (2018), Journal of Social and Personal Relationships: about 50 hours to a casual friend, about 90 to a friend, more than 200 to a close friend (search summaries)',
    'From memory, not re-checked today: that closeness fades without contact, and the descriptions of time blindness and rejection sensitivity from earlier episodes',
    'The reply trap, the shame spiral, the strengths in friendships and the four suggestions are explanations and practical advice based on reports and on how ADHD works. They are not results of controlled studies.',
  ],
};
