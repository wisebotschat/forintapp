// WallStreet — Modul 5: Banky a úvery
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m05",
  order: 5,
  icon: "🏦",
  title: "Banky a úvery",
  desc: "Ako banka naozaj zarába, ako fungujú hypotéky a úvery — a čo sa deje, keď banka padne.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m05-t01",
      title: "Ako banka zarába",
      minutes: 6,
      sum: "Banka je obchod s peniazmi: tvoje vklady sú jej záväzok, ktorý nakupuje lacno, a úvery jej aktíva, ktoré predáva draho — rozdiel je úroková marža, hlavný zdroj zisku popri poplatkoch. Krátkodobé vklady pritom financujú dlhoročné úvery (splatnostná transformácia) — užitočný, ale od podstaty krehký mechanizmus. V rokoch vysokých sadzieb 2023 – 24 vyniesla roztiahnutá marža slovenským bankám rekordné zisky vyše miliardy eur ročne.",
      blocks: [
        { t: "p", x: "Väčšina ľudí si predstavuje banku ako trezor: prinesieš peniaze, banka ich stráži, hotovo. Realita je opačná — banka je **obchod s peniazmi**. Nakupuje ich lacno (tvoje vklady) a predáva draho (úvery iným). A tvoje peniaze v trezore neležia: v momente, keď ich vložíš, sú požičané ďalej." },
        { t: "p", x: "Najrýchlejšie to pochopíš cez jej účtovníctvo — [[súvaha banky|Súvaha banky]] je totiž presne naopak, než velí intuícia. Tvoj vklad je pre banku **záväzok**: tie peniaze ti dlhuje a na požiadanie ich musí vydať. Naopak hypotéka, ktorú dala tvojmu susedovi, je jej **aktívum**: dvadsaťpäť rokov jej bude nosiť úroky. Z pohľadu banky si teda ty veriteľ, ktorý jej požičal — a sused zákazník, ktorý platí." },
        { t: "h", x: "Úroková marža: jadro celého biznisu" },
        { t: "p", x: "Zárobok banky stojí na jednoduchom rozdiele. Za vklady platí málo — na bežnom účte zvyčajne prakticky 0 %, na termínovanom vklade v lepších časoch 2 – 3 %. Z úverov inkasuje viac — z hypoték zhruba 3 – 5 %, zo spotrebných úverov okolo 10 %, z kreditiek aj vyše 20 %. Rozdiel medzi úrokmi, ktoré vyberie z úverov, a úrokmi, ktoré zaplatí za vklady, sa volá [[úroková marža|Úroková marža]] — hlavný zdroj zisku klasickej banky. Preto úrok na vklade **nikdy** nebude vyšší než úrok na úvere: banka by prerábala na každom eure, ktoré cez ňu pretečie." },
        { t: "p", x: "Druhý zdroj sú **poplatky**: za vedenie účtu, karty, prevody, výbery — a čoraz viac aj provízie z poistiek a podielových fondov predaných pri priehradke. Sú menej viditeľné, ale stabilné: netrpia tým, či sadzby práve rastú alebo klesajú." },
        { t: "h", x: "Kúzlo (a prekliatie) menom splatnostná transformácia" },
        { t: "p", x: "Všimni si ten nepomer: vklad si môžeš vybrať hocikedy, no úvery sa banke vracajú 20 – 30 rokov. Banka teda mení krátkodobé peniaze na dlhodobé — hovorí sa tomu **splatnostná transformácia** a je to obrovská služba ekonomike: ty nestrácaš [[likviditu|Likvidita]], a rodiny aj firmy dostávajú dlhé financovanie, ktoré by im nikto iný nedal. Háčik: funguje to len dovtedy, kým si po peniaze nepríde priveľa vkladateľov naraz. Táto krehkosť nie je chyba konkrétnej banky — je to podstata bankovníctva. Čo sa stane, keď sa pokazí, rozoberieme v poslednej téme modulu." },
        { t: "ex", title: "💡 Reálny príklad: rekordné roky slovenských bánk 2023 – 24", x: "Keď [[ECB]] v boji s infláciou zdvihla sadzby z nuly na 4 % (2022 – 23), slovenským bankám sa marža roztvorila ako nožnice. Úroky z nových a refixovaných úverov vyskočili takmer okamžite a banky navyše zarábali aj na prebytočnej hotovosti uloženej cez noc v centrálnej banke (tá im platila [[depozitnú sadzbu|Depozitná sadzba]] 4 %). Úroky na vkladoch sa pritom takmer nepohli — Slováci držia väčšinu peňazí na bežných účtoch s úrokom blízkym nule a banky nemali dôvod preplácať.\n\nVýsledok: čistý zisk sektora dosahoval v rokoch 2023 aj 2024 rádovo **vyše miliardy eur ročne** — historické rekordy, z ktorých si štát odkrojil osobitným bankovým odvodom. A pamätaj, že gombík funguje aj opačne: keď sadzby klesajú, marže sa stláčajú a zisky bánk chudnú." },
        { t: "region",
          sk: "Slovenskému trhu dominujú štyri veľké banky — Slovenská sporiteľňa, VÚB, Tatra banka a ČSOB — všetky v rukách zahraničných skupín. Dohliada na ne [[NBS]], na tie najväčšie priamo ECB.",
          eu: "Od roku 2014 dozoruje najväčšie banky eurozóny priamo ECB (jednotný bankový dohľad) — poučenie z krízy, keď si národní regulátori stav vlastných bánk radi prikrášľovali.",
          us: "Veľké americké banky (JPMorgan, Goldman Sachs) žijú popri klasickom biznise vklady-úvery výrazne aj z investičného bankovníctva a obchodovania — ich zisky preto kolíšu s náladou trhov."
        },
        { t: "note", x: "Pamätáš z modulu Peniaze — základy? Banka pri poskytnutí úveru nové peniaze **tvorí**, nerozdáva vklady iných. Súvaha jej pritom narastie na oboch stranách naraz: pribudne úver (aktívum) aj čerstvo pripísaný vklad (záväzok)." },
        { t: "deep", title: "Prečo banku drží nad vodou kapitál", x: "Banka podniká takmer výhradne s cudzími peniazmi: vlastný kapitál tvorí bežne len zhruba desatinu súvahy. Taká páka robí z bankovníctva výnosný, ale krehký biznis — stačí, aby sa pokazilo pár percent úverov, a straty zožerú veľkú časť kapitálu.\n\nPreto regulácia prikazuje bankám držať kapitál úmerný rizikovosti ich úverov ([[kapitálová primeranosť|Kapitálová primeranosť]], po roku 2008 výrazne sprísnená pravidlami Bazilej III) a pravidelne ich preveruje stres testami: modelovým „čo ak príde recesia a nezamestnanosť vyskočí“.\n\nLogika vankúša: straty najprv absorbujú akcionári banky — a až keby kapitál nestačil, prišli by na rad veritelia a vkladatelia. Čím hrubší vankúš, tým dlhšie sa problém k tvojim vkladom nedostane." }
      ],
      quiz: [
        { q: "Vložil si do banky 10 000 €. Čím sú tieto peniaze v súvahe banky?",
          a: ["Jej aktívom — zarába na nich úrok", "Jej záväzkom — banka ti ich dlhuje", "Jej vlastným kapitálom"],
          c: 1,
          why: "Vklad je z pohľadu banky dlh voči tebe. Jej aktívami sú naopak úvery, ktoré poskytla — tie jej nosia úroky." },
        { q: "Prečo slovenské banky zarobili v rokoch 2023 – 24 rekordne veľa?",
          a: ["Úroky z úverov vyskočili so sadzbami ECB, no úroky na vkladoch takmer nie — marža sa roztiahla", "Ľudia si brali rekordne veľa nových hypoték", "Dostali mimoriadne štátne dotácie"],
          c: 0,
          why: "Rast sadzieb predražil úvery takmer okamžite, kým bežné účty ostali pri nule. Nových hypoték sa pritom pre drahé sadzby bralo menej — zarobil rozdiel úrokov, nie objem." },
        { q: "Banka financuje 30-ročné hypotéky vkladmi, ktoré si klienti môžu vybrať hocikedy. Aké riziko z toho plynie?",
          a: ["Žiadne — vklady a úvery na sebe nezávisia", "Kurzové riziko", "Ak si priveľa vkladateľov príde po peniaze naraz, banka ich nemá z čoho vyplatiť"],
          c: 2,
          why: "Splatnostná transformácia je užitočná, ale krehká: peniaze sú „zamknuté“ v dlhoročných úveroch. Hromadný výber preto položí aj zdravú banku — to je run na banku." }
      ],
      faq: [
        { q: "Prečo mi banka na bežnom účte nedá takmer žiadny úrok, keď sama vie peniaze uložiť v ECB za slušné percento?",
          a: "Lebo nemusí. Väčšina ľudí účet kvôli desatinám percenta nepresunie, takže banky o bežné vklady nesúťažia — sú pre ne najlacnejším palivom biznisu. Chceš úrok? Musíš oň aktívne požiadať: sporiaci účet, termínovaný vklad, prípadne konkurencia. Pohodlnosť klientov je najtichší zdroj bankových ziskov." },
        { q: "Keď banka zarába na mojich peniazoch, prečo mi ešte účtuje poplatky za účet?",
          a: "Lebo môže — a lebo úroková marža kolíše so sadzbami, kým poplatky tečú stabilne v dobrých aj zlých časoch. Konkurencia však funguje: viaceré banky a fintechy ponúkajú účty zadarmo a poplatky sú jedna z mála položiek rozpočtu, ktorú zrušíš jediným formulárom o presune účtu." },
        { q: "Zarába banka aj vtedy, keď platím kartou?",
          a: "Áno — z každej platby kartou ide obchodníkovi malé percento preč a časť z neho končí u banky, ktorá kartu vydala. V EÚ je tento výmenný poplatok regulovaný na 0,2 – 0,3 % zo sumy; v USA býva niekoľkonásobne vyšší, preto tam banky rozdávajú štedré odmeny za každú platbu kartou." },
        { q: "Ako spoznám, či je moja banka zdravá?",
          a: "Z výkazov to bežný človek neposúdi — a ani nemusí: do 100 000 € ťa istí zákonná ochrana vkladov (téma 5). Ak ťa to zaujíma, sleduj dve čísla, ktoré zverejňuje NBS: kapitálovú primeranosť (slovenské banky ju držia vysoko nad povinným minimom) a podiel zlyhaných úverov." }
      ],
      cards: [
        { f: "Vklady a úvery v súvahe banky", b: "Vklady = záväzky banky (dlhuje ti ich). Úvery = jej aktíva (nosia jej úrok). Presne naopak, než velí intuícia." },
        { f: "Úroková marža", b: "Rozdiel medzi úrokom z úverov a úrokom na vkladoch — hlavný zdroj zisku banky. Preto je vkladový úrok vždy nižší než úverový." },
        { f: "Splatnostná transformácia", b: "Krátkodobé vklady financujú dlhoročné úvery. Užitočná služba ekonomike — a zároveň zabudovaná krehkosť bankovníctva." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m05-t02",
      title: "Hypotéky, spotrebáky, kreditky a RPMN",
      minutes: 7,
      sum: "Cena úveru je cena rizika: hypotéka so zábezpekou je najlacnejšia, spotrebák drahší a kreditka s prečerpaním najdrahšie (15 – 25 %). Úvery sa férovo porovnávajú jedine cez RPMN — úrok plus všetky poplatky. Pri anuitnom splácaní platíš zo začiatku hlavne úroky; predčasne splatiť môžeš vždy a poplatky za to zákon obmedzuje.",
      blocks: [
        { t: "p", x: "Prečo ti tá istá banka požičia na byt za 4 %, na auto za 9 % a cez kreditku za 20 %? Nie je to nálada bankára. Cena úveru je predovšetkým **cena rizika** — čím istejšie banka svoje peniaze uvidí naspäť, tým lacnejšie požičia." },
        { t: "h", x: "Rebríček úverov: čím slabšia záruka, tým vyšší úrok" },
        { t: "list", items: [
          "[[Hypotéka]] — najlacnejší úver pre bežného človeka (podľa obdobia zhruba 1 – 5 %). Je zabezpečená nehnuteľnosťou: banka má na byte záložné právo, teda [[kolaterál|Kolaterál]]. Keby si prestal splácať, byt sa predá a banka sa uspokojí z výťažku.",
          "**Spotrebný úver** — zvyčajne 6 – 12 %. Nie je zabezpečený ničím, banka sa spolieha len na tvoj príjem a históriu splácania. Vyššie riziko = vyššia cena.",
          "**Kreditná karta a povolené prečerpanie** — najdrahšie bežné peniaze, typicky **15 – 25 %** ročne. Žiadna zábezpeka, malé sumy a okamžitá dostupnosť — pohodlie si priplatíš."
        ]},
        { t: "h", x: "RPMN: jediné číslo, ktorým sa úvery porovnávajú" },
        { t: "p", x: "Reklamný „úrok od 7,9 %“ je len časť ceny. K nemu sa lepia poplatky: za poskytnutie, za poistenie schopnosti splácať, za účet, ktorý k úveru „musíš“ mať. Preto zákon prikazuje pri každej ponuke uvádzať [[RPMN]] — ročnú percentuálnu mieru nákladov: úrok **plus všetky povinné poplatky**, prepočítané na jedno percento ročne. Porovnávať úvery podľa úroku je ako porovnávať letenky bez ceny za batožinu — jediné férové porovnanie je RPMN verzus RPMN." },
        { t: "ex", title: "💡 Reálny príklad: „8 %“ nie je 8 %", x: "Spotrebný úver 10 000 € na 5 rokov s úrokom 8 % má splátku okolo 203 €. Pridaj poplatok za poskytnutie 2,5 % (250 €) a poistenie 12 € mesačne — a skutočná ročná cena sa vyšplhá na RPMN okolo **11 %**.\n\nA teraz porovnaj: úver A „úrok 8 %, RPMN 11,2 %“ verzus úver B „úrok 8,9 %, RPMN 9,3 %“. Úver B je napriek vyššiemu úroku **lacnejší**. Presne preto sa pozeraj iba na RPMN — a keď ju v ponuke hľadáš ťažko, je to signál sám osebe." },
        { t: "h", x: "Anuita: prečo zo začiatku takmer nesplácaš dlh" },
        { t: "p", x: "Hypotéky aj spotrebáky sa splácajú **anuitne** — každý mesiac rovnaká splátka. Vnútri sa však jej zloženie mení: najprv sa vždy zaplatí úrok z aktuálneho zostatku dlhu a až zvyšok ide na [[istinu|Istina]], teda samotný dlh. Na začiatku je dlh najvyšší, takže úrok zožerie najväčší kus splátky a dlh klesá frustrujúco pomaly. Tomuto postupnému umorovaniu sa hovorí [[amortizácia|Amortizácia]]." },
        { t: "ex", title: "💡 Reálny príklad: hypotéka 150 000 € na 25 rokov pri 4 %", x: "Mesačná splátka vyjde približne **792 €**. Z úplne prvej splátky je až **500 € úrok** (150 000 € × 4 % ÷ 12) a len 292 € ide na dlh. Polovicu hypotéky budeš mať splatenú až zhruba v **15. roku** z dvadsiatich piatich.\n\nZa celých 25 rokov zaplatíš na úrokoch dokopy okolo **87 000 €** — k požičaným 150 000 € takmer 60 % navyše. Nie je to podvod, je to matematika dlhého času a úroku. A dá sa s ňou bojovať — pozri „Do hĺbky“." },
        { t: "p", x: "Dobrá správa na záver: dlh nie je doživotie. Pravidlá EÚ ti garantujú **právo splatiť úver kedykoľvek predčasne** a poplatok za to prísne obmedzujú. Na Slovensku pri hypotéke zaplatíš náhradu najviac **1 %** z predčasne splatenej sumy, pri konci fixácie splatíš úplne zadarmo — a raz ročne môžeš zadarmo poslať mimoriadnu splátku do **20 % istiny**. Pri spotrebných úveroch sú poplatky obmedzené podobne." },
        { t: "region",
          sk: "Predčasné splatenie hypotéky: max 1 % náhrada, pri refixácii zadarmo, raz ročne mimoriadna splátka do 20 % istiny bez poplatku. Mladí do 35 rokov navyše dostávajú späť časť zaplatených úrokov cez daňový bonus.",
          eu: "RPMN aj právo na predčasné splatenie vyžadujú európske smernice o spotrebiteľských úveroch a úveroch na bývanie — základné práva dlžníka máš rovnaké od Lisabonu po Helsinki.",
          us: "Ekvivalent RPMN sa volá APR. Priemerný úrok na kreditkách prekročil v roku 2024 **20 %** — historický rekord — a Američania na nich dlhujú vyše bilióna dolárov."
        },
        { t: "warn", x: "Kreditka je zadarmo len pre disciplinovaných: bezúročné obdobie (typicky 40 – 50 dní) platí, iba ak splatíš **celý** zostatok. Inak nabieha úrok okolo 20 % — a „minimálna splátka“ je pasca, pri ktorej dlh vlečieš roky. Povolené prečerpanie nemá bezúročné obdobie vôbec." },
        { t: "note", x: "Nie každý dlh je zlý. Rozumná hypotéka na vlastné bývanie je učebnicový [[dobrý dlh|Dobrý dlh]] — buduje majetok. Spotrebák na dovolenku je presný opak: platíš úroky za zážitok, ktorý sa minie rýchlejšie než dlh." },
        { t: "deep", title: "Matematika mimoriadnej splátky", x: "Úrok sa vždy počíta z aktuálneho zostatku dlhu. Každé euro poslané navyše preto „zarába“ ušetrený úrok po celý zvyšok splácania — a najväčšiu silu má na začiatku, keď je dlh najvyšší.\n\nKonkrétne: pri hypotéke 150 000 € na 25 rokov so 4 % úrokom pošli v druhom roku mimoriadnu splátku 5 000 € a nechaj si rovnakú mesačnú splátku. Hypotéku splatíš o vyše **rok skôr** a na úrokoch ušetríš zhruba **7 000 €**. Tá istá päťtisícka poslaná v dvadsiatom roku ušetrí už len pár stoviek.\n\nČi sa mimoriadna splátka oplatí viac než investovanie tých istých peňazí, je porovnanie úroku hypotéky s očakávaným výnosom — o tom v moduloch o investovaní." }
      ],
      quiz: [
        { q: "Prečo je hypotéka výrazne lacnejšia než spotrebný úver?",
          a: ["Je zabezpečená nehnuteľnosťou — pri nesplácaní sa banka uspokojí z jej predaja", "Štát bankám hypotekárne úroky dopláca", "Hypotéky si berú len bohatí klienti"],
          c: 0,
          why: "Kolaterál dramaticky znižuje riziko banky a nižšie riziko znamená nižší úrok. Spotrebák zábezpeku nemá, kreditka už vôbec — preto je cenový rebríček taký, aký je." },
        { q: "Úver A láka na „úrok 8 %“ (RPMN 11,2 %), úver B má „úrok 8,9 %“ (RPMN 9,3 %). Ktorý je lacnejší?",
          a: ["A — má nižší úrok", "B — rozhoduje RPMN, ktorá zahŕňa úrok aj všetky poplatky", "Sú rovnako drahé"],
          c: 1,
          why: "Úrok je len časť ceny. RPMN zráta úrok a povinné poplatky do jedného čísla — jediného, ktorým sa úvery dajú férovo porovnať." },
        { q: "Splácaš prvý mesiac hypotéku 150 000 € (25 rokov, 4 %, splátka 792 €). O koľko ti klesne dlh?",
          a: ["O celých 792 €", "Približne o polovicu splátky", "Len o približne 292 € — zvyšných 500 € je úrok"],
          c: 2,
          why: "Úrok sa počíta z aktuálneho dlhu a ten je na začiatku najvyšší. Istina preto spočiatku klesá pomaly — pomer sa obracia až v druhej polovici splácania." }
      ],
      faq: [
        { q: "Oplatí sa hypotéku splatiť čo najskôr, alebo peniaze radšej investovať?",
          a: "Matematicky porovnávaš úrok hypotéky (istá „úspora“) s očakávaným výnosom investícií (neistým). Pri hypotéke za 1,5 % a dlhodobom výnose akciových indexov okolo 7 % vychádza lepšie investovať; pri drahej hypotéke je predčasné splácanie výborný bezrizikový „výnos“. A nepodceň psychológiu: pokoj od dlhu má tiež hodnotu. Viac v module Investovanie: nástroje." },
        { q: "Banka mi ponúka nižší úrok, ak si k úveru zoberiem jej poistenie. Oplatí sa to?",
          a: "Prepočítaj cez RPMN, nie cez úrok. Poistka zvyšuje mesačné náklady a býva drahšia než poistenie kúpené samostatne — zľava z úroku ju nemusí vykompenzovať. Kombinované ponuky nie sú automaticky zlé, ale rozhoduje jediné: súčet všetkých platieb za celý úver." },
        { q: "Čo sa stane, keď hypotéku prestanem splácať?",
          a: "Žiadna dráma z filmu — banka tvoj byt nechce, chce splátky. Najprv prídu upomienky a pokus o dohodu: odklad splátok, predĺženie splatnosti, reštrukturalizácia. Predaj nehnuteľnosti je až posledná možnosť — a ak výťažok dlh nepokryje, zvyšok stále dlhuješ. Preto pri problémoch volaj banke skôr, než zmeškáš splátku, nie potom." },
        { q: "Je povolené prečerpanie to isté čo kreditka?",
          a: "Cenovo áno (15 – 25 %), mechanikou nie. Kreditka má bezúročné obdobie — disciplinovaný klient ňou platí úplne zadarmo, banka žije z poplatkov obchodníkov. Prečerpanie úročí od prvého dňa a zvádza stať sa trvalým stavom: mínus, na ktorý si zvykneš, je najdrahší nábytok v domácnosti." }
      ],
      cards: [
        { f: "Rebríček úverov od najlacnejšieho", b: "Hypotéka (kolaterál, jednotky %) → spotrebný úver (nezabezpečený, 6 – 12 %) → kreditka a prečerpanie (15 – 25 %)." },
        { f: "RPMN", b: "Ročná percentuálna miera nákladov = úrok + všetky povinné poplatky. Jediné číslo na férové porovnanie úverov; banky ho musia uvádzať zo zákona." },
        { f: "Prvá splátka hypotéky 150 000 € (25 r., 4 %)", b: "Zo splátky 792 € je 500 € úrok a len 292 € istina. Pomer sa obracia až v druhej polovici splácania — to je amortizácia." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m05-t03",
      title: "Fix vs. variabil: SK/EÚ vs. USA",
      minutes: 7,
      sum: "Na Slovensku sa hypotéka fixuje na 1 – 10 rokov a po konci fixácie prichádza refixácia za aktuálne trhové sadzby — v rokoch 2023 – 24 to znamenalo splátky vyššie o vyše 200 € mesačne. Variabilná sadzba (EURIBOR + marža) pláva s trhom. USA majú 30-ročný fix s možnosťou refinancovania — po roku 2022 preto trh s domami zamrzol na „lock-in efekte“.",
      blocks: [
        { t: "p", x: "Podpisom hypotéky si okrem bytu kupuješ aj stávku na budúcnosť úrokových sadzieb — či chceš, alebo nie. Otázka „na koľko rokov zafixovať?“ patrí k najdôležitejším finančným rozhodnutiam bežnej domácnosti. A odpoveď vyzerá úplne inak podľa toho, na ktorom brehu Atlantiku bývaš." },
        { t: "h", x: "Slovensko: hypotéka ako séria stávok" },
        { t: "p", x: "[[Fixácia úrokovej sadzby]] znamená, že banka ti úrok garantuje na dohodnuté obdobie — u nás najčastejšie **1, 3, 5 alebo 10 rokov**. Potom príde **refixácia**: banka ponúkne novú sadzbu podľa aktuálneho trhu a ty ju prijmeš, vyjednáš lepšiu, alebo odídeš ku konkurencii (pri konci fixácie zadarmo). Tridsaťročná hypotéka teda nie je jedna dohoda o cene — je to séria stávok, ktoré sa pravidelne otvárajú. Dlhšia fixácia spravidla stojí o čosi viac: platíš za to, že riziko zmeny sadzieb nesie dlhšie banka namiesto teba." },
        { t: "ex", title: "💡 Reálny príklad: refixačný šok 2023 – 24", x: "V roku 2021 boli slovenské hypotéky historicky najlacnejšie — sadzby okolo **1 %**. Pri 150 000 € na 25 rokov to znamenalo splátku približne **565 €**. Potom ECB v boji s infláciou zdvihla sadzby z nuly na 4 % (mechaniku poznáš z modulu Centrálne banky) a nové hypotekárne sadzby vyskočili nad 4 %.\n\nKomu v rokoch 2023 – 24 lacná fixácia končila, dostal list s novou splátkou: pri 4 % je to približne **792 €** — o **227 € mesačne viac**, takmer 2 800 € ročne (presné číslo závisí od zostatku dlhu a zvyšnej splatnosti, rádovo išlo o 200 – 250 €). Refixácia je moment, keď sa trhové počasie prepíše priamo do rodinného rozpočtu." },
        { t: "h", x: "Variabil: sadzba na vlnách trhu" },
        { t: "p", x: "[[Variabilná sadzba]] sa nefixuje vôbec: počíta sa ako **[[EURIBOR]] + pevná prirážka banky** (napríklad EURIBOR 3M + 1,5 %) a prepočítava sa priebežne, pokojne každý mesiac. Na Slovensku je pri hypotékach vzácna, bežná je v južnej Európe — Španielsku či Portugalsku — a takmer univerzálna pri firemných úveroch. Výhoda: pri klesajúcich sadzbách zlacnieš okamžite, bez čakania na koniec fixácie. Riziko: rovnako rýchlo to funguje aj nahor. Keď EURIBOR vyletel v rokoch 2022 – 23 z −0,5 % na 4 %, španielskym domácnostiam rástli splátky doslova z mesiaca na mesiac." },
        { t: "h", x: "USA: 30 rokov istoty — a zamrznutý trh" },
        { t: "p", x: "Americký štandard znie pre Európana ako sci-fi: **30-ročný fix na celú dobu úveru**. Sadzbu podpíšeš raz a nikto ti ju už nezmení. K tomu bonus: hypotéku môžeš takmer kedykoľvek bez sankcie **refinancovať** — keď sadzby klesnú, jednoducho si zoberieš novú, lacnejšiu. Americký dlžník má teda výhodu na obe strany: rast sadzieb sa ho netýka a pokles využije." },
        { t: "p", x: "Odvrátená strana sa naplno ukázala po roku 2022. Sadzby nových hypoték vyskočili z približne 3 % na vyše **7 %** (na jeseň 2023 takmer 8 % — najviac za vyše 20 rokov) a milióny Američanov so starou 3-percentnou hypotékou zistili, že predať dom znamená vzdať sa jej a financovať nový za dvojnásobný úrok. Tak radšej nepredávajú. Hovorí sa tomu **lock-in efekt**: ponuka domov vyschla, predaje existujúcich domov spadli v roku 2023 na najnižšie úrovne od 90. rokov — a ceny paradoxne ostali vysoké, lebo nebolo čo kupovať." },
        { t: "h", x: "Krátka či dlhá fixácia? Úvaha, nie veštba" },
        { t: "list", items: [
          "**Dlhá fixácia (5 – 10 rokov)** = kupuješ si istotu. Dáva zmysel, keď sú sadzby nízko, keď máš napätý rozpočet — alebo keď pokojný spánok jednoducho stojí za pár desatín percenta navyše.",
          "**Krátka fixácia (1 – 3 roky)** = stávka na pokles sadzieb. Býva lacnejšia, ale refixácie prichádzajú častejšie a rozpočet musí uniesť aj scenár, že sa mýliš.",
          "**Zlaté pravidlo:** nefixuj podľa prognóz — nevychádzajú ani centrálnym bankám. Fixuj podľa toho, akú splátku tvoj rozpočet unesie v zlom scenári."
        ]},
        { t: "region",
          sk: "Kráľovstvo krátkych a stredných fixácií — väčšina hypoték má fix 3 – 5 rokov. Refixácia je zároveň najlepší moment na vyjednávanie či odchod: prenos hypotéky je vtedy bez sankcie.",
          eu: "Extrémy pod jednou menou: Španielsko a Fínsko historicky prevažne variabil, Nemecko dlhé fixácie, Francúzsko bežne fix na celú dobu úveru. Rovnaká sadzba ECB, úplne iný dopad na domácnosti — bolehlav pre menovú politiku.",
          us: "30-ročný fix plus refinancovanie. Priemerná sadzba: rok 2021 pod 3 %, jeseň 2023 takmer 8 %. Pri každom väčšom poklese sadzieb žiadajú o refinancovanie milióny domácností naraz."
        },
        { t: "warn", x: "Rozpočet si vždy otestuj na sadzbu aspoň o **2 percentuálne body** vyššiu, než máš dnes — presne tak ťa pri žiadosti stres-testuje aj banka. Ak vyššia splátka bolí už na papieri, v realite by bolela dvojnásobne. Šok 2023 – 24 prežili najlepšie domácnosti, ktoré si rezervu držali už od podpisu." },
        { t: "deep", title: "Prečo Amerika môže mať 30-ročný fix (a my nie)", x: "Žiadna banka nechce tridsať rokov niesť riziko, že sadzby vyskočia a ona ostane sedieť na hypotéke za 3 %. Americké banky preto hypotéky vo veľkom nedržia: predajú ich agentúram ako Fannie Mae a Freddie Mac, tie ich zabalia do dlhopisov ([[sekuritizácia|Sekuritizácia]], výsledné papiere sa volajú [[MBS]]) a predajú investorom po celom svete. Úrokové riziko tak nesú penzijné fondy a investori — nie banka, ktorá úver poskytla. Systém vznikol ako vládny projekt dostupného bývania už po Veľkej hospodárskej kríze v 30. rokoch.\n\nEurópske hypotéky naopak zväčša ostávajú v súvahách bánk — a banka, ktorá riziko drží, ho prenáša na teba: cez refixácie alebo variabilné sadzby. V skratke: americký systém presúva úrokové riziko na trh, európsky na domácnosť.\n\nP. S. Sekuritizácia je nástroj — a v roku 2008 sa ukázalo, čo sa stane, keď sa ňou balia zlé úvery. Celý príbeh v module Veľký obraz." }
      ],
      quiz: [
        { q: "Skončila ti 5-ročná fixácia hypotéky. Čo nasleduje?",
          a: ["Úrok sa už do konca úveru nemení", "Banka ponúkne novú sadzbu podľa aktuálneho trhu — prijmeš, vyjednáš alebo odídeš inam", "Hypotéku musíš celú splatiť"],
          c: 1,
          why: "Fixácia garantuje úrok len na dohodnuté roky. Refixácia je moment pravdy — a zároveň príležitosť vyjednávať, lebo odchod ku konkurencii je vtedy zadarmo." },
        { q: "Ako sa počíta variabilná sadzba hypotéky?",
          a: ["Určuje ju vláda podľa inflácie", "Banka ju mení podľa vlastnej nálady", "Referenčná sadzba (EURIBOR) + pevná prirážka banky — hýbe sa s trhom, pokojne každý mesiac"],
          c: 2,
          why: "Prirážka banky je daná zmluvou, EURIBOR pláva s trhom. Keď v rokoch 2022 – 23 vyskočil z −0,5 % na 4 %, variabilné splátky v južnej Európe rástli z mesiaca na mesiac." },
        { q: "Prečo po roku 2022 v USA prudko ubudlo domov na predaj?",
          a: ["Majitelia s hypotékou za ~3 % by pri predaji prišli o starú sadzbu — nová by stála ~7 % (lock-in efekt)", "Vláda predaje domov obmedzila", "Domy zlacneli tak, že sa predaj nikomu neoplatil"],
          c: 0,
          why: "Predaj domu znamená koniec starej lacnej hypotéky na celú dobu. Milióny Američanov preto ostali bývať, ponuka vyschla a trh zamrzol — ceny napriek drahým hypotékam neklesli." }
      ],
      faq: [
        { q: "Prečo mi banka za dlhšiu fixáciu pýta vyšší úrok?",
          a: "Preberá tvoje riziko: ak sadzby vzrastú, ona ďalšie roky zarába menej, než by mohla — a túto poistku si nechá zaplatiť vopred. Neplatí to však vždy: keď trh čaká pokles sadzieb, dlhé fixácie vedia byť aj lacnejšie než krátke. Cenník fixácií je vlastne názor trhu na budúcnosť sadzieb." },
        { q: "Dá sa na Slovensku zobrať fix na celých 30 rokov ako v USA?",
          a: "Prakticky nie — banky bežne ponúkajú fixácie do 10, výnimočne 15 rokov, a za dlhé si pýtajú citeľnú prirážku. Chýba nám americká mašinéria, ktorá úrokové riziko presunie z banky na investorov (pozri Do hĺbky). Najbližšie k americkému modelu má v Európe Francúzsko a Dánsko." },
        { q: "Sadzby práve klesajú — mám zobrať krátku fixáciu a počkať si na lacnejšie?",
          a: "Pozor na chyták: očakávaný pokles už je v cenách. Ak trh verí v klesanie sadzieb, banky nastavia krátke fixácie relatívne drahšie a dlhé lacnejšie — zľavu za čakanie ti nikto nedaruje. Krátky fix sa oplatí, len ak sadzby klesnú viac, než trh čaká. To je stávka, nie istota." },
        { q: "Čo mám robiť pol roka pred koncom fixácie?",
          a: "Zisti si ponuky konkurencie — stačia online kalkulačky a jedna návšteva — a s nimi choď vyjednávať do svojej banky. Banky o refixovaných klientov nechcú prísť a písomná ponuka konkurencie je najsilnejší argument. Prenos hypotéky pri konci fixácie je bez sankcie." }
      ],
      cards: [
        { f: "Refixácia", b: "Po konci fixácie banka nastaví sadzbu podľa aktuálneho trhu. V rokoch 2023 – 24 to znamenalo skok z ~1 % na 4 %+ a splátku vyššiu o ~200 – 250 € pri 150 000 €." },
        { f: "Variabilná sadzba", b: "EURIBOR + pevná prirážka banky, mení sa priebežne s trhom. Bežná v južnej Európe a pri firemných úveroch." },
        { f: "Lock-in efekt (USA po 2022)", b: "Majitelia domov s fixom ~3 % odmietajú predávať, lebo nová hypotéka by stála ~7 %. Ponuka domov vyschla a trh zamrzol." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m05-t04",
      title: "Bonita: komu banka požičia",
      minutes: 7,
      sum: "Bonita je tvoja schopnosť splácať: príjmy, výdavky, záväzky a história v úverových registroch SRBI a NRKI. NBS chráni celý trh limitmi LTV (úver max ~80 % hodnoty nehnuteľnosti), DTI (dlh max ~8-násobok čistého ročného príjmu) a DSTI (splátky max ~60 % príjmu po odpočítaní životného minima). USA riešia to isté cez FICO skóre 300 – 850 — bez úverovej histórie skóre nemáš.",
      blocks: [
        { t: "p", x: "Bankový úver nie je nárok — je to obchod, v ktorom banka kupuje tvoj sľub, že budeš 25 rokov splácať. A pred kúpou si ťa dôkladne preklepne. Súhrn toho, čo o tebe zistí, sa volá [[bonita|Bonita]]: tvoja schopnosť (a ochota) splácať." },
        { t: "h", x: "Čo banka vidí a čo ju zaujíma" },
        { t: "list", items: [
          "**Príjmy** — výška, ale hlavne stabilita: zmluva na dobu neurčitú po skúšobnej dobe je zlato, dohody a čerstvá živnosť dostávajú zrážky.",
          "**Výdavky a záväzky** — existujúce úvery, leasingy a pozor: aj **limity** kreditiek a prečerpaní. Nevyčerpaná kreditka s limitom 3 000 € sa ráta ako potenciálny dlh — vyčerpať ju môžeš hoci zajtra.",
          "**História splácania** — banky si ťa overia v registroch ([[úverový register|Úverový register]]): na Slovensku v bankovom SRBI a nebankovom NRKI, kde vidia úvery, kreditky, žiadosti aj každé omeškanie — a to tam ostáva roky po splatení."
        ]},
        { t: "h", x: "Tri poistky NBS: LTV, DTI, DSTI" },
        { t: "p", x: "Aby sa v dobrých časoch nerozdávali úvery, ktoré v zlých časoch pochovajú dlžníkov aj banky, nastavila [[NBS]] pre celý trh limity (čísla ber zaokrúhlene):" },
        { t: "list", items: [
          "[[LTV]] (loan-to-value): úver maximálne ~**80 %** hodnoty nehnuteľnosti, len menšia časť úverov smie ísť do 90 %. Preklad: na byt za 200 000 € potrebuješ vlastných zhruba 20 – 40 tisíc €.",
          "[[DTI]] (debt-to-income): všetky tvoje dlhy spolu maximálne ~**8-násobok** čistého ročného príjmu (pre žiadateľov nad 40 rokov postupne menej).",
          "[[DSTI]] (debt service-to-income): mesačné splátky maximálne ~**60 %** z príjmu po odpočítaní životného minima — a banka navyše testuje, či by si zvládol splátku pri sadzbe o 2 percentuálne body vyššej."
        ]},
        { t: "p", x: "Prečo tie limity existujú? Nie sú to schválnosti — sú to airbagy. Chránia teba (aby ťa nadšenie z vysnívaného bytu nezadlžilo za hranicu prežitia) aj celý systém (aby banky v eufórii nerozdali úvery, ktoré pri prvej recesii hromadne zlyhajú). Je to priame poučenie z roku 2008, keď sa v USA rozdávali hypotéky bez dokladovania príjmov ([[subprime hypotéky|Subprime hypotéka]], prezývané aj NINJA: „no income, no job, no assets“) — a keď prasklo, položilo to svetový finančný systém. Celý príbeh v module Veľký obraz." },
        { t: "ex", title: "💡 Reálny príklad: koľko požičia banka pri čistom príjme 1 400 €", x: "**DTI:** 1 400 € × 12 mesiacov × 8 = maximálne ~**134 000 €** celkového dlhu. **DSTI:** po odpočítaní životného minima (zhruba 270 – 285 €) smú všetky splátky zhltnúť najviac ~60 % zvyšku, teda okolo **675 € mesačne** — a ešte prejsť stres-testom pri sadzbe o 2 body vyššej. Výsledok: pri sadzbách okolo 4 % sa reálne bavíme o hypotéke rádovo **100 – 130 tisíc €**.\n\nA k tomu LTV: na byt za 150 000 € potrebuješ zhruba 15 – 30 tisíc € vlastných zdrojov. Preto sa na bývanie šetrí skôr, než sa oň žiada — banka financuje väčšinu, nie všetko." },
        { t: "h", x: "USA: život na skóre" },
        { t: "p", x: "Amerika zredukovala bonitu na jedno číslo: **FICO skóre** od **300 do 850**. Počíta sa najmä z platobnej histórie (~35 %), využitia úverových limitov (~30 %), dĺžky histórie, nových žiadostí a mixu úverov. Nad ~740 si prvotriedny klient s najlepšími sadzbami, pod ~580 pre banky prakticky neexistuješ. Skóre rozhoduje aj o prenájme bytu či cene poistky — a má zvláštny paradox: **bez dlhov nemáš skóre**. Kto nikdy nemal kreditku, je „credit invisible“ (týka sa to desiatok miliónov Američanov) a prvý úver dostáva ťažšie než ten, kto sa roky zadlžuje a spláca. Američania si preto skóre cielene budujú kreditkou už od vysokej školy." },
        { t: "h", x: "Ako si bonitu zlepšiť" },
        { t: "list", items: [
          "Splácaj **všetko načas** — jediné vážne omeškanie ťa v registri sprevádza roky.",
          "Zruš nepoužívané kreditky a prečerpania — nevyčerpané limity ti ukrajujú z maximálneho úveru.",
          "Stabilizuj príjem pred žiadosťou — banka miluje nudu: rovnaký zamestnávateľ, pravidelný príjem, žiadne experimenty tesne pred hypotékou.",
          "Nežiadaj o úver v piatich bankách naraz — žiadosti v registri vidno a pôsobia ako zúfalstvo. Najprv si porovnaj ponuky, žiadaj až potom."
        ]},
        { t: "region",
          sk: "Limity LTV, DTI a DSTI platia rovnako pre všetky banky — konkurencia sa odohráva v detailoch (ako počítajú príjem živnostníka, aké výnimky využijú). Registre SRBI a NRKI pokrývajú banky aj splátkové a lízingové firmy.",
          eu: "Jednotné európske skóre neexistuje — každá krajina má vlastné registre (Nemecko povestnú SCHUFA) a vlastné limity. Úverová história sa medzi krajinami neprenáša: po presťahovaní ju buduješ odznova.",
          us: "Skóre počítajú tri súkromné agentúry (Equifax, Experian, TransUnion) a Američania si ho sledujú ako tep. Priemerné FICO je okolo 715; hypotéku s najlepšou sadzbou dostaneš zhruba od 760 vyššie."
        },
        { t: "note", x: "Registre nie sú čierna listina — sú pamäť, ktorá pracuje aj pre teba: roky bezchybného splácania sú najlepší argument pre nižšiu sadzbu. Svoj výpis si môžeš zo SRBI aj NRKI vyžiadať a chyby reklamovať — pred veľkou žiadosťou sa kontrola oplatí." },
        { t: "deep", title: "Limity ako poistka celého systému", x: "Do roku 2008 platilo: každá banka si stráži svoje úvery a viac netreba. Kríza ukázala omyl — jednotlivo „zdravé“ úvery vedia spolu vytvoriť chorý systém. Britský Northern Rock ponúkal pred krízou hypotéku „Together“ až do **125 % hodnoty nehnuteľnosti**, írske a španielske banky rozdávali 100 % hypotéky. Keď ceny domov spadli, státisíce rodín dlhovali viac, než vlastnili — a banky padali s nimi.\n\nPo kríze preto regulátori dostali nové poslanie: strážiť nielen jednotlivé banky, ale systém ako celok (hovorí sa tomu makroprudenciálna politika). NBS zavádzala limity postupne od roku 2014 a patrila v EÚ k priekopníkom.\n\nStres-test DSTI na sadzbu +2 body vyzeral roky ako zbytočná byrokracia. Potom prišli refixácie 2023 – 24 zo sadzieb okolo 1 % na 4 %+ — a ukázalo sa, že slovenské domácnosti boli na šok predpripravené: podiel zlyhaných hypoték napriek skoku splátok prakticky nevzrástol. Nudná regulácia, ktorá potichu zafungovala presne tak, ako mala." }
      ],
      quiz: [
        { q: "Máš kreditku s limitom 3 000 €, ktorú vôbec nepoužívaš. Ako to vidí banka pri žiadosti o hypotéku?",
          a: ["Ako plus — svedčí o finančnej rezerve", "Nijako — nevyčerpaný limit sa neráta", "Ako potenciálny dlh 3 000 €, ktorý ti znižuje maximálny úver"],
          c: 2,
          why: "Limit môžeš kedykoľvek vyčerpať, preto sa ráta medzi záväzky. Pred žiadosťou o hypotéku sa oplatí nepoužívané kreditky a prečerpania zrušiť." },
        { q: "Byt stojí 200 000 € a platí LTV limit 80 %. Čo to pre teba znamená?",
          a: ["Banka požičia najviac 160 000 € — zvyšných 40 000 € kryješ z vlastných zdrojov", "Splátka smie byť najviac 80 % tvojho príjmu", "Byt musí mať hodnotu aspoň 80 000 €"],
          c: 0,
          why: "LTV je pomer úveru k hodnote nehnuteľnosti. Limit chráni teba pred kúpou „na doraz“ a banku pred poklesom cien — aj keby byty zlacneli o pätinu, úver stále kryje ich hodnota." },
        { q: "Prečo môže byť pre mladého Američana problém, že nikdy nemal kreditku ani úver?",
          a: ["Nie je to problém — banky čistý štít ocenia", "Bez úverovej histórie nemá FICO skóre, banky nevedia oceniť jeho riziko a prvý úver dostane ťažko", "Automaticky dostane najvyššie skóre 850"],
          c: 1,
          why: "Skóre sa počíta z histórie splácania — kto žiadnu nemá, je „credit invisible“. Preto si Američania budujú skóre kreditkou už od vysokej školy." }
      ],
      faq: [
        { q: "Som živnostník. Mám pri hypotéke smolu?",
          a: "Nie, len viac papierovania. Banky ti príjem zvyčajne počítajú z daňového priznania — často ako percento z obratu alebo zo základu dane — a chcú vidieť aspoň jedno-dve uzavreté daňové obdobia. Háčik: paušálne výdavky, ktoré ti znižujú dane, znižujú aj „oficiálny“ príjem. Daňová optimalizácia má pri hypotéke svoju cenu." },
        { q: "Pomôže mi, keď o úver požiadam s partnerom?",
          a: "Väčšinou áno — príjmy sa spočítajú a limity DTI a DSTI sa rátajú zo spoločného príjmu. Pozor: spočítajú sa aj záväzky a obaja ručíte za celý dlh, nie za polovicu. A rozchod hypotéku nerozdelí — vyviazanie spoludlžníka je operácia, ktorú banka schváliť nemusí." },
        { q: "Vidí banka, na čo míňam — napríklad stávkovanie?",
          a: "Ak jej dokladuješ výpisy z účtu (alebo máš u nej účet), áno — a pozerá sa. Pravidelné platby stávkovým kanceláriám či exekučné zrážky vedia žiadosť potopiť rovnako ako slabý príjem. Pár mesiacov pred veľkou žiadosťou sa oplatí mať na výpisoch nudu." },
        { q: "Čo robiť, keď mi banka úver zamietne?",
          a: "Zisti dôvod — aspoň rámcovo ti ho povedia. Potom oprav, čo sa dá: vyžiadaj si výpis z registra a reklamuj chyby, znovu prepočítaj limity (nižšia suma, dlhšia splatnosť, spolužiadateľ) alebo počkaj na stabilnejšiu príjmovú históriu. Kritériá sa medzi bankami v detailoch líšia, skús aj inde — ale zamietnutie nikdy nerieš nebankovkou s RPMN 30 %." }
      ],
      cards: [
        { f: "Tri limity NBS", b: "LTV: úver max ~80 % hodnoty nehnuteľnosti. DTI: dlhy max ~8× čistý ročný príjem. DSTI: splátky max ~60 % príjmu po odpočítaní životného minima + test na sadzbu o 2 body vyššiu." },
        { f: "Čo tvorí bonitu?", b: "Príjmy (hlavne ich stabilita), výdavky a záväzky vrátane limitov kreditiek, história splácania v registroch SRBI a NRKI." },
        { f: "FICO skóre", b: "Americké úverové skóre 300 – 850; najviac váži platobná história (~35 %) a využitie limitov (~30 %). Bez úverovej histórie skóre nemáš — prvý úver je paradoxne najťažší." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m05-t05",
      title: "Keď banka padá: run, ochrana vkladov a prípad SVB",
      minutes: 7,
      sum: "Banka nikdy nemá všetky vklady poruke — sú požičané ďalej — preto ju hromadný výber položí, aj keď je zdravá: run je sebanaplňujúce proroctvo (Northern Rock 2007, SVB 2023 za 48 hodín). Obranou je ochrana vkladov (SK/EÚ 100 000 € na osobu a banku, USA 250 000 $), centrálna banka ako veriteľ poslednej inštancie a kapitálové vankúše. Vklady nad 100 000 € rozlož do viacerých bánk.",
      blocks: [
        { t: "p", x: "Z prvej témy vieš, že banka tvoje vklady nedrží v trezore — sú požičané v hypotékach a firemných úveroch na roky dopredu. Z toho plynie znepokojivý záver: **keby si všetci klienti ktorejkoľvek banky sveta prišli naraz po svoje peniaze, nedostali by ich.** Ani z tej najzdravšej. Bankovníctvo stojí na predpoklade, že všetci naraz neprídu. Skoro vždy to platí. A keď nie, volá sa to [[run na banku|Run na banku]]." },
        { t: "h", x: "Sebanaplňujúce proroctvo" },
        { t: "p", x: "Run má diabolskú logiku. Ak sa rozšíri fáma, že banka má problém, je racionálne bežať si po peniaze **prvý** — lebo posledný nedostane nič. Lenže presne tým sa fáma naplní: banka minie hotovosť, začne narýchlo a so stratou predávať aktíva a padne, aj keby bola úplne zdravá. Strach vyrobí presne tú katastrofu, ktorej sa bál. Preto sa run nedá „vyvrátiť faktami“ — dá sa len vopred znemožniť. O tom o chvíľu." },
        { t: "ex", title: "💡 Reálny príklad: Northern Rock 2007 — rady pred pobočkami", x: "Britská hypotekárna banka Northern Rock nefinancovala úvery z vkladov, ale krátkodobými pôžičkami z finančných trhov. Keď trhy v lete 2007 pre americkú hypotekárnu krízu zamrzli, ostala bez paliva a požiadala Bank of England o núdzovú pomoc. Správa mala ľudí upokojiť — dosiahla presný opak: 14. septembra 2007 sa pred pobočkami vytvorili rady, aké Británia nevidela zhruba **150 rokov**. Vkladatelia vybrali za pár dní okolo **2 miliárd libier**.\n\nRun zastavilo až vyhlásenie vlády, že garantuje všetky vklady. Banku vo februári 2008 znárodnili. Poučenie: banke nestačí byť solventná na papieri — umiera v momente, keď jej ľudia prestanú veriť." },
        { t: "ex", title: "💡 Reálny príklad: Silicon Valley Bank 2023 — run rýchlosťou Twitteru", x: "Banka kalifornských startupov SVB uložila záplavu covidových vkladov do dlhodobých [[štátnych dlhopisov|Štátny dlhopis]] s mizerným úrokom. Keď potom [[Fed]] v rokoch 2022 – 23 zdvihol sadzby najrýchlejšie za 40 rokov, ceny starých dlhopisov spadli (výnosy hore = ceny dole, mechanika z modulu Štát, dane a dlh) a v súvahe SVB vznikla mnohomiliardová diera.\n\n8. marca 2023 banka priznala stratový predaj dlhopisov a zháňanie kapitálu. Medzi startupmi, prepojenými cez investorov a skupinové chaty, sa v priebehu hodín rozletelo: „vyberajte“. Žiadne rady pred pobočkami — klienti klikali v appkách. Za jediný deň, 9. marca, odtieklo **42 miliárd dolárov** a na ďalšie ráno čakali príkazy za ďalších zhruba 100 miliárd. Regulátor banku zavrel 10. marca — od prvej správy po krach ubehlo asi **48 hodín**. Najrýchlejší veľký run histórie a vtedy druhý najväčší pád banky v dejinách USA." },
        { t: "h", x: "Tri poistky systému" },
        { t: "list", items: [
          "[[Ochrana vkladov]] — na Slovensku a v celej EÚ zo zákona **100 000 € na osobu a banku** (u nás cez Fond ochrany vkladov, výplata do 7 pracovných dní), v USA **250 000 $** cez agentúru FDIC. Pointa nie je len odškodniť — je to prevencia: kto vie, že o peniaze nepríde, nikam nebeží. Väčšina runov sa tak vôbec nezačne.",
          "**Veriteľ poslednej inštancie** — [[centrálna banka|Centrálna banka]] požičia solventnej banke v núdzi hotovosť proti zábezpeke, keď jej už nikto iný nepožičia. Pravidlo sformuloval Walter Bagehot už v roku 1873: požičiavaj štedro, zdravým, proti dobrej zábezpeke a za vyšší úrok.",
          "**Kapitál a dohľad** — hrubší vankúš vlastných zdrojov ([[kapitálová primeranosť|Kapitálová primeranosť]]) a stres testy majú zabezpečiť, aby sa banka do problémov vôbec nedostala."
        ]},
        { t: "h", x: "Too big to fail: záchrana s pachuťou" },
        { t: "p", x: "Rok 2008 ukázal, že pád veľkej banky strháva reťazovo ďalšie — po krachu Lehman Brothers zamrzol celý svetový finančný systém. Štáty preto najväčšie banky v kríze radšej zachránia. Znie to pragmaticky, má to však temnú stranu: **morálny hazard**. Banka, ktorá vie, že je „too big to fail“ — priveľká na to, aby ju nechali padnúť — má motiváciu riskovať viac: zisky si nechá, prípadné straty zaplatia daňovníci. Odpoveď po roku 2008: systémovo dôležité banky musia držať viac kapitálu, prechádzajú prísnejším dohľadom a EÚ zaviedla pravidlá „bail-in“ — straty najprv nesú akcionári a veritelia banky, nie štát. Či by to v ozajstnej panike obstálo, sa, dúfajme, nedozvieme." },
        { t: "warn", x: "Praktický záver celej témy: **nad 100 000 € v jednej banke nedrž.** Garancia platí na osobu a banku — pár si na spoločnom účte kryje 200 000 € a väčšie sumy rozložíš do viacerých bánk. Peniaze z predaja bývania chráni na Slovensku dočasne aj vyšší limit (12 mesiacov), no netreba pokúšať šťastie: rozloženie je poistka zadarmo." },
        { t: "region",
          sk: "Vklady chráni Fond ochrany vkladov (od roku 1996); naposledy vyplácal po páde Devín banky (2001). A pozor na históriu: nebankovky ako BMG Invest a Horizont (krach 2002) neboli banky — ich klienti nemali nárok na nič.",
          eu: "Limit 100 000 € platí jednotne od roku 2010 (pred krízou stačilo aj 20 000 €). Od 2014 najväčšie banky dozoruje priamo ECB a na riadené krachy existuje spoločný rezolučný mechanizmus — poučenie z chaosu rokov 2008 – 2012.",
          us: "FDIC vznikla už v roku 1933 po vlne runov Veľkej hospodárskej krízy — a odvtedy nikto na poistenom vklade neprišiel ani o dolár. Pri SVB vláda výnimočne zagarantovala aj vklady nad limit — ďalší kamienok do mozaiky morálneho hazardu."
        },
        { t: "deep", title: "Diamond a Dybvig: prečo je run racionálny", x: "Prečo padajú aj zdravé banky? Ekonómovia Douglas Diamond a Philip Dybvig to v roku 1983 ukázali elegantným modelom. Banka robí užitočnú vec — z krátkych vkladov financuje dlhé projekty — no tým vytvára hru s **dvoma rovnováhami**. Ak nikto nepanikári, systém funguje a všetci sú na tom lepšie. Ak dosť ľudí spanikári, je racionálne pridať sa — a kolaps je nevyhnutný. Obe správania sú logické; o tom, ktoré nastane, rozhodne pokojne aj obyčajná fáma.\n\nRiešenie? Zmeniť pravidlá hry: dôveryhodné poistenie vkladov zlú rovnováhu jednoducho vymaže — kto nemá čo stratiť, nebeží. Preto je ochrana vkladov jedna z najlacnejších regulácií vôbec: najlepšie funguje vtedy, keď sa nikdy nemusí použiť.\n\nDiamond a Dybvig dostali za tento výskum Nobelovu cenu na jeseň 2022 — spolu s Benom Bernankem. O päť mesiacov neskôr im SVB nechtiac usporiadala najrýchlejšiu demonštráciu ich modelu v histórii." }
      ],
      quiz: [
        { q: "Prečo môže run položiť aj úplne zdravú banku?",
          a: ["Vklady sú požičané v dlhoročných úveroch — hotovosť pre všetkých naraz banka nemá a ani mať nemôže", "Zdravé banky v skutočnosti neexistujú", "Centrálna banka pri runoch zakazuje výbery"],
          c: 0,
          why: "Podstatou bankovníctva je splatnostná transformácia: krátke vklady financujú dlhé úvery. Pri hromadnom výbere niet z čoho vyplácať — a strach sa naplní sám, nezávisle od zdravia banky." },
        { q: "Čím sa run na SVB (2023) líšil od runu na Northern Rock (2007)?",
          a: ["Ničím podstatným", "Rýchlosťou: namiesto radov pred pobočkami výbery cez appky a panika cez sociálne siete — 42 miliárd dolárov za deň, koniec za 48 hodín", "SVB napokon vkladatelia zachránili"],
          c: 1,
          why: "Digitálne bankovníctvo run dramaticky zrýchlilo: Northern Rock umieral týždne, SVB dva dni. Regulátori odvtedy rátajú s tým, že na reakciu majú hodiny, nie dni." },
        { q: "Máš 250 000 € úspor. Najbezpečnejšie ich uložíš...",
          a: ["Do jednej veľkej banky — tú štát vždy zachráni", "Doma v hotovosti", "Rozdelené do troch bánk tak, aby si v žiadnej nemal viac než 100 000 €"],
          c: 2,
          why: "Zákonná garancia platí do 100 000 € na osobu a banku. Spoliehať sa na záchranu veľkej banky je stávka na politiku — rozloženie je istota zadarmo." }
      ],
      faq: [
        { q: "Padla niekedy banka aj na Slovensku?",
          a: "Áno — prelom tisícročí bol turbulentný: Slovenská kreditná banka, Dopravná banka a najznámejšia Devín banka (2001), ktorej vkladateľov vyplácal Fond ochrany vkladov. Odvtedy je sektor stabilný a nadpriemerne kapitalizovaný — no ochrana vkladov existuje presne pre časy, keď to prestane platiť." },
        { q: "Má Fond ochrany vkladov vôbec dosť peňazí, keby padla veľká banka?",
          a: "Fond drží len percentá krytých vkladov — na pád menšej či strednej banky stačí, pri veľkej by si požičiaval a v krajnosti nastupuje štát a eurozónové mechanizmy. Znie to chatrne, ale pointa garancie je psychologická: kým jej ľudia veria, run nezačne a peniaze netreba. Garancia, ktorej sa verí, sa takmer nikdy nepoužije." },
        { q: "Platí ochrana vkladov aj pre fintechy ako Revolut?",
          a: "Rozhoduje licencia, nie appka. Revolut u nás funguje ako pobočka litovskej banky, takže vklady kryje litovská schéma do 100 000 € — obdoba našej. Pozor však na služby, kde tvoj zostatok nie je vkladom (elektronické peňaženky, investičné účty) — tam ochrana vkladov neplatí. Otázka za všetky peniaze znie: „Je môj zostatok krytý ochranou vkladov?“" },
        { q: "Čo bude s mojou hypotékou, keď moja banka skrachuje?",
          a: "Nezanikne — to je častý omyl. Úvery skrachovanej banky sú aktíva, ktoré prevezme iná banka alebo správca, a ty splácaš ďalej za pôvodných podmienok. Krach banky ťa od dlhu oslobodí asi tak, ako požiar pošty od nezaplatených faktúr." }
      ],
      cards: [
        { f: "Prečo run zloží aj zdravú banku?", b: "Vklady sú požičané ďalej — hotovosť pre všetkých naraz neexistuje. Strach je sebanaplňujúce proroctvo: beží prvý, kto sa bojí byť posledný." },
        { f: "Ochrana vkladov", b: "SK/EÚ: 100 000 € na osobu a banku (Fond ochrany vkladov). USA: 250 000 $ (FDIC). Väčšie sumy rozlož do viacerých bánk." },
        { f: "Pád SVB (marec 2023)", b: "Dlhé dlhopisy po raste sadzieb stratili hodnotu; run bežal cez appky a Twitter — 42 miliárd $ za jediný deň, koniec za 48 hodín." }
      ]
    }

  ]
});
