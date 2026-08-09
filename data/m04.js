// WallStreet — Modul 4: Ekonomický cyklus
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m04",
  order: 4,
  icon: "🔄",
  title: "Ekonomický cyklus",
  desc: "Prečo ekonomika striedavo rastie a padá — a ako spoznáš, v ktorej fáze práve sme.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m04-t01",
      title: "Štyri fázy cyklu",
      minutes: 7,
      sum: "Ekonomika nerastie po priamke — strieda expanziu, vrchol, recesiu a oživenie. Technická recesia znamená dva klesajúce kvartály HDP po sebe, no je to len hrubá pomôcka: oficiálne datovanie sa robí spätne. Expanzie trvajú roky až dekádu, recesie priemerne pod rok — a bod zlomu nevie spoľahlivo predpovedať nikto.",
      blocks: [
        { t: "p", x: "Ekonomika nikdy nerastie po priamke. Rastie, prehreje sa, spadne do [[recesie|Recesia]], pozviecha sa — a celé odznova. Tomuto večnému striedaniu hovoríme [[hospodársky cyklus|Hospodársky cyklus]] a je starý ako trhová ekonomika sama. Nie je to porucha systému, je to jeho tep. Dobrá správa: fázy majú prekvapivo podobný scenár, takže sa dajú spoznať. Zlá správa: nikto na svete nevie spoľahlivo povedať, kedy jedna prejde do druhej." },
        { t: "h", x: "Štyri fázy, stále dokola" },
        { t: "list", items: [
          "**Expanzia** — ekonomika rastie, firmy naberajú, [[miera nezamestnanosti|Miera nezamestnanosti]] klesá, mzdy rastú a nálada sa zlepšuje. Najdlhšia fáza: typicky roky, pokojne aj dekáda.",
          "**Vrchol (prehrievanie)** — voľní ľudia na trhu práce dochádzajú, mzdy a ceny rastú prirýchlo ([[inflácia|Inflácia]] zrýchľuje), dlhy sa hromadia a investuje sa aj do nezmyslov. Optimizmus vrcholí presne vtedy, keď je najmenej namieste.",
          "**Recesia** — pokles. Firmy škrtajú investície a prepúšťajú, ľudia zo strachu menej míňajú, čím firmám ďalej padajú tržby. Zdražovanie sa upokojuje. Priemerná povojnová recesia v USA trvala okolo 10 mesiacov.",
          "**Dno a oživenie** — nálada je najčernejšia, ale práve tu býva obrat: sadzby sú už nízko, sklady vypredané a stačí iskra, aby sa kolobeh rozbehol nahor. Začína nová expanzia."
        ]},
        { t: "p", x: "Kedy je pokles oficiálne recesia? Najčastejšie počuješ pravidlo: [[technická recesia|Technická recesia]] = **dva po sebe idúce kvartály klesajúceho [[HDP]]**. Ber to ako rýchlu pomôcku, nie ako rozsudok. V USA recesie oficiálne vyhlasuje výbor ekonómov **NBER** — hodnotí hĺbku, šírku a trvanie poklesu naprieč zamestnanosťou, príjmami aj výrobou, a robí to spätne: koniec covidovej recesie oznámil až v júli 2021, pätnásť mesiacov po tom, čo skončila. A naopak — keď americký HDP v prvom polroku 2022 mierne klesol dva kvartály po sebe, recesiu nevyhlásil, lebo trh práce ďalej silnel." },
        { t: "ex", title: "💡 Reálny príklad: rekordy amerického cyklu", x: "Najdlhšia expanzia americkej histórie bežala od júna 2009 do februára 2020: **128 mesiacov** nepretržitého rastu. Ukončila ju až pandémia — a hneď po nej prišla najkratšia recesia histórie, **február – apríl 2020**, dva mesiace.\n\nDlhodobý priemer USA od druhej svetovej vojny: expanzie zhruba **päť rokov**, recesie okolo **10 mesiacov**. Inak povedané, ekonomika je vyše 85 % času v raste. Pesimizmus znie múdro, ale štatistiku má proti sebe." },
        { t: "p", x: "Ako fázy spoznáš vo vlastnom živote? V expanzii ti píšu personalisti a šéf radšej pridá, aby si neodišiel. Na vrchole sa všade stavia, všetko zdražuje a každý druhý známy „ide do niečoho podnikať“. V recesii ponuky práce vyschnú, firmy zmrazia nábor aj bonusy a slovo „istota“ zrazu váži viac než slovo „kariéra“. Na dne je nálada na bode mrazu — a práve vtedy býva obrat štatisticky najbližšie." },
        { t: "warn", x: "Bod zlomu nevie spoľahlivo predpovedať nikto — ani armády ekonómov v centrálnych bankách. Známa štúdia MMF preverila vyše 150 recesií vo svete v rokoch 1992 – 2014: konsenzus ekonómov rok vopred netrafil takmer ani jednu. Keď ti niekto predáva presný dátum budúcej recesie, predáva ti istotu, ktorá neexistuje." },
        { t: "region",
          sk: "Slovensko je malá otvorená ekonomika závislá od exportu áut — náš cyklus preto vo veľkom kopíruje Nemecko a eurozónu. Keď kýchne nemecký priemysel, my máme chrípku: v roku 2009 náš HDP spadol o 5,5 %, hoci kríza nevznikla u nás.",
          eu: "Eurozóna si po roku 2008 prešla dvojitým dnom: po finančnej kríze prišla počas dlhovej krízy 2011 – 2013 druhá recesia. Recesie eurozóny datuje výbor CEPR — obdoba amerického NBER.",
          us: "USA majú najdlhšiu štatistiku cyklov: NBER ich datuje od roku 1854 a odvtedy narátal vyše 30 recesií. V posledných dekádach sú však expanzie čoraz dlhšie — od roku 1982 prišli recesie len štyri."
        },
        { t: "deep", title: "Prečo ekonomika vôbec cykluje", x: "Ekonómovia sa o príčinách sporia dodnes. **Keynesovci** zdôrazňujú psychológiu — „animal spirits“: vlny optimizmu a pesimizmu menia ochotu investovať a samy sa posilňujú. **Monetaristi** ukazujú na centrálne banky: cykly vraj z veľkej časti vyrábajú ony, keď držia sadzby pridlho nízko a potom prudko brzdia. **Teória reálneho cyklu** tvrdí, že ekonomiku rozkývu vonkajšie šoky — technológie, ropa, pandémia — a cyklus je len ich trávenie.\n\nPravda je zrejme kombinácia všetkých troch. Pre teba je podstatné jedno: cyklus nie je chyba, ktorú niekto raz opraví. Je zabudovaný v ľudskom správaní — preto sa opakuje po stáročia, nech vládne ktokoľvek." }
      ],
      quiz: [
        { q: "HDP krajiny klesol dva kvartály po sebe. Čo o tom vieš povedať?",
          a: ["Krajina je oficiálne v recesii a je to definitívne", "Spĺňa definíciu technickej recesie — hrubej pomôcky, ktorá sa nemusí kryť s oficiálnym datovaním", "Znamená to, že prichádza dekáda krízy"],
          c: 1,
          why: "Dva klesajúce kvartály sú len rýchle pravidlo. Napríklad v USA rozhoduje výbor NBER podľa hĺbky a šírky poklesu — v roku 2022 preto recesiu napriek dvom klesajúcim kvartálom nevyhlásil." },
        { q: "Ktorá fáza cyklu historicky trvá najdlhšie?",
          a: ["Recesia", "Vrchol", "Expanzia"],
          c: 2,
          why: "Expanzie bežia roky až dekádu (americký rekord: 128 mesiacov), recesie v priemere pod rok. Ekonomika je väčšinu času v raste." },
        { q: "Prečo sa recesia oficiálne vyhlasuje až dlho po jej začiatku?",
          a: ["Dáta prichádzajú s oneskorením a revidujú sa — poctivé datovanie sa dá urobiť len spätne", "Vlády recesie zo zákona taja", "Ekonómovia sa nevedia dohodnúť, čo je HDP"],
          c: 0,
          why: "Štatistiky vychádzajú s odstupom týždňov až mesiacov a pri revíziách sa menia. NBER preto vyhlasuje začiatky a konce recesií pokojne s ročným odstupom." }
      ],
      faq: [
        { q: "Dá sa recesiám úplne vyhnúť? Prečo ich centrálne banky jednoducho nezastavia?",
          a: "Zmierniť áno, zrušiť nie. Cyklus vyrastá z ľudského správania — optimizmu, dlhov, zásob — a menová politika pôsobí s oneskorením mesiacov až rokov. Centrálna banka často pridá plyn či brzdu v dobrej viere, no efekt príde, keď je situácia už iná. A niekedy recesiu vyvolá zámerne, aby zrazila infláciu — ako Volcker v 80. rokoch (téma Recesie, ktoré písali históriu)." },
        { q: "Je recesia to isté ako kríza?",
          a: "Nie. Recesia je bežný pokles ekonomiky — väčšina trvá pod rok a mnohé si ľudia sotva pamätajú. Kríza je slovo pre extrémne epizódy, keď sa pridá kolaps bánk či trhov (2008). Každá kríza obsahuje recesiu, ale väčšina recesií krízou nie je." },
        { q: "V ktorej fáze sme práve teraz?",
          a: "Otázka za milión — v reálnom čase sa to nikdy nevie s istotou, lebo dáta meškajú a bod zlomu vidno až spätne. Vieš si však urobiť slušný odhad z indikátorov: PMI, nezamestnanosť, výnosová krivka. Presne o tom sú ďalšie témy tohto modulu." },
        { q: "Dopadne recesia na každého rovnako?",
          a: "Nie. Najviac bijú cyklické odvetvia — stavebníctvo, autá, reštaurácie, reklama — a ľudí s neistým príjmom či čerstvých absolventov. Potraviny, zdravotníctvo alebo energie bežia ďalej. Aj preto má zmysel držať železnú rezervu skôr, než ju budeš potrebovať." }
      ],
      cards: [
        { f: "Štyri fázy cyklu?", b: "Expanzia → vrchol (prehrievanie) → recesia → dno a oživenie. Expanzie trvajú roky až dekádu, recesie priemerne pod rok." },
        { f: "Technická recesia", b: "Dva po sebe klesajúce kvartály HDP. Rýchla pomôcka — oficiálne datovanie (v USA výbor NBER) sa robí spätne podľa hĺbky a šírky poklesu." },
        { f: "Kto vie predpovedať bod zlomu cyklu?", b: "Spoľahlivo nikto. Z vyše 150 recesií v rokoch 1992 – 2014 ekonómovia rok vopred netrafili takmer žiadnu." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m04-t02",
      title: "Úverový cyklus: skrytý motor",
      minutes: 7,
      sum: "Úver ti dovolí minúť viac, než dnes zarábaš — a keďže tvoja útrata je príjmom niekoho iného, požičiavanie boom samo posilňuje. Splácanie dlhov potom rovnako samo posilňuje útlm. Krátkodobý úverový cyklus (~5 – 10 rokov) dirigujú sadzby centrálnych bánk, nad ním sa generácie vlečie dlhodobý dlhový cyklus.",
      blocks: [
        { t: "p", x: "Prečo sa ekonomika vlastne hojdá? Najzrozumiteľnejšiu odpoveď spopularizoval investor **Ray Dalio**: za väčšinou výkyvov stojí úver. V každej transakcii platí, že **tvoja útrata je príjmom niekoho iného**. Úver ti dovolí minúť viac, než dnes zarábaš — a tým zdvihne príjem niekomu ďalšiemu. Tak sa roztáča [[úverový cyklus|Úverový cyklus]], skrytý motor toho hospodárskeho." },
        { t: "h", x: "Boom, ktorý sa sám kŕmi" },
        { t: "list", items: [
          "Požičiaš si a **minieš viac, než zarábaš** — byt, auto, vybavenie firmy.",
          "Tvoja útrata **zvýši príjem iných** — predávajúceho, staviteľa, dodávateľa.",
          "S vyšším príjmom im banky **ochotne požičajú viac** — a oni viac minú.",
          "Ceny bytov a akcií rastú — drahší majetok je hodnotnejší [[kolaterál|Kolaterál]], takže sa oň dá oprieť ešte väčší úver."
        ]},
        { t: "p", x: "Chvíľu je to nádherné — presne preto boomy trvajú roky. Háčik: úver nie je príjem navyše, je to **požičaná budúca spotreba**. Každé euro, ktoré dnes minieš z úveru, budeš musieť zajtra zarobiť, neminúť a vrátiť aj s úrokom." },
        { t: "h", x: "Spätný chod: uťahovanie opaskov" },
        { t: "p", x: "Keď splátky prerastú únosnú mieru, domácnosti a firmy začnú viac splácať než si požičiavať — a stroj sa roztočí opačne. Menej míňaš → niekomu klesne príjem → horšie spláca a škrtá aj on → bankám pribúdajú zlyhané úvery, tak požičiavajú opatrnejšie → ceny aktív klesajú a kolaterál sa scvrkáva → úverov je ešte menej. Útlm sa posilňuje sám, úplne rovnako ako predtým boom. A spomeň si na modul Peniaze — základy: úvery nové peniaze tvoria a splátky ich rušia. V útlme sa preto scvrkáva aj samotné množstvo peňazí v obehu." },
        { t: "p", x: "Dalio v tom vidí dva cykly naraz. **Krátkodobý úverový cyklus** trvá zhruba **5 – 10 rokov** a diriguje ho [[centrálna banka|Centrálna banka]]: keď boom prehrieva ceny, zdvihne [[základnú úrokovú sadzbu|Základná úroková sadzba]] a požičiavanie pribrzdí; v útlme sadzby zníži a kolotoč znova roztočí (mechaniku sadzieb poznáš z modulu Centrálne banky). Popri ňom sa vlečie **dlhodobý dlhový cyklus**: dlhy cez krátke cykly pomaly narastajú, až príde bod, keď nižšie sadzby už nepomáhajú a dlhy sa musia bolestivo odbúrať. Naposledy sa to vo veľkom stalo v 30. rokoch a čiastočne po roku 2008." },
        { t: "h", x: "Dva zosilňovače: nálada a sklady" },
        { t: "list", items: [
          "**Sentiment** — optimizmus aj panika sú nákazlivé. V dobrých rokoch ľudia extrapolujú rast donekonečna („byty predsa nikdy neklesajú“), v zlých vidia koniec sveta. Obe emócie výkyv preženú.",
          "**Zásoby firiem** — obchodník čakajúci rast objedná viac do skladu a výroba dodávateľa vyskočí nad skutočný dopyt. Keď dopyt čo i len spomalí, obchodník objednávky zastaví a vypredáva sklad — dodávateľovi spadne výroba oveľa hlbšie, než klesol dopyt. Malé zaváhanie zákazníkov sa tak mení na veľký výkyv fabrík."
        ]},
        { t: "ex", title: "💡 Reálny príklad: americké domácnosti 2003 – 2013", x: "Dlh amerických domácností vyskočil zo zhruba **7 biliónov dolárov v roku 2003 na takmer 13 biliónov v roku 2008**. Hypotéky boli lacné, ceny domov rástli a dom fungoval ako bankomat — ľudia si oproti jeho rastúcej cene brali ďalšie úvery na spotrebu. Učebnicová vzostupná špirála.\n\nPo roku 2008 sa otočila. Domácnosti prvýkrát za generácie dlh niekoľko rokov v kuse znižovali — do roku 2013 o zhruba **poldruha bilióna dolárov**. Preto bolo oživenie také chudokrvné aj pri nulových sadzbách: keď šetria všetci naraz, nemá kto míňať. Ekonómovia tomu hovoria deleveraging, po našom veľké uťahovanie opaskov." },
        { t: "region",
          sk: "Slovenské domácnosti prešli za generáciu od takmer nulových dlhov k najzadlženejším v strednej Európe (v pomere k príjmom). Motorom boli [[hypotéky|Hypotéka]] so sadzbami okolo 1 % v rokoch 2016 – 2021 — [[NBS]] pred tempom zadlžovania opakovane varovala.",
          eu: "ECB nastavuje jedny sadzby pre 21 krajín, ktorých úverové cykly nebežia rovnako. Pred rokom 2008 boli sadzby pre prehriate Španielsko či Írsko prinízke — nafúkli tam realitné bubliny, ktoré potom pochovali ich banky.",
          us: "USA sú učebnicou úverového cyklu: spotreba na dlh je národný šport a celkový dlh domácností presiahol v roku 2024 **17 biliónov dolárov** — hypotéky, kreditky, autoúvery aj študentské pôžičky."
        },
        { t: "note", x: "Chceš odhadnúť, kde v úverovom cykle sme? Sleduj tempo rastu úverov (mesačne publikujú NBS a ECB) a podiel zlyhaných úverov. Dvojciferný rast požičiavania a banky pretekajúce sa v ponukách znamenajú bližšie k vrcholu než k dnu." },
        { t: "deep", title: "Minského moment", x: "Americký ekonóm **Hyman Minsky** doplnil k úverovému cyklu kľúčový postreh: **stabilita plodí nestabilitu**. Čím dlhšie je ekonomika pokojná, tým odvážnejšie sa všetci zadlžujú — a tým je systém krehkejší.\n\nMinsky opísal tri stupne financovania: **zaistené** (príjmy pokryjú úroky aj istinu), **špekulatívne** (príjmy stačia len na úroky, dlh sa roluje) a **Ponziho** (príjmy nestačia ani na úroky — dlžník sa spolieha, že aktívum predá drahšie). V dlhom boome sa systém nenápadne posúva k Ponziho stupňu… a potom stačí drobnosť. Okamih, keď sa dôvera zlomí a všetci chcú z dlhov a aktív naraz von, dostal jeho meno: **Minského moment**. Rok 2008 bol jeho učebnicovou ukážkou — Minsky sa ho nedožil (zomrel 1996), no jeho meno vtedy obletelo svet." }
      ],
      quiz: [
        { q: "Prečo sa úverový boom sám posilňuje?",
          a: ["Lebo centrálna banka v boome vždy tlačí peniaze", "Lebo útrata z úveru je príjmom niekoho iného — a s vyšším príjmom dostane vyšší úver aj on", "Lebo v boome klesajú ceny aktív"],
          c: 1,
          why: "Míňanie z úverov zvyšuje príjmy ďalších ľudí, tí si môžu požičať a minúť viac. Špirála sa točí, kým splátky zostávajú únosné." },
        { q: "Čo poháňa krátkodobý úverový cyklus (zhruba 5 – 10 rokov)?",
          a: ["Úrokové sadzby centrálnej banky — zlacňujú a zdražujú požičiavanie", "Voľby — každá nová vláda cyklus reštartuje", "Slnečná aktivita a úroda"],
          c: 0,
          why: "Nižšie sadzby požičiavanie rozprúdia, vyššie ho pribrzdia. Krátky cyklus sa preto točí okolo rozhodnutí centrálnych bánk." },
        { q: "Obchody čakajú silné Vianoce a predzásobia sa. Predaje mierne sklamú. Čo sa stane u výrobcov?",
          a: ["Nič — vyrábajú podľa dlhodobých plánov", "Objednávky mierne stúpnu, obchody doplnia sklady", "Objednávky spadnú oveľa viac, než klesol dopyt — obchody najprv vypredávajú sklady"],
          c: 2,
          why: "Zásoby fungujú ako zosilňovač: malý výkyv dopytu na konci reťazca vyvolá veľký výkyv výroby na jeho začiatku." }
      ],
      faq: [
        { q: "Je teda úver zlý? Nebolo by lepšie hospodáriť bez dlhov?",
          a: "Úver je nástroj — zosilňuje dobré aj zlé. Ekonomika bez úverov by rástla pomaly (firmy by investovali len z usporeného), ekonomika s prehnanými úvermi strieda bubliny a krachy. Rozdiel robí účel: dlh na aktívum, ktoré zarába — fabrika, vzdelanie, rozumná hypotéka — je iný príbeh než dlh na spotrebu. Viac v module Banky a úvery." },
        { q: "Prečo centrálna banka nezasiahne skôr, keď boom predsa vidí?",
          a: "Lebo v reálnom čase nikto s istotou nevie, či ide o zdravý rast, alebo bublinu — a brzdiť „pre istotu“ znamená brať ľuďom prácu. Centrálne banky preto historicky brzdia neskoro a potom prudko. Okrem sadzieb však majú aj jemnejšie nástroje: limity na hypotéky (DTI, DSTI, LTV), ktoré NBS na Slovensku aktívne používa." },
        { q: "Prečo si štát môže dlhy rolovať donekonečna a domácnosť nie?",
          a: "Štát má na rozdiel od teba neobmedzený horizont (nikdy „neodíde do dôchodku“), daňové príjmy a v pozadí centrálnu banku. Štátny dlh preto funguje podľa iných pravidiel — má však vlastné limity a riziká. Rozoberáme v module Štát, dane a dlh." },
        { q: "Kedy naposledy bežalo veľké oddlžovanie?",
          a: "Po roku 2008 v USA a časti Európy: domácnosti a banky roky znižovali dlhy, preto bolo oživenie napriek nulovým sadzbám také pomalé. Predtým v 30. rokoch. Sú to zriedkavé, ale formujúce epizódy — bežná recesia je oproti tomu len krátky výdych krátkeho cyklu." }
      ],
      cards: [
        { f: "Jadro úverového cyklu (Dalio)", b: "Tvoja útrata je príjem niekoho iného. Úver míňanie zosilňuje nahor (boom) aj nadol (útlm) — oba pohyby sa samy posilňujú." },
        { f: "Krátkodobý vs. dlhodobý dlhový cyklus", b: "Krátky: ~5 – 10 rokov, dirigujú ho sadzby centrálnej banky. Dlhý: generácie hromadenia dlhov, končí bolestivým oddlžovaním (30. roky, po 2008)." },
        { f: "Minského moment", b: "Bod, keď sa po dlhom pokojnom boome zlomí dôvera a všetci chcú z dlhov a aktív naraz von. Stabilita plodí nestabilitu." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m04-t03",
      title: "Indikátory: ako spoznať, kde sme",
      minutes: 7,
      sum: "Indikátory sa delia na predstihové (PMI, spotrebiteľská dôvera, nové objednávky, akciový trh), súbežné (HDP, tržby, produkcia) a oneskorené (nezamestnanosť, mzdy). Kombinácia ti povie, kde v cykle zhruba sme — žiadny jednotlivý ukazovateľ však nie je neomylný.",
      blocks: [
        { t: "p", x: "Oficiálne datovanie recesie prichádza s ročným meškaním — ako teda zistiť, kde v cykle sme, kým sa to ešte oplatí vedieť? Ekonómovia sledujú desiatky ukazovateľov a kľúčové je vedieť, že nie sú rovnocenné. Delia sa podľa toho, kam sa pozerajú: **dopredu ako čelné sklo, na prítomnosť ako tachometer, alebo dozadu ako spätné zrkadlo**." },
        { t: "h", x: "Predstihové: čelné sklo" },
        { t: "p", x: "Kráľom predstihových indikátorov je [[PMI]] (Purchasing Managers' Index) — jednoduchá mesačná anketa medzi nákupnými manažérmi firiem: rastú vám objednávky, výroba, zamestnanosť? Prečo práve oni? Lebo materiál nakupujú **skôr**, než sa čokoľvek vyrobí a predá — obrat vidia ako prví. Číta sa jedným pohľadom: **nad 50 bodov** sektor rastie, **pod 50** sa sťahuje, a čím ďalej od päťdesiatky, tým prudší pohyb." },
        { t: "list", items: [
          "**Spotrebiteľská dôvera** — ankety, či ľudia plánujú veľké nákupy a ako vidia budúcnosť. Vystrašený spotrebiteľ prestane míňať skôr, než príde o prácu.",
          "**Nové objednávky fabrík** — dnešná objednávka je výroba o pár mesiacov.",
          "**Akciový trh** — investori oceňujú budúce zisky, takže trh padá skôr než ekonomika. Ale pozor na klasiku ekonóma Paula Samuelsona: „akciový trh predpovedal deväť z posledných piatich recesií.“"
        ]},
        { t: "h", x: "Súbežné a oneskorené: tachometer a spätné zrkadlo" },
        { t: "p", x: "Súbežné indikátory opisujú prítomnosť: [[HDP]] (žiaľ, vychádza kvartálne a s odstupom), maloobchodné tržby, priemyselná produkcia. A potom sú oneskorené — najmä [[miera nezamestnanosti|Miera nezamestnanosti]] a mzdy. Tie iba potvrdzujú, čo sa už stalo." },
        { t: "p", x: "Prečo nezamestnanosť zaostáva? Lebo prepustiť a prijať človeka je drahé — nábor, zaučenie, odstupné, morálka tímu. Firma pri prvom poklese tržieb najprv zruší nadčasy, zmrazí nábor a dúfa v obrat; prepúšťa, až keď je zle naozaj. A pri oživení naopak: najprv pridá hodiny a naberá, až keď rastu verí. Nezamestnanosť preto vrcholí pokojne mesiace **po konci recesie** — kto podľa nej šoféruje, pozerá do spätného zrkadla." },
        { t: "ex", title: "💡 Reálny príklad: Sahmovej pravidlo", x: "Ekonómka Fedu **Claudia Sahm** našla v roku 2019 nenápadný, ale prekvapivo spoľahlivý vzorec: keď trojmesačný priemer miery nezamestnanosti v USA stúpne o **0,5 percentuálneho bodu** nad svoje minimum z posledných 12 mesiacov, recesia už prakticky vždy beží. Nie „príde“ — beží. Pravidlo by zachytilo každú americkú recesiu od 70. rokov, zvyčajne pár mesiacov po jej začiatku.\n\nVýhrada? V lete 2024 sa pravidlo spustilo (nezamestnanosť 4,3 %) — a recesia neprišla. Sama Sahmová upozornila, že nezamestnanosť vtedy rástla najmä prílevom nových ľudí na trh práce, nie prepúšťaním. Aj najlepšie pravidlá sú štatistika, nie prírodný zákon." },
        { t: "region",
          sk: "Slovenské dáta (HDP, tržby, mzdy, nezamestnanosť) publikuje ŠÚ SR, prognózy robia [[NBS]] a ministerstvo financií. Keďže žijeme z exportu, sleduj aj nemecký PMI a index Ifo — nemecká objednávka je slovenská výroba.",
          eu: "Dáta za celú EÚ zbiera Eurostat, rýchly obraz dávajú PMI eurozóny a nemecké indexy dôvery. ECB k tomu štyrikrát ročne zverejňuje vlastné projekcie.",
          us: "Zlatá baňa zadarmo: databáza FRED (Fed v St. Louis) s desiatkami tisíc časových radov. Trhmi najviac hýbe mesačný report z trhu práce — vychádza prvý piatok v mesiaci."
        },
        { t: "warn", x: "Jeden mesiac nie je trend. Ekonomické dáta šumia a revidujú sa — aj HDP býva prepísaný roky po zverejnení. Rozumné čítanie: trojmesačné priemery, smer namiesto úrovne a viac indikátorov naraz. A neobchoduj podľa čerstvej cifry z titulku — algoritmy na ňu zareagovali skôr, než si ho dočítal." },
        { t: "deep", title: "Nowcasting: predpovedanie prítomnosti", x: "HDP za kvartál sa dozvieš až niekoľko týždňov po jeho konci, preto ekonómovia skúšajú „nowcasting“ — odhad prítomnosti v reálnom čase. Atlantská pobočka Fedu prevádzkuje model **GDPNow**, ktorý priebežne prepočítava odhad rastu HDP z každej novej štatistiky. Mení sa každý týždeň a médiá ho citujú ako senzáciu, hoci je to len mechanický výpočet bez ľudského úsudku.\n\nA potom sú tu neoficiálne indikátory, ktoré ekonómovia milujú pre ich úprimnosť: predaj kartónových krabíc (takmer všetok tovar sa v nich vozí), nákladná železničná doprava, „index rúžov“ či predaj pánskej spodnej bielizne — ten vraj sledoval aj šéf Fedu Alan Greenspan (v zlých časoch muži odkladajú aj tento nákup). Ber ich s humorom: ich čaro je v tom, že merajú správanie, nie výkazy." }
      ],
      quiz: [
        { q: "PMI priemyslu klesol z 52 na 46 bodov. Čo to signalizuje?",
          a: ["Priemysel rastie, len pomalšie", "Priemysel sa sťahuje — hranica medzi rastom a poklesom je 50 bodov", "Nič, PMI meria infláciu"],
          c: 1,
          why: "Nad 50 = expanzia, pod 50 = kontrakcia. Pád z 52 na 46 znamená, že väčšine nákupných manažérov objednávky a výroba klesajú." },
        { q: "Prečo je miera nezamestnanosti oneskorený indikátor?",
          a: ["Štatistici ju merajú len raz ročne", "Nezamestnaní sa registrujú s oneskorením", "Firmy prepúšťajú, až keď je naozaj zle, a najímajú, až keď rastu veria — reagujú so zdržaním"],
          c: 2,
          why: "Nábor aj prepúšťanie sú drahé, firmy najprv menia nadčasy a nábor. Nezamestnanosť preto vrcholí až po konci recesie." },
        { q: "Ktorá trojica je zoradená správne: predstihový → súbežný → oneskorený?",
          a: ["PMI → maloobchodné tržby → miera nezamestnanosti", "HDP → PMI → mzdy", "Miera nezamestnanosti → HDP → akciový trh"],
          c: 0,
          why: "PMI sa pozerá dopredu, tržby ukazujú prítomnosť a nezamestnanosť potvrdzuje minulosť." }
      ],
      faq: [
        { q: "Musím toto všetko sledovať, aby som mohol investovať?",
          a: "Nie — dlhodobý investor s pravidelným investovaním prežije cyklus aj bez jediného PMI. Indikátory ti skôr pomôžu rozumieť správam, neprepadať panike a nerobiť unáhlené kroky. Nebezpečný je opak: sledovať ich priveľa a neustále podľa nich prehadzovať portfólio." },
        { q: "Prečo trhy niekedy stúpnu po zlej správe z ekonomiky?",
          a: "Lebo trh nehrá na dnešok, ale na budúcnosť — a na centrálne banky. Slabšie dáta zvyšujú šancu na skoršie znižovanie sadzieb, čo akciám pomáha. V žargóne „bad news is good news“. Platí to najmä vo fázach, keď trh čaká na obrat menovej politiky." },
        { q: "Aký je rozdiel medzi „tvrdými“ a „mäkkými“ dátami?",
          a: "Tvrdé dáta merajú, čo sa reálne stalo (tržby, produkcia, HDP). Mäkké merajú, čo si ľudia myslia (PMI, dôvera). Mäkké sú rýchlejšie, ale občas prestrelia — nálada vie byť horšia než realita. Keď sa dlhšie rozchádzajú, ekonómovia zvyknú viac veriť tvrdým." },
        { q: "Dá sa podľa Sahmovej pravidla investovať?",
          a: "Nie je na to stavané — spúšťa sa, až keď recesia už beží, a trhy sú vtedy zväčša dole. Sahmová ho navrhla ako automatický spúšťač štátnej pomoci domácnostiam, nie ako obchodný signál. Ber ho ako rýchly teplomer trhu práce." }
      ],
      cards: [
        { f: "Tri druhy indikátorov + príklady", b: "Predstihové: PMI, dôvera, objednávky, akcie. Súbežné: HDP, tržby, produkcia. Oneskorené: nezamestnanosť, mzdy." },
        { f: "Hranica 50 v PMI", b: "Anketa nákupných manažérov: nad 50 bodov sektor rastie, pod 50 sa sťahuje. Vidia obrat ako prví, lebo nakupujú pred výrobou." },
        { f: "Sahmovej pravidlo", b: "Ak 3-mesačný priemer nezamestnanosti v USA stúpne o 0,5 p. b. nad minimum posledných 12 mesiacov, recesia spravidla už beží. V roku 2024 však dalo falošný poplach." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m04-t04",
      title: "Výnosová krivka a inverzia",
      minutes: 7,
      sum: "Výnosová krivka ukazuje výnosy štátnych dlhopisov podľa splatnosti — normálne rastie, lebo dlhšie požičanie si pýta vyšší výnos. Inverzia (krátke výnosy nad dlhými) znamená, že trh čaká znižovanie sadzieb, teda ochladenie — historicky najslávnejší recesný signál, ktorý však v rokoch 2022 – 24 prvýkrát zlyhal.",
      blocks: [
        { t: "p", x: "Najslávnejší recesný signál sveta nevymyslel žiadny ekonóm — vyčítal sa z trhu s dlhopismi. Volá sa inverzia výnosovej krivky a pochopiť ho je jednoduchšie, než znie." },
        { t: "p", x: "[[Výnosová krivka]] je obyčajný graf: na vodorovnej osi splatnosť [[štátnych dlhopisov|Štátny dlhopis]] (od 3 mesiacov po 30 rokov), na zvislej ich [[výnos|Výnos dlhopisu]]. V praxi sa najčastejšie porovnávajú dva body: **2-ročný a 10-ročný**. Normálna krivka **rastie**: kto požičiava štátu na desať rokov, pýta si viac než ten, kto požičiava na dva. Logicky — na dlhšej ceste sa toho viac pokazí: inflácia, sadzby, politika. Za dlhšiu neistotu patrí prirážka." },
        { t: "h", x: "Inverzia: svet hore nohami" },
        { t: "p", x: "Občas sa krivka prevráti: krátke výnosy vyskočia **nad** dlhé. Tomuto stavu sa hovorí [[inverzia|Inverzia výnosovej krivky]] a vzniká takto: krátky koniec krivky kopíruje aktuálne sadzby centrálnej banky, dlhý koniec je stávka trhu na sadzby v budúcnosti. Keď je 2-ročný výnos nad 10-ročným, trh v podstate hovorí: „dnešné vysoké sadzby ekonomika dlho nevydrží — centrálna banka ich bude musieť zrážať.“ A sadzby sa výrazne zrážajú takmer výlučne vtedy, keď prichádza ochladenie alebo recesia. Inverzia je skrátka **kolektívna predpoveď dlhopisového trhu, že sa blíži zlé počasie**." },
        { t: "ex", title: "💡 Reálny príklad: skóre, aké nemá nikto iný", x: "Inverzia (2-ročný výnos nad 10-ročným) sa v USA objavila pred **prakticky každou recesiou od 70. rokov**: 1980, 1981 – 82, 1990 – 91, 2001 aj 2008. Krivka sa nakrátko obrátila dokonca v auguste 2019 — pred recesiou, ktorú napokon spustil vírus. Predstih býval od pol roka do dvoch rokov.\n\nŽiadny iný indikátor nemá takú bilanciu. Preto keď sa krivka v júli 2022 obrátila znova, titulky písali o recesii ako o hotovej veci." },
        { t: "ex", title: "💡 Reálny príklad: inverzia 2022 – 24 — rekord bez recesie", x: "Nasledovala najhlbšia inverzia od roku 1981 a zároveň **najdlhšia v histórii: vyše dvoch rokov** (júl 2022 – september 2024). Recesia však neprišla. Americká ekonomika ďalej rástla, nezamestnanosť zostala nízko a inflácia klesla z 9,1 % (jún 2022) na zhruba 3 % — [[Fed]] dosiahol vzácne [[mäkké pristátie|Mäkké pristátie]].\n\nNajspoľahlivejší indikátor histórie tak dal svoj prvý veľký falošný signál. Zapíš si to zlatým písmom: **žiadny indikátor nie je neomylný.**" },
        { t: "warn", x: "Ani keď inverzia „funguje“, nedá sa podľa nej časovať: predstih kolíše od pol roka po dva roky a akcie medzi inverziou a recesiou často ešte výrazne rastú. Kto pri inverzii v júli 2022 všetko predal, prišiel o roky 2023 a 2024, keď [[S&P 500]] pridal **+24 % a +23 %**. Inverzia je barometer, nie stopky — na presné časovanie nákupov a predajov je nepoužiteľná." },
        { t: "region",
          sk: "Slovensko si požičiava v eurách, takže naša krivka sa vezie s eurozónou. Výnosy našich dlhopisov sa porovnávajú s nemeckými — rozdiel (spread) je cena, ktorú platíme za vyššie riziko Slovenska.",
          eu: "Európskym benchmarkom je nemecký Bund. Aj nemecká krivka sa počas bleskového dvíhania sadzieb ECB v rokoch 2022 – 23 obrátila — a veľká recesia neprišla ani v eurozóne, hoci Nemecko si prešlo dvoma rokmi miernych poklesov.",
          us: "Klasikou sú spready 10 rokov mínus 2 roky a 10 rokov mínus 3 mesiace. Newyorský Fed z krivky dokonca počíta oficiálnu pravdepodobnosť recesie na 12 mesiacov dopredu."
        },
        { t: "deep", title: "Prečo inverzia recesie predpovedá — tri vysvetlenia", x: "**(1) Krivka ako súhrn očakávaní:** dlhé výnosy sú zhruba priemerom očakávaných krátkych sadzieb. Inverzia znamená, že trh čaká výrazné znižovanie — a to centrálne banky robia takmer len v útlme.\n\n**(2) Krivka ako príčina:** banky si požičiavajú nakrátko (vklady) a požičiavajú nadlho (úvery) — žijú z rozdielu, teda z [[úrokovej marže|Úroková marža]]. Obrátená krivka tento biznis dusí: nové úvery sa prestávajú oplácať, banky pritvrdia a úverový cyklus sa zlomí. Inverzia tak recesiu nielen predpovedá, ale kúsok jej aj vyrába.\n\n**(3) Sebanaplnenie:** keď signálu veria všetci, firmy po inverzii škrtajú investície „pre istotu“.\n\nA prečo to v rokoch 2022 – 24 nevyšlo? Domácnosti aj firmy mali vankúše covidových úspor a sadzby zafixované z čias núl — vyššie sadzby ich preto škrtili oveľa pomalšie než v minulosti. Signál fungoval ako vždy, ale pacient bol nezvyčajne odolný." }
      ],
      quiz: [
        { q: "Prečo je výnosová krivka normálne rastúca?",
          a: ["Lebo dlhšie požičanie nesie viac neistoty — investor si za ňu pýta vyšší výnos", "Lebo štáty splácajú dlhšie dlhopisy neskôr", "Lebo krátke dlhopisy nikto nechce kupovať"],
          c: 0,
          why: "Za 10 rokov sa môže pokaziť viac než za 2 — inflácia, sadzby, politika. Za väčšiu neistotu patrí prirážka, preto dlhšie splatnosti normálne nesú vyšší výnos." },
        { q: "Dvojročný výnos je 4,5 %, desaťročný 3,8 %. Čo tým trh hovorí?",
          a: ["Čaká o desať rokov vyššiu infláciu", "Čaká, že centrálna banka bude musieť sadzby výrazne znížiť — typicky pre ochladenie ekonomiky", "Že štát o desať rokov zbankrotuje"],
          c: 1,
          why: "Krátky koniec drží pri zemi aktuálna politika centrálnej banky, dlhý koniec je stávka na budúce sadzby. Keď je pod krátkym, trh čaká znižovanie — a to prichádza v útlme." },
        { q: "Krivka sa práve obrátila. Aký je rozumný záver pre investora?",
          a: ["Okamžite všetko predať — recesia príde na mesiac presne", "Žiadny — inverzia nemá výpovednú hodnotu", "Zvýšiť ostražitosť, ale nečasovať: predstih kolíše o roky a signál z rokov 2022 – 24 bol falošný"],
          c: 2,
          why: "Historicky výborný, no nepresný signál — a od epizódy 2022 – 24 už ani nie neomylný. Na presné časovanie nákupov a predajov sa nehodí." }
      ],
      faq: [
        { q: "Kto vlastne výnosovú krivku „kreslí“? Určuje ju štát?",
          a: "Nie, trh. Výnosy vznikajú každodenným obchodovaním dlhopisov: keď investori dlhopis kupujú, jeho cena rastie a výnos klesá — a naopak. Štát určí len kupón pri vydaní. Krivka je preto nepretržité hlasovanie tisícok investorov o budúcnosti sadzieb a ekonomiky." },
        { q: "Prečo sa porovnáva práve 2-ročný a 10-ročný výnos?",
          a: "Konvencia: dvojka dobre zrkadlí očakávané sadzby centrálnej banky v blízkych rokoch, desiatka dlhodobé očakávania rastu a inflácie. Fed má mimochodom radšej pár 3 mesiace vs. 10 rokov — historicky funguje ešte o čosi lepšie." },
        { q: "Obrátila sa krivka aj pred krízou 2008?",
          a: "Áno — prvýkrát už koncom roka 2005, recesia začala v decembri 2007, teda o dva roky. Presne v tom je zrada časovania: signál prišiel „správne“, ale kto podľa neho hneď konal, dva roky sledoval rastúce trhy — vrchol prišiel až v októbri 2007." },
        { q: "Čo znamená, keď sa krivka po inverzii vráti do normálu?",
          a: "Hovorí sa tomu dis-inverzia a historicky bývala paradoxne tou nebezpečnejšou fázou: krivka sa narovnáva, keď trh začne čakať rýchle znižovanie sadzieb — teda tesne pred recesiou alebo na jej začiatku. Samotné narovnanie preto nie je signál „vzduch čistý“." }
      ],
      cards: [
        { f: "Výnosová krivka", b: "Graf výnosov štátnych dlhopisov podľa splatnosti. Normálne rastie: dlhšie požičanie = viac neistoty = vyšší výnos." },
        { f: "Inverzia výnosovej krivky", b: "Krátke výnosy nad dlhými (2-ročný > 10-ročný). Trh čaká zrážanie sadzieb — historicky najslávnejší signál recesie." },
        { f: "Prečo sa podľa inverzie nedá časovať?", b: "Predstih kolíše od pol roka do 2 rokov, trhy medzitým rastú — a inverzia 2022 – 24 (najdlhšia v histórii) recesiu nepriniesla vôbec." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m04-t05",
      title: "Recesie, ktoré písali históriu",
      minutes: 8,
      sum: "Štyri formujúce epizódy: stagflácia 70. rokov, ktorú zlomil až Volcker, dot-com bublina s pádom Nasdaqu o 78 %, globálna finančná kríza 2008 a bleskový covidový prepad 2020. Každá recesia je iná, no vzorec sa rýmuje: prehnaný optimizmus a dlhy pred krízou, panika počas nej, zásah štátu a centrálnych bánk po nej.",
      blocks: [
        { t: "p", x: "„História sa neopakuje, ale rýmuje sa,“ znie bonmot pripisovaný Markovi Twainovi. Na recesiách platí dokonale: každá mala iný spúšťač, no rovnakú anatómiu. Poď si prejsť štyri, ktoré sformovali dnešný svet — aj dnešné centrálne banky." },
        { t: "h", x: "70. roky: stagflácia, ktorá zlomila učebnice" },
        { t: "p", x: "Po konci systému [[Bretton Woods]] (1971) stratil dolár zlatú kotvu — a potom udreli ropné šoky. V roku **1973** arabskí producenti uvalili embargo a cena ropy sa zoštvornásobila, v roku **1979** ju iránska revolúcia zdvihla znova na viac než dvojnásobok. Výsledok: [[stagflácia|Stagflácia]] — stagnujúca ekonomika a zároveň dvojciferná [[inflácia|Inflácia]], kombinácia, ktorú dobové učebnice považovali za nemožnú. Zlomil ju až šéf Fedu **Paul Volcker**: od roku 1979 vyhnal sadzby k **20 %**, čím vyvolal dve recesie a nezamestnanosť nad 10 % — no infláciu zrazil z takmer 15 % pod 4 %. Odvtedy centrálne banky veria, že ich najcennejším majetkom je dôveryhodnosť v boji s infláciou." },
        { t: "h", x: "2000 – 02: dot-com, keď sa za sny platili miliardy" },
        { t: "p", x: "Koniec 90. rokov: internet mení svet a investori chcú byť pri tom za každú cenu. Stačilo pridať do názvu „.com“ a firma bez zisku, pokojne aj bez tržieb, mala miliardovú hodnotu. Index Nasdaq vyletel z tisícky bodov (1995) na **5 048** (marec 2000) — a potom sa [[trhová bublina|Trhová bublina]] prepichla: do októbra 2002 stratil **78 %**. Reálnu ekonomiku zasiahla recesia 2001 len mierne, no burza sa spamätávala pätnásť rokov — Nasdaq prekonal vrchol z roku 2000 až v roku 2015." },
        { t: "ex", title: "💡 Reálny príklad: Pets.com, maskot bubliny", x: "E-shop s krmivom Pets.com vstúpil na burzu vo februári 2000, vyzbieral **82,5 milióna dolárov** a jeho maňuška mala reklamu v Super Bowle. Malý detail: na každej objednávke prerábal — zákazníkov si kupoval podpultovými cenami a drahou dopravou zadarmo. V novembri 2000, **268 dní po IPO**, firma zanikla.\n\nPríbeh sa rýmuje s každou bublinou: skvelá technológia (internet naozaj zmenil svet) ešte nerobí skvelú investíciu za akúkoľvek cenu. Aj Amazon vtedy spadol o vyše 90 % — prežil a ovládol trh. Rozdiel medzi víziou a cenou, ktorú za ňu platíš, je celý rozdiel." },
        { t: "h", x: "2008 a 2020: dve krízy, dve rýchlosti" },
        { t: "p", x: "**Globálna finančná kríza 2008 – 09** vyrástla z amerických hypoték pre nebonitných klientov ([[subprime hypotéky|Subprime hypotéka]]) zabalených do dlhopisov, ktorým málokto rozumel. Keď ceny domov klesli, 15. septembra 2008 padla banka **Lehman Brothers**, finančný systém zamrzol a svet sa prepadol do najhlbšej recesie od 30. rokov. Celú mechaniku krízy rozoberáme v module Veľký obraz." },
        { t: "p", x: "**COVID 2020** bol pravý opak: žiadne skryté dlhy, ale úmyselné vypnutie ekonomiky. Prepad bol najprudší v histórii meraní — americký HDP v druhom kvartáli 2020 padal tempom okolo 30 % v ročnom prepočte a nezamestnanosť vyskočila k 15 % — a zároveň to bola najkratšia recesia histórie: v USA oficiálne **február až apríl 2020, dva mesiace**. Zázrak? Nie, bezprecedentné stimuly: len americká vláda naliala do ekonomiky vyše **5 biliónov dolárov**, Fed a ECB zrazili sadzby a spustili obrie [[kvantitatívne uvoľňovanie|Kvantitatívne uvoľňovanie]]. Účet prišiel s oneskorením — prehriata ekonomika a inflácia rokov 2021 – 22, najvyššia za 40 rokov (USA 9,1 % v júni 2022, eurozóna 10,6 % v októbri 2022)." },
        { t: "h", x: "Spoločný vzorec" },
        { t: "list", items: [
          "**Pred krízou:** nadmerný optimizmus a páka — dlhy rastú, riziko sa ignoruje, skeptici pôsobia ako suchári, ktorí „to nechápu“.",
          "**Počas:** panika a boj o likviditu — predáva sa všetko vrátane kvalitných aktív, trh prestáva rozlišovať.",
          "**Po:** zásah štátu a centrálnych bánk — nižšie sadzby, záchranné balíky, nové regulácie… a nenápadne zasiate semienka ďalšieho cyklu."
        ]},
        { t: "warn", x: "Najdrahšie štyri slová v investovaní podľa legendárneho investora Johna Templetona: „tentoraz je to inak“. Zaznievajú v každom boome — okolo roku 2000 o internetových akciách, pred rokom 2008 o cenách domov. Keď ich začuješ ako argument, prečo staré pravidlá už neplatia, spozorni." },
        { t: "region",
          sk: "Slovensko dot-com takmer nepocítilo, zato rok 2009 nás udrel naplno: HDP −5,5 %, lebo sa zastavil export áut. Covidový rok 2020 bol vďaka štátnym schémam udržania zamestnanosti miernejší.",
          eu: "Eurozóna si k roku 2008 pridala vlastné pokračovanie: dlhovú krízu 2010 – 13 (Grécko, Írsko, Portugalsko) a druhú recesiu. V roku 2020 klesol jej HDP o vyše 6 % — najviac v jej histórii.",
          us: "USA sú epicentrom troch zo štyroch príbehov — a zároveň krajinou, kde sa recesie od 80. rokov stali zriedkavejšími, no keď prídu, majú globálny dosah: americká spotreba je najväčší motor svetovej ekonomiky."
        },
        { t: "deep", title: "Tvary zotavenia: V, U, L a K", x: "Ekonómovia opisujú zotavenia písmenami. **V** — prudký pád a rýchly návrat: COVID 2020, keď boli americké akciové trhy na nových maximách už v auguste 2020. **U** — dlhé škrabanie sa z dna: po roku 2008 trval návrat amerických pracovných miest na predkrízovú úroveň vyše šesť rokov. **L** — pád bez návratu: Japonsko po spľasnutí bubliny roku 1990; index Nikkei prekonal vrchol z roku 1989 až vo februári 2024, po 34 rokoch. **K** — objav z covidu: časť ekonomiky rastie (technológie, kancelárske profesie), iná ďalej padá (služby, gastro).\n\nTvar dopredu nepoznáš — závisí od typu krízy. Šoková recesia (COVID) sa hojí rýchlo; dlhová (2008) pomaly, lebo domácnosti a banky si najprv opravujú súvahy. Práve preto bola reakcia štátov v roku 2020 taká agresívna: všetci sa báli, že z V sa stane U alebo L." }
      ],
      quiz: [
        { q: "Prečo bola stagflácia 70. rokov pre ekonómov šok?",
          a: ["Prvýkrát v histórii klesli ceny ropy", "Vysoká inflácia a stagnácia prišli naraz — dovtedy sa verilo, že sa vylučujú", "Fed vtedy prvýkrát v histórii menil sadzby"],
          c: 1,
          why: "Učebnicová predstava znela: buď rast s infláciou, alebo útlm s nízkou infláciou. Ropné šoky priniesli oboje zlé naraz a navždy zmenili menovú politiku." },
        { q: "Čo mali spoločné roky pred prasknutím bubliny 2000 a pred krízou 2008?",
          a: ["Nadmerný optimizmus a rastúca páka — viera, že „tentoraz je to inak“", "Vysoké sadzby centrálnych bánk, ktoré dusili ekonomiku", "Celosvetová pandémia"],
          c: 0,
          why: "Pred rokom 2000 sa platili miliardy za firmy bez ziskov, pred 2008 sa veril večný rast cien domov. Spoločný menovateľ: optimizmus financovaný dlhom." },
        { q: "Prečo bola covidová recesia najkratšia v histórii?",
          a: ["Vírus po dvoch mesiacoch zmizol", "Ekonomika pred pandémiou klesala, takže nemala kam padať", "Vlády a centrálne banky nasadili bezprecedentné stimuly — biliónové pomoci, nulové sadzby a QE"],
          c: 2,
          why: "Bleskové biliónové balíky a uvoľnená menová politika zastavili prepad za dva mesiace. Vedľajší účinok: prehriatie a inflácia rokov 2021 – 22." }
      ],
      faq: [
        { q: "Mohla by sa stagflácia vrátiť?",
          a: "Riziko ožilo v roku 2022, keď energetický šok z vojny na Ukrajine zdvihol infláciu pri spomaľujúcom raste. Plná repríza 70. rokov neprišla — centrálne banky reagovali rýchlo a inflačné očakávania zostali ukotvené. No scenár „šok do ponuky plus slabý rast“ je nočnou morou centrálnych bankárov dodnes, lebo sadzby liečia dopyt, nie ponuku." },
        { q: "Ako dopadol investor, ktorý nakúpil na vrchole Nasdaqu v marci 2000?",
          a: "Na svoje bol až v roku 2015 — pätnásť rokov čakania, bez započítania inflácie. Presne preto sa neinvestuje všetko naraz do jedného horúceho sektora na vrchole eufórie: diverzifikácia a postupné nakupovanie tento typ rizika výrazne tlmia. Viac v moduloch o investovaní." },
        { q: "Zopakuje sa rok 2008?",
          a: "V rovnakej podobe sotva — banky dnes musia držať násobne viac kapitálu a hypotekárne excesy strážia regulátori. Ďalšia kríza však príde odinakiaľ: krízy vznikajú tam, kam sa regulácia a pozornosť práve nepozerajú. Preto sa oplatí rozumieť vzorcom (optimizmus, páka, panika), nie memorovať minulú krízu." },
        { q: "Oplatí sa počas recesie investovať?",
          a: "Historicky patrili nákupy počas recesií k najvýnosnejším — trhy sa otáčajú nahor mesiace pred jej koncom, keď je nálada najhoršia. Problém: práve vtedy to chce železný žalúdok a voľnú hotovosť. Pre väčšinu ľudí je preto najlepšie pravidelné investovanie bez ohľadu na fázu cyklu — bez tipovania dna." }
      ],
      cards: [
        { f: "Volcker a stagflácia", b: "Šéf Fedu vyhnal sadzby k 20 % (1980 – 81), vyvolal recesie, ale zrazil infláciu z takmer 15 % pod 4 %. Zrodila sa moderná protiinflačná politika." },
        { f: "Dot-com v číslach", b: "Nasdaq: 5 048 bodov v marci 2000 → −78 % do októbra 2002 → vrchol prekonaný až v roku 2015. Firmy bez ziskov mali miliardové valuácie." },
        { f: "COVID 2020: dva rekordy", b: "Najhlbší prepad a zároveň najkratšia recesia histórie (~2 mesiace v USA). Biliónové stimuly ju zastavili — a zasiali infláciu 2021 – 22." }
      ]
    }

  ]
});
