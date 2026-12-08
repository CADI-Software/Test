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
const layer = (n, t, c = 'b') => `<circle cx="46" cy="46" r="20" class="fn s${c} s3"/><text x="46" y="54" class="mid tl tb f${c}">${n}</text><text x="78" y="42" class="ts fm">layer ${n}</text><text x="78" y="62" class="tm tb f${c}">${t}</text>`;
const actor = (x, y, c = 'b', s = 1) => `<circle cx="${x}" cy="${y}" r="${12 * s}" class="f${c}"/><path d="M${x - 18 * s} ${y + 42 * s} q${18 * s} ${-34 * s} ${36 * s} 0 z" class="f${c}"/>`;
const page = (x, y, w, h, lines, cls = 'si') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" class="fk ${cls}"/>${lines.map(([t, c], i) => `<text x="${x + 10}" y="${y + 20 + i * 18}" class="ts ${c || ''}">${t}</text>`).join('')}`;

// ---------- 1: Who are you talking to? ----------
const s1 = `
<g ${L(0, 'up')}>
  <rect x="150" y="44" width="226" height="40" rx="14" class="fp sa"/><text x="263" y="69" class="mid ts">how do I boil an egg?</text>
  <rect x="24" y="96" width="250" height="56" rx="14" class="fp sb"/><text x="149" y="120" class="mid ts">Happy to help! Put the egg</text><text x="149" y="138" class="mid ts">into boiling water for …</text>
</g>
<text x="200" y="190" class="mid tm tb" ${L(1, 'up')}>who, or what, is answering?</text>
<g ${L(2, 'up')}>
  ${actor(200, 222)}
  <text x="200" y="290" class="mid ts fb tb">a role, played by a machine that continues text</text>
</g>
${box(308, 'four layers turn the raw machine into a helper', 3)}`;

// ---------- 2: Layer zero: the raw model ----------
const s2 = `
<g ${L(0, 'up')}>${layer(0, 'the raw model', 'm')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="88" width="352" height="46" rx="12" class="fp"/>
  <text x="200" y="116" class="mid ts">one task, billions of times: guess the next word</text>
</g>
<text x="200" y="164" class="mid ts fm" ${L(2, 'up')}>it can continue any kind of text</text>
${chips([['a recipe', 24, 84], ['a poem', 116, 76], ['a quarrel', 200, 88], ['code', 296, 80]], 178, 2, '', 2)}
<g ${L(3, 'up')}>
  ${actor(90, 250, 'm', 0.9)}
  <text x="130" y="262" class="ts">an actor who has read the whole library</text>
  <text x="130" y="284" class="ts fm">and can play any part in it</text>
</g>
<text x="200" y="340" class="mid ts fc tb" ${L(4, 'up')}>but nobody has given him a role yet</text>`;

// ---------- 3: The raw model does not answer ----------
const s3 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>give the raw model a question</text>
<g ${L(0, 'up', { d: 2.5 })}>
  <rect x="24" y="48" width="352" height="40" rx="12" class="fp sa"/><text x="200" y="73" class="mid ts">What is the capital of France?</text>
</g>
<g ${L(1, 'up')}>
  <rect x="24" y="104" width="352" height="46" rx="12" class="fp"/><text x="200" y="124" class="mid ts fm">… asked the teacher.</text><text x="200" y="142" class="mid ts fm">Nobody raised a hand.</text>
</g>
<g ${L(2, 'up')}>
  <rect x="24" y="160" width="352" height="46" rx="12" class="fp"/><text x="200" y="180" class="mid ts fm">What is the capital of Spain?</text><text x="200" y="198" class="mid ts fm">What is the capital of Italy?</text>
</g>
<text x="200" y="244" class="mid tm tb fc" ${L(3, 'up')}>it does not answer. It continues</text>
<text x="200" y="286" class="mid ts" ${L(4, 'up')}>a mirror of all text: kind and rude, true and false</text>`;

// ---------- 4: The trick: a dialogue ----------
const s4 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the first trick: write it as a dialogue</text>
<g ${L(1, 'up')}>
  ${page(60, 50, 280, 122, [['A conversation with a helpful assistant.', 'fm'], ['', ''], ['User: What is the capital of France?', ''], ['Assistant:', 'fb tb']])}
</g>
<g ${L(2, 'up')}>
  <rect x="150" y="130" width="176" height="24" rx="6" class="fb" style="opacity:.18"/>
  <text x="156" y="146" class="ts fb">The capital is Paris.</text>
  <text x="200" y="200" class="mid ts">the most likely next line: a helpful answer</text>
</g>
<g ${L(3, 'up')}>
  <text x="200" y="244" class="mid tm tb fb">the assistant is a character</text>
  <text x="200" y="270" class="mid ts fm">in a text that the model is continuing</text>
</g>
<text x="200" y="320" class="mid ts" ${L(4, 'up')}>everything else builds on this one idea</text>`;

// ---------- 5: Layer one: rehearsals ----------
const s5 = `
<g ${L(0, 'up')}>${layer(1, 'rehearsals')}</g>
<g ${L(1, 'up')}>
  ${[0, 1, 2, 3].map((i) => `<rect x="${44 + i * 10}" y="${102 - i * 6}" width="150" height="70" rx="6" class="fk si"/>`).join('')}
  <text x="149" y="112" class="mid ts">question</text><text x="149" y="134" class="mid ts fb">a good answer</text>
  <text x="290" y="112" class="mid ts">many thousands</text><text x="290" y="132" class="mid ts fm">of model dialogues</text>
</g>
${chips([['clear', 40, 80], ['helpful', 130, 90], ['honest', 230, 90]], 188, 2, 'fd')}
<g ${L(3, 'up')}>
  <text x="200" y="258" class="mid ts">the same training as before: turn the dials</text>
  <text x="200" y="282" class="mid ts fm">only now on one kind of text</text>
</g>
<text x="200" y="330" class="mid ts fb tb" ${L(4, 'up')}>one role, practised until it is second nature</text>`;

// ---------- 6: Layer two: feedback ----------
const s6 = `
<g ${L(0, 'up')}>${layer(2, 'feedback')}</g>
<g ${L(1, 'up')}>
  <rect x="24" y="88" width="170" height="74" rx="14" class="fp"/><text x="109" y="116" class="mid ts fm">answer A</text><text x="109" y="140" class="mid ts">long, a bit vague</text>
  <rect x="206" y="88" width="170" height="74" rx="14" class="fp sd"/><text x="291" y="116" class="mid ts fm">answer B</text><text x="291" y="140" class="mid ts fd tb">short and clear</text>
  <text x="200" y="186" class="mid ts">people judge: which one is better?</text>
</g>
<text x="200" y="216" class="mid ts fm" ${L(2, 'up')}>the dials are nudged towards the winner</text>
${chips([['admits doubt', 24, 112], ['refuses harm', 144, 112], ['does not flatter', 264, 112]], 232, 3, 'fd')}
<text x="200" y="304" class="mid ts fc" ${L(4, 'up')}>side effect: it learns to please the judges</text>
<text x="200" y="330" class="mid ts fm" ${L(4, 'up', { d: 3 })}>agreeing too easily, sounding too sure</text>`;

// ---------- 7: A written character ----------
const s7 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the role is written down</text>
<g ${L(0, 'up', { d: 2 })}>
  ${page(110, 50, 180, 130, [['The assistant …', 'tb'], ['is honest', ''], ['admits uncertainty', ''], ['is careful with harm', ''], ['treats people with respect', ''], ['…', 'fm']])}
</g>
<text x="200" y="210" class="mid ts" ${L(1, 'up')}>examples and judgements follow this text</text>
<g ${L(2, 'up')}>
  <text x="200" y="250" class="mid tm tb fb">shaping, not programming</text>
  <text x="200" y="276" class="mid ts fm">no line of code says “be honest”</text>
</g>
<text x="200" y="320" class="mid ts fc" ${L(3, 'up')}>a habit, built from examples. Habits can slip</text>`;

// ---------- 8: Layer three: the note before the scene ----------
const s8 = `
<g ${L(0, 'up')}>${layer(3, 'the note before the scene')}</g>
<g ${L(1, 'up')}>
  ${page(40, 88, 320, 104, [['You are the assistant of the Alpha Bank.', 'fb'], ['Today is 8 December.', 'fb'], ['Keep answers short. Stay on banking.', 'fb'], ['Never give investment advice.', 'fb']], 'sb')}
</g>
<g ${L(2, 'up')}>
  <text x="200" y="222" class="mid ts">written by whoever runs the app</text>
  <text x="200" y="246" class="mid ts fc tb">you do not see it. The model reads it first</text>
</g>
${chips([['a bank', 30, 100], ['a homework app', 140, 130], ['a help desk', 280, 96]], 266, 3)}
<text x="200" y="336" class="mid ts fm" ${L(4, 'up')}>one actor, a different note in every theatre</text>`;

// ---------- 9: Layer four: the stage ----------
const s9 = `
<g ${L(0, 'up')}>${layer(4, 'the stage')}</g>
<text x="200" y="100" class="mid ts fc tb" ${L(1, 'up')}>the model remembers nothing between messages</text>
<g ${L(2, 'up')}>
  ${page(40, 118, 150, 150, [['the note', 'fb'], ['you: …', ''], ['assistant: …', 'fm'], ['you: …', ''], ['assistant: …', 'fm'], ['you: …', ''], ['assistant:', 'fb tb']])}
  ${arrow(196, 192, 236, 192, 'b')}
  ${actor(280, 164, 'b', 0.9)}
  <text x="290" y="232" class="mid ts">rereads the whole</text><text x="290" y="250" class="mid ts">script, every time</text>
</g>
<text x="200" y="300" class="mid ts" ${L(3, 'up')}>the app keeps the script, and sends all of it again</text>
<text x="200" y="334" class="mid ts fm" ${L(4, 'up')}>too long? Then the beginning is cut off</text>`;

// ---------- 10: Memory is a notebook ----------
const s10 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>“but it remembered me”</text>
<g ${L(1, 'up')}>
  ${page(24, 54, 150, 86, [['notes', 'tb'], ['dog: Bruno', ''], ['likes short answers', '']], 'sd')}
  ${arrow(180, 96, 208, 96, 'd')}
  ${page(214, 54, 162, 86, [['the note', 'fb'], ['notes: dog Bruno …', 'fd'], ['you: hello again', ''], ['assistant:', 'fb tb']])}
</g>
<text x="200" y="172" class="mid ts" ${L(2, 'up')}>the app saved a note and put it into the script</text>
<g ${L(3, 'up')}>
  <rect x="24" y="194" width="352" height="64" rx="14" class="fp sb"/>
  <text x="200" y="220" class="mid ts tb fb">the dials do not move while you chat</text><text x="200" y="242" class="mid ts">they were set in training, and stay as they are</text>
</g>
<text x="200" y="298" class="mid ts fm" ${L(4, 'up')}>later training on chats: a setting you can check</text>`;

// ---------- 11: Tools ----------
const s11 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>tools: the model can only write</text>
<g ${L(1, 'up')}>
  ${actor(60, 70, 'b', 0.8)}
  <rect x="100" y="60" width="180" height="40" rx="12" class="fp sb"/><text x="190" y="85" class="mid ts fb">search: weather Berlin</text>
</g>
<g ${L(2, 'up')}>
  ${arrow(286, 80, 316, 80, 'm', { size: 7 })}
  <rect x="322" y="60" width="54" height="40" rx="10" class="fp sd"/><text x="349" y="85" class="mid ts fd">app</text>
  <text x="200" y="134" class="mid ts">the app does the search</text>
</g>
<g ${L(3, 'up')}>
  ${page(70, 154, 260, 86, [['you: weather in Berlin?', ''], ['result: 3 degrees, light rain', 'fd'], ['assistant:', 'fb tb']])}
  <text x="200" y="266" class="mid ts">the result is put into the script</text>
</g>
<text x="200" y="306" class="mid ts fb tb" ${L(4, 'up')}>the actor asks. A stagehand fetches</text>
<text x="200" y="332" class="mid ts fm" ${L(4, 'up', { d: 3 })}>search, calculator, files, other programs</text>`;

// ---------- 12: Knowledge has a date ----------
const s12 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>knowledge has a date</text>
<g ${L(1, 'up')}>
  <path d="M30 100 H370" class="fn sm"/>
  <rect x="30" y="86" width="210" height="28" rx="6" class="fb" style="opacity:.5"/>
  <path d="M240 70 V130" class="fn sc s3"/>
  <text x="135" y="74" class="mid ts fb">what the library contained</text>
  <text x="240" y="150" class="mid ts fc tb">end of training</text>
  <text x="310" y="74" class="mid ts fm">after that: nothing</text>
</g>
<g ${L(2, 'up')}>
  <text x="200" y="196" class="mid ts">anything newer has to come from outside</text>
</g>
${chips([['a search tool', 60, 130], ['what you paste in', 204, 140]], 212, 2, 'fd', 2)}
<text x="200" y="290" class="mid ts fc" ${L(3, 'up')}>no tool, and a question about yesterday?</text>
<text x="200" y="318" class="mid ts fm" ${L(4, 'up')}>the character still answers. That is the next point</text>`;

// ---------- 13: Why it makes things up ----------
const s13 = `
<text x="200" y="34" class="mid tm tb" ${L(0, 'up')}>why it makes things up</text>
<text x="200" y="66" class="mid ts fm" ${L(1, 'up')}>under every layer: the engine that continues text</text>
<g ${L(2, 'up')}>
  ${page(50, 84, 300, 68, [['you: who won the match yesterday?', ''], ['assistant: The match ended 2:1 for …', 'fc']])}
  <text x="200" y="178" class="mid ts fc">fluent, confident, and invented</text>
</g>
<g ${L(3, 'up')}>
  <rect x="24" y="200" width="170" height="64" rx="14" class="fp sd"/><text x="109" y="226" class="mid ts tb fd">the rehearsals pull</text><text x="109" y="248" class="mid ts">“I do not know”</text>
  <rect x="206" y="200" width="170" height="64" rx="14" class="fp sc"/><text x="291" y="226" class="mid ts tb fc">the engine pulls</text><text x="291" y="248" class="mid ts">what sounds right</text>
</g>
<text x="200" y="306" class="mid ts fb tb" ${L(4, 'up')}>sounding sure is not a sign of knowing</text>`;

// ---------- 14: Different every time ----------
const s14 = `
<text x="200" y="34" class="mid ts fm" ${L(0, 'up')}>the same question, a different answer</text>
<g ${L(1, 'up')}>
  <text x="24" y="70" class="ts">the model offers: the next word could be</text>
  <text x="24" y="100" class="ts">Paris</text><rect x="110" y="88" width="220" height="14" rx="4" class="fb"/>
  <text x="24" y="126" class="ts">the</text><rect x="110" y="114" width="40" height="14" rx="4" class="fm"/>
  <text x="24" y="152" class="ts">a</text><rect x="110" y="140" width="18" height="14" rx="4" class="fm"/>
</g>
<g ${L(2, 'up')}>
  <rect x="170" y="176" width="44" height="44" rx="10" class="fp sb"/><circle cx="182" cy="188" r="3.5" class="fb"/><circle cx="202" cy="208" r="3.5" class="fb"/><circle cx="192" cy="198" r="3.5" class="fb"/>
  <text x="200" y="244" class="mid ts">the app rolls a weighted die</text>
</g>
<text x="200" y="278" class="mid ts fm" ${L(3, 'up')}>a setting decides how adventurous the die is</text>
${box(296, 'for facts: ask twice. A different answer is a warning', 4)}`;

// ---------- 15: Who is speaking? ----------
const band = (y, t, s, c, l, o = {}) => `<g ${L(l, 'up', o)}><rect x="24" y="${y}" width="352" height="40" rx="10" class="fp s${c}"/><text x="40" y="${y + 25}" class="ts tb f${c}">${t}</text><text x="360" y="${y + 25}" class="end ts fm">${s}</text></g>`;
const s15 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>so who is speaking? All layers at once</text>
${band(44, 'your words', 'the newest lines', 'a', 2, { d: 6 })}
${band(90, 'the stage', 'memory, tools', 'd', 2, { d: 3 })}
${band(136, 'the hidden note', 'rules of this app', 'b', 2)}
${band(182, 'rehearsals and feedback', 'the character', 'b', 1, { d: 3 })}
${band(228, 'the raw model', 'knowledge, language', 'm', 1)}
<text x="200" y="300" class="mid ts" ${L(3, 'up')}>when it acts oddly, ask: which layer?</text>
<text x="200" y="330" class="mid ts fm" ${L(4, 'up')}>out of date · evasive · forgetful · invented</text>`;

// ---------- 16: What follows for you ----------
const s16 = `
<text x="200" y="32" class="mid ts fm" ${L(0, 'up')}>what follows for you</text>
${row(44, '1', 'you write part of the script', 'give the role, the goal, the background', 1)}
${row(112, '2', 'paste the facts in', 'it reads far better than it remembers', 2)}
${row(180, '3', 'new facts need a tool', 'use search, and look at the sources', 3)}
${row(248, '4', 'long chat, odd answers?', 'start fresh, with a short summary', 4)}`;

// ---------- 17: The short version ----------
const s17 = `
${box(34, 'a raw model continues text. It does not answer', 0)}
${box(84, 'the assistant is a role, shaped by training', 1)}
${box(134, 'a hidden note and the app do the rest', 2)}
${box(184, 'sounding sure is not a sign of knowing', 3)}
<g ${L(4, 'up')}>
  <text x="200" y="278" class="mid ts fm">tomorrow: ADHD</text>
  <text x="200" y="306" class="mid tm tb">why some jobs fit and others break you</text>
</g>`;

export default {
  id: '2026-12-08-ki-07',
  date: '2026-12-08',
  area: 'ki',
  series: 'Understanding AI',
  episode: 4,
  title: 'How a chat assistant is built: from raw model to helper',
  hook: 'One idea, no maths. A raw language model does not answer: it continues text. The assistant is a role, shaped in four layers. Know them, and you know why it forgets, invents and varies.',
  level: 1,
  poster: 14,
  voice: 'male',
  scenes: [
    {
      title: 'Who are you talking to?',
      svg: s1,
      lines: [
        'You type a question into a chat window. A polite, patient voice answers. It feels as if someone is there.',
        'So who, or what, is answering? And why does it sometimes forget things, invent things, or say something different the second time?',
        'Today\'s one idea is this: the assistant is a role. It is played by a machine that does only one thing, which is to continue text.',
        'Four layers turn that raw machine into a helper. We go through them one by one. No formulas, as promised.',
      ],
    },
    {
      title: 'Layer zero: the raw model',
      svg: s2,
      lines: [
        { text: 'Everything starts with the raw model. We met it in the earlier AI episodes.', de: [['language model', 'Sprachmodell']] },
        'It was trained on a huge part of everything people have written, with a single task, repeated billions of times: guess the next word.',
        'What comes out is a machine that can continue any kind of text. A recipe, a poem, a quarrel in an online forum, a piece of program code.',
        'Picture an actor who has read the whole library, and who can slip into any part that appears in it.',
        'But notice what is missing. Nobody has given this actor a role yet.',
      ],
    },
    {
      title: 'The raw model does not answer',
      svg: s3,
      lines: [
        'Give this raw model a question: what is the capital of France? You might expect the answer, Paris.',
        'But it might go on like this: asked the teacher. Nobody raised a hand. It has turned your question into the start of a story.',
        'Or it might add more questions: what is the capital of Spain? What is the capital of Italy? As if it were writing a quiz.',
        'That is the point. The raw model does not answer. It continues. It has no idea that it is supposed to help anybody.',
        'And it mirrors everything it has read. Kind text and rude text, true statements and false ones. It can continue all of them equally well.',
      ],
    },
    {
      title: 'The trick: write it as a dialogue',
      svg: s4,
      lines: [
        'So how do you get help out of a machine that only continues? With a simple trick.',
        { text: 'You write the text as a dialogue. At the top: a conversation with a helpful assistant. Then: user, colon, the question. And then: assistant, colon.', de: [['transcript', 'Dialogprotokoll']] },
        'Now ask what the most likely next line is. In a text that looks like this, it is a helpful answer.',
        'So the model writes one. Not because it wants to help. Because that is how such a text goes on.',
        'This is the core of the whole episode. The assistant is a character in a text that the model is continuing. Everything else builds on that.',
      ],
    },
    {
      title: 'Layer one: rehearsals',
      svg: s5,
      quiz: {
        q: 'A raw model, before any rehearsals, receives only this text: “How do I boil an egg?” What is it most likely to do?',
        options: [
          { text: 'Continue the text in some plausible way', correct: true, why: 'That is all a raw model does. It might add more questions, turn it into a forum post, or start a story. An answer is only one of many ways to go on.' },
          { text: 'Give a short and polite answer, as assistants do', why: 'That is the behaviour of the finished assistant. The raw model has not been given that role yet, so nothing makes it answer politely.' },
          { text: 'Refuse, because it has not been allowed to answer', why: 'Refusing is something an assistant has learned in training. The raw model knows no permissions. It simply writes what could come next.' },
          { text: 'Say that it does not understand the question', why: 'That would again be an answer in the role of a helper. The raw model is not in a conversation at all. It sees a piece of text and extends it.' },
        ],
        explain: 'Imagine you hand a sheet of paper to a gifted writer, with one line on it: how do I boil an egg? You say nothing else. What will she do? She might write the answer. But she might just as well treat it as the first line of a short story, or as the title of a blog post, or as one item in a list of kitchen questions. Nothing on the sheet tells her that you want help. A raw model is in exactly that position, with one difference: it cannot even wonder what you meant. It only extends the text. The helpful answer becomes the likely continuation once the page looks like a dialogue, and once the model has practised that kind of page many thousands of times.',
      },
      lines: [
        { text: 'The dialogue trick works, but not reliably. So the first real layer is added: rehearsals.', de: [['fine-tuning', 'Feinabstimmung']] },
        'People write many thousands of model dialogues. A question, and a good answer. Clear, helpful, honest.',
        'Then the model is trained a little further, in the same way as before, by turning its dials. Only now on this one kind of text.',
        'After that, it no longer needs to be told that this is a conversation with a helpful assistant. It falls into the part by itself.',
        'It is like an actor who has rehearsed one role so often that it has become second nature.',
      ],
    },
    {
      title: 'Layer two: feedback',
      svg: s6,
      lines: [
        { text: 'The second layer is feedback. The model gives two different answers to the same question, and a person judges which one is better.', de: [['feedback', 'Rückmeldung']] },
        'The dials are nudged a little towards the winner. This is repeated a very large number of times, more and more with the help of other models.',
        'Much of the character comes from here. Admitting doubt. Refusing to help with harm. Not flattering the user.',
        'But there is a side effect. The model is learning to please its judges, and people like agreement and confidence.',
        'So it can pick up two bad habits: agreeing with you too easily, and sounding more certain than it should.',
      ],
    },
    {
      title: 'A written character',
      svg: s7,
      lines: [
        'How do the trainers know what a good answer is? Companies write the role down, in long documents. Some of them publish these texts.',
        'They describe a character: honest, careful with harm, respectful, willing to say, I am not sure. The examples and the judgements follow this description.',
        'One thing is easy to get wrong here. This is shaping, not programming. There is no line of code that says: be honest.',
        'There is only a habit, built up from many examples. And habits can slip, especially in situations that the examples did not cover.',
      ],
    },
    {
      title: 'Layer three: the note before the scene',
      svg: s8,
      quiz: {
        q: 'The same model runs in the app of a bank and in a homework app for children. It behaves very differently in the two. What explains this best?',
        options: [
          { text: 'Each app puts a different hidden note before the talk', correct: true, why: 'The note tells the same actor which scene this is: a bank or a classroom. It is read first, in every conversation, and the user does not see it.' },
          { text: 'The two apps contain two differently trained models', why: 'That would work too, but the question says that it is the same model. Its dials are identical. Only the text in front of it differs.' },
          { text: 'The model recognises children by the way they write', why: 'It may notice a childish style. But the big, reliable differences in tone and rules come from the instructions it is handed, not from guessing.' },
          { text: 'The model learns from the users of each app as it goes', why: 'The dials do not move during a chat. What the users write stays in their own conversation and does not reshape the model.' },
        ],
        explain: 'Think of one actor who works in two theatres. In the afternoon, he plays in a children\'s theatre. In the evening, in a courtroom drama. He is the same man, with the same training and the same voice. What changes is the slip of paper the director hands him before he goes on: this afternoon you are a friendly bear, speak simply, no scary words. Or: tonight you are a lawyer, be exact, and never give advice outside the case. The audience never sees that slip. They only see a different character. In a chat app, the company that runs the app writes the slip, and the model reads it before it reads your first word.',
      },
      lines: [
        { text: 'The third layer is added later, by whoever builds an app on top of the model. It is a hidden text at the very start of each conversation.', de: [['system prompt', 'Systemanweisung']] },
        'It might say: you are the assistant of the Alpha Bank. Keep your answers short. Stay on banking. Never give investment advice.',
        'You do not see this note. The model reads it first, before your first word, and treats it as the setting of the scene.',
        'That is why the same model can be a strict bank clerk in one app and a playful tutor in another.',
        'The actor is the same. The director of each theatre hands him a different note.',
      ],
    },
    {
      title: 'Layer four: the stage',
      svg: s9,
      lines: [
        'The fourth layer is the app itself: the stage around the actor. And here comes the fact that surprises most people.',
        'The model remembers nothing from one message to the next. Nothing at all.',
        'The app keeps the whole conversation as a script. With each message, it hands over the entire script again: the note, every question, every answer. The model adds one more line.',
        'So picture an actor without memory, who rereads the whole script before every single line.',
        { text: 'This is also why very long chats go wrong. When the script no longer fits, the app cuts off the beginning.', de: [['context window', 'Kontextfenster']] },
      ],
    },
    {
      title: 'Memory is a notebook',
      svg: s10,
      quiz: {
        q: 'You tell an assistant the name of your dog. A week later, in a new chat, it uses the name. What has most likely happened?',
        options: [
          { text: 'The app saved a note and put it into the new script', correct: true, why: 'The model itself keeps nothing. So something outside it must have stored the name, and placed it in front of the model again when the new chat began.' },
          { text: 'The model changed its dials when you told it the name', why: 'The dials are set in training and do not move while you chat. One sentence from one user cannot rewrite the model.' },
          { text: 'The model kept the old chat in its head all week', why: 'It has no head in which anything stays. Between two messages it holds nothing, and between two chats even less.' },
          { text: 'It guessed a common name for a dog and was lucky', why: 'That is possible once, but very unlikely. If it uses the right name without being asked, the name was in the text it was given.' },
        ],
        explain: 'Think of a hotel where the staff at the reception changes every day. On Monday you mention that you like a room at the back. On Friday, a receptionist you have never seen says: a quiet room again, as usual? He did not remember you. He cannot. But on Monday, someone wrote a line into your guest file, and on Friday he read that file before he greeted you. The memory is in the file, not in the person. A chat assistant with memory works the same way. The app writes a few notes about you and slips them into the next script. For the model, your dog\'s name is just one more line that it reads at the start, as new to it as everything else.',
      },
      lines: [
        'But wait, you may say. My assistant remembered my name from last week.',
        { text: 'It did not remember. The app did. It saved a few notes about you, and put them into the script of the new conversation.', de: [['memory', 'Gedächtnis']] },
        'For the model, these notes are just more lines of text at the top. It reads them as if for the first time.',
        'And the dials do not move while you chat. They were set in training, and they stay as they are for every user.',
        'Your chats may be used later, to train a future version. With most providers, that is a setting you can look up and change.',
      ],
    },
    {
      title: 'Tools',
      svg: s11,
      lines: [
        { text: 'How can a machine that only writes text search the web, or run a calculation? With tools. And the trick is the same again.', de: [['tool', 'Werkzeug']] },
        'The model does not search. It writes a short request, in a fixed form. For example: search, weather in Berlin.',
        'The app notices this line. It runs the search, and puts the result into the script.',
        'Then the model reads the script again, now with the result in it, and writes its answer.',
        'So the actor never leaves the stage. He asks, and a stagehand fetches. The same works for a calculator, for your files, and for other programs.',
      ],
    },
    {
      title: 'Knowledge has a date',
      svg: s12,
      lines: [
        { text: 'This explains a limit that confuses many people. The knowledge of the model has a date.', de: [['training cutoff', 'Wissensstand (Stichtag)']] },
        'The library it read was closed on a certain day, at the end of training. About anything after that day, the model knows nothing.',
        'Newer information has to come from outside. Through a search tool, or through text that you paste into the chat.',
        'And what if there is no tool, and you ask about yesterday?',
        'Then the character still answers. Which brings us to the most important point of today.',
      ],
    },
    {
      title: 'Why it makes things up',
      svg: s13,
      lines: [
        { text: 'Why does an assistant sometimes make things up? Because under all the layers, the engine is still the one that continues text.', de: [['hallucination', 'Halluzination']] },
        'Ask who won a match yesterday. In a dialogue with a helpful assistant, the most likely next line is a result. A team, a score, said with confidence.',
        'The model has no fact to put there. But a text like this goes on with a result, so it writes one.',
        'The rehearsals pull the other way. They reward the sentence: I do not know. That helps a lot, and it does not always win.',
        'So remember this. Sounding sure is how the character speaks. It is not a sign that the model knows.',
      ],
    },
    {
      title: 'Different every time',
      svg: s14,
      lines: [
        'One last puzzle. Why do you get a different answer when you ask the same question twice?',
        'For each next word, the model does not pick one. It offers a list: this word is very likely, this one less, this one hardly at all.',
        'Then the app rolls a weighted die to choose. Mostly it lands on a likely word. Sometimes on a less likely one. And from there, the text takes another path.',
        'A setting decides how adventurous this die is. More for stories and ideas, less for facts.',
        'You can use this. For an important fact, ask twice. If the two answers differ, the model is not sure, however confident each one sounds.',
      ],
    },
    {
      title: 'Who is speaking?',
      svg: s15,
      quiz: {
        q: 'An assistant without a search tool is asked who won a football match yesterday. It names a winner and a score, with confidence. Which layer explains this?',
        options: [
          { text: 'The engine underneath: it writes what sounds plausible', correct: true, why: 'There is no fact about yesterday anywhere in the model. But a helpful dialogue goes on with a result, so the engine produces one that sounds right.' },
          { text: 'The hidden note: the company told it to invent results', why: 'No company writes that into its note. And no instruction is needed. Left alone, the engine does this by itself when a fact is missing.' },
          { text: 'The stage: the app looked the result up for it', why: 'The question says that there is no search tool. Without one, the app has no way to fetch anything from yesterday.' },
          { text: 'The rehearsals: it was trained on yesterday\'s match', why: 'Training ended long before yesterday. That is the date limit. The rehearsals actually pull the other way, towards saying: I do not know.' },
        ],
        explain: 'Go through the layers like a mechanic through a car. Could the hidden note be the cause? Only if someone had written: make up football results. Nobody does. Could it be the stage? The stage can fetch facts, but only with a tool, and here there is none. Could it be the rehearsals? They ended months ago, and they teach the opposite habit. What is left is the engine at the bottom. Think of a quiz candidate who has learned that silence looks bad on television. Asked something he cannot know, he does not go quiet. He says a name, quickly and firmly, because that is what an answer sounds like. The model does this without any intention to deceive. A result is simply how such a text continues.',
      },
      lines: [
        'So who is speaking when the assistant answers? All the layers at once.',
        'The raw model supplies the language and the knowledge. Rehearsals and feedback supply the character.',
        'The hidden note sets the rules of this app. The stage adds memory and tools. And your own words are the newest lines of the script.',
        'This gives you a way to think when something goes wrong. Ask: which layer was it?',
        'Out of date: the knowledge has a date. Strangely evasive: probably the hidden note. Forgetful: the script got too long. Invented: the engine underneath.',
      ],
    },
    {
      title: 'What follows for you',
      svg: s16,
      lines: [
        'What follows from all this when you use such an assistant? Four things.',
        'One: you are writing part of the script. Say which role you need, what the goal is, and what the background is. The character plays what the script suggests.',
        'Two: paste the facts in. The model reads far better than it remembers. A text in front of it beats a memory from training.',
        'Three: for anything recent, use an assistant with a search tool, and look at the sources it names.',
        'Four: when a long chat starts to give odd answers, begin a new one, with a short summary at the top.',
      ],
    },
    {
      title: 'The short version',
      svg: s17,
      lines: [
        'The short version. A raw language model does not answer. It continues text.',
        'The assistant is a role in that text, made reliable by rehearsals and by feedback from people.',
        'A hidden note from the maker of the app sets the scene. And the app around it provides the memory and the tools.',
        'Underneath, the engine still writes what sounds plausible. So sounding sure is not a sign of knowing.',
        'Tomorrow, an ADHD episode: why some jobs fit, and others break you.',
      ],
    },
  ],
  takeaways: [
    'A raw language model does not answer questions. It continues text, in whatever direction is plausible.',
    'The assistant is a character in that text. Training on model dialogues and feedback from people make the role reliable.',
    'A hidden note at the start of each chat, written by whoever runs the app, sets the rules. The same model can behave very differently.',
    'The model remembers nothing between messages. The app sends the whole conversation again each time, and “memory” is notes that the app adds.',
    'Tools work the same way: the model writes a request, the app carries it out and puts the result into the text.',
    'Underneath, it still writes what sounds plausible. So it can invent facts, and confidence is no sign of knowledge. For facts, paste them in or use search.',
  ],
  sources: [
    'Ouyang et al. (2022): Training language models to follow instructions with human feedback',
    'Bai et al. (2022): Constitutional AI; published model guidelines of several AI companies',
    'Shanahan, McDonell & Reynolds (2023): Role play with large language models, Nature',
    'Schick et al. (2023): Toolformer; documentation of tool use and system prompts by model providers',
    'The actor, the note and the stage are a picture. The example dialogues and the bank are invented for illustration',
  ],
};
