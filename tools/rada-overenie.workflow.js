export const meta = {
  name: 'wallstreet-overenie-useku',
  description: 'Rada WallStreet: overovateľ → oponent pre jeden úsek modulov (len čítanie, bez zmien v repe)',
  phases: [
    { title: 'Overovanie', detail: 'overovateľ prejde každé tvrdenie úseku' },
    { title: 'Debata', detail: 'oponent sa snaží opravy vyvrátiť v inej rodine zdrojov' },
  ],
}

const REPO = args.repo
const TODAY = args.today

const GROUPS = {
  G1: {
    title: 'M1+M2 Peniaze a inflácia',
    files: ['data/m01.js', 'data/m02.js'],
    glossary: ['Peniaze', 'Inflácia'],
    refs: ['m01', 'm02'],
    checkerSources: 'ECB (ecb.europa.eu), Eurostat (ec.europa.eu/eurostat), NBS (nbs.sk), ŠÚ SR (slovak.statistics.sk), Fed (federalreserve.gov), BLS (bls.gov)',
    opponentSources: 'IMF (imf.org), BIS (bis.org), OECD (oecd.org), Svetová banka (worldbank.org), World Gold Council (gold.org), Reuters / FT / Bloomberg, akademické zdroje',
    leads: 'Údaje o inflácii (HICP eurozóny a SR, CPI v USA) majú byť najnovšie zverejnené k dnešku. Cena zlata a iné „momentky“ musia byť aktuálne a datované. Počet krajín eurozóny (od 1. 1. 2026 Bulharsko). Definície menových agregátov podľa ECB a Fedu.',
  },
  G2: {
    title: 'M3+M4 Centrálne banky a hospodársky cyklus',
    files: ['data/m03.js', 'data/m04.js'],
    glossary: ['Centrálne banky', 'Cyklus'],
    refs: ['m03', 'm04'],
    checkerSources: 'ECB (ecb.europa.eu), NBS (nbs.sk), Fed (federalreserve.gov), BEA (bea.gov), BLS (bls.gov), NBER (nber.org), Eurostat',
    opponentSources: 'BIS (bis.org), IMF (imf.org), OECD (oecd.org), Reuters / FT / Bloomberg, akademické zdroje',
    leads: 'PODOZRENIE: appka píše, že ECB od júna 2024 sadzby „postupne znižuje“ a že od júna 2026 je depozitná sadzba 2,25 %, a že Fed mal v lete 2026 pásmo 3,50 – 3,75 %. Podľa oficiálnych zdrojov ECB v roku 2026 sadzby ZVYŠOVALA (september 2026: +0,25 p. b., od 16. 9. 2026 depozitná 2,50 %, 29. 10. 2026 bez zmeny) a Fed má po 28. 10. 2026 pásmo 3,75 – 4,00 % (predseda Warsh). Over celú časovú os 2024 – 2026 pre ECB aj Fed a všetky miesta v appke, ktoré o tom hovoria (aj mimo M3/M4 — grep po celom priečinku data/).',
  },
  G3: {
    title: 'M5+M6 Banky, úvery, štát a dane',
    files: ['data/m05.js', 'data/m06.js'],
    glossary: ['Banky a úvery', 'Štát, dane, dlh'],
    refs: ['m05', 'm06'],
    checkerSources: 'NBS (nbs.sk), Finančná správa (financnasprava.sk), MF SR (mfsr.sk), Slov-Lex (slov-lex.sk), ŠÚ SR, Eurostat, ECB, FDIC (fdic.gov), Treasury (fiscaldata.treasury.gov), IRS (irs.gov), CBO (cbo.gov)',
    opponentSources: 'IMF (imf.org), OECD (oecd.org), EBA / EK (europa.eu), Rada pre rozpočtovú zodpovednosť (rozpoctovarada.sk), Reuters / FT, akademické zdroje',
    leads: 'Slovenské dane a odvody platné v roku 2026 (DPH, daň z príjmu, transakčná daň, konsolidácia), ochrana vkladov, sadzby hypoték a vkladov na Slovensku (najnovšie údaje NBS), dlh SR a USA k najnovšiemu dátumu, pravidlá NBS pre úvery (DTI, LTV).',
  },
  G4: {
    title: 'M7+M8 Investovanie a trhy',
    files: ['data/m07.js', 'data/m08.js'],
    glossary: ['Investovanie', 'Trhy'],
    refs: ['m07', 'm08'],
    checkerSources: 'SEC (sec.gov, investor.gov), ESMA (esma.europa.eu), NBS (nbs.sk), S&P Dow Jones Indices (spglobal.com, SPIVA), MSCI (msci.com), burzy (nyse.com, nasdaq.com, deutsche-boerse.com), Treasury',
    opponentSources: 'Morningstar, Vanguard / BlackRock výskum, akademické zdroje (Fama-French, Shiller), Reuters / FT / Bloomberg, IMF GFSR',
    leads: 'Úrovne a výnosy indexov, valuácie (P/E, CAPE), náklady ETF, výsledky SPIVA (najnovšia správa), daňové pravidlá pre investície na Slovensku v roku 2026 (časový test, oslobodenie), výnosy dlhopisov k najnovšiemu dátumu.',
  },
  G5: {
    title: 'M9+M10 Osobné financie a veľký obraz',
    files: ['data/m09.js', 'data/m10.js'],
    glossary: ['Osobné financie', 'Veľký obraz'],
    refs: ['m09', 'm10'],
    checkerSources: 'Sociálna poisťovňa (socpoist.sk), MPSVR SR (employment.gov.sk), NBS (nbs.sk), ŠÚ SR, Finančná správa, Eurostat, IMF WEO, Svetová banka, US SSA (ssa.gov)',
    opponentSources: 'OECD (Pensions at a Glance), Rada pre rozpočtovú zodpovednosť, INESS / IFP (financie.gov.sk), Reuters / FT, akademické zdroje',
    leads: 'Minimálna a priemerná mzda v SR (najnovšie), dôchodkové piliere a ich pravidlá v roku 2026, životné minimum, poistenie, globálne čísla (HDP, podiel USA/Číny/EÚ, dlh) k najnovšiemu dátumu.',
  },
}

const EVIDENCE = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      source: { type: 'string' }, url: { type: 'string' }, official: { type: 'boolean' },
      date: { type: 'string' }, finding: { type: 'string' },
    },
    required: ['source', 'url', 'official', 'finding'],
  },
}
const ISSUE = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    file: { type: 'string', description: 'napr. data/m01.js' },
    topicId: { type: 'string', description: 'napr. m01-t02, alebo glossary / finaltest' },
    location: { type: 'string', description: 'kde presne: blok, kvíz č., FAQ č., kartička, pojem v slovníku, otázka záverečného testu' },
    quote: { type: 'string', description: 'PRESNÝ surový text zo súboru, v súbore práve raz, v rámci jedného odseku' },
    verdict: { type: 'string', enum: ['chybné', 'zastarané', 'zavádzajúce', 'neoveriteľné', 'konzistencia'] },
    explanation: { type: 'string' },
    evidence: EVIDENCE,
    proposedReplacement: { type: 'string', description: 'text, ktorý nahradí citáciu (rovnaký štýl, slovenské úvodzovky, žiadne rovné " ani zalomenie)' },
    severity: { type: 'string', enum: ['kritická', 'stredná', 'kozmetická'] },
  },
  required: ['id', 'file', 'topicId', 'location', 'quote', 'verdict', 'explanation', 'evidence', 'proposedReplacement', 'severity'],
}
const CHECKER_SCHEMA = {
  type: 'object',
  properties: {
    group: { type: 'string' },
    claimsChecked: { type: 'integer' },
    verifiedOk: { type: 'array', items: { type: 'object', properties: { claim: { type: 'string' }, source: { type: 'string' } }, required: ['claim', 'source'] } },
    issues: { type: 'array', items: ISSUE },
    notes: { type: 'string', description: 'postrehy mimo opráv: chýbajúce dôležité veci, problémy v iných moduloch' },
  },
  required: ['group', 'claimsChecked', 'verifiedOk', 'issues', 'notes'],
}
const OPPONENT_SCHEMA = {
  type: 'object',
  properties: {
    decisions: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          decision: { type: 'string', enum: ['potvrdené', 'upravené', 'zamietnuté'] },
          finalReplacement: { type: 'string', description: 'pri potvrdené/upravené výsledný text náhrady; pri zamietnuté prázdny reťazec' },
          reason: { type: 'string' },
          sources: EVIDENCE,
        },
        required: ['id', 'decision', 'finalReplacement', 'reason', 'sources'],
      },
    },
    newIssues: { type: 'array', items: ISSUE },
    spotChecks: { type: 'array', items: { type: 'object', properties: { claim: { type: 'string' }, ok: { type: 'boolean' }, source: { type: 'string' } }, required: ['claim', 'ok', 'source'] } },
    summary: { type: 'string' },
  },
  required: ['decisions', 'newIssues', 'spotChecks', 'summary'],
}

const COMMON = `Appka WallStreet je offline vzdelávacia PWA v slovenčine (repo ${REPO}). Učí peniaze, ekonomiku a investovanie na úroveň 10-ročného investora, bankára a finančného poradcu, so zameraním Slovensko / EÚ / USA. Obsah je v data/*.js (moduly), data/glossary.js (slovník), data/finaltest.js (záverečný test). Formát a štýl: ${REPO}/tools/SPEC.md.

DNES JE ${TODAY}. Tvoje znalosti končia skôr — všetko časovo citlivé (sadzby, inflácia, ceny, dlh, počty, zákony platné v roku 2026) over vyhľadávaním k dnešku. Časovo citlivé čísla musia mať v texte výslovné obdobie („k novembru 2026“, „v roku 2025“).

NÁSTROJE: WebSearch načítaš cez ToolSearch („select:WebSearch“). Priamy prístup na oficiálne weby (WebFetch, curl) je blokovaný — používaj WebSearch s parametrom allowed_domains = oficiálna doména (napr. ["ecb.europa.eu"]), výsledok obsahuje výťah a URL. NIČ V REPOZITÁRI NEMEŇ — len čítaj (Read, Grep, Bash na grep/sed).

PRAVIDLÁ PRE CITÁCIU A NÁHRADU (opravy sa aplikujú strojovo):
- quote = presný surový text zo súboru tak, ako je v zdrojáku (vrátane **, [[…|…]], slovenských úvodzoviek). Musí sa v súbore vyskytovať PRÁVE RAZ — over: grep -c -F 'text' súbor. Ak je krátky text viackrát, predĺž citáciu o okolité slová.
- Citácia nesmie presahovať hranicu odseku (v zdrojáku je to \\n\\n) — pri zmene vo viacerých odsekoch urob viac opráv.
- proposedReplacement zapadne do vety namiesto citácie: rovnaký štýl (tykanie, jednoduchá slovenčina), zachovaj odkazy [[…]] a **tučné**, žiadne rovné úvodzovky " (len „…“), žiadne zalomenie riadku, dĺžka podobná pôvodnej.
- Ak ten istý fakt stojí na viacerých miestach (text, kvíz, FAQ, kartička, slovník, záverečný test, iný modul), uveď KAŽDÝ výskyt ako samostatnú položku s vlastnou citáciou a súborom (grep po celom ${REPO}/data).
- Kvíz: over aj to, že index c ukazuje na správnu odpoveď a že „why“ sedí.`

function checkerPrompt(key, g) {
  return `Si OVEROVATEĽ FAKTOV rady expertov pre úsek ${key}: ${g.title}.

${COMMON}

ROZSAH: ${g.files.map((f) => REPO + '/' + f).join(', ')}; v data/glossary.js sekcie ${g.glossary.map((s) => '„' + s + '“').join(' a ')}; v data/finaltest.js otázky s ref začínajúcim ${g.refs.join(' alebo ')}.

ÚLOHA: Prečítaj celý rozsah (každý súbor raz, potom už len grep na konkrétne miesta) a over KAŽDÉ faktické tvrdenie — číslo, dátum, definíciu, inštitucionálny fakt, príčinnú súvislosť, správnosť kvízov. Zdroje (oficiálny vydavateľ má prednosť): ${g.checkerSources}.
Na čo sa zamerať: ${g.leads}

Verdikty: chybné (fakt je nesprávny), zastarané (platilo, už neplatí / sú novšie údaje), zavádzajúce (technicky áno, ale vyvoláva nesprávnu predstavu, chýba dôležitá výhrada), neoveriteľné (nedá sa potvrdiť → navrhni zmäkčenie, zaokrúhlenie alebo datovanie, nie zmazanie), konzistencia (rozpor medzi miestami v appke).
Závažnosť: kritická (učí niečo nepravdivé o dôležitej veci), stredná (zlé/zastarané číslo či dátum, zavádzajúce tvrdenie), kozmetická (drobnosť).

EFEKTIVITA (používateľ má obmedzený limit): stabilné historické fakty stačí potvrdiť jedným autoritatívnym zdrojom alebo istou znalosťou; DVA nezávislé zdroje vyžaduj pri časovo citlivých údajoch, sporných tvrdeniach a pri všetkom, čo navrhuješ opraviť. Nehlás pedantské nuansy, ktoré by začiatočníkovi nepomohli. Najviac približne 50 vyhľadávaní.

Do verifiedOk daj najviac 40 najdôležitejších potvrdených tvrdení (stručne + zdroj). Id problémov: ${key}-01, ${key}-02, … Do notes napíš postrehy pre radu (napr. čo dôležité v úseku chýba).`
}

function opponentPrompt(key, g, checker) {
  return `Si OPONENT v rade expertov pre úsek ${key}: ${g.title}. Overovateľ navrhol opravy (JSON nižšie). Tvoja úloha je každú opravu nezávisle preveriť a pokúsiť sa ju VYVRÁTIŤ — hľadaj dôkazy v INEJ rodine zdrojov, než použil overovateľ: ${g.opponentSources} (oficiálne zdroje použi na doplnenie, ak treba).

${COMMON}

Pri každej oprave rozhodni:
- potvrdené — oprava je správna a náhrada dobrá (finalReplacement = navrhovaná náhrada),
- upravené — problém je skutočný, ale náhrada je nepresná, zastaraná, štylisticky zlá, nesedí do vety alebo porušuje pravidlá (finalReplacement = tvoja opravená verzia),
- zamietnuté — pôvodný text je v poriadku alebo je výhrada pedantská (finalReplacement = "").
Over aj technickú stránku: citácia sa v súbore vyskytuje práve raz (grep -c -F), náhrada zapadne do vety, žiadne rovné úvodzovky ani zalomenie.

Potom nezávisle sprav 6 – 8 náhodných kontrol tvrdení, ktoré overovateľ označil za správne alebo ich vôbec nespomenul (spotChecks). Nové skutočné problémy daj do newIssues (id O-${key}-01, …) v rovnakom formáte ako overovateľ.

EFEKTIVITA: web používaj hlavne pri stredných a kritických opravách, kozmetické posúď úvahou; najviac približne 35 vyhľadávaní.

VÝSLEDOK OVEROVATEĽA:
${JSON.stringify(checker)}`
}

const keys = args.groups
const results = await pipeline(
  keys,
  (key) => agent(checkerPrompt(key, GROUPS[key]), { label: `overovateľ ${key}: ${GROUPS[key].title}`, phase: 'Overovanie', schema: CHECKER_SCHEMA }),
  (checker, key) => checker
    ? agent(opponentPrompt(key, GROUPS[key], checker), { label: `oponent ${key}: ${GROUPS[key].title}`, phase: 'Debata', schema: OPPONENT_SCHEMA }).then((opponent) => ({ key, checker, opponent }))
    : null,
)
return results
