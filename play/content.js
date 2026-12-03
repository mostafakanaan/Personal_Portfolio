// Content for the classroom games: nouns, verbs, adjectives, sentences — and generators for each game.
// Levels are cumulative: "A2" uses A1 + A2 material, "B1" uses everything.
(function () {
  const LEVELS = ["A1", "A2", "B1"];
  const TOPICS = {
    essen: "🍎 Essen & Trinken", familie: "👪 Familie", wohnung: "🏠 Wohnung", stadt: "🏙️ Stadt & Verkehr",
    schule: "🎒 Schule & Arbeit", kleidung: "👕 Kleidung", tiere: "🐶 Tiere", freizeit: "⚽ Freizeit & Natur",
  };

  // article | noun | emoji | topic | level
  const NOUNS_RAW = `
der|Apfel|🍎|essen|A1
die|Banane|🍌|essen|A1
das|Brot|🍞|essen|A1
der|Käse|🧀|essen|A1
die|Milch|🥛|essen|A1
das|Ei|🥚|essen|A1
der|Kaffee|☕|essen|A1
der|Tee|🍵|essen|A1
das|Wasser|💧|essen|A1
die|Tomate|🍅|essen|A1
die|Kartoffel|🥔|essen|A1
der|Fisch|🐟|essen|A1
das|Fleisch|🥩|essen|A1
der|Kuchen|🍰|essen|A1
die|Suppe|🍲|essen|A1
die|Pizza|🍕|essen|A1
der|Reis|🍚|essen|A1
die|Orange|🍊|essen|A1
der|Salat|🥗|essen|A1
die|Karotte|🥕|essen|A2
die|Erdbeere|🍓|essen|A2
die|Zitrone|🍋|essen|A2
das|Salz|🧂|essen|A2
die|Butter|🧈|essen|A2
der|Honig|🍯|essen|A2
die|Gurke|🥒|essen|A2
die|Traube|🍇|essen|A2
die|Mutter|👩|familie|A1
der|Vater|👨|familie|A1
das|Kind|🧒|familie|A1
das|Baby|👶|familie|A1
die|Schwester|👧|familie|A1
der|Bruder|👦|familie|A1
die|Oma|👵|familie|A1
der|Opa|👴|familie|A1
die|Familie|👪|familie|A1
der|Sohn||familie|A1
die|Tochter||familie|A1
die|Hochzeit|💒|familie|A2
die|Eltern||familie|A1
der|Onkel||familie|A2
die|Tante||familie|A2
das|Haus|🏠|wohnung|A1
die|Tür|🚪|wohnung|A1
das|Fenster|🪟|wohnung|A1
das|Bett|🛏️|wohnung|A1
der|Stuhl|🪑|wohnung|A1
der|Tisch||wohnung|A1
die|Lampe|💡|wohnung|A1
das|Sofa|🛋️|wohnung|A1
der|Schlüssel|🔑|wohnung|A1
die|Uhr|⏰|wohnung|A1
das|Telefon|☎️|wohnung|A1
der|Computer|💻|wohnung|A1
die|Küche|🍳|wohnung|A2
das|Bad|🛁|wohnung|A2
die|Dusche|🚿|wohnung|A2
der|Spiegel|🪞|wohnung|A2
der|Kühlschrank||wohnung|A2
die|Wohnung||wohnung|A1
das|Zimmer||wohnung|A1
die|Kerze|🕯️|wohnung|B1
der|Besen|🧹|wohnung|B1
die|Heizung||wohnung|B1
das|Auto|🚗|stadt|A1
der|Bus|🚌|stadt|A1
der|Zug|🚆|stadt|A1
das|Fahrrad|🚲|stadt|A1
die|Straße|🛣️|stadt|A1
die|Bank|🏦|stadt|A1
das|Krankenhaus|🏥|stadt|A1
die|Schule|🏫|stadt|A1
die|Kirche|⛪|stadt|A1
das|Hotel|🏨|stadt|A1
der|Bahnhof|🚉|stadt|A1
das|Flugzeug|✈️|stadt|A1
das|Taxi|🚕|stadt|A1
die|Ampel|🚦|stadt|A2
die|Brücke|🌉|stadt|A2
das|Schiff|🚢|stadt|A2
die|Polizei|🚓|stadt|A2
die|Post|🏤|stadt|A2
der|Einkaufswagen|🛒|stadt|B1
die|Haltestelle||stadt|A2
die|Umleitung||stadt|B1
das|Buch|📖|schule|A1
der|Stift|✏️|schule|A1
das|Heft|📓|schule|A1
die|Tasche|👜|schule|A1
der|Lehrer|👨‍🏫|schule|A1
die|Lehrerin|👩‍🏫|schule|A1
der|Arzt|👨‍⚕️|schule|A1
der|Brief|✉️|schule|A1
die|Ärztin|👩‍⚕️|schule|A2
der|Koch|👨‍🍳|schule|A2
die|Schere|✂️|schule|A2
die|Zeitung|📰|schule|A2
das|Büro|🏢|schule|A2
die|Prüfung|📝|schule|A2
der|Kalender|📅|schule|A2
die|Rechnung|🧾|schule|B1
das|Gehalt|💶|schule|B1
der|Vertrag|📜|schule|B1
die|Erfahrung||schule|B1
die|Bewerbung||schule|B1
die|Hose|👖|kleidung|A1
das|Hemd|👔|kleidung|A1
das|T-Shirt|👕|kleidung|A1
das|Kleid|👗|kleidung|A1
der|Schuh|👞|kleidung|A1
die|Mütze|🧢|kleidung|A1
der|Hut|🎩|kleidung|A1
die|Jacke|🧥|kleidung|A1
die|Brille|👓|kleidung|A1
der|Schal|🧣|kleidung|A2
die|Socke|🧦|kleidung|A2
der|Handschuh|🧤|kleidung|A2
der|Ring|💍|kleidung|A2
der|Rucksack|🎒|kleidung|A2
der|Regenschirm|☂️|kleidung|A2
der|Hund|🐶|tiere|A1
die|Katze|🐱|tiere|A1
das|Pferd|🐴|tiere|A1
die|Kuh|🐮|tiere|A1
das|Schwein|🐷|tiere|A1
der|Vogel|🐦|tiere|A1
die|Maus|🐭|tiere|A1
der|Bär|🐻|tiere|A1
der|Elefant|🐘|tiere|A1
der|Löwe|🦁|tiere|A2
der|Affe|🐒|tiere|A2
die|Ente|🦆|tiere|A2
das|Huhn|🐔|tiere|A2
die|Biene|🐝|tiere|A2
die|Schlange|🐍|tiere|A2
der|Schmetterling|🦋|tiere|B1
die|Schildkröte|🐢|tiere|B1
das|Eichhörnchen|🐿️|tiere|B1
die|Spinne|🕷️|tiere|B1
der|Igel|🦔|tiere|B1
der|Ball|⚽|freizeit|A1
das|Spiel|🎲|freizeit|A1
die|Musik|🎵|freizeit|A1
das|Kino|🎬|freizeit|A1
die|Gitarre|🎸|freizeit|A1
der|Film|🎞️|freizeit|A1
das|Foto|📷|freizeit|A1
die|Sonne|☀️|freizeit|A1
der|Baum|🌳|freizeit|A1
die|Blume|🌸|freizeit|A1
das|Klavier|🎹|freizeit|A2
der|Urlaub|🏖️|freizeit|A2
das|Geschenk|🎁|freizeit|A2
die|Party|🎉|freizeit|A2
der|Strand|🏝️|freizeit|A2
die|Reise|🧳|freizeit|A2
der|Berg|⛰️|freizeit|A2
das|Meer|🌊|freizeit|A2
der|Regen|🌧️|freizeit|A2
der|Schnee|❄️|freizeit|A2
das|Zelt|⛺|freizeit|B1
das|Konzert|🎤|freizeit|B1
das|Gewitter|⛈️|freizeit|B1
die|Ausstellung||freizeit|B1`;

  // infinitive | Präsens ich du er wir ihr sie | Präteritum (ich) | aux | Partizip II | level
  const VERBS_RAW = `
sein|bin bist ist sind seid sind|war|ist|gewesen|A1
haben|habe hast hat haben habt haben|hatte|hat|gehabt|A1
gehen|gehe gehst geht gehen geht gehen|ging|ist|gegangen|A1
kommen|komme kommst kommt kommen kommt kommen|kam|ist|gekommen|A1
machen|mache machst macht machen macht machen|machte|hat|gemacht|A1
spielen|spiele spielst spielt spielen spielt spielen|spielte|hat|gespielt|A1
wohnen|wohne wohnst wohnt wohnen wohnt wohnen|wohnte|hat|gewohnt|A1
lernen|lerne lernst lernt lernen lernt lernen|lernte|hat|gelernt|A1
heißen|heiße heißt heißt heißen heißt heißen|hieß|hat|geheißen|A1
essen|esse isst isst essen esst essen|aß|hat|gegessen|A1
trinken|trinke trinkst trinkt trinken trinkt trinken|trank|hat|getrunken|A1
schlafen|schlafe schläfst schläft schlafen schlaft schlafen|schlief|hat|geschlafen|A1
fahren|fahre fährst fährt fahren fahrt fahren|fuhr|ist|gefahren|A1
sehen|sehe siehst sieht sehen seht sehen|sah|hat|gesehen|A1
lesen|lese liest liest lesen lest lesen|las|hat|gelesen|A1
sprechen|spreche sprichst spricht sprechen sprecht sprechen|sprach|hat|gesprochen|A1
kaufen|kaufe kaufst kauft kaufen kauft kaufen|kaufte|hat|gekauft|A1
arbeiten|arbeite arbeitest arbeitet arbeiten arbeitet arbeiten|arbeitete|hat|gearbeitet|A1
kochen|koche kochst kocht kochen kocht kochen|kochte|hat|gekocht|A1
hören|höre hörst hört hören hört hören|hörte|hat|gehört|A1
nehmen|nehme nimmst nimmt nehmen nehmt nehmen|nahm|hat|genommen|A2
geben|gebe gibst gibt geben gebt geben|gab|hat|gegeben|A2
helfen|helfe hilfst hilft helfen helft helfen|half|hat|geholfen|A2
finden|finde findest findet finden findet finden|fand|hat|gefunden|A2
laufen|laufe läufst läuft laufen lauft laufen|lief|ist|gelaufen|A2
schreiben|schreibe schreibst schreibt schreiben schreibt schreiben|schrieb|hat|geschrieben|A2
bleiben|bleibe bleibst bleibt bleiben bleibt bleiben|blieb|ist|geblieben|A2
fliegen|fliege fliegst fliegt fliegen fliegt fliegen|flog|ist|geflogen|A2
treffen|treffe triffst trifft treffen trefft treffen|traf|hat|getroffen|A2
werden|werde wirst wird werden werdet werden|wurde|ist|geworden|A2
können|kann kannst kann können könnt können|konnte|hat|gekonnt|A2
wissen|weiß weißt weiß wissen wisst wissen|wusste|hat|gewusst|A2
besuchen|besuche besuchst besucht besuchen besucht besuchen|besuchte|hat|besucht|A2
warten|warte wartest wartet warten wartet warten|wartete|hat|gewartet|A2
bringen|bringe bringst bringt bringen bringt bringen|brachte|hat|gebracht|B1
denken|denke denkst denkt denken denkt denken|dachte|hat|gedacht|B1
vergessen|vergesse vergisst vergisst vergessen vergesst vergessen|vergaß|hat|vergessen|B1
verstehen|verstehe verstehst versteht verstehen versteht verstehen|verstand|hat|verstanden|B1
beginnen|beginne beginnst beginnt beginnen beginnt beginnen|begann|hat|begonnen|B1
steigen|steige steigst steigt steigen steigt steigen|stieg|ist|gestiegen|B1
tragen|trage trägst trägt tragen tragt tragen|trug|hat|getragen|B1
waschen|wasche wäschst wäscht waschen wascht waschen|wusch|hat|gewaschen|B1
entscheiden|entscheide entscheidest entscheidet entscheiden entscheidet entscheiden|entschied|hat|entschieden|B1
erklären|erkläre erklärst erklärt erklären erklärt erklären|erklärte|hat|erklärt|B1`;

  const ADJ_RAW = `groß|A1 klein|A1 alt|A1 neu|A1 schön|A1 gut|A1 schlecht|A1 teuer|A1 billig|A1 schnell|A1 langsam|A1 warm|A1 kalt|A1
rot|A1 blau|A1 grün|A1 lecker|A1 müde|A1 glücklich|A2 traurig|A2 laut|A2 leise|A2 interessant|A2 langweilig|A2 gesund|A2
wichtig|B1 schwierig|B1 einfach|A2 freundlich|A2 gefährlich|B1 bequem|B1 ehrlich|B1 spannend|B1 neugierig|B1`;

  // Satzpuzzle: tokens in the right order (sentence start lower-case unless a noun/name), end mark, accepted alternative orders.
  const SENTENCES = [
    { level: "A1", t: ["ich", "heiße", "Anna"], end: "." },
    { level: "A1", t: ["wir", "wohnen", "in Berlin"], end: "." },
    { level: "A1", t: ["das", "ist", "mein Bruder"], end: "." },
    { level: "A1", t: ["er", "trinkt", "gern", "Kaffee"], end: "." },
    { level: "A1", t: ["am Montag", "habe", "ich", "Deutschkurs"], end: ".", alt: [["ich", "habe", "am Montag", "Deutschkurs"]] },
    { level: "A1", t: ["wie", "alt", "bist", "du"], end: "?" },
    { level: "A1", t: ["heute", "kocht", "meine Mutter", "Spaghetti"], end: ".", alt: [["meine Mutter", "kocht", "heute", "Spaghetti"]] },
    { level: "A1", t: ["kannst", "du", "mir", "helfen"], end: "?" },
    { level: "A1", t: ["wo", "wohnst", "du"], end: "?" },
    { level: "A1", t: ["ich", "komme", "aus", "Syrien"], end: "." },
    { level: "A2", t: ["gestern", "bin", "ich", "ins Kino", "gegangen"], end: ".", alt: [["ich", "bin", "gestern", "ins Kino", "gegangen"]] },
    { level: "A2", t: ["ich", "habe", "keine Zeit,", "weil", "ich", "arbeiten", "muss"], end: "." },
    { level: "A2", t: ["am Wochenende", "möchte", "ich", "meine Oma", "besuchen"], end: ".", alt: [["ich", "möchte", "am Wochenende", "meine Oma", "besuchen"]] },
    { level: "A2", t: ["wir", "sind", "mit dem Zug", "nach Hamburg", "gefahren"], end: "." },
    { level: "A2", t: ["kannst", "du", "bitte", "das Fenster", "öffnen"], end: "?" },
    { level: "A2", t: ["der Arzt", "hat", "mir", "Tabletten", "gegeben"], end: "." },
    { level: "A2", t: ["ich", "stehe", "jeden Morgen", "um sieben Uhr", "auf"], end: ".", alt: [["jeden Morgen", "stehe", "ich", "um sieben Uhr", "auf"]] },
    { level: "A2", t: ["mein Bruder", "ist", "größer", "als", "ich"], end: "." },
    { level: "B1", t: ["ich", "glaube,", "dass", "er", "morgen", "kommt"], end: "." },
    { level: "B1", t: ["obwohl", "es", "regnet,", "gehen", "wir", "spazieren"], end: "." },
    { level: "B1", t: ["wenn", "ich", "Zeit", "hätte,", "würde", "ich", "mehr", "lesen"], end: "." },
    { level: "B1", t: ["der Mann,", "der", "neben mir", "wohnt,", "ist", "Lehrer"], end: "." },
    { level: "B1", t: ["ich", "interessiere", "mich", "für", "Geschichte"], end: "." },
    { level: "B1", t: ["nachdem", "wir", "gegessen", "hatten,", "sind", "wir", "ins Kino", "gegangen"], end: "." },
    { level: "B1", t: ["sie", "hat", "mich", "gefragt,", "ob", "ich", "mitkommen", "möchte"], end: "." },
    { level: "B1", t: ["ich", "freue", "mich", "auf", "die Ferien"], end: "." },
  ];

  const PRONOUNS = ["ich", "du", "er/sie/es", "wir", "ihr", "sie/Sie"];
  const HABEN = ["habe", "hast", "hat", "haben", "habt", "haben"];
  const SEIN = ["bin", "bist", "ist", "sind", "seid", "sind"];

  const nouns = NOUNS_RAW.trim().split("\n").map(l => {
    const [art, word, emoji, topic, level] = l.split("|");
    return { art, word, emoji, topic, level };
  });
  const verbs = VERBS_RAW.trim().split("\n").map(l => {
    const [inf, pres, prat, aux, part, level] = l.split("|");
    return { inf, pres: pres.split(" "), prat, aux, part, level };
  });
  const adjectives = ADJ_RAW.trim().split(/\s+/).map(x => { const [w, level] = x.split("|"); return { word: w, level }; });

  // ── helpers ──
  const rnd = n => Math.floor(Math.random() * n);
  const pick = a => a[rnd(a.length)];
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const upTo = level => l => LEVELS.indexOf(l) <= LEVELS.indexOf(level);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function uniq(list) { return [...new Set(list)]; }

  function pratForms(v) {
    const s = v.prat;
    if (/e$/.test(s)) return [s, s + "st", s, s + "n", s + "t", s + "n"]; // machte, wurde, konnte …
    const du = /([dtsßxz]|sch)$/.test(s) ? s + "est" : s + "st";
    const ihr = /[dt]$/.test(s) ? s + "et" : s + "t";
    return [s, du, s, s + "en", ihr, s + "en"];
  }
  function stemOf(inf) { return inf.replace(/e?n$/, ""); }
  function perfektForms(v) { const aux = v.aux === "ist" ? SEIN : HABEN; return aux.map(a => `${a} ${v.part}`); }

  // nouns for a game: level + topic filter, or the teacher's own list
  function nounPool({ level = "A1", topic = "all", custom = [], onlyCustom = false, needEmoji = false } = {}) {
    let pool = onlyCustom && custom.length ? custom.slice() : nouns.filter(n => upTo(level)(n.level) && (topic === "all" || n.topic === topic)).concat(custom);
    if (needEmoji) pool = pool.filter(n => n.emoji);
    // fallback when a topic is too small
    if (pool.length < 6 && !onlyCustom) pool = nouns.filter(n => upTo(level)(n.level) && (!needEmoji || n.emoji));
    const seen = new Set();
    return pool.filter(n => { const k = n.art + n.word; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  function parseCustom(text) {
    return String(text || "").split(/\n|;/).map(l => l.trim()).filter(Boolean).map(l => {
      const m = l.match(/^(der|die|das)\s+([^\s]+(?:\s[^\s\p{Extended_Pictographic}]+)*)\s*(.*)$/iu);
      if (!m) return null;
      return { art: m[1].toLowerCase(), word: m[2].trim(), emoji: (m[3] || "").trim(), topic: "eigene", level: "A1", custom: true };
    }).filter(Boolean);
  }

  // ── generators ──
  const gen = {
    // 1) Der, die, das
    artikel(opts, count) {
      return shuffle(nounPool(opts)).slice(0, count).map(n => ({
        kind: "choice", prompt: n.word, emoji: n.emoji, options: ["der", "die", "das"], answer: n.art,
        reveal: `${n.art} ${n.word}`,
      }));
    },

    // 2) Verb-Duell
    verb({ level = "A1", tenses }, count) {
      const pool = verbs.filter(v => upTo(level)(v.level));
      tenses = tenses && tenses.length ? tenses : (level === "A1" ? ["praesens"] : level === "A2" ? ["praesens", "perfekt"] : ["praesens", "perfekt", "praeteritum"]);
      const out = [], used = new Set();
      let guard = 0;
      while (out.length < count && guard++ < 500) {
        const v = pick(pool), p = rnd(6), tense = pick(tenses);
        const key = v.inf + p + tense; if (used.has(key)) continue; used.add(key);
        let answer, cands, label;
        if (tense === "praesens") {
          label = "Präsens"; answer = v.pres[p];
          const st = stemOf(v.inf);
          cands = v.pres.concat([st + "e", st + "st", st + "t", st + "en", v.inf]);
        } else if (tense === "perfekt") {
          label = "Perfekt"; const forms = perfektForms(v); answer = forms[p];
          const wrongAux = (v.aux === "ist" ? HABEN : SEIN)[p];
          const wrongPart = /t$/.test(v.part) ? v.part.replace(/e?t$/, "en") : v.part.replace(/en$/, "t");
          const rightAux = (v.aux === "ist" ? SEIN : HABEN)[p];
          cands = [`${wrongAux} ${v.part}`, `${rightAux} ${wrongPart}`, `${wrongAux} ${wrongPart}`, ...forms];
        } else {
          label = "Präteritum"; const forms = pratForms(v); answer = forms[p];
          const weak = stemOf(v.inf) + "te";
          const weakForms = [weak, weak + "st", weak, weak + "n", weak + "t", weak + "n"];
          cands = forms.concat(weakForms[p], v.pres[p]);
        }
        const wrong = shuffle(uniq(cands.filter(c => c !== answer))).slice(0, 3);
        if (wrong.length < 3) continue;
        out.push({
          kind: "choice", tag: label, prompt: `${PRONOUNS[p]} ___`, sub: `(${v.inf})`,
          options: shuffle([answer, ...wrong]), answer, reveal: `${PRONOUNS[p]} ${answer}`,
        });
      }
      return out;
    },

    // 4) Richtig oder falsch
    tf(opts, count) {
      const level = opts.level || "A1";
      const pics = nounPool({ ...opts, needEmoji: true });
      const all = nounPool(opts);
      const vpool = verbs.filter(v => upTo(level)(v.level));
      const makers = [
        () => { // picture
          const n = pick(pics), others = pics.filter(x => x.word !== n.word && x.emoji !== n.emoji);
          const ok = Math.random() < 0.5 || !others.length;
          const shown = ok ? n : pick(others);
          return { emoji: shown.emoji, prompt: `Das ist ${n.art === "die" ? "eine" : "ein"} ${n.word}.`, answer: ok ? "richtig" : "falsch", reveal: `${shown.emoji} = ${shown.art} ${shown.word}` };
        },
        () => { // article
          const n = pick(all), ok = Math.random() < 0.5;
          const art = ok ? n.art : pick(["der", "die", "das"].filter(a => a !== n.art));
          return { prompt: `${art} ${n.word}`, answer: ok ? "richtig" : "falsch", reveal: `${n.art} ${n.word}` };
        },
        () => { // verb form (Präsens)
          const v = pick(vpool), p = rnd(6), ok = Math.random() < 0.5;
          const wrong = pick(uniq(v.pres.filter(f => f !== v.pres[p])));
          return { prompt: `${PRONOUNS[p]} ${ok ? v.pres[p] : wrong}`, sub: `(${v.inf})`, answer: ok ? "richtig" : "falsch", reveal: `${PRONOUNS[p]} ${v.pres[p]}` };
        },
      ];
      if (level !== "A1") makers.push(() => { // Perfekt auxiliary
        const v = pick(vpool), p = rnd(6), ok = Math.random() < 0.5;
        const aux = (ok ? (v.aux === "ist" ? SEIN : HABEN) : (v.aux === "ist" ? HABEN : SEIN))[p];
        return { prompt: `${PRONOUNS[p]} ${aux} ${v.part}`, sub: `(${v.inf}, Perfekt)`, answer: ok ? "richtig" : "falsch", reveal: `${PRONOUNS[p]} ${perfektForms(v)[p]}` };
      });
      const out = [], seen = new Set();
      let guard = 0;
      while (out.length < count && guard++ < 300) {
        const q = pick(pics.length >= 4 ? makers : makers.slice(1))();
        if (seen.has(q.prompt)) continue; seen.add(q.prompt);
        out.push({ kind: "tf", options: ["richtig", "falsch"], ...q });
      }
      return out;
    },

    // 5) Satzpuzzle
    puzzle({ level = "A1" }, count) {
      return shuffle(SENTENCES.filter(s => upTo(level)(s.level))).slice(0, count).map(s => {
        let tokens; let guard = 0;
        do { tokens = shuffle(s.t); } while (tokens.join(" ") === s.t.join(" ") && guard++ < 20);
        const answers = [s.t, ...(s.alt || [])].map(t => t.join(" "));
        return { kind: "order", tokens, answers, answer: answers[0], reveal: cap(s.t.join(" ")) + s.end };
      });
    },

    // 3) Wortschlange — start letters that work well
    startLetter() { return pick("ABDFGHKLMNPRSTW".split("")); },

    // 6) Bingo — a pool of words with pictures
    bingoPool(opts, size = 16) { return shuffle(nounPool({ ...opts, needEmoji: true })).slice(0, size); },

    // 7) Wer bin ich?
    secretWords(opts, count) { return shuffle(nounPool({ ...opts, needEmoji: true })).slice(0, count); },

    // 9) Satzbau-Battle — one noun, one verb, one adjective
    triple({ level = "A1", ...opts }) {
      const n = pick(nounPool({ level, ...opts }));
      const v = pick(verbs.filter(x => upTo(level)(x.level) && !["sein", "haben"].includes(x.inf)));
      const a = pick(adjectives.filter(x => upTo(level)(x.level)));
      return [n.word, v.inf, a.word];
    },
  };

  // text comparison for typed answers
  function norm(s) {
    return String(s || "").toLowerCase().trim()
      .replace(/^(der|die|das|ein|eine)\s+/, "")
      .replace(/ae/g, "ä").replace(/oe/g, "ö").replace(/ue/g, "ü").replace(/ss/g, "ß")
      .replace(/[^a-zäöüß-]/g, "");
  }

  window.CONTENT = { LEVELS, TOPICS, nouns, verbs, adjectives, SENTENCES, gen, parseCustom, shuffle, pick, norm, cap };
})();
