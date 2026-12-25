const V=s=>s.split('|').map(v=>v.split('/'));
const scenes=[
['Bus','BOLOGNA','In autobus','Driver',V('central station/la stazione centrale|museum/il museo|theater/il teatro|hospital/l’ospedale|city hall/il municipio|university/l’università|market/il mercato|park/il parco|airport/l’aeroporto|stadium/lo stadio|library/la biblioteca|square/la piazza|old town/il centro storico|swimming pool/la piscina|exhibition center/il centro fieristico|post office/l’ufficio postale|movie theater/il cinema|cathedral/la cattedrale|botanical garden/l’orto botanico|art gallery/la pinacoteca'),V('Does this bus go past the ~?/Questo autobus passa per ~?/Yes, it does./Sì, ci passa.|Where do I get off for the ~?/Dove scendo per raggiungere ~?/Get off at the next stop./Scenda alla prossima fermata.|I would like to get to the ~./Vorrei raggiungere ~./Go ahead and get on!/Salga pure!|Is the ~ far from here?/~ è distante da qui?/About two kilometers./Circa due chilometri.|Do I need to change buses to get to the ~?/Devo cambiare autobus per raggiungere ~?/Yes, you need to change once./Sì, deve cambiare una volta.|Is the ~ nearby?/~ è qui vicino?/Yes, a five-minute walk away./Sì, a cinque minuti a piedi.|Can I walk to the ~?/Posso raggiungere ~ a piedi?/Of course!/Certo!|Which line goes past the ~?/Quale linea passa per ~?/Line six./La linea sei.|Can you show me the ~ on the map?/Può indicarmi ~ sulla mappa?/It is right here./È proprio qui.|Have we already passed the ~?/Abbiamo già superato ~?/Not yet, it is the next stop./Non ancora, è la prossima fermata.')],
['Café','TORINO','Al caffè','Barista',V('espresso/un espresso|cappuccino/un cappuccino|black tea/un tè nero|green tea/un tè verde|hot chocolate/una cioccolata calda|fresh orange juice/una spremuta d’arancia|lemonade/una limonata|croissant/un cornetto|sandwich/un tramezzino|cookie/un biscotto|apple juice/un succo di mela|latte/un caffellatte|macchiato/un caffè macchiato|decaf coffee/un decaffeinato|chamomile tea/una camomilla|mineral water/un’acqua minerale|muffin/un muffin|brioche/una brioche|fruit salad/una macedonia|iced tea/un tè freddo'),null],
['Market','PALERMO','Al mercato','Vendor',V('apple/una mela|pear/una pera|orange/un’arancia|lemon/un limone|banana/una banana|peach/una pesca|apricot/un’albicocca|watermelon/un’anguria|melon/un melone|pineapple/un ananas|pomegranate/una melagrana|kiwi/un kiwi|onion/una cipolla|carrot/una carota|potato/una patata|eggplant/una melanzana|zucchini/una zucchina|bell pepper/un peperone|cucumber/un cetriolo|tomato/un pomodoro'),null]];
scenes[1][5]=V('I would like to order ~, please./Vorrei ~, per favore./Coming right up./Subito.|How much is one serving of ~?/Quanto costa ~?/Two euros./Due euro.|Do you have ~?/Avete ~?/Yes, of course./Sì, certo.|I’ll have ~ to go./Prendo ~ da portare via./I’ll get it ready for you./Glielo preparo.|Can I add ~ to my order?/Posso aggiungere ~?/Certainly./Certamente.|Can I order ~ here?/Posso ordinare ~ qui?/Yes, at the counter./Sì, al banco.|Could you bring ~ to my table?/Può portarmi ~ al tavolo?/I’ll be right there./Arrivo subito.|I’m still waiting for ~./Sto ancora aspettando ~./I’ll check right away./Controllo subito.|I ordered ~./Avevo ordinato ~./I’ll check the order ticket./Controllo la comanda.|Could you set aside ~ for me?/Può mettermi da parte ~?/Gladly./Volentieri.');
scenes[2][5]=V('I’d like to buy one ~./Vorrei comprare ~./Here you go./Ecco a Lei.|How much for one ~?/Quanto costa ~?/One euro./Un euro.|May I pick out one ~?/Posso scegliere ~?/Go ahead./Scelga pure.|Could you weigh one ~ for me?/Può pesarmi ~?/Certainly./Certamente.|Can I buy just one ~?/Vende anche ~ alla volta?/Yes, we sell them individually too./Sì, anche al pezzo.|Could you set aside one ~ for me?/Può tenermi da parte ~?/All right./Va bene.|I’d like to add one ~./Vorrei aggiungere ~./No problem./Nessun problema.|I’m looking for one ~./Sto cercando ~./Over here./Da questa parte.|Could you put one ~ in the bag for me?/Può mettermi ~ nel sacchetto?/Here’s the bag./Ecco il sacchetto.|Can I buy one ~ to try?/Posso comprare ~ per assaggiarlo?/Of course./Certo.');
scenes[2][5][9][1]='Posso comprare ~ per un assaggio?';
scenes.push(["Grammar", "ITALIAN GRAMMAR", "Grammatica"]);
const grammarScene = 3;
scenes.push(...travelScenes);
const wordScenes = scenes.map((_, index) => index).filter(index => index !== grammarScene);
const limits = [1000, 1000, 1000, grammarQuestions.length, ...travelScenes.map(scene => scene[4].length * 2)];
const q=id=>document.getElementById(id);
const topics = new Map();
grammarQuestions.forEach((question, index) => {
  if (!topics.has(question.topic)) topics.set(question.topic, []);
  topics.get(question.topic).push(index);
});
let state={s:0,p:limits.map(() => 0),words:0,topic:topics.keys().next().value,grammar:[],wordAnswers:{},wordCurrent:{}},stored=true;
try {
  const saved = JSON.parse(localStorage.getItem('prossima-v1'));
  if (saved && Number.isInteger(saved.s) && scenes[saved.s] && Array.isArray(saved.p)) {
    state = {...state,s:saved.s, p:limits.map((limit, index) => {
      const completed = saved.p[index];
      return Number.isInteger(completed) && completed >= 0 && completed <= limit ? completed : 0;
    })};
    state.words = wordScenes.includes(saved.s) ? saved.s : wordScenes.includes(saved.words) ? saved.words : 0;
    if (topics.has(saved.topic)) state.topic = saved.topic;
    state.grammar = Array.isArray(saved.grammar)
      ? [...new Set(saved.grammar.filter(index => Number.isInteger(index) && index >= 0 && index < grammarQuestions.length))]
      : Array.from({length:Math.min(state.p[3], 33)}, (_, index) => index);
    for (const scene of wordScenes) {
      const completed = saved.wordAnswers?.[scene];
      state.wordAnswers[scene] = Array.isArray(completed)
        ? [...new Set(completed.filter(index => Number.isInteger(index) && index >= 0 && index < limits[scene]))]
        : Array.from({length:state.p[scene]}, (_, index) => index);
      state.p[scene] = state.wordAnswers[scene].length;
      const current = saved.wordCurrent?.[scene];
      if (Number.isInteger(current) && current >= 0 && current < limits[scene]) {
        state.wordCurrent[scene] = current;
      }
    }
    if (!saved.topic && state.grammar.length) {
      state.topic = grammarQuestions[Math.min(state.grammar.length, 32)].topic;
    }
  }
} catch {}
function persist(){try{localStorage.setItem('prossima-v1',JSON.stringify(state))}catch{stored=false}}
function phrase(s,i,j){return [0,1].map(k=>{let t=scenes[s][5][i][k].replace('~',scenes[s][4][j][k]);return t[0].toUpperCase()+t.slice(1)})}
function isLearned(scene, topic = state.topic) {
  return scene === 3
    ? topics.get(topic).every(index => state.grammar.includes(index))
    : state.p[scene] === limits[scene];
}

function updateStatus() {
  const learned = isLearned(state.s);
  q('status').textContent = learned ? 'Learned' : 'Not learned';
  q('status').classList.toggle('learned', learned);
}

function renderNavigation() {
  const grammar = state.s === 3;
  q('words-tab').setAttribute('aria-pressed', !grammar);
  q('grammar-tab').setAttribute('aria-pressed', grammar);
  q('section-label').textContent = grammar ? 'Grammar topic' : 'Scene';
  const selector = q('section');
  selector.replaceChildren();
  const entries = grammar ? [...topics.keys()] : wordScenes.map(index => scenes[index][0]);
  entries.forEach((entry, index) => {
    const option = document.createElement('option');
    const scene = wordScenes[index];
    option.value = grammar ? entry : String(scene);
    const learned = grammar ? isLearned(3, entry) : isLearned(scene);
    option.textContent = entry + (learned ? ' (Learned)' : '');
    selector.append(option);
  });
  selector.value = grammar ? state.topic : String(state.s);
  q('browse').textContent = (grammar ? 'Topic · ' : 'Scene · ') + (grammar ? state.topic : scenes[state.s][0]);
  updateStatus();
}

q('browse').onclick = () => {
  const selector = q('section');
  q('directory-title').textContent = state.s === grammarScene ? 'Grammar topics' : 'Choose a scene';
  const list = q('directory-list');
  list.replaceChildren();
  for (const option of selector.options) {
    const button = document.createElement('button');
    button.textContent = option.textContent;
    button.setAttribute('aria-pressed', option.selected);
    button.onclick = () => {
      q('directory').close();
      selector.value = option.value;
      selector.dispatchEvent(new Event('change'));
    };
    list.append(button);
  }
  q('directory').showModal();
};

const compactLayout = window.matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)');
compactLayout.addEventListener('change', () => {
  if (!compactLayout.matches && q('directory').open) q('directory').close();
});

function transitionPanel(panel) {
  if (panel.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    panel.getAnimations().forEach(animation => animation.cancel());
    panel.animate([
      {clipPath:'inset(0 0 94% 0)', transform:'perspective(900px) rotateX(-5deg)', transformOrigin:'top'},
      {clipPath:'inset(0)', transform:'none', transformOrigin:'top'}
    ], {duration:370, easing:'cubic-bezier(.16,.8,.2,1)'});
  }
}

function switchMode(scene) {
  state.s = scene;
  if (scene !== grammarScene) state.words = scene;
  persist();
  render();
}

q('words-tab').onclick = () => switchMode(state.words);
q('grammar-tab').onclick = () => {
  if (state.s !== 3) grammarView = 'guide';
  switchMode(3);
};
q('section').onchange = event => {
  if (state.s === 3) {
    grammarView = 'guide';
    state.topic = event.target.value;
    switchMode(3);
  } else {
    switchMode(Number(event.target.value));
  }
};

function drawWordQuestion(scene, skip) {
  const completed = new Set(state.wordAnswers[scene] || []);
  const current = state.wordCurrent[scene];
  if (!skip && current !== undefined && !completed.has(current)) return current;

  const remaining = Array.from({length:limits[scene]}, (_, index) => index)
    .filter(index => !completed.has(index));
  const alternatives = remaining.filter(index => index !== current);
  const pool = alternatives.length ? alternatives : remaining;
  const question = pool[Math.floor(Math.random() * pool.length)];
  state.wordCurrent[scene] = question;
  persist();
  return question;
}

function completeWordQuestion(scene, question) {
  const completed = state.wordAnswers[scene] ??= [];
  completed.push(question);
  state.p[scene] = completed.length;
  persist();
  renderNavigation();
  q('skip').hidden = true;
}

q('skip').onclick = () => render(true);

let grammarView = 'guide';
let guideChinese = false;

function renderGuide() {
  const [chineseTitle, english, chinese, example, englishExample, chineseExample] = grammarGuide.get(state.topic);
  const lang = guideChinese ? 'zh-CN' : 'en';
  q('grammar-guide').lang = lang;
  q('guide-heading').textContent = state.topic;
  q('guide-heading').lang = 'en';
  q('guide-formula').textContent = grammarFormulas.get(state.topic);
  q('guide-rule').textContent = guideChinese ? chinese : english;
  if (q('guide-italian').dataset.topic !== state.topic) {
    q('guide-italian').replaceChildren(italian(example));
    q('guide-italian').dataset.topic = state.topic;
  }
  q('guide-translation').textContent = guideChinese ? chineseExample : englishExample;
  q('guide-en').setAttribute('aria-pressed', !guideChinese);
  q('guide-zh').setAttribute('aria-pressed', guideChinese);
  q('start-practice').textContent = guideChinese ? '开始练习' : 'Start practice';
}

function showGrammarView(view) {
  grammarView = view;
  const guide = view === 'guide';
  q('guide-mode').setAttribute('aria-pressed', guide);
  q('practice-mode').setAttribute('aria-pressed', !guide);
  q('grammar-guide').hidden = !guide;
  q('exercise').hidden = guide;
  if (guide) renderGuide();
  transitionPanel(q(guide ? "grammar-guide" : "exercise"));
}

for (const language of ['en', 'zh']) {
  q('guide-' + language).onclick = () => {
    guideChinese = language === 'zh';
    renderGuide();
  };
}
q('guide-mode').onclick = () => showGrammarView('guide');
q('practice-mode').onclick = () => showGrammarView('practice');
q('start-practice').onclick = () => showGrammarView('practice');

let lastChapter;
function render(skip = false){
const chapter = state.s === grammarScene ? state.topic : state.s;
if (lastChapter !== undefined && lastChapter !== chapter && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const title = q('subtitle');
  title.getAnimations().forEach(animation => animation.cancel());
  title.animate([{clipPath:'inset(0 100% 0 0)',transform:'translateX(-10px)'},{clipPath:'inset(0)',transform:'none'}],{duration:480,easing:'ease-out'});
}
lastChapter = chapter;
let s=state.s,sc=scenes[s],limit=limits[s];
renderNavigation();
q('location').textContent=s===3 ? sc[1] : sc[1]+'  /  ITALIA';
q('subtitle').textContent=sc[2];
q('choices').replaceChildren();
q('feedback').textContent='';
q('glossary').close();
q('next').hidden=true;
q('skip').hidden=true;
q('save').textContent=stored?'':'This browser could not save your progress';
q('level').textContent=s===3 ? state.topic : sc[0];
q('grammar-controls').hidden = s !== grammarScene;
q('grammar-guide').hidden = true;
q('exercise').hidden = false;
if (s === grammarScene) {
  showGrammarView(grammarView);
  const remaining = topics.get(state.topic).find(index => !state.grammar.includes(index));
  if (remaining === undefined) {
    q('prompt').textContent = 'Topic complete. Choose another topic to keep practicing.';
  } else {
    renderGrammar(remaining);
  }
  return;
}
if(state.p[s]===limit){q('prompt').textContent='Scene complete. Choose another scene to keep practicing.';return}
transitionPanel(q('exercise'));
q('skip').hidden = false;
q('skip').disabled = limit - state.p[s] < 2;
const n = drawWordQuestion(s, skip);
if (s > grammarScene) {
  renderTravel(s, n);
  return;
}
let block=Math.floor(n/200),pair=(n*37+block*53)%200,i=pair%10,j=Math.floor(pair/10),ans=phrase(s,i,j),mode=block,reply=sc[5][i],otherI=(i+1+n%8)%10,otherJ=(j+1+n%18)%20;
let labels,translations;
if(mode===4){q('prompt').textContent='What does this sentence mention? ';q('prompt').append(italian(ans[1]));labels=[j,otherJ,(otherJ+1)%20].map(v=>sc[4][v][0]);translations=labels}
else{let pairs=[ans,phrase(s,mode===2?i:otherI,mode===2?otherJ:j),phrase(s,i,mode===2?(otherJ+1)%20:otherJ)];let k=mode===1||mode===3?0:1;labels=pairs.map(v=>v[k]);translations=pairs.map(v=>v[1-k]);q('prompt').textContent=[ 'Say to the '+sc[3]+': “'+ans[0]+'”','What does this mean? '+ans[1],'Which sentence means “'+ans[0]+'”?','What does this speaker mean? “'+ans[1]+'”' ][mode];if(k===0){q('prompt').textContent=mode===1?'What does this mean? ':'What does this speaker mean? ';q('prompt').append(italian(ans[1]));}}
let order=[[0,1,2],[1,2,0],[2,0,1],[1,0,2],[2,1,0],[0,2,1]][(n*7+Math.floor(n/7)+2)%6];order.forEach((v,k)=>{let b=document.createElement('button');b.className='choice';b.setAttribute('aria-label','Choose answer '+ 'ABC'[k]);let badge=document.createElement('b');badge.textContent='ABC'[k];b.append(badge);let row=document.createElement('div');row.className='answer';row.append(b,mode===0||mode===2?italian(labels[v]):document.createTextNode(labels[v]));b.onclick=()=>{if(v){b.disabled=true;row.classList.add('bad');q('feedback').replaceChildren('You chose “',mode===1||mode===3?italian(translations[v]):translations[v],'”. Try again.');return}row.classList.add('good');for(let el of q('choices').querySelectorAll('.choice'))el.disabled=true;completeWordQuestion(s, n);q('feedback').replaceChildren(sc[3]+': ',italian(reply[3]),' ('+reply[2]+')');q('next').hidden=false;q('next').textContent=isLearned(s)?'Finish scene':'Next question'};q('choices').append(row)})
}
function renderTravel(scene, index) {
  const [,,, speaker, dialogs] = scenes[scene];
  const dialog = dialogs[index % dialogs.length];
  const translate = index >= dialogs.length;
  const language = Number(!translate);
  const options = [0, 2, 4].map(offset => dialog[offset + language]);
  q('prompt').replaceChildren(
    translate ? 'What does this mean? ' : 'How would you say this? ',
    translate ? italian(dialog[1]) : dialog[0]
  );

  const buttons = [];
  for (let position = 0; position < options.length; position++) {
    const option = (position + index + scene) % options.length;
    const row = document.createElement('div');
    row.className = 'answer';
    const button = document.createElement('button');
    button.className = 'choice';
    button.textContent = 'ABC'[position];
    button.setAttribute('aria-label', 'Choose answer ' + 'ABC'[position]);
    buttons.push(button);
    row.append(button, translate ? options[option] : italian(options[option]));
    q('choices').append(row);
    button.onclick = () => {
      if (option !== 0) {
        button.disabled = true;
        row.classList.add('bad');
        const otherLanguage = dialog[option * 2 + Number(translate)];
        q('feedback').replaceChildren('You chose “', translate ? italian(otherLanguage) : otherLanguage, '”. Try again.');
        return;
      }
      buttons.forEach(answer => { answer.disabled = true; });
      row.classList.add('good');
      completeWordQuestion(scene, index);
      q('feedback').replaceChildren(speaker + ': ', italian(dialog[7]), ' (' + dialog[6] + ')');
      q('next').hidden = false;
      q('next').textContent = isLearned(scene) ? 'Finish scene' : 'Next question';
    };
  }
}

function renderGrammar(index) {
  const question = grammarQuestions[index];
  q('prompt').replaceChildren(question.instruction, document.createElement('br'), italian(question.sentence));
  const translation = document.createElement('p');
  translation.textContent = question.english;
  q('choices').append(translation);

  const first = index * 2 % 3;
  const buttons = [];
  for (let position = 0; position < 3; position++) {
    const option = (first + position) % 3;
    const row = document.createElement('div');
    row.className = 'answer';
    const button = document.createElement('button');
    button.className = 'choice';
    button.textContent = 'ABC'[position];
    button.setAttribute('aria-label', 'Choose ' + question.labels[option]);
    buttons.push(button);
    row.append(button, italian(question.labels[option]));
    q('choices').append(row);
    button.onclick = () => {
      if (option !== 0) {
        button.disabled = true;
        row.classList.add('bad');
        q('feedback').textContent = 'Try again. ' + question.rule;
        return;
      }
      buttons.forEach(answer => { answer.disabled = true; });
      row.classList.add('good');
      const answer = question.labels[0];
      const completed = answer.endsWith('’')
        ? question.sentence.replace('___ ', answer)
        : question.sentence.replace('___', answer);
      q('feedback').replaceChildren(italian(completed), ' — ' + question.rule);
      state.grammar.push(index);
      state.p[3] = state.grammar.length;
      persist();
      renderNavigation();
      q('next').hidden = false;
      q('next').textContent = isLearned(3) ? 'Finish topic' : 'Next exercise';
    };
  }
}

q('next').onclick=() => render();render();
