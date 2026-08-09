// WallStreet — Modul 6: Štát, dane a dlh
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m06",
  order: 6,
  icon: "🧾",
  title: "Štát, dane a dlh",
  desc: "Štátny rozpočet, dlhopisy a dane — komu štát dlhuje a prečo štátny dlh nie je hypotéka.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m06-t01",
      title: "Rozpočet a deficit",
      minutes: 6,
      sum: "Štátny rozpočet sú príjmy (dane, odvody) a výdavky (dôchodky, zdravotníctvo, školstvo…) — keď výdavky vyhrajú, vznikne deficit, a nahromadené deficity tvoria štátny dlh. Maastrichtské kritériá žiadajú deficit do 3 % a dlh do 60 % HDP, no veľa krajín ich neplní. V recesii deficit správne rastie sám; problémom sú trvalé deficity v dobrých rokoch.",
      blocks: [
        { t: "p", x: "Predstav si domácnosť, ktorá minie vyše 50 miliárd € ročne, hospodári s peniazmi piatich miliónov ľudí — a keď jej nevyjde mesiac, jednoducho si požičia. To je štát. [[Štátny rozpočet]] je jeho ročný finančný plán: na jednej strane príjmy, na druhej výdavky, a rozdiel medzi nimi rozhoduje, či sa krajina zadlžuje." },
        { t: "h", x: "Odkiaľ peniaze prichádzajú a kam odchádzajú" },
        { t: "list", items: [
          "**Príjmy**: dane (DPH pri každom nákupe, dane z príjmov ľudí a firiem, spotrebné dane z paliva, alkoholu či tabaku) a odvody na sociálne a zdravotné poistenie.",
          "**Výdavky**: najviac zhltnú dôchodky a sociálne dávky, potom zdravotníctvo, školstvo a obrana — a čoraz rýchlejšie rastie položka, ktorú nikto nevolil: **úroky zo štátneho dlhu**."
        ]},
        { t: "p", x: "Keď výdavky prevýšia príjmy, vznikne [[deficit|Deficit]] — ročný schodok, ktorý štát kryje požičiavaním. A [[štátny dlh|Štátny dlh]] sú jednoducho nahromadené deficity za všetky minulé roky. Deficit je to, o koľko si tento rok prešvihol; dlh je celý účet, ktorý sa medzitým nazbieral. Oboje sa meria v pomere k [[HDP]] — výkonu celej ekonomiky — aby sa dali krajiny porovnávať." },
        { t: "ex", title: "💡 Reálny príklad: Slovensko a konsolidácia 2025", x: "V rokoch 2023 – 24 hospodárilo Slovensko s deficitom okolo **5 – 6 % HDP** — jedným z najvyšších v celej EÚ. Dlh sa pritom priblížil k hranici 60 % HDP. Preto prišla v roku 2025 **konsolidácia** za zhruba 2,7 miliardy €: DPH stúpla z 20 % na 23 %, najväčším firmám sa zvýšila daň z príjmu a pribudla daň z finančných transakcií.\n\nPrečo to tak bolelo? Lebo sa šetrilo neskoro — v rokoch, keď ekonomika rástla, sa deficity neriešili, a účet dobehol krajinu naraz." },
        { t: "h", x: "Pravidlá hry: Maastrichtské kritériá" },
        { t: "p", x: "[[Maastrichtské kritériá]] hovoria, ako má vyzerať zdravé hospodárenie v EÚ: deficit **do 3 % HDP** a dlh **do 60 % HDP**. Realita? Veľká časť krajín ich dlhodobo neplní — Francúzsko malo v roku 2024 deficit okolo 6 % HDP, Taliansko dlh cez 130 % a Grécko vyše 150 %. Pravidlá existujú, ale vymáhajú sa ťažko: EÚ vie krajinu zaradiť do procedúry nadmerného deficitu (Slovensko v nej je od roku 2024), no reálna pokuta nepadla prakticky nikdy." },
        { t: "h", x: "Automatické stabilizátory: deficit, ktorý sa robí sám" },
        { t: "p", x: "V [[recesii|Recesia]] deficit rastie aj bez jediného rozhodnutia vlády: firmy zarábajú menej, takže platia nižšie dane; ľudia prichádzajú o prácu, takže štát vypláca viac dávok. Hovorí sa tomu **automatické stabilizátory** — a je to tak správne. Štátne výdavky v kríze držia ekonomiku nad vodou presne vo chvíli, keď súkromný sektor šetrí. Keby štát v recesii škrtal spolu s ostatnými, pád by len prehĺbil." },
        { t: "warn", x: "Problém nie je deficit v kríze — problém sú **trvalé deficity aj v dobrých rokoch**. Tomu sa hovorí procyklická politika: v dobrých časoch prilievať, v zlých potom nútene škrtať — presný opak zdravého hospodárenia. Slovensko malo deficit okolo 5 % HDP aj v rokoch, keď ekonomika rástla a nezamestnanosť bola nízka. Preto konsolidácia 2025 prišla v najhoršom možnom čase: nie preto, že kríza je, ale preto, že sa nešetrilo, keď nebola." },
        { t: "region",
          sk: "Deficit okolo 5 – 6 % HDP v rokoch 2023 – 24, dlh tesne pod 60 % HDP. Konsolidácia má schodok stláčať postupne, no výdavky na dôchodky starnúcej populácie budú tlačiť opačným smerom ešte desaťročia.",
          eu: "Fiškálne pravidlá sa po pandémii reformovali (2024): limity 3 % a 60 % platia ďalej, ale cesta k nim sa dohaduje s každou krajinou individuálne. Nemecko má navyše vlastnú ústavnú „dlhovú brzdu“.",
          us: "Žiadne maastrichtské limity. USA jazdia na deficitoch 6 – 7 % HDP aj mimo krízy a dlh presiahol 120 % HDP — trhy im to zatiaľ tolerujú, lebo dolár je svetová rezervná mena."
        },
        { t: "deep", title: "Odkiaľ sa vzali 3 % a 60 %", x: "Čísla z Maastrichtskej zmluvy (1992) nie sú výsledkom hlbokej vedy. 60 % bol zhruba priemerný dlh vtedajších členov — a 3 % je deficit, pri ktorom sa dlh 60 % HDP stabilizuje, ak nominálny HDP rastie okolo 5 % ročne. Zmeň predpoklad o raste a „posvätné“ čísla prestanú sedieť.\n\nDôležitejšia je iná lekcia: pomer dlh/HDP môže klesať aj bez toho, aby štát čokoľvek splatil — stačí, že HDP rastie rýchlejšie než dlh. Presne tak sa USA a Británia „zbavili“ obrovských dlhov z druhej svetovej vojny: kombináciou rastu a [[inflácie|Inflácia]] ich za pár desaťročí rozpustili. Ekonómovia preto sledujú menej samotné číslo dlhu a viac rozdiel medzi úrokom, ktorý štát platí, a tempom, akým rastie jeho ekonomika." }
      ],
      quiz: [
        { q: "Aký je rozdiel medzi deficitom a štátnym dlhom?",
          a: ["Žiadny — sú to dve slová pre to isté", "Deficit je ročný schodok, dlh sú nahromadené deficity za minulé roky", "Deficit je dlh voči zahraničiu, dlh je dlh voči vlastným občanom"],
          c: 1,
          why: "Deficit meria jeden rok (výdavky mínus príjmy), dlh je celkový nahromadený účet. Kým existuje deficit, dlh rastie." },
        { q: "Prečo v recesii deficit rastie aj bez rozhodnutia vlády?",
          a: ["Klesnú daňové príjmy a stúpnu výdavky na dávky — automatické stabilizátory", "Vláda v recesii vždy schváli nové výdavky", "Centrálna banka štátu automaticky zvýši úroky"],
          c: 0,
          why: "Menej práce a ziskov znamená menej daní, viac nezamestnaných znamená viac dávok. Deficit tak rastie sám — a v kríze je to žiaduce, tlmí pád ekonomiky." },
        { q: "Kedy je deficit štátu naozajstný problém?",
          a: ["Vždy — štát má hospodáriť ako rodina, bez dlhov", "Len keď prekročí presne 3 % HDP", "Keď je trvalý — štát míňa nad pomery aj v rokoch, keď sa ekonomike darí"],
          c: 2,
          why: "V kríze je deficit v poriadku, dokonca užitočný. Nebezpečná je procyklická politika: trvalé schodky v dobrých rokoch, ktoré neskôr vynútia škrty v tých zlých." }
      ],
      faq: [
        { q: "Kam ide najviac peňazí zo slovenského rozpočtu?",
          a: "Zďaleka najväčšie položky sú dôchodky a sociálne výdavky spolu so zdravotníctvom — dokopy zhltnú vyše polovice. Nasleduje školstvo a rýchlo rastú úroky z dlhu: v roku 2024 stáli rádovo 1,5 miliardy € ročne a suma ďalej stúpa. Úroky sú zákerné tým, že za ne nedostaneš nič — platíš nimi minulé deficity." },
        { q: "Prečo štát nešetrí ako normálna domácnosť?",
          a: "Lebo jeho výdavky sú zároveň príjmami ekonomiky. Keď štát v kríze škrtá, firmám klesnú tržby, ľuďom mzdy — a daňové príjmy spadnú tiež, takže deficit sa ani nemusí zmenšiť. Šetriť má štát v dobrých rokoch, keď to ekonomika unesie. To je celé umenie fiškálnej politiky; väčšina vlád robí presný opak." },
        { q: "Čo presne znamená slovo konsolidácia?",
          a: "Balík opatrení, ktorým vláda znižuje deficit — vyššie dane, nižšie výdavky alebo oboje. Slovenská konsolidácia na rok 2025 mala hodnotu zhruba 2,7 miliardy € a ďalšie kolá majú nasledovať, lebo jedno samo schodok pod 3 % HDP nedostane." },
        { q: "Hrozí Slovensku bankrot?",
          a: "Nie bezprostredne — dlh okolo 60 % HDP je v európskom porovnaní priemer. Problém je trend: starnutie populácie bude tlačiť výdavky na dôchodky a zdravotníctvo nahor celé desaťročia. Ratingové agentúry preto Slovensko v rokoch 2023 – 25 opakovane varovali a známky mu zhoršili." }
      ],
      cards: [
        { f: "Deficit vs. štátny dlh", b: "Deficit = schodok za jeden rok. Štátny dlh = nahromadené deficity za všetky minulé roky." },
        { f: "Maastrichtské kritériá", b: "Deficit do 3 % HDP, dlh do 60 % HDP. Veľká časť krajín EÚ ich dlhodobo neplní." },
        { f: "Automatické stabilizátory", b: "V recesii deficit rastie sám (menej daní, viac dávok) — a je to správne, tlmí pád. Problém sú trvalé deficity v dobrých rokoch." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m06-t02",
      title: "Štátne dlhopisy: komu štát dlhuje",
      minutes: 7,
      sum: "Štátny dlhopis je pôžička štátu: nominál, kupón, splatnosť. Výnos dlhopisu je cena dôvery v krajinu — Nemecko si požičiava najlacnejšie v EÚ, Taliansko drahšie. Kľúčové pravidlo: cena dlhopisu a jeho výnos sa hýbu opačne, preto rok 2022 zrazil aj „bezpečné“ dlhopisy o desiatky percent.",
      blocks: [
        { t: "p", x: "Deficit z minulej témy treba niečím zaplatiť. Štát nejde do banky prosiť o spotrebák — vydá [[štátny dlhopis|Štátny dlhopis]], cenný papier so sľubom „požičaj mi a ja ti budem platiť“. Stojí na troch číslach: **nominál** (koľko požičiavaš, napríklad 1 000 €), **[[kupón|Kupón]]** (pevný ročný úrok — pri 3 % dostávaš 30 € každý rok) a **splatnosť** (dátum, keď ti štát vráti celý nominál)." },
        { t: "h", x: "Komu teda štát dlhuje?" },
        { t: "list", items: [
          "**Bankám** — štátne dlhopisy sú pre ne bezpečné parkovisko peňazí a regulácia ich k nim priam tlačí.",
          "**Penzijným fondom a poisťovniam** — sľúbili ľuďom vyplácať peniaze o desaťročia, potrebujú predvídateľné kupóny na desaťročia.",
          "**Centrálnym bankám** — pri [[kvantitatívnom uvoľňovaní|Kvantitatívne uvoľňovanie]] ich nakúpili za biliónové sumy.",
          "**Bežným ľuďom** — priamo (Slovensko začalo v roku 2024 predávať dlhopisy občanom) alebo cez fondy a ETF. Štátny dlh teda nie je čierna diera: každé euro dlhu je zároveň niečí majetok — pokojne aj tvojho penzijného fondu."
        ]},
        { t: "h", x: "Výnos: cena dôvery" },
        { t: "p", x: "Kupón je pevný, ale [[výnos|Výnos dlhopisu]] — koľko pri aktuálnej trhovej cene reálne zarobíš — určuje trh každý deň. Je to známka dôvery: čím menej investori krajine veria, tým viac žiadajú. **Nemecko** si v roku 2024 požičiavalo na 10 rokov za zhruba **2 – 2,5 %**, najlacnejšie v EÚ; **Taliansko** s dlhom nad 130 % [[HDP]] platilo okolo **3,5 – 4 %**. Rozdielu sa hovorí **spread** — najrýchlejší teplomer dôvery v krajinu. A práve **10-ročný výnos** slúži ako jej vizitka: veta „výnosy rastú“ v preklade znamená „trh verí menej“." },
        { t: "h", x: "Kľúčové pravidlo: cena a výnos sa hýbu opačne" },
        { t: "p", x: "Vlani si kúpil 5-ročný dlhopis za 1 000 € s kupónom **1 %** — nesie 10 € ročne. Dnes nové dlhopisy platia **4 %**, teda 40 €. Kto by ten tvoj kúpil za plnú cenu? Nikto. Predáš ho až zhruba za **870 €** — pri tej cene vyjdú kupujúcemu rovnaké 4 % ako všade naokolo. Platí to aj naopak: keď sadzby klesajú, staré dlhopisy s vysokými kupónmi zdražujú. Zapamätaj si: **sadzby hore = ceny dlhopisov dole**. A čím dlhšia splatnosť, tým divokejší výkyv." },
        { t: "ex", title: "💡 Reálny príklad: rok 2022 — masaker „bezpečných“ papierov", x: "V rokoch 2020 – 21 boli sadzby na nule a štáty si požičiavali takmer zadarmo — Rakúsko predalo dokonca 100-ročný dlhopis s kupónom 0,85 %. Potom prišla inflácia a centrálne banky vytiahli sadzby k 4 – 5 %.\n\nPodľa pravidla vyššie sa stalo nevyhnutné: svetový dlhopisový index odpísal v roku 2022 zhruba **16 %** — najhorší rok modernej histórie dlhopisov. Rakúsky storočný papier stratil z vrcholu vyše **70 %** ceny. A v marci 2023 to isté pravidlo položilo americkú **Silicon Valley Bank**: držala dlhé dlhopisy nakúpené pri nízkych sadzbách, ich cena spadla — a vkladatelia utiekli." },
        { t: "p", x: "Dôveru známkujú aj ratingové agentúry **Moody's, S&P a Fitch**. [[Rating]] je známka schopnosti splácať: od **AAA** cez pásma AA, A a BBB až po špekulatívny stupeň, slangovo **junk**. Slovensko sa drží rádovo v **pásme A**, no pre vysoké deficity mu Fitch koncom roka 2023 známku zhoršil. Horší rating = drahšie požičiavanie — pre štát a v reťazi aj pre jeho banky a firmy." },
        { t: "warn", x: "„Dlhopisy sú bezpečné“ platí len pri držaní do splatnosti — a pri solventnom štáte. Dlhopisové fondy a ETF žiadnu splatnosť nedržia, ich cena kolíše so sadzbami každý deň — preto v roku 2022 padali aj o desiatky percent. Papierová strata sa stane skutočnou vo chvíli, keď musíš predať." },
        { t: "region",
          sk: "Za 10-ročné peniaze platilo Slovensko v roku 2024 okolo 3,5 % — viac než Španielsko či Portugalsko a chvíľami aj viac než kedysi krízové Grécko. Trh si našu konsolidáciu stráži.",
          eu: "Nemecký Bund je „nula“, od ktorej sa meria spread všetkých ostatných. Eurosystém po rokoch QE stále drží obrovský kus trhu štátnych dlhopisov eurozóny.",
          us: "Treasuries sú „bezrizikový“ štandard a úroková kotva sveta. Americký federálny dlh pritom v roku 2024 prekročil 35 biliónov $, v januári 2026 to bolo 38,4 bilióna a v auguste 2026 už takmer 40 biliónov — rastie tempom rádovo 8 miliárd dolárov denne."
        },
        { t: "deep", title: "Keď „bezrizikové“ stratí AAA", x: "S&P vzala USA najvyššiu známku už v auguste 2011, Fitch v roku 2023 a Moody's — posledná z trojice — v máji 2025. „Bezrizikový“ štandard sveta tak nemá AAA od nikoho. A nič sa nezrútilo: výnosy Treasuries ďalej určuje ponuka a dopyt, lebo svet nemá alternatívu s takou hĺbkou a [[likviditou|Likvidita]] — nemeckých Bundov je málo, čínskym papierom Západ neverí a zlato kupóny neplatí.\n\nPoučenie má dve strany. Malá krajina si zhoršenie ratingu odnesie okamžite drahšími pôžičkami — preto Slovensko na známky počúva. Supermocnosť s rezervnou menou si zatiaľ môže dovoliť sudcov ignorovať. Kľúčové slovo: zatiaľ." }
      ],
      quiz: [
        { q: "Nové štátne dlhopisy nesú kupón 4 %. Čo sa stane so starším dlhopisom s kupónom 1 %?",
          a: ["Jeho trhová cena klesne, aby kupujúcemu vyšiel porovnateľný výnos", "Nič — kupón aj cena sú garantované štátom", "Štát mu kupón automaticky dorovná na 4 %"],
          c: 0,
          why: "Za starý dlhopis s nízkym kupónom nikto nezaplatí plnú cenu, keď vedľa ležia nové so 4 %. Cena padá, kým sa výnos nevyrovná trhu — preto sa cena a výnos hýbu opačne." },
        { q: "Prečo si Nemecko požičiava lacnejšie než Taliansko, keď obe krajiny platia eurom?",
          a: ["Lebo mu ECB nastavuje nižšie úrokové sadzby", "Lebo mu trh viac verí — pri nižšom dlhu a riziku investori žiadajú nižší výnos", "Lebo nemecké dlhopisy majú kratšie splatnosti"],
          c: 1,
          why: "Sadzby ECB sú pre celú eurozónu rovnaké. Rozdiel — spread — tvorí trh podľa dôvery: Taliansko s dlhom nad 130 % HDP je rizikovejšie, tak platí viac." },
        { q: "Kedy ťa pokles trhovej ceny tvojho dlhopisu naozaj bolí?",
          a: ["Vždy — strata je okamžitá a nevratná", "Nikdy — štátny dlhopis nemôže stratiť hodnotu", "Keď ho musíš predať pred splatnosťou"],
          c: 2,
          why: "Kto drží do splatnosti, dostane kupóny aj celý nominál (ak štát nezbankrotuje). Kto musí predať skôr — ako Silicon Valley Bank v roku 2023 — premení papierovú stratu na skutočnú." }
      ],
      faq: [
        { q: "Môžem si štátny dlhopis kúpiť aj ja?",
          a: "Áno. Slovensko od roku 2024 predáva dlhopisy priamo občanom cez vybrané banky a v USA na to slúži portál TreasuryDirect. Najpohodlnejšia cesta pre bežného investora je však dlhopisové ETF — jedným nákupom držíš stovky dlhopisov rôznych štátov a splatností. Viac v module Investovanie: nástroje." },
        { q: "Čo sa stane, keď štát dlhopisy nesplatí?",
          a: "Default — štátny bankrot. Nie je to koniec sveta, ale je poriadne drahý: Rusko ho zažilo v roku 1998, Argentína opakovane, Grécko v roku 2012 škrtlo súkromným veriteľom vyše polovicu hodnoty dlhopisov. Krajina potom roky platí vyššie úroky, lebo dôvera sa obnovuje pomaly." },
        { q: "Prečo dlhopisy skupujú aj centrálne banky?",
          a: "Pri QE nimi tlačia nadol dlhodobé úroky v ekonomike. Pozor na rozdiel: nakupujú na trhu od investorov — kupovať dlhopisy priamo od vlastnej vlády majú centrálne banky v EÚ zakázané, aby štáty nefinancovali tlačiarňou. Detaily v module Centrálne banky." },
        { q: "Komu vlastne dlhujú USA tých zhruba 36 biliónov?",
          a: "Prevažne sebe: rádovo tri štvrtiny držia americké fondy, banky, penzijné schémy, Fed a vládne fondy. Zahranici patrí asi štvrtina — najviac Japonsku, až potom Číne. Predstava „Amerika patrí Číne“ je mýtus: Čína drží len okolo 2 % amerického dlhu." }
      ],
      cards: [
        { f: "Nominál, kupón, splatnosť", b: "Nominál = koľko požičiavaš. Kupón = pevný ročný úrok z nominálu. Splatnosť = dátum, keď štát vráti celú sumu." },
        { f: "Cena dlhopisu vs. výnos", b: "Hýbu sa opačne. Sadzby hore = staré dlhopisy s nízkym kupónom strácajú cenu; sadzby dole = zdražujú." },
        { f: "Ratingová stupnica", b: "AAA (najbezpečnejšie) → AA → A → BBB → pod tým „junk“. Známkujú Moody's, S&P a Fitch; Slovensko je rádovo v pásme A." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m06-t03",
      title: "Fiškálna vs. monetárna politika",
      minutes: 7,
      sum: "Fiškálnu politiku robí vláda (dane a výdavky), menovú centrálna banka (sadzby a QE) — vedia ťahať spolu aj proti sebe, ako po covide. Štátny dlh nefunguje ako rodinná hypotéka: štát dlh roluje, príjmy mu rastú s ekonomikou a v krajnosti má centrálnu banku. Slovensko ako člen eurozóny však vlastnú menovú politiku nemá — memento Grécko 2010 – 12.",
      blocks: [
        { t: "p", x: "Ekonomiku riadia dve ruky. [[Fiškálna politika]] je ruka vlády: dane, výdavky, dávky — rozhodujú o nej politici v parlamente. [[Menová politika]] je ruka [[centrálnej banky|Centrálna banka]]: úrokové sadzby a [[kvantitatívne uvoľňovanie|Kvantitatívne uvoľňovanie]] — rozhoduje o nej úzky výbor nevolených expertov. Súhra týchto dvoch rúk určuje [[infláciu|Inflácia]], nezamestnanosť aj úrok na tvojej hypotéke." },
        { t: "h", x: "Tri rozdiely, ktoré treba poznať" },
        { t: "list", items: [
          "**Rýchlosť** — centrálna banka zmení sadzby za jediné zasadnutie, v núdzi aj v nedeľu večer (Fed, marec 2020). Rozpočet sa rodí mesiace: návrh, koaličné hádky, parlament.",
          "**Politickosť** — fiškálne rozhodnutia robia politici, ktorí chcú vyhrať voľby: rozdávať je populárne, šetriť nie. Centrálne banky sú zámerne nezávislé, aby mohli robiť nepopulárne veci.",
          "**Adresnosť** — vláda vie mieriť presne: dávka pre rodiny, dotácia pre jeden sektor. Sadzby sú kladivo, nie pinzeta — dopadnú na všetkých naraz."
        ]},
        { t: "ex", title: "💡 Reálny príklad: COVID — najprv spolu plyn, potom proti sebe", x: "**2020 – 21:** vlády rozdávali plným priehrštím — USA poslali ľuďom šeky 1 200 $, 600 $ a 1 400 $ — a centrálne banky k tomu stlačili sadzby na nulu a spustili rekordné QE. Obe ruky na plyne naraz: v rokoch 2021 – 22 prišla najvyššia inflácia za 40 rokov (USA 9,1 %, eurozóna 10,6 %).\n\n**2022 – 23:** centrálne banky prudko brzdili — Fed vytiahol sadzby z 0 % na 5,5 % za poldruha roka — no vlády míňali ďalej: energodotácie za stovky miliárd eur, americké deficity 6 – 7 % [[HDP]] pri rekordnej zamestnanosti. Jedna noha na brzde, druhá na plyne: inflácia klesala pomalšie a sadzby museli byť vyššie, než by inak stačilo." },
        { t: "h", x: "Prečo štátny dlh nie je rodinná hypotéka" },
        { t: "p", x: "Prirovnanie štátu k rodine s hypotékou počuješ pred každými voľbami — a kríva na troch miestach. **(1) Štát nemá dátum splatnosti.** Rodina musí dlh splatiť, kým vládze pracovať; štát „žije večne“ a dlh **roluje** — splatné dlhopisy spláca vydaním nových. Nikto nečaká, že ho splatí celý, čaká sa len, že mu trh vždy znova požičia. **(2) Štátu rastie príjem sám.** S rastom HDP a s infláciou rastú daňové príjmy, takže pomer dlh/HDP môže klesať bez splatenia jediného eura. **(3) V krajnom prípade má centrálnu banku**, ktorá vie trh upokojiť nákupmi dlhopisov. Rodina si doma tlačiareň nezapne." },
        { t: "warn", x: "VEĽKÉ ALE pre nás: tie tri body platia naplno len krajine s vlastnou menou. **Slovensko je v eurozóne** — sadzby nastavuje [[ECB]] pre 21 krajín a „naša“ tlačiareň neexistuje. Memento: **Grécko 2010 – 12**. Keď mu trhy prestali veriť, výnosy jeho dlhopisov vyleteli cez 30 % a krajine ostalo len prosiť o záchranné pôžičky trojku (Európska komisia, ECB, MMF) — výmenou za tvrdé škrty. Ekonomika sa scvrkla zhruba o štvrtinu, nezamestnanosť atakovala 27 %. Pre člena eurozóny fiškálna disciplína nie je voliteľná." },
        { t: "region",
          sk: "Rozpočet a dane máme vo vlastných rukách, sadzby nie — tie robí ECB pre celú eurozónu. Doma aspoň ústavná dlhová brzda (2012) a Rada pre rozpočtovú zodpovednosť strážia, aby fiškálna ruka nemíňala bez zábran.",
          eu: "Unikátna konštrukcia: jedna menová politika, dvadsať rozpočtov. Preto tie fiškálne pravidlá — keď jedna vláda míňa bez zábran, dôveru môže strácať celá menová únia.",
          us: "Fed aj Kongres pod jednou vlajkou a dolár ako rezervná mena v chrbte — preto trhy USA tolerujú deficity, za ktoré by malú krajinu dávno potrestali."
        },
        { t: "deep", title: "Japonsko: 250 % HDP a stále stojí", x: "Japonsko je najzadlženejšia veľká ekonomika sveta — verejný dlh okolo **250 % HDP**, štvornásobok slovenského pomeru. Podľa gréckej logiky malo dávno skrachovať. Nestalo sa, z troch dôvodov: dlhuje vo **vlastnej mene**, prevažne **vlastným ľuďom a inštitúciám** — a Bank of Japan držala sadzby desaťročia pri nule, pričom postupne skúpila zhruba polovicu všetkých štátnych dlhopisov.\n\nZadarmo to nie je: jen v rokoch 2021 – 24 stratil zhruba tretinu hodnoty voči doláru a BoJ je v pasci, lebo výraznejšie zdvihnutie sadzieb by rozpočet položilo. Lekcia celého modulu: pri štátnom dlhu nerozhoduje len číslo, ale **komu dlhuješ a v akej mene**. Grécko padlo pri 130 % HDP v mene, ktorú netlačí; Japonsko žije s 250 % vo vlastnej." }
      ],
      quiz: [
        { q: "Prečo po covide vyletela inflácia?",
          a: ["Centrálne banky zdvihli sadzby priskoro", "Vlády rozdávali peniaze a centrálne banky súčasne držali sadzby na nule — obe politiky tlačili plyn naraz", "Štáty prestali vyberať dane"],
          c: 1,
          why: "Šeky a dotácie napumpovali dopyt, nulové sadzby a QE ho ešte zosilnili — a ponuka tovarov (zatvorené fabriky, rozbité reťazce) nestíhala. Viac peňazí naháňalo menej tovarov." },
        { q: "Prečo štát — na rozdiel od rodiny — nemusí svoj dlh nikdy splatiť celý?",
          a: ["Lebo veritelia štátom dlhy pravidelne odpúšťajú", "Lebo štátny dlh je len účtovná fikcia", "Lebo dlh roluje: splatné dlhopisy spláca novými a príjmy mu rastú s ekonomikou"],
          c: 2,
          why: "Štát nemá dátum splatnosti — kľúčová otázka nie je „kedy splatí“, ale „či mu trh znova požičia za znesiteľný úrok“. Pomer dlh/HDP môže klesať aj bez splácania, keď ekonomika rastie." },
        { q: "V čom je dlhová pozícia Slovenska zásadne iná než pozícia USA či Japonska?",
          a: ["Nemáme vlastnú menu ani centrálnu banku, ktorá by v krajnosti pomohla — sadzby robí ECB pre celú eurozónu", "Sme menšia krajina, preto automaticky platíme vyššie úroky", "Slovensko nesmie vydávať dlhopisy s dlhou splatnosťou"],
          c: 0,
          why: "Člen eurozóny sa nemôže spoľahnúť na vlastnú „tlačiareň“ — presne to zlomilo Grécko v rokoch 2010 – 12. Preto je pre nás fiškálna disciplína dôležitejšia než pre krajiny s vlastnou menou." }
      ],
      faq: [
        { q: "Prečo si štát nenechá dlh jednoducho zaplatiť centrálnou bankou?",
          a: "V EÚ je priame financovanie štátov centrálnou bankou výslovne zakázané (článok 123 zmluvy o fungovaní EÚ) — ECB smie dlhopisy kupovať len na trhu od investorov. Dôvod je historický: kde si vlády platili výdavky tlačiarňou, skončilo to vysokou infláciou alebo hyperinfláciou, od Weimaru po Zimbabwe. Viac v module Inflácia." },
        { q: "Kto reálne stráži, aby vláda nemíňala donekonečna?",
          a: "Traja strážcovia: trh (drahšie pôžičky prídu rýchlo), pravidlá EÚ (procedúra nadmerného deficitu) a domáce inštitúcie — u nás dlhová brzda a Rada pre rozpočtovú zodpovednosť. Štvrtý strážca, volič, funguje priznajme si najhoršie: rozdávanie vyhráva voľby spoľahlivejšie než šetrenie." },
        { q: "Môže sa grécky scenár zopakovať Slovensku?",
          a: "Principiálne áno — sme malá krajina bez vlastnej meny a žijeme z dôvery trhov. Eurozóna je dnes vybavená lepšie (záchranný fond ESM, nástroje ECB proti panike), takže riziko je menšie než v roku 2010. Ale práve preto treba deficity krotiť v pokojných časoch — dôvera sa stráca rýchlejšie, než sa buduje." },
        { q: "Čo je proti kríze silnejšia zbraň — vláda alebo centrálna banka?",
          a: "Najlepšie fungujú spolu. Menová politika je rýchla, ale plošná; fiškálna presná, ale pomalá. Roky po 2008 ukázali, že pri sadzbách na nule samotná centrálna banka ekonomiku nerozbehne — a covid zase, že keď tlačia obe naraz pridlho, príde inflácia. Celé umenie je v načasovaní." }
      ],
      cards: [
        { f: "Fiškálna vs. menová politika", b: "Fiškálna = vláda: dane, výdavky, dávky. Menová = centrálna banka: sadzby a QE. Prvá je adresná a pomalá, druhá rýchla a plošná." },
        { f: "Prečo štátny dlh nie je hypotéka?", b: "Štát nemá splatnosť (dlh roluje), príjmy mu rastú s HDP a infláciou a v krajnosti má centrálnu banku. Pre členov eurozóny platí len čiastočne!" },
        { f: "Grécko 2010 – 12", b: "Dlhová kríza člena eurozóny: bez vlastnej meny ostali len záchranné pôžičky trojky výmenou za tvrdé škrty. Ekonomika sa prepadla o štvrtinu." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m06-t04",
      title: "Dane: SK, EÚ, USA v skratke",
      minutes: 7,
      sum: "Slovensko má od 1. 1. 2025 DPH 23 %, daň z príjmu 19/25 % a vysoké odvody — pri hrubej mzde 1 500 € stojí zamestnanec firmu zhruba 2 040 €, no na účet mu príde okolo 1 140 €. USA majú progresívne pásma 10 – 37 % a namiesto DPH sales tax podľa štátu. Porovnávať krajiny len podľa sadzieb je zavádzajúce — záleží, čo za dane dostaneš.",
      blocks: [
        { t: "p", x: "„Dane sú cena, ktorú platíme za civilizovanú spoločnosť,“ napísal pred sto rokmi americký sudca Oliver Wendell Holmes. Dobre — ale koľká presne je tá cena a čo za ňu dostaneš? Dane sú príjmová polovica [[fiškálnej politiky|Fiškálna politika]] z minulej témy. Poďme na tri systémy — náš, európsky a americký — plus na najčastejší daňový omyl sveta." },
        { t: "h", x: "Slovensko: výplatná páska bez ilúzií" },
        { t: "list", items: [
          "**DPH** — základná sadzba **23 % od 1. 1. 2025** (do konca roka 2024 to bolo 20 %), znížené sadzby **19 %** a **5 %** (základné potraviny, lieky, knihy, ubytovanie…).",
          "**Daň z príjmu ľudí** — **19 %** a z časti príjmu nad zhruba 48 000 € ročne **25 %**.",
          "**Daň z príjmu firiem** — štandardne **21 %**, po konsolidácii platia najväčšie firmy **24 %** a najmenšie 10 %.",
          "**Odvody** — zamestnanec platí 13,4 % z hrubej mzdy, zamestnávateľ ďalších vyše 36 % „nad ňu“. Dokopy najväčší kanál, ktorým štát vyberá peniaze z práce."
        ]},
        { t: "ex", title: "💡 Reálny príklad: čo naozaj stojí hrubá mzda 1 500 €", x: "Na zmluve máš **1 500 € v hrubom**. Zamestnávateľ k tomu prihodí svoje odvody, takže ťa v skutočnosti stojí zhruba **2 040 €** mesačne. Z hrubej mzdy potom odídu tvoje odvody (asi 200 €) a daň z príjmu (asi 155 € po odpočítaní nezdaniteľnej časti) — na účet ti príde okolo **1 140 €**.\n\nSpočítané: z 2 040 €, ktoré firma na tvoju prácu vynaloží, dostaneš na ruku 1 140 €. Rozdiel — zhruba **900 € mesačne, teda 44 % ceny tvojej práce** — ide štátu na odvody a dane. Väčšinu z toho na páske ani nevidíš, lebo ju formálne platí zamestnávateľ. Aspoň časť odvodov si vieš presmerovať na vlastný účet v [[druhom pilieri|Druhý pilier]]." },
        { t: "h", x: "EÚ: od 17 do 27 percent — a čo za to" },
        { t: "p", x: "Základná DPH sa v únii pohybuje od **17 %** (Luxembursko) po **27 %** (Maďarsko, svetový rekordér). Severské krajiny majú povestne vysoké dane — dánska daň z príjmu šplhá k 55 % — no za ne dostávajú štedrý štát: bezplatné univerzity, štipendium pre každého študenta, dlhé rodičovské. Je to vedomý spoločenský obchod: **dane za služby**. Celkovo si severania a Francúzsko berú na daniach rádovo 44 – 46 % [[HDP]], Slovensko okolo 35 %, USA len asi 27 %." },
        { t: "h", x: "USA: pásma, sales tax a žiadna DPH" },
        { t: "p", x: "Federálna daň z príjmu má **progresívne pásma 10 – 37 %**. Celoštátna DPH neexistuje — pri pokladni sa pripočítava **sales tax** podľa štátu a mesta, od **0 %** (Oregon, Delaware) po zhruba **10 %** (Louisiana, Tennessee); väčšina štátov si k tomu vyberá aj vlastnú daň z príjmu. A z každej výplaty idú **payroll taxes**: na Social Security 6,2 % a Medicare 1,45 %, zamestnávateľ prispieva zrkadlovo rovnako. Na dôchodok si Američania sporia najmä sami — typicky cez daňovo zvýhodnené konto [[401(k)]]." },
        { t: "warn", x: "Najčastejší daňový omyl sveta: „dostal som zvýšenie, spadol som do vyššieho pásma, budem mať menej v čistom“. **Nie.** Vyššia sadzba platí **len pre časť príjmu NAD hranicou pásma**. Príklad z USA: pásmo 22 % začínalo v roku 2024 pri zhruba 47 000 $. Kto zarobí 48 000 $, platí 22 % len z poslednej tisícky — všetko pod hranicou sa ďalej zdaňuje sadzbami 10 a 12 %. Zvýšenie hrubej mzdy ti čistý príjem nikdy nezníži. Rovnako funguje aj slovenská 25 % sadzba." },
        { t: "region",
          sk: "Daňovo-odvodový klin — podiel štátu na celkovej cene práce — je u nás pri priemernej mzde okolo 40 %. Štát stojí najmä na odvodoch a DPH, majetkové dane sú nízke.",
          eu: "Belgicko a Nemecko majú klin blízko 50 %, priemer OECD je okolo 35 %. Severania k vysokým daniam pridávajú najštedrejšie služby — to je ich spoločenská dohoda.",
          us: "Klin len okolo 30 % — no zdravotné poistenie rodiny stojí cez zamestnávateľa priemerne vyše 25 000 $ ročne a univerzitu platíš z vlastného vrecka. Nižšie dane ≠ automaticky bohatší život."
        },
        { t: "note", x: "Zapamätaj si princíp, nie sadzby: daňové systémy sú balíky. Porovnávať krajiny len podľa sadzieb je ako porovnávať hotely len podľa ceny izby — bez pohľadu na to, čo je v cene. Sadzby sa navyše menia takmer každý rok; logika balíka zostáva." },
        { t: "deep", title: "Lafferova krivka: existuje „správna“ výška daní?", x: "V roku 1974 nakreslil ekonóm Arthur Laffer politikom na obrúsok v reštaurácii krivku: pri sadzbe 0 % štát nevyberie nič — a pri 100 % tiež nič, lebo nikto nebude oficiálne pracovať. Vrchol výberu leží kdesi medzi tým. Geniálne jednoduché — a odvtedy zneužívané: „sme za vrcholom, znížme dane a vyberieme viac.“ Reagan v 80. rokoch zrezal hornú sadzbu zo 70 % na 28 %; ekonomika rástla, no deficity aj tak vyleteli — zníženie daní sa samo nezaplatilo.\n\nModerné odhady kladú vrchol pre najvyššie sadzby vysoko, často k 60 – 70 % — severské krajiny s 55 % teda stále „fungujú“. Praktickejšia lekcia: viac než výška sadzby rozhoduje, ako ľahko sa daň obchádza. Preto štáty tak milujú DPH — platíš ju pri každom nákupe a ujsť sa jej takmer nedá." }
      ],
      quiz: [
        { q: "Tvoj známy v USA zarába tesne pod hranicou pásma 22 % a dostane zvýšenie o 1 000 $. Čo sa stane?",
          a: ["Celý jeho príjem sa začne zdaňovať sadzbou 22 %, takže si v čistom pohorší", "Zvýšenie sa mu daňovo neoplatí prijať", "Sadzbou 22 % sa zdaní len tisícka nad hranicou — v čistom si polepší"],
          c: 2,
          why: "Progresívne pásma fungujú po vrstvách: vyššia sadzba sa týka len časti príjmu nad hranicou. Zvýšenie hrubého príjmu ti čistý príjem nikdy nezníži." },
        { q: "Hrubá mzda je 1 500 €. Prečo zamestnávateľa v skutočnosti stojíš zhruba 2 040 €?",
          a: ["Lebo nad rámec hrubej mzdy platí ešte svoje odvody — vyše 36 %", "Lebo z tvojej mzdy odvádza DPH", "Lebo ti zo zákona prispieva na dovolenku a energie"],
          c: 0,
          why: "Odvody zamestnávateľa (sociálne a zdravotné) sa počítajú nad hrubú mzdu — pri 1 500 € je to vyše 540 € mesačne navyše. Skutočná cena práce je preto oveľa vyššia, než vidíš na zmluve." },
        { q: "Prečo je záver „v USA sú nižšie dane, takže sa tam žije lacnejšie“ zavádzajúci?",
          a: ["Nie je — nižšie dane vždy znamenajú viac peňazí v peňaženke", "Lebo za nižšie dane dostaneš menej služieb: zdravotné poistenie, školné či dôchodok platíš súkromne", "Lebo v USA sú v skutočnosti dane vyššie než v EÚ"],
          c: 1,
          why: "Dane sú len jedna strana obchodu. Američan zaplatí menej štátu, ale viac súkromne — zdravotné poistenie rodiny stojí rádovo 25 000 $ ročne, univerzita ďalšie desaťtisíce." }
      ],
      faq: [
        { q: "Aký je rozdiel medzi daňou a odvodom?",
          a: "Daň ide do spoločného rozpočtu bez konkrétnej protihodnoty. Odvod je poistné do konkrétneho systému — zo sociálnych odvodov ti vzniká nárok na dôchodok či nemocenské, zo zdravotných na starostlivosť. Preto odvody politicky „bolia“ menej, hoci z ceny tvojej práce ukroja viac než samotná daň z príjmu." },
        { q: "Prečo vláda pri konsolidácii zvýšila práve DPH?",
          a: "Lebo DPH je najspoľahlivejší výber: platí ju každý pri každom nákupe a ťažko sa jej vyhnúť — jediný bod DPH navyše prinesie štátu stovky miliónov eur ročne. Na účtenke ju navyše málokto vníma, takže politicky bolí menej než daň zo mzdy. Nevýhoda: najviac dopadá na ľudí s nízkymi príjmami, ktorí minú celú výplatu." },
        { q: "Prečo sú v USA ceny v obchodoch uvedené bez dane?",
          a: "Sales tax sa líši podľa štátu, okresu aj mesta — ten istý tovar má inú konečnú cenu v New Yorku a inú o pár kilometrov ďalej v New Jersey. Reťazce preto uvádzajú ceny bez dane a tá sa pripočíta až pri pokladni. Pre Európana šok: na cenovke 9,99 $, platíš zhruba 10,80 $." },
        { q: "Ako zistím, koľko presne platím zo svojej mzdy?",
          a: "Zadaj hrubú mzdu do ktorejkoľvek onlinovej „hrubá – čistá“ kalkulačky: ukáže odvody, daň aj celkovú cenu práce. Oplatí sa to pri vyjednávaní o plate — vyjednávaš o hrubej, žiješ z čistej a firmu stojíš ešte o tretinu viac. Kto pozná všetky tri čísla, vyjednáva lepšie." }
      ],
      cards: [
        { f: "DPH na Slovensku od 1. 1. 2025", b: "Základná 23 % (predtým 20 %), znížené 19 % a 5 % (základné potraviny, lieky, knihy…)." },
        { f: "Progresívne pásma (USA 10 – 37 %)", b: "Vyššia sadzba platí len pre časť príjmu nad hranicou pásma. Posun do vyššieho pásma ti čistý príjem nikdy nezníži." },
        { f: "Cena práce pri hrubej mzde 1 500 €", b: "Firma zaplatí ~2 040 €, na účet príde ~1 140 €. Rozdiel ~900 € (44 % ceny práce) ide štátu na odvody a dane." }
      ]
    }

  ]
});
