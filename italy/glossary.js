const glossary = new Map(`il lo la l’ i le=the
un una un’=a; one
questo= this
autobus=bus
passa=goes past; passes
per=for; through; to
stazione=station
centrale=central; main
museo=museum
teatro=theater
ospedale=hospital
municipio=city hall
università=university
mercato=market
parco=park
aeroporto=airport
stadio=stadium
biblioteca=library
piazza=square
centro=center
storico=historic
piscina=swimming pool
fieristico=exhibition (as in exhibition center)
ufficio=office
postale=postal
cinema=movie theater
cattedrale=cathedral
orto=garden
botanico=botanical
pinacoteca=art gallery
sì=yes
ci=there
dove=where
scendo=I get off
raggiungere=to reach; to get to
scenda=get off (polite)
alla=at the; to the
prossima=next
fermata=stop
vorrei=I would like
salga=get on (polite)
pure=go ahead
è=is
distante=far away
da=from; to; for
qui=here
circa=about
due=two
chilometri=kilometers
devo=do I have to; I must
cambiare=to change
deve=you need to (polite)
volta=time; occasion
vicino=nearby
a=at; to; by
cinque=five
minuti=minutes
piedi=feet (a piedi means on foot)
posso=can I; I can
certo certamente=of course; certainly
quale=which
linea=line; route
sei=six
può=could you; can you (polite)
indicarmi=show me; point out to me
sulla=on the
mappa=map
proprio=right; exactly
abbiamo=we have
già=already
superato=gone past
non=not
ancora=still; yet
espresso=espresso
cappuccino=cappuccino
tè=tea
nero=black
verde=green
cioccolata=chocolate
calda=hot
spremuta=freshly squeezed juice
d’=of
arancia=orange
limonata=lemonade
cornetto=Italian croissant
tramezzino=soft sandwich
biscotto=cookie
succo=juice
di=of
mela=apple
caffellatte=coffee with milk
caffè=coffee
macchiato=marked (coffee with a dash of milk)
decaffeinato=decaffeinated coffee
camomilla=chamomile tea
acqua=water
minerale=mineral
muffin=muffin
brioche=brioche; sweet pastry
macedonia=fruit salad
freddo=cold
favore=favor (per favore means please)
subito=right away
quanto=how much
costa=costs
euro=euro
avete=do you have (plural)
prendo=I’ll take
portare=to take; to carry
via=away
glielo=it for you (polite)
preparo=I prepare
aggiungere=to add
ordinare=to order
al=at the; to the
banco=counter
portarmi=bring me
tavolo=table
arrivo=I’m coming
sto=I am
aspettando=waiting for
controllo=I’ll check
avevo=I had
ordinato=ordered
comanda=order ticket
mettermi=put for me
parte=side (da parte means aside)
volentieri=gladly
pera=pear
limone=lemon
banana=banana
pesca=peach
albicocca=apricot
anguria=watermelon
melone=melon
ananas=pineapple
melagrana=pomegranate
kiwi=kiwi
cipolla=onion
carota=carrot
patata=potato
melanzana=eggplant
zucchina=zucchini
peperone=bell pepper
cetriolo=cucumber
pomodoro=tomato
comprare=to buy
ecco=here is; here you go
lei=you (polite)
uno=one
scegliere=to choose
scelga=go ahead and choose (polite)
pesarmi=weigh for me
vende=do you sell (polite)
anche=also
pezzo=piece (al pezzo means individually)
tenermi=keep for me
va=goes (va bene means all right)
bene=well; okay
nessun=no; not any
problema=problem
cercando=looking for
questa=this
nel=in the; into the
sacchetto=bag
assaggio=taste; sample`.split('\n').flatMap(line => {
  const [words, meaning] = line.split('=');
  return words.split(' ').map(word => [word, meaning.trim()]);
}));

const extraEnglish = Object.fromEntries([
  ['gli','the (masculine plural); to him'], ['no','no'], ['mai','ever; never with non'],
  ['niente','nothing'], ['andavo','I used to go'], ['farà','he or she will do'], ['fa','does'],
  ['torino','Turin'], ['andato','gone'], ['palermo','Palermo'], ['eravamo','we were'],
  ['stati','been (plural)'], ['volevo','I wanted'], ['vorrò','I will want'],
  ['potresti','could you'], ['potevi','you could'], ['potrai','you will be able to'],
  ['molto','very; much'], ['così','so; like this'], ['era','he or she was'],
  ['hanno','they have'], ['avevano','they had'], ['compri','you buy'], ['wi-fi','wireless network']
]);
const italianWords = /\bwi-fi\b|\p{L}+(?:[’'])?|[^\p{L}]+/giu;
function italian(sentence) {
  const fragment = document.createElement('span');
  fragment.lang = 'it';
  for (const token of sentence.match(italianWords) || []) {
    const key = token.toLowerCase().replace("'", "’");
    const translation = glossary.get(key) || extraEnglish[key];
    if (!translation) {
      const mark = token.match(/^\s?[?!.,;:]+/);
      const last = fragment.lastChild;
      if (mark && last && last.className === 'word') {
        const pair = document.createElement('span');
        pair.className = 'nowrap';
        pair.append(last, mark[0].trim());
        fragment.append(pair, token.slice(mark[0].length));
      } else fragment.append(token);
      continue;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'word';
    button.textContent = token;
    button.onclick = () => {
      button.classList.add('looked-up');
      glossaryDialog.addEventListener('close', () => button.classList.remove('looked-up'), {once:true});
      const tip = document.getElementById('lookup-tip');
      tip.hidden = true;
      try { localStorage.setItem('lookup-tip-seen','1'); } catch {}
      openDefinition(token, translation, wordDetails[key]);
      if (window.matchMedia('(max-width: 760px), (max-width: 1100px) and (orientation: portrait)').matches) {
        const overlap = button.getBoundingClientRect().bottom - glossaryDialog.getBoundingClientRect().top + 12;
        if (overlap > 0) window.scrollBy(0, overlap);
      }
    };
    fragment.append(button);
  }
  // An elided article (l’, dell’) stays on the same line as its noun.
  for (const word of fragment.querySelectorAll('.word')) {
    if (!/[’']$/.test(word.textContent)) continue;
    let next = word.nextSibling;
    if (!next || next.nodeType !== 1) continue;
    const pair = document.createElement('span');
    pair.className = 'nowrap';
    word.before(pair);
    pair.append(word, next);
  }
  return fragment;
}

function openDefinition(token, english, details) {
  const title = document.getElementById('word');
  const ipa = document.getElementById('pronunciation');
  const meaning = document.getElementById('meaning');
  const en = document.getElementById('meaning-en');
  const zh = document.getElementById('meaning-zh');
  const [pronunciation, chinese] = details || [];
  let chineseVisible = false;

  function showMeaning() {
    meaning.textContent = chineseVisible ? chinese : english;
    meaning.lang = chineseVisible ? 'zh-CN' : 'en';
    en.setAttribute('aria-pressed', !chineseVisible);
    zh.setAttribute('aria-pressed', chineseVisible);
    title.setAttribute('aria-label', token + (chineseVisible ? ' — Show English' : ' — Show Chinese'));
  }

  title.textContent = token;
  ipa.textContent = pronunciation ? 'IPA /' + pronunciation + '/' : '';
  title.disabled = zh.disabled = !chinese;
  en.onclick = () => { chineseVisible = false; showMeaning(); };
  zh.onclick = () => { chineseVisible = true; showMeaning(); };
  title.onclick = () => {
    chineseVisible = !chineseVisible;
    showMeaning();
  };
  showMeaning();
  glossaryDialog.showModal();
}

const glossaryDialog = document.getElementById('glossary');
glossaryDialog.addEventListener('click', event => {
  if (event.target !== glossaryDialog) return;
  const {left, right, top, bottom} = glossaryDialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    glossaryDialog.close();
  }
});

try { document.getElementById('lookup-tip').hidden = localStorage.getItem('lookup-tip-seen') === '1'; } catch {}
