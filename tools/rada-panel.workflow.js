export const meta = {
  name: 'wallstreet-panel-expertov',
  description: 'Rada WallStreet: panel 4 expertov + dizajnér nad osnovou a appkou, predseda zostaví chýbajúce témy a verdikt (len čítanie)',
  phases: [
    { title: 'Panel expertov', detail: 'investor, bankár, poradca, didaktik' },
    { title: 'Dizajn', detail: 'vylepšenia vizuálu a použiteľnosti' },
    { title: 'Záver', detail: 'predseda: nové témy (max 8), vylepšenia, verdikt' },
  ],
}

const REPO = args.repo
const TODAY = args.today
const OUTLINE = args.outline
const SHOTS = args.shots

const PERSONAS = [
  { key: 'investor', name: '10-ročný investor', focus: 'Či by absolvent vedel samostatne a rozumne investovať: tvorba portfólia, alokácia a rebalancovanie, výber ETF (TER, domicil, akumulačné vs. distribučné, tracking difference), dlhopisy (výnos do splatnosti, durácia), menové riziko, riadenie rizika a behaviorálne chyby, broker a jeho bezpečnosť, dane z investícií na Slovensku, deriváty a krypto na úrovni „vedieť, čo to je a prečo opatrne“, čítanie výročnej správy a valuácie.' },
  { key: 'bankar', name: '10-ročný bankár', focus: 'Ako naozaj funguje banka: bilancia, likvidita a kapitál, úroková marža, tvorba ceny úverov a vkladov, refixácia hypoték, riziko úveru (skóring, DTI/LTV), makroprudenciálne pravidlá NBS, ochrana vkladov, platobný systém (SEPA, okamžité platby, karty), digitálne euro, bankové krízy a regulácia (Basel), čo z toho potrebuje klient vedieť pri rokovaní s bankou.' },
  { key: 'poradca', name: '10-ročný finančný poradca', focus: 'Praktické rozhodnutia bežného človeka na Slovensku: rozpočet a finančná rezerva, dlhy a ich poradie splácania, hypotéka (fixácia, poistenie, mimoriadne splátky), dôchodkové piliere I./II./III. a ich výber, poistenie (čo áno, čo nie), investovanie pre začiatočníka krok za krokom, dane a odpočty, ako rozpoznať zlý finančný produkt či predajcu (provízie, poplatky), ochrana pred podvodmi. Či kurz dáva hotové postupy, nielen teóriu.' },
  { key: 'didaktik', name: 'didaktik (učiteľ finančnej gramotnosti)', focus: 'Poradie tém a nadväznosť, zrozumiteľnosť pre začiatočníka, dĺžka tém, či kvízy a záverečný test overujú POCHOPENIE a aplikáciu (nie memorovanie), či príklady a porovnania SK/EÚ/USA pomáhajú, opakovanie (kartičky), motivácia, čo by študentovi pomohlo látku si zapamätať a použiť.' },
]

const TOPIC = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    why: { type: 'string', description: 'prečo to profík potrebuje a čo sa bez toho pokazí v praxi' },
    priority: { type: 'integer', description: '1 = nutné, 2 = veľmi užitočné, 3 = bonus' },
    suggestedModule: { type: 'string', description: 'm01 – m10 alebo m11 (nový modul Pre pokročilých)' },
    keyPoints: { type: 'array', items: { type: 'string' } },
  },
  required: ['title', 'why', 'priority', 'suggestedModule', 'keyPoints'],
}
const EXPERT_SCHEMA = {
  type: 'object',
  properties: {
    persona: { type: 'string' },
    percent: { type: 'integer', description: 'koľko % cesty k úrovni profíka v tvojom odbore kurz dnes pokrýva' },
    oneLiner: { type: 'string', description: 'verdikt jednou vetou: po kurze budeš na úrovni __, chýba ti __' },
    strengths: { type: 'array', items: { type: 'string' } },
    gaps: { type: 'array', items: TOPIC },
    misleading: { type: 'array', items: { type: 'object', properties: { topicId: { type: 'string' }, issue: { type: 'string' }, suggestion: { type: 'string' } }, required: ['topicId', 'issue', 'suggestion'] } },
    improvements: { type: 'array', items: { type: 'object', properties: { area: { type: 'string' }, suggestion: { type: 'string' } }, required: ['area', 'suggestion'] } },
  },
  required: ['persona', 'percent', 'oneLiner', 'strengths', 'gaps', 'misleading', 'improvements'],
}
const DESIGN_SCHEMA = {
  type: 'object',
  properties: {
    overall: { type: 'string' },
    improvements: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' }, screen: { type: 'string' }, problem: { type: 'string' }, proposal: { type: 'string' },
          size: { type: 'string', enum: ['malé', 'veľké'] }, impact: { type: 'string', enum: ['vysoký', 'stredný', 'nízky'] }, files: { type: 'array', items: { type: 'string' } },
        },
        required: ['title', 'screen', 'problem', 'proposal', 'size', 'impact', 'files'],
      },
    },
  },
  required: ['overall', 'improvements'],
}
const VERDICT_SCHEMA = {
  type: 'object',
  properties: {
    newModule: { type: 'object', properties: { needed: { type: 'boolean' }, id: { type: 'string' }, title: { type: 'string' }, icon: { type: 'string' }, desc: { type: 'string' } }, required: ['needed', 'id', 'title', 'icon', 'desc'] },
    newTopics: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          title: { type: 'string' }, targetModule: { type: 'string' }, afterTopicId: { type: 'string', description: 'id témy, za ktorú sa vloží; prázdne = na koniec modulu' },
          priority: { type: 'integer' }, whyNeeded: { type: 'string' }, keyPoints: { type: 'array', items: { type: 'string' } }, requestedBy: { type: 'array', items: { type: 'string' } },
        },
        required: ['title', 'targetModule', 'afterTopicId', 'priority', 'whyNeeded', 'keyPoints', 'requestedBy'],
      },
    },
    deferredTopics: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, reason: { type: 'string' } }, required: ['title', 'reason'] } },
    contentImprovements: { type: 'array', items: { type: 'object', properties: { topicId: { type: 'string' }, what: { type: 'string' }, requestedBy: { type: 'string' } }, required: ['topicId', 'what', 'requestedBy'] } },
    designChanges: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, proposal: { type: 'string' }, files: { type: 'array', items: { type: 'string' } } }, required: ['title', 'proposal', 'files'] } },
    designProposalsOnly: { type: 'array', items: { type: 'object', properties: { title: { type: 'string' }, proposal: { type: 'string' } }, required: ['title', 'proposal'] } },
    verdict: {
      type: 'object',
      properties: {
        overall: { type: 'string' },
        perPersona: { type: 'array', items: { type: 'object', properties: { persona: { type: 'string' }, percentNow: { type: 'integer' }, percentAfter: { type: 'integer', description: 'odhad po doplnení schválených tém' }, oneLiner: { type: 'string' }, topGaps: { type: 'array', items: { type: 'string' } } }, required: ['persona', 'percentNow', 'percentAfter', 'oneLiner', 'topGaps'] } },
      },
      required: ['overall', 'perPersona'],
    },
  },
  required: ['newModule', 'newTopics', 'deferredTopics', 'contentImprovements', 'designChanges', 'designProposalsOnly', 'verdict'],
}

const CONTEXT = `Appka WallStreet je offline vzdelávacia PWA v slovenčine (repo ${REPO}). Cieľ používateľa: po kurze rozumieť peniazom, ekonomike a investovaniu na úrovni 10-ročného investora, bankára a finančného poradcu; zameranie Slovensko / EÚ / USA. Dnes je ${TODAY}. Osnova kurzu (moduly, témy, zhrnutia, nadpisy, príklady, kvízy, FAQ, slovník): ${OUTLINE}. Plné texty sú v ${REPO}/data/m01.js … m10.js. Formát témy: ${REPO}/tools/SPEC.md (každá téma má text, reálny príklad, porovnanie SK/EÚ/USA, „Do hĺbky“, 3 kvízy, FAQ, kartičky; appka má aj slovník, kalkulačky zloženého úroku / hypotéky / inflácie, kartičky, záverečný test 60 otázok s diplomom a AI tlačidlo).
Faktickú správnosť čísel paralelne overujú iní členovia rady — ty sa nezaoberaj overovaním jednotlivých čísel, ale obsahom, úplnosťou a praktickou použiteľnosťou. NIČ V REPOZITÁRI NEMEŇ, len čítaj. Web použi len výnimočne (najviac 5 vyhľadávaní, WebSearch cez ToolSearch).`

function expertPrompt(p) {
  return `Si ${p.name} v rade expertov, ktorá posudzuje vzdelávaciu appku.

${CONTEXT}

TVOJA OPTIKA: ${p.focus}

ÚLOHA: Prečítaj osnovu celú a 3 – 5 tém z tvojej oblasti v plnom znení. Posúď:
1) koľko % cesty k úrovni profíka v tvojom odbore kurz dnes pokrýva a verdikt jednou vetou,
2) silné stránky (krátko),
3) čo CHÝBA — konkrétne témy s prioritou (1 nutné / 2 veľmi užitočné / 3 bonus), kam by patrili (modul m01 – m10, alebo m11 = nový modul „Pre pokročilých“) a 4 – 6 kľúčových bodov, ktoré má téma naučiť; najviac 6 tém, len také, bez ktorých sa v praxi robia drahé chyby,
4) čo je pre prax zavádzajúce alebo nebezpečne zjednodušené (id témy + čo a ako opraviť),
5) iné vylepšenia obsahu (napr. chýbajúci praktický postup, kontrolný zoznam, lepší príklad).
Buď konkrétny a stručný, žiadne všeobecné rady.`
}

const designerPrompt = `Si skúsený dizajnér mobilných vzdelávacích appiek v rade expertov.

${CONTEXT}

Screenshoty aktuálnej verzie (šírka 390 px, D = tmavý, L = svetlý režim) sú v ${SHOTS} (PNG, pozri ich nástrojom Read). Kód: ${REPO}/css/style.css, ${REPO}/js/*.js, ${REPO}/index.html.

UŽ OPRAVENÉ (nehlás znova): test na vlastnej adrese a návrat na rozbor chýb, ochrana rozbehnutého testu a skrytá spodná navigácia počas testu, kalkulačky s desatinnou čiarkou a zvýraznením chýb, fronta hlásení a zobrazovanie odznakov, zatváranie okna pojmu pri zmene obrazovky, priebežné započítanie kartičiek, skloňovanie, nezalomiteľné sumy, safe-area, dotykové plochy 44 px, role/tabindex/aria-label, kontrast AA v oboch režimoch (overený automaticky).

ÚLOHA: Navrhni VYLEPŠENIA vizuálu a použiteľnosti, ktoré by appku posunuli (čitateľnosť dlhých textov, orientácia v kurze, motivácia, učebná slučka téma → kvíz → kartičky → test, prvé spustenie, prázdne stavy, mikrointerakcie). Pri každom uveď obrazovku, problém, návrh, veľkosť (malé = dá sa urobiť v CSS/JS bez redizajnu, do ~50 riadkov; veľké = redizajn, len návrh), dopad a súbory. Najviac 15 položiek, zoradené podľa dopadu. Žiadne externé knižnice ani fonty (appka musí fungovať offline).`

const chairPrompt = (experts, designer) => `Si PREDSEDA rady expertov pre appku WallStreet.

${CONTEXT}

Dostávaš posudky 4 expertov a dizajnéra (JSON nižšie). ÚLOHA:
1) newTopics: vyber NAJVIAC 8 nových tém s najväčším prínosom pre cieľ (investor / bankár / poradca), zlúč duplicity medzi expertmi, každej daj presné umiestnenie (targetModule + afterTopicId = id existujúcej témy, za ktorú patrí, podľa osnovy; ak ide o nový modul, targetModule = m11 a afterTopicId prázdne alebo id predchádzajúcej témy v m11 — témy v m11 zoraď logicky), prioritu, zdôvodnenie, 5 – 7 kľúčových bodov a kto ju žiadal. Ak do existujúcich modulov patria najviac ~4 témy, nový modul netreba (newModule.needed = false); ak je pokročilých tém viac, navrhni modul m11 „Pre pokročilých“ s ikonou a popisom.
2) deferredTopics: čo sa nevybralo a prečo.
3) contentImprovements: konkrétne vylepšenia existujúcich tém (zavádzajúce zjednodušenia, chýbajúce praktické postupy) — len tie s jasným prínosom, najviac 12.
4) designChanges: malé vylepšenia od dizajnéra, ktoré odporúčaš urobiť (najviac 8, s najväčším dopadom); designProposalsOnly: veľké návrhy len na zváženie.
5) verdict: celkový verdikt a pre každú personu % dnes, odhad % po doplnení schválených tém, verdikt jednou vetou a hlavné medzery.

POSUDKY EXPERTOV:
${JSON.stringify(experts)}

POSUDOK DIZAJNÉRA:
${JSON.stringify(designer)}`

phase('Panel expertov')
const [experts, designer] = await Promise.all([
  parallel(PERSONAS.map((p) => () => agent(expertPrompt(p), { label: `expert: ${p.name}`, phase: 'Panel expertov', schema: EXPERT_SCHEMA }))),
  agent(designerPrompt, { label: 'dizajnér (vylepšenia)', phase: 'Dizajn', schema: DESIGN_SCHEMA }),
])
const okExperts = experts.filter(Boolean)
log(`Posudky: ${okExperts.length}/4 expertov, dizajnér ${designer ? 'áno' : 'nie'}`)
const verdict = await agent(chairPrompt(okExperts, designer), { label: 'predseda rady', phase: 'Záver', schema: VERDICT_SCHEMA })
return { experts: okExperts, designer, verdict }
