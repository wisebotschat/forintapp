export const meta = {
  name: 'wallstreet-nove-temy',
  description: 'Rada WallStreet: autor napíše novú tému podľa SPEC.md, oponent ju overí a opraví (len čítanie, zápis robí insert_topics.js)',
  phases: [
    { title: 'Písanie', detail: 'autor: text, príklady, SK/EÚ/USA, kvíz, FAQ, kartičky' },
    { title: 'Oponentúra', detail: 'overenie faktov v inej rodine zdrojov + SPEC + didaktika' },
  ],
}

const REPO = args.repo
const TODAY = args.today

const SOURCE = {
  type: 'object',
  properties: { source: { type: 'string' }, url: { type: 'string' }, official: { type: 'boolean' }, finding: { type: 'string' } },
  required: ['source', 'url', 'official', 'finding'],
}
const BLOCK = {
  type: 'object',
  properties: {
    t: { type: 'string', enum: ['p', 'h', 'list', 'ex', 'region', 'note', 'warn', 'deep'] },
    x: { type: 'string' }, title: { type: 'string' }, items: { type: 'array', items: { type: 'string' } },
    sk: { type: 'string' }, eu: { type: 'string' }, us: { type: 'string' },
  },
  required: ['t'],
}
const QUIZ = {
  type: 'object',
  properties: { q: { type: 'string' }, a: { type: 'array', items: { type: 'string' }, minItems: 3, maxItems: 3 }, c: { type: 'integer', minimum: 0, maximum: 2 }, why: { type: 'string' } },
  required: ['q', 'a', 'c', 'why'],
}
const TOPIC = {
  type: 'object',
  properties: {
    id: { type: 'string' }, title: { type: 'string' }, minutes: { type: 'integer' }, sum: { type: 'string' },
    blocks: { type: 'array', items: BLOCK },
    quiz: { type: 'array', items: QUIZ, minItems: 3, maxItems: 3 },
    faq: { type: 'array', items: { type: 'object', properties: { q: { type: 'string' }, a: { type: 'string' } }, required: ['q', 'a'] }, minItems: 3, maxItems: 4 },
    cards: { type: 'array', items: { type: 'object', properties: { f: { type: 'string' }, b: { type: 'string' } }, required: ['f', 'b'] }, minItems: 2, maxItems: 3 },
  },
  required: ['id', 'title', 'minutes', 'sum', 'blocks', 'quiz', 'faq', 'cards'],
}
const TERMS = { type: 'array', items: { type: 'object', properties: { t: { type: 'string' }, d: { type: 'string' } }, required: ['t', 'd'] } }
const FINAL = { type: 'array', items: QUIZ, minItems: 1, maxItems: 2 }
const AUTHOR_SCHEMA = {
  type: 'object',
  properties: { topic: TOPIC, newTerms: TERMS, finalTest: FINAL, sources: { type: 'array', items: SOURCE }, notes: { type: 'string' } },
  required: ['topic', 'newTerms', 'finalTest', 'sources', 'notes'],
}
const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    decision: { type: 'string', enum: ['schválené', 'opravené', 'zamietnuté'] },
    topic: TOPIC, newTerms: TERMS, finalTest: FINAL,
    issues: { type: 'array', items: { type: 'string' } },
    sources: { type: 'array', items: SOURCE },
  },
  required: ['decision', 'topic', 'newTerms', 'finalTest', 'issues', 'sources'],
}

const RULES = `Dnes je ${TODAY} — tvoje znalosti končia skôr, časovo citlivé údaje (sadzby, ceny, limity, zákony platné v roku 2026) over vyhľadávaním a v texte ich datuj („k novembru 2026“). WebSearch načítaš cez ToolSearch („select:WebSearch“); priamy prístup na oficiálne weby je blokovaný, používaj allowed_domains = oficiálna doména. Formát a štýl: ${REPO}/tools/SPEC.md. NIČ V REPOZITÁRI NEMEŇ — len čítaj.`

function authorPrompt(t) {
  return `Si AUTOR obsahu vzdelávacej appky WallStreet (slovenčina; cieľ: úroveň 10-ročného investora, bankára a finančného poradcu; zameranie SK / EÚ / USA). Napíš novú tému s id „${t.id}“ a názvom „${t.title}“ do modulu ${t.targetModule} (${t.moduleTitle})${t.afterTopicId ? `, zaradenú za tému ${t.afterTopicId}` : ''}.

PREČO JU RADA EXPERTOV CHCE: ${t.whyNeeded}
TÉMA MUSÍ NAUČIŤ:
${t.keyPoints.map((k) => '- ' + k).join('\n')}

${RULES}

POSTUP:
1. Prečítaj ${REPO}/tools/SPEC.md a celý ${REPO}/data/m01.js (vzor kvality, tónu a štruktúry).
2. Prečítaj susedné témy v ${REPO}/data/${t.targetModule === 'm11' ? 'm10' : t.targetModule}.js a grepni ${REPO}/data, čo už kurz o tejto veci hovorí — neopakuj to, nadväzuj („ako si videl v téme …“).
3. Odkazy [[…]] len na pojmy z ${REPO}/data/glossary.js (cieľ za | musí presne sedieť), max ~8, len prvý výskyt; nový pojem použi len ak ho vrátiš v newTerms (definícia v štýle slovníka).
4. Rozsah 450 – 700 slov v blokoch. 1 – 2 bloky ex so skutočnými udalosťami, rokmi a číslami; region SK/EÚ/USA tam, kde sa regióny líšia; presne 1 blok deep (title bez emoji); warn, ak ide o investície, dane alebo krypto (vzdelávanie, nie poradenstvo); praktický postup alebo kontrolný zoznam, ak sa hodí. Odseky v ex/note/warn/deep oddeľ dvoma zalomeniami riadku.
5. Kvíz presne 3 otázky na POCHOPENIE (prečo / čo sa stane keď), uveriteľné nesprávne možnosti, rôzne správne indexy c; FAQ 3 – 4 otázky, ktoré idú o krok ďalej; kartičky 2 – 3.
6. finalTest: 1 – 2 nové otázky do záverečného testu (q, 3 možnosti a, c, why).
Najviac približne 25 vyhľadávaní. Do sources uveď zdroje, o ktoré sa opierajú čísla a pravidlá.`
}

function reviewPrompt(t, author) {
  return `Si OPONENT a RECENZENT novej témy „${t.title}“ (id ${t.id}, modul ${t.targetModule}) pre appku WallStreet. Autor ju napísal (JSON nižšie).

${RULES}

ÚLOHA:
1. Over KAŽDÉ faktické tvrdenie (čísla, dátumy, pravidlá, zákony a limity platné v roku 2026) — hľadaj v INEJ rodine zdrojov než autor (IMF, OECD, BIS, Eurostat, odborné médiá, akademické zdroje; oficiálne zdroje na doplnenie). Čo sa nedá potvrdiť, zmäkči alebo odstráň.
2. Skontroluj SPEC: štruktúra a počty (kvíz 3, FAQ 3 – 4, kartičky 2 – 3, aspoň 1 ex, presne 1 deep), rozsah 450 – 700 slov, slovenské úvodzovky „…“, tykanie, odkazy [[…]] existujú v ${REPO}/data/glossary.js alebo v newTerms, warn pri investíciách/daniach.
3. Skontroluj didaktiku: kvízy testujú pochopenie a majú správne c, „why“ sedí; FAQ neopakujú text; téma neduplikuje to, čo už kurz má (grep ${REPO}/data); nadväzuje na susedné témy.
4. Všetko potrebné OPRAV priamo vo výslednom objekte (topic, newTerms, finalTest) a zmeny vypíš v issues. decision: schválené (bez zmien), opravené (s opravami), zamietnuté (len ak je téma zásadne chybná a nedá sa opraviť).
Najviac približne 25 vyhľadávaní.

TÉMA OD AUTORA:
${JSON.stringify(author)}`
}

const results = await pipeline(
  args.topics,
  (t) => agent(authorPrompt(t), { label: `autor: ${t.title}`, phase: 'Písanie', schema: AUTHOR_SCHEMA }),
  (author, t) => author
    ? agent(reviewPrompt(t, author), { label: `oponent: ${t.title}`, phase: 'Oponentúra', schema: REVIEW_SCHEMA })
        .then((review) => ({ id: t.id, targetModule: t.targetModule, afterTopicId: t.afterTopicId, author, review }))
    : null,
)
return results
