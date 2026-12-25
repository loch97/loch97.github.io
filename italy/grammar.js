const grammarLessons = [
  ["Definite articles", "Pick the article for the singular noun.", "Use il before most masculine singular nouns beginning with a consonant.", [
    ["___ biglietto", "the ticket", "il", "la", "lo"],
    ["___ binario", "the platform", "il", "la", "lo"],
    ["___ bagaglio", "the luggage", "il", "la", "lo"]
  ]],
  ["Definite articles", "Pick the article for the singular noun.", "Use la before feminine singular nouns beginning with a consonant.", [
    ["___ valigia", "the suitcase", "la", "il", "lo"],
    ["___ ricevuta", "the receipt", "la", "il", "lo"],
    ["___ fermata", "the stop", "la", "il", "lo"]
  ]],
  ["Definite articles", "Pick the article for the singular noun.", "Use lo before masculine singular nouns beginning with z or s followed by another consonant.", [
    ["___ zaino", "the backpack", "lo", "il", "la"],
    ["___ sportello", "the service window", "lo", "il", "la"],
    ["___ scontrino", "the receipt", "lo", "il", "la"]
  ]],
  ["Definite articles", "Pick the article for the singular noun.", "Use l’ before a vowel with both masculine and feminine singular nouns.", [
    ["___ ombrello", "the umbrella", "l’", "lo", "la"],
    ["___ ingresso", "the entrance", "l’", "lo", "la"],
    ["___ uscita", "the exit", "l’", "lo", "la"]
  ]],
  ["Noun plurals", "Choose the plural form.", "Regular masculine nouns ending in -o usually change that ending to -i.", [
    ["due ___", "two tickets", "biglietti", "biglietto", "bigliette"],
    ["due ___", "two backpacks", "zaini", "zaino", "zaine"],
    ["due ___", "two umbrellas", "ombrelli", "ombrello", "ombrelle"]
  ]],
  ["Noun plurals", "Choose the plural form.", "Regular feminine nouns ending in -a usually change that ending to -e.", [
    ["due ___", "two suitcases", "valigie", "valigia", "valigi"],
    ["due ___", "two receipts", "ricevute", "ricevuta", "ricevuti"],
    ["due ___", "two stops", "fermate", "fermata", "fermati"]
  ]],
  ["Adjective agreement", "Choose the adjective that agrees with the noun.", "An adjective such as nuovo matches the noun’s gender and number. Use -o, -a, -i or -e.", [
    ["il biglietto ___", "the new ticket", "nuovo", "nuova", "nuovi"],
    ["la valigia ___", "the new suitcase", "nuova", "nuovo", "nuove"],
    ["le fermate ___", "the new stops", "nuove", "nuova", "nuovi"],
    ["i binari ___", "the new platforms", "nuovi", "nuovo", "nuove"]
  ]],
  ["Present tense", "Choose the correct form of prendere (to take).", "In the present tense, regular -ere verbs use -o for io, -i for tu, -e for lui/lei and -iamo for noi.", [
    ["Io ___ il treno.", "I take the train.", "prendo", "prendi", "prende"],
    ["Tu ___ il tram.", "You take the tram.", "prendi", "prendo", "prendiamo"],
    ["Lei ___ il treno.", "She takes the train.", "prende", "prendi", "prendiamo"],
    ["Noi ___ il tram.", "We take the tram.", "prendiamo", "prendo", "prende"]
  ]],
  ["Prepositions with articles", "Combine the preposition and article.", "Combine a + il as al, a + la as alla, and a + l’ as all’.", [
    ["Vado ___ mercato.", "I’m going to the market.", "al", "alla", "all’"],
    ["Vado ___ stazione.", "I’m going to the station.", "alla", "al", "all’"],
    ["Vado ___ aeroporto.", "I’m going to the airport.", "all’", "al", "alla"]
  ]],
  ["The recent past", "Choose the auxiliary for the completed action.", "Use avere with comprare. Use essere with arrivare and match the ending of arrivato to the subject.", [
    ["Io ___ comprato un biglietto.", "I bought a ticket.", "ho", "hai", "sono"],
    ["Tu ___ comprato un biglietto.", "You bought a ticket.", "hai", "ho", "sei"],
    ["Lei ___ arrivata.", "She arrived.", "è", "ha", "sono"],
    ["Noi ___ arrivati.", "We arrived.", "siamo", "abbiamo", "siete"]
  ]]
];

const grammarQuestions = grammarLessons.flatMap(([topic, instruction, rule, questions]) =>
  questions.map(([sentence, english, ...labels]) => ({topic, instruction, rule, sentence, english, labels}))
);

for (const [words, meaning] of [
  ["biglietto biglietti", "ticket; tickets"], ["binario binari", "platform; platforms"],
  ["bagaglio", "luggage"], ["valigia valigie", "suitcase; suitcases"],
  ["ricevuta ricevute", "receipt; receipts"], ["fermate", "stops"],
  ["zaino zaini", "backpack; backpacks"], ["sportello", "service window"],
  ["scontrino", "receipt"], ["ombrello ombrelli", "umbrella; umbrellas"],
  ["ingresso", "entrance"], ["uscita", "exit"], ["nuovo nuova nuovi nuove", "new"],
  ["io", "I"], ["tu", "you (informal singular)"], ["noi", "we"],
  ["prendi", "you take"], ["prende", "takes"], ["prendiamo", "we take"],
  ["treno", "train"], ["tram", "tram"], ["vado", "I go; I’m going"],
  ["all’", "to the; at the (before a vowel)"], ["comprato", "bought"],
  ["arrivata arrivati", "arrived"], ["ho", "I have"], ["hai", "you have"],
  ["ha", "he or she has"], ["sono", "I am; they are"], ["siamo", "we are"],
  ["abbiamo", "we have"], ["siete", "you are (plural)"]
]) {
  for (const word of words.split(" ")) glossary.set(word, meaning);
}

const additionalGrammar = [
  ["Indefinite articles", "Use un before most masculine nouns, uno before z or s + consonant, una before a feminine consonant, and un’ before a feminine vowel.",
    "___ zaino|a backpack|uno|un|una",
    "___ uscita|an exit|un’|una|un",
    "___ biglietto|a ticket|un|uno|un’"],
  ["Plural articles", "Use i for most masculine plurals, gli before vowels or where the singular uses lo, and le for feminine plurals.",
    "___ biglietti|the tickets|i|gli|le",
    "___ zaini|the backpacks|gli|i|le",
    "___ valigie|the suitcases|le|gli|i"],
  ["Essere and avere", "Italian uses essere for identity or description. It uses avere to express age and certain physical states, such as hunger.",
    "Io ___ fame.|I am hungry.|ho|sono|ha",
    "Noi ___ studenti.|We are students.|siamo|abbiamo|sono",
    "Lei ___ venti anni.|She is twenty years old.|ha|è|hai"],
  ["Negation", "Put non directly before the conjugated verb to negate a statement.",
    "Io ___ prendo il treno.|I don’t take the train.|non|no|mai",
    "Lei ___ ha fame.|She isn’t hungry.|non|no|niente"],
  ["Question words", "Use dove for place, quando for time and perché for a reason.",
    "___ è il museo?|Where is the museum?|Dove|Quando|Perché",
    "___ parte il treno?|When does the train leave?|Quando|Dove|Perché",
    "___ studi italiano?|Why do you study Italian?|Perché|Quando|Dove"],
  ["Possessives", "A possessive agrees with the thing possessed. Use mio for masculine singular, mia for feminine singular and miei for masculine plural.",
    "il ___ zaino|my backpack|mio|mia|miei",
    "la ___ valigia|my suitcase|mia|mio|miei",
    "i ___ biglietti|my tickets|miei|mio|mia"],
  ["Modal verbs", "Use posso for ability or permission, devo for obligation, and voglio for desire. A modal verb can be followed by an infinitive.",
    "___ partire ora.|I have to leave now.|Devo|Posso|Voglio",
    "___ partire ora?|Can I leave now?|Posso|Devo|Voglio",
    "___ prendere il treno.|I want to take the train.|Voglio|Devo|Posso"],
  ["Direct object pronouns", "Use lo, la, li or le for a direct object. These pronouns usually come before a conjugated verb.",
    "Il biglietto? ___ compro.|The ticket? I’m buying it.|Lo|La|Li",
    "La valigia? ___ compro.|The suitcase? I’m buying it.|La|Lo|Li",
    "I biglietti? ___ compro.|The tickets? I’m buying them.|Li|Lo|Le"],
  ["Reflexive verbs", "Match the reflexive pronoun to the subject. Use mi with io, ti with tu, si with lui or lei, and ci with noi.",
    "Io ___ alzo presto.|I get up early.|mi|ti|si",
    "Tu ___ alzi presto.|You get up early.|ti|mi|ci",
    "Noi ___ alziamo presto.|We get up early.|ci|si|ti"],
  ["Imperfect tense", "Use the imperfetto for past habits, ongoing situations and background descriptions.",
    "Da bambino ___ spesso al mercato.|As a child, I often went to the market.|andavo|andrò|vado",
    "Ieri ___ freddo.|It was cold yesterday.|faceva|farà|fa"],
  ["Future tense", "The future uses endings such as -ò for io and -emo for noi. Andare and essere have the irregular stems andr- and sar-.",
    "Domani ___ a Torino.|Tomorrow I’ll go to Turin.|andrò|andavo|sono andato",
    "Domani ___ a Palermo.|Tomorrow we’ll be in Palermo.|saremo|eravamo|siamo stati"],
  ["Present conditional", "The conditional is used for polite requests and hypothetical outcomes. Vorrei means I would like.",
    "___ un caffè, per favore.|I would like a coffee, please.|Vorrei|Volevo|Vorrò",
    "___ aiutarmi?|Could you help me?|Potresti|Potevi|Potrai"],
  ["Comparatives", "Use più for more, meno for less, and di to compare one person or thing with another.",
    "Il treno è ___ veloce del tram.|The train is faster than the tram.|più|meno|molto",
    "Il tram è ___ veloce del treno.|The tram is slower than the train.|meno|più|così"],
  ["Present subjunctive", "Use the subjunctive after expressions of doubt or opinion such as penso che and dubito che.",
    "Penso che lui ___ a casa.|I think he is at home.|sia|è|era",
    "Dubito che loro ___ tempo.|I doubt they have time.|abbiano|hanno|avevano"],
  ["Imperative", "Use the imperative for instructions. With tu, a regular -are verb ends in -a, and a regular -ere verb ends in -i.",
    "___ il biglietto!|Buy the ticket!|Compra|Compri|Compro",
    "___ il treno!|Take the train!|Prendi|Prende|Prendo"]
];

for (const [topic, rule, ...rows] of additionalGrammar) {
  for (const row of rows) {
    const [sentence, english, ...labels] = row.split('|');
    grammarQuestions.push({topic, instruction:"Complete the sentence.", rule, sentence, english, labels});
  }
}

for (const entry of [
  "fame=hunger", "studenti=students", "venti=twenty", "anni=years", "quando=when", 
  "perché=why; because", "studi=you study", "italiano=Italian", "mio mia miei=my", "partire=to leave",
  "ora=now", "voglio=I want", "prendere=to take", "li=them (masculine)", "compro=I buy",
  "mi=myself; me", "ti=yourself; you", "si=himself; herself", "alzo=I get up (with mi)",
  "alzi=you get up (with ti)", "alziamo=we get up (with ci)", "presto=early", "bambino=child",
  "spesso=often", "ieri=yesterday", "faceva=it was (with weather)", "domani=tomorrow", "andrò=I will go",
  "saremo=we will be", "aiutarmi=help me", "veloce=fast", "del=than the; of the", "più=more",
  "meno=less", "penso=I think", "che=that", "lui=he", "sia=be (subjunctive)", "casa=home",
  "dubito=I doubt", "loro=they", "abbiano=they have (subjunctive)", "tempo=time", "compra=buy"
]) {
  const [words, meaning] = entry.split('=');
  for (const word of words.split(' ')) {
    glossary.set(word, meaning);
  }
}
