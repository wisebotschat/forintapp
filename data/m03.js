// WallStreet — Modul 3: Centrálne banky a sadzby
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m03",
  order: 3,
  icon: "🏛️",
  title: "Centrálne banky a sadzby",
  desc: "Kto riadi peniaze, ako fungujú úrokové sadzby a ako sa dostanú až k tvojej hypotéke.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m03-t01",
      title: "Čo je centrálna banka: Fed, ECB, NBS",
      minutes: 6,
      sum: "Centrálna banka je banka bánk a štátu — bežný človek si v nej účet neotvorí. Riadi menovú politiku, dohliada na banky, vydáva hotovosť a v kríze je veriteľom poslednej inštancie. Pre nás rozhoduje ECB, ktorej súčasťou je aj NBS; v USA je to Fed.",
      blocks: [
        { t: "p", x: "V každej ekonomike existuje jedna inštitúcia, ktorá stojí nad všetkými bankami — [[centrálna banka|Centrálna banka]]. Nie je to banka, do ktorej zájdeš s občianskym: bežný človek ani firma si v nej **účet neotvorí**. Jej klientmi sú komerčné banky a štát. Preto sa jej hovorí **banka bánk**." },
        { t: "h", x: "Štyri úlohy, ktoré nikto iný nerobí" },
        { t: "list", items: [
          "**Menová politika** — riadi cenu a množstvo peňazí v ekonomike, hlavne cez úrokové sadzby. Cieľ: stabilné ceny, teda nízka [[inflácia|Inflácia]] (Fed aj ECB mieria na 2 %).",
          "**Dohľad nad bankami** — kontroluje, či banky hospodária bezpečne a majú dosť kapitálu.",
          "**Emisia hotovosti** — bankovky, ktoré máš v peňaženke, smie vydávať len ona.",
          "**Veriteľ poslednej inštancie** — keď sa zdravá banka ocitne bez hotovosti a hrozí [[run na banku|Run na banku]], centrálna banka jej požičia. Nikto iný to v panike neurobí."
        ]},
        { t: "h", x: "Traja hráči, ktorých mená musíš poznať" },
        { t: "p", x: "**[[Fed]]** (Federal Reserve, založený 1913 po sérii bankových paník) je centrálna banka USA. Má **duálny mandát**: cenovú stabilitu a zároveň maximálnu zamestnanosť — musí vyvažovať oboje. O sadzbách rozhoduje výbor [[FOMC]] na zasadnutiach **8× ročne**. Od mája 2026 ho vedie Kevin Warsh, ktorý nahradil Jeroma Powella (šéf 2018 – 2026). Mená sa menia — dôležitejšia je funkcia." },
        { t: "p", x: "**[[ECB]]** (Európska centrálna banka, 1998, sídlo Frankfurt) riadi euro. Primárny cieľ má len jeden: **cenovú stabilitu** — zamestnanosť je až za ňou. Rozhoduje **Rada guvernérov**: šéfovia národných centrálnych bánk krajín eurozóny plus šesťčlenná Výkonná rada. Od roku 2019 ju vedie Christine Lagardová." },
        { t: "p", x: "**[[NBS]]** (Národná banka Slovenska) prestala mať vlastnú menovú politiku vstupom do eurozóny **1. 1. 2009** — odvtedy je súčasťou Eurosystému. Neznamená to, že je bezmocná: guvernér NBS sedí v Rade guvernérov ECB a **spolurozhoduje o sadzbách pre celú eurozónu**. A doma NBS dohliada na slovenské banky, poisťovne či dôchodkové spoločnosti." },
        { t: "ex", title: "💡 Reálny príklad: marec 2023, veriteľ poslednej inštancie v akcii", x: "Keď v marci 2023 skolabovala americká Silicon Valley Bank, vkladatelia začali v panike vyberať peniaze aj z ďalších bánk. Fed v priebehu dní spustil program, cez ktorý bankám požičal desiatky miliárd dolárov proti zástave dlhopisov — a panika sa zastavila skôr, než stihla položiť zdravé banky.\n\nPresne na toto centrálna banka existuje: v momente, keď si nikto nepožičia od nikoho, ona požičať môže — peniaze totiž vie vytvoriť. Bez tejto poistky by sa každá väčšia panika menila na kolaps celého systému, ako v roku 1907 v USA. Práve tá panika viedla o šesť rokov neskôr k založeniu Fedu." },
        { t: "region",
          sk: "NBS sídli v Bratislave v najvyššej budove širokého okolia. Sadzby sama neurčuje, ale jej guvernér o nich hlasuje vo Frankfurte — a NBS drží dohľad nad našimi bankami a finančným trhom.",
          eu: "ECB je nadnárodný unikát: jedna menová politika pre 21 štátov s rôznymi vládami, dlhmi a ekonomikami. Preto sú jej rozhodnutia vždy kompromisom.",
          us: "Fed je sústava 12 regionálnych rezervných bánk s centrálou vo Washingtone. Duálny mandát (ceny + zamestnanosť) mu dáva viac priestoru na voľnú úvahu než ECB."
        },
        { t: "note", x: "Slovo „banka“ v názve mätie — centrálna banka nemá pobočky, neponúka hypotéky ani sporiace účty a nesúťaží s komerčnými bankami. Je to skôr **úrad s obrovskou právomocou**: jediná inštitúcia, ktorá smie tvoriť peniaze bez limitu." },
        { t: "deep", title: "Prečo majú USA duálny mandát a ECB nie", x: "Rozdiel nie je náhoda, je to história. ECB stavali v 90. rokoch podľa vzoru nemeckej Bundesbanky — a Nemecko si z hyperinflácie 1923 odnieslo doživotnú traumu: najprv stabilné ceny, všetko ostatné potom. Preto má ECB cenovú stabilitu ako nadradený cieľ.\n\nAmerický Kongres naopak v roku 1977, po dekáde vysokej nezamestnanosti aj inflácie, uložil Fedu oboje naraz. V praxi sa mandáty správajú podobne — vysoká inflácia škodí aj zamestnanosti —, ale v hraničných situáciách sa líšia: Fed si skôr dovolí tolerovať infláciu mierne nad cieľom, ak by jej zrážanie stálo státisíce pracovných miest. Keď v ďalších témach uvidíš, že Fed reaguje na trh práce citlivejšie než ECB, toto je dôvod." }
      ],
      quiz: [
        { q: "Prečo si v centrálnej banke nemôžeš otvoriť účet?",
          a: ["Vyžaduje príliš vysoký minimálny vklad", "Jej klientmi sú len komerčné banky a štát — na obsluhu verejnosti vôbec neslúži", "Účty ponúka, ale iba štátnym zamestnancom"],
          c: 1,
          why: "Centrálna banka je banka bánk a štátu. S verejnosťou nepracuje — bežné účty, úvery a sporenie sú biznis komerčných bánk, na ktoré ona len dohliada." },
        { q: "V čom sa líši mandát Fedu a ECB?",
          a: ["Fed má duálny mandát (ceny + zamestnanosť), ECB má ako primárny cieľ len cenovú stabilitu", "ECB sa stará aj o kurz eura voči doláru, Fed kurz nerieši", "Fed podlieha príkazom vlády USA, ECB je nezávislá"],
          c: 0,
          why: "Fed musí zo zákona vyvažovať stabilné ceny a maximálnu zamestnanosť. ECB má hierarchiu: najprv cenová stabilita, všetko ostatné až potom." },
        { q: "Čo sa stalo s právomocami NBS po roku 2009?",
          a: ["NBS zanikla a nahradila ju pobočka ECB", "NBS ďalej určuje sadzby pre slovenské banky nezávisle od ECB", "Menovú politiku prevzala ECB, ale guvernér NBS o nej spolurozhoduje a NBS dohliada na náš finančný trh"],
          c: 2,
          why: "Vstupom do eurozóny sme menovú politiku preniesli na Eurosystém. NBS však sedí pri stole — jej guvernér hlasuje v Rade guvernérov — a doma vykonáva dohľad." }
      ],
      faq: [
        { q: "Komu vlastne centrálna banka patrí? Štátu?",
          a: "NBS je zo zákona nezávislá inštitúcia zriadená štátom, ECB patrí centrálnym bankám členských krajín. Fed má kurióznu štruktúru — regionálne rezervné banky formálne vlastnia komerčné banky ako „akcionári“ — no zisk odvádza štátu a jeho vedenie menuje prezident so senátom. Prakticky všade platí: centrálna banka je verejná inštitúcia, ale vláda jej nesmie rozkazovať." },
        { q: "Kde berie centrálna banka peniaze na svoju činnosť?",
          a: "Tvorí si ich sama a navyše zarába: na úrokoch z dlhopisov, ktoré drží, a historicky aj na tom, že vydáva bankovky (tie ju nestoja takmer nič, a protihodnotou získava úročené aktíva). Zisk zvyčajne odvádza do štátneho rozpočtu. Môže hospodáriť aj v strate — na rozdiel od firmy neskrachuje, veď vlastné záväzky spláca menou, ktorú sama vydáva." },
        { q: "Prečo guvernér NBS rozhoduje o sadzbách pre Nemecko či Francúzsko?",
          a: "Lebo eurozóna má jednu menu, a teda môže mať len jednu menovú politiku. V Rade guvernérov sa hlasuje o sadzbách pre celú eurozónu naraz — každý guvernér má rovnaký hlas ako šéf nemeckej Bundesbanky. Slovensko tým získalo niečo, čo malá krajina bežne nemá: kreslo pri stole, kde sa rozhoduje o mene pre 350 miliónov ľudí." },
        { q: "Čo presne robí ten „dohľad nad bankami“?",
          a: "NBS a ECB kontrolujú, či majú banky dosť vlastného kapitálu, či nepožičiavajú príliš riskantne a či zvládnu krízu — robia im záťažové testy. NBS navyše nastavuje pravidlá pre hypotéky (koľko ti banka smie požičať vzhľadom na príjem). Vďaka tomu sú dnešné banky odolnejšie než pred rokom 2008 — viac v module Banky a úvery." }
      ],
      cards: [
        { f: "Štyri funkcie centrálnej banky?", b: "Menová politika (sadzby), dohľad nad bankami, emisia hotovosti, veriteľ poslednej inštancie." },
        { f: "Duálny mandát Fedu", b: "Cenová stabilita + maximálna zamestnanosť. ECB má naopak jediný primárny cieľ: stabilné ceny." },
        { f: "Úloha NBS po vstupe do eurozóny (2009)?", b: "Súčasť Eurosystému — guvernér spolurozhoduje o sadzbách v Rade guvernérov ECB a NBS dohliada na slovenský finančný trh." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m03-t02",
      title: "Základná úroková sadzba: plyn a brzda",
      minutes: 7,
      sum: "Základná sadzba je cena, za ktorú si banky požičiavajú od centrálnej banky alebo si u nej ukladajú peniaze. Vysoká inflácia → sadzby hore (brzda), recesia → sadzby dole (plyn). V rokoch 2022 – 23 prebehlo najrýchlejšie zvyšovanie v histórii: Fed z nuly na 5,5 %, ECB z −0,5 % na 4 %.",
      blocks: [
        { t: "p", x: "Najmocnejší nástroj centrálnej banky nie je tlačiareň, ale jedno jediné číslo: [[základná úroková sadzba|Základná úroková sadzba]]. Je to **cena peňazí** — úrok, za ktorý si komerčné banky požičiavajú od centrálnej banky, respektíve úrok, ktorý dostanú, keď si u nej peniaze uložia. A od tejto ceny sa priamo či nepriamo odvíjajú všetky ostatné úroky v ekonomike: hypotéky, podnikateľské úvery aj tvoje sporenie." },
        { t: "p", x: "Detail, ktorý ti pomôže čítať správy: **ECB má sadzby tri** (hlavná refinančná, jednodňová refinančná a depozitná). Prakticky najdôležitejšia je dnes [[depozitná sadzba|Depozitná sadzba]] — úrok, ktorý banky dostávajú za peniaze odložené v centrálnej banke cez noc. Keď sa píše „ECB znížila sadzby na 2 %“, myslí sa spravidla táto. **Fed** zase neurčuje jedno číslo, ale **cieľové pásmo** pre sadzbu fed funds, napríklad 5,25 – 5,50 %." },
        { t: "h", x: "Plyn a brzda" },
        { t: "p", x: "Ekonomika je ako auto a sadzba je pedál, na ktorý centrálna banka stláča:" },
        { t: "list", items: [
          "**[[Inflácia]] vysoko → sadzby HORE (brzda).** Drahšie úvery znamenajú menej požičiavania, menej míňania a investovania — dopyt ochladne a ceny prestanú utekať.",
          "**[[Recesia]] → sadzby DOLE (plyn).** Lacné úvery rozhýbu hypotéky, investície firiem a spotrebu — ekonomika sa naštartuje.",
          "**Vedľajší účinok brzdy:** rastie nezamestnanosť a firmám aj domácnostiam sa ťažšie dýcha. Centrálna banka vedome obetuje časť rastu, aby zrazila infláciu. Preto sa jej rozhodnutia tak vášnivo komentujú."
        ]},
        { t: "ex", title: "💡 Reálny príklad: 2022 – 23, najprudšie brzdenie modernej éry", x: "Keď inflácia v roku 2022 vystrelila k 10 %, centrálne banky dupli na brzdu silou, akú nikto mladší ako 40 rokov nezažil. **Fed** zdvihol sadzby z 0 – 0,25 % na **5,25 – 5,50 %** za približne 18 mesiacov (marec 2022 – júl 2023). **ECB** zvýšila depozitnú sadzbu z **−0,5 % na 4,0 %** medzi júlom 2022 a septembrom 2023 — najrýchlejšie zvyšovanie v jej histórii.\n\nVýsledok: inflácia v eurozóne klesla z vrcholu 10,6 % (október 2022) späť k 2 % v roku 2024 — a od júna 2024 začala ECB sadzby postupne znižovať (od júna 2026 je depozitná sadzba na 2,25 %), Fed nasledoval od septembra 2024 a v lete 2026 mal sadzby v pásme 3,50 – 3,75 %. Ekonomika pritom nespadla do hlbokej recesie, čomu sa hovorí [[mäkké pristátie|Mäkké pristátie]]. Brzda teda zabrala — ale zaplatili ju dlžníci: o tom, ako presne, je ďalšia téma." },
        { t: "h", x: "Záporné sadzby: svet hore nohami" },
        { t: "p", x: "Všimol si si to mínus? V rokoch **2014 – 2022** bola depozitná sadzba ECB **záporná** (až −0,5 %). Znamenalo to, že banky centrálnej banke **platili** za to, že u nej mali odložené peniaze — akoby ti banka strhávala poplatok za zostatok na účte. Cieľ bol prinútiť banky, aby peniaze radšej požičiavali do ekonomiky, a odlepiť infláciu, ktorá sa vtedy plazila pri nule. Bol to bezprecedentný experiment: nikdy predtým veľká centrálna banka takto dlho neúčtovala záporný úrok." },
        { t: "ex", title: "💡 Reálny príklad: Volcker 1980 — sadzby takmer 20 %", x: "Legendárna kapitola menovej politiky: USA koncom 70. rokov trápila inflácia 13 – 14 % a nikto neveril, že ju štát zvládne. Šéf Fedu Paul Volcker vytiahol sadzby v roku 1980 – 81 až k **20 %** — hypotéky stáli vyše 18 %, ekonomika prešla dvojitou recesiou, nezamestnanosť presiahla 10 % a farmári na protest blokovali traktormi budovu Fedu.\n\nAle zabralo to: inflácia spadla do roku 1983 pod 3 % a nasledovali dve dekády stability. Volcker je dodnes symbol lekcie, že proti zakorenenej inflácii treba brutálnu brzdu — a centrálnu banku, ktorá ustojí hnev verejnosti." },
        { t: "warn", x: "Častý omyl: „centrálna banka zdvihla sadzby, takže inflácia klesne budúci mesiac“. Nie — [[menová politika|Menová politika]] pôsobí s oneskorením **12 – 24 mesiacov**. Sadzby dvíhané v roku 2022 naplno brzdili ekonomiku až v roku 2023 – 24. Centrálna banka preto musí konať podľa toho, kde bude inflácia o rok, nie kde je dnes — akoby šoférovala s pohľadom uprene do spätného zrkadla." },
        { t: "deep", title: "Neutrálna sadzba r*", x: "Ako centrálna banka vie, či práve brzdí, alebo pridáva plyn? Porovnáva sadzbu s takzvanou **neutrálnou sadzbou** (r-star, r*) — teoretickou úrovňou, pri ktorej politika ekonomiku ani nebrzdí, ani nestimuluje. Sadzba nad r* = brzda, pod r* = plyn.\n\nHáčik: r* nie je nikde napísané, dá sa len odhadovať — závisí od demografie, produktivity či globálneho dopytu po úsporách. Odhady pre USA sa pohybujú zhruba medzi 2,5 – 3,5 %, pre eurozónu nižšie, okolo 2 %. Preto sa ekonómovia dokážu vášnivo hádať, či je politika „reštriktívna“, aj keď sa zhodnú na všetkých číslach. Keď počuješ, že ECB „znížila sadzby na neutrálnu úroveň“, znamená to: prestala brzdiť, ale ešte nepridáva plyn." }
      ],
      quiz: [
        { q: "Inflácia beží na 8 % a ekonomika sa prehrieva. Čo urobí centrálna banka so sadzbami a prečo?",
          a: ["Zníži ich, aby ľuďom uľahčila splácanie drahších nákupov", "Zvýši ich — drahšie úvery ochladia dopyt a stlmia rast cien", "Nechá ich, sadzby s infláciou nesúvisia"],
          c: 1,
          why: "Vyššie sadzby zdražia požičiavanie, ľudia a firmy menej míňajú a investujú — dopyt ochladne a inflácia postupne klesá. To je brzda menovej politiky." },
        { q: "Čo znamenala záporná depozitná sadzba ECB (−0,5 %)?",
          a: ["Banky platili centrálnej banke za uložené peniaze — mali motiváciu radšej požičiavať do ekonomiky", "Klienti dostávali záporný úrok na hypotékach, banky im doplácali", "ECB vyplácala bankám bonus za držanie hotovosti"],
          c: 0,
          why: "Mínus znamenal poplatok za parkovanie peňazí v ECB. Cieľom bolo vytlačiť peniaze do úverov a ekonomiky v čase, keď sa inflácia plazila pri nule." },
        { q: "Prečo Volcker začiatkom 80. rokov vytiahol sadzby k 20 %, hoci tým vyvolal recesiu?",
          a: ["Chcel posilniť dolár pred voľbami", "Omylom — Fed vtedy nemal presné dáta o ekonomike", "Zakorenenú infláciu 13 – 14 % už miernejšie kroky nezrážali; tvrdá brzda bola cena za návrat stability"],
          c: 2,
          why: "Inflácia bola zažratá v očakávaniach ľudí aj firiem. Volcker ju zlomil len tým, že ukázal ochotu zniesť aj bolestivú recesiu — nasledovali dve dekády nízkej inflácie." }
      ],
      faq: [
        { q: "Prečo je z troch sadzieb ECB najdôležitejšia práve depozitná?",
          a: "Od čias QE majú banky v systéme obrovský prebytok peňazí, takže od ECB si takmer nepotrebujú požičiavať — skôr riešia, kam prebytok uložiť. Cenu peňazí na trhu preto v praxi kotví úrok, ktorý dostanú za uloženie v ECB, teda depozitná sadzba. Hlavná refinančná sadzba bývala kľúčová pred rokom 2008." },
        { q: "Ako presne zvýšenie sadzby „ochladí dopyt“? Veď väčšina ľudí úver nemá.",
          a: "Kanálov je viac naraz: noví dlžníci si požičajú menej alebo vôbec, firmy odložia investície, existujúcim dlžníkom s pohyblivými sadzbami stúpnu splátky, sporenie začne konkurovať míňaniu a klesajú aj ceny aktív, takže ľudia sa cítia chudobnejší. Stačí, aby pribrzdila časť ekonomiky — spomalenie sa reťazovo prenesie na všetkých." },
        { q: "Môžu byť sadzby záporné aj pre bežných ľudí?",
          a: "Výnimočne áno. V ére záporných sadzieb účtovali niektoré banky v Nemecku či Švajčiarsku firmám a bohatým klientom „poplatok za vklad“, a v Dánsku sa krátko objavili dokonca hypotéky so záporným úrokom. Na Slovensku sa to bežných klientov nedotklo — banky si záporný úrok netrúfli preniesť na drobných sporiteľov." },
        { q: "Kto konkrétne rozhodne, že sa sadzba zmení?",
          a: "V eurozóne Rada guvernérov ECB (šéfovia národných centrálnych bánk vrátane guvernéra NBS plus Výkonná rada), v USA výbor FOMC. Hlasuje sa na plánovaných zasadnutiach; v kríze vedia rozhodnúť aj mimoriadne cez telefón — ako v marci 2020, keď Fed zrazil sadzby k nule v nedeľu večer." }
      ],
      cards: [
        { f: "Základná úroková sadzba", b: "Cena peňazí: úrok, za ktorý si banky požičiavajú od centrálnej banky / ukladajú u nej. Od nej sa odvíjajú všetky úroky v ekonomike." },
        { f: "Inflácia vysoko vs. recesia — čo robí CB?", b: "Inflácia → sadzby hore (brzda dopytu). Recesia → sadzby dole (plyn: lacnejšie úvery rozhýbu ekonomiku)." },
        { f: "Cyklus 2022 – 23 v číslach", b: "Fed: z 0 – 0,25 % na 5,25 – 5,5 % za ~18 mesiacov. ECB: depozitná z −0,5 % na 4,0 % — najrýchlejšie zvyšovanie v jej histórii." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m03-t03",
      title: "Transmisia: ako sadzba ECB určí tvoju hypotéku aj sporenie",
      minutes: 8,
      sum: "Áno — sadzby ECB a Fedu naozaj určujú, koľko zaplatíš za hypotéku a koľko dostaneš na vklade. Nie priamo, ale cez medzibankový trh a EURIBOR, s oneskorením mesiacov a s maržou banky. Úvery pritom zdražujú rýchlejšie, než rastú úroky na vkladoch.",
      blocks: [
        { t: "p", x: "Toto je otázka, kvôli ktorej väčšina ľudí vôbec začne riešiť centrálne banky: **určuje sadzba ECB (alebo Fedu) aj úrok, ktorý platím svojej banke?** Odpoveď je áno — ale nie priamo a nie hneď. Cesta z Frankfurtu do tvojej splátky sa volá [[transmisný mechanizmus|Transmisný mechanizmus]] a má tri kroky." },
        { t: "h", x: "Krok 1: ECB určí cenu peňazí pre banky" },
        { t: "p", x: "ECB nastaví [[depozitnú sadzbu|Depozitná sadzba]] — koľko dostane banka za peniaze uložené cez noc v centrálnej banke. Tým určí, čo je pre banku „bezrizikový zárobok“. Žiadna banka nepožičia peniaze niekomu inému lacnejšie, než koľko zarobí bez rizika u ECB. Táto sadzba je teda podlaha pre celý trh." },
        { t: "h", x: "Krok 2: trh to prenesie do EURIBORU" },
        { t: "p", x: "Banky si peniaze požičiavajú aj medzi sebou a cena týchto pôžičiek je [[EURIBOR]]. Ten kopíruje sadzbu ECB — a čo je dôležité, **kopíruje ju dopredu**: keď trh čaká zvyšovanie, EURIBOR stúpne ešte pred samotným rozhodnutím ECB. Preto hypotéky zdražujú niekedy skôr, než ECB vôbec zasadne." },
        { t: "h", x: "Krok 3: banka pridá maržu a predá ti to" },
        { t: "p", x: "Tvoja banka si k trhovej cene peňazí pripočíta maržu (za riziko, náklady a zisk) a to je úrok, ktorý dostaneš. Zjednodušene: **úrok tvojej hypotéky ≈ trhová sadzba + marža banky**." },
        { t: "ex", title: "💡 Reálny príklad: čo to spravilo so slovenskými hypotékami", x: "**2021:** ECB má sadzby na dne (depozitná −0,5 %), hypotéky na Slovensku sa dávajú za **~1 %**. Pri úvere 150 000 € na 25 rokov je splátka zhruba **565 €**.\n\n**2023 – 24:** ECB vytiahne depozitnú sadzbu na **4 %**, nové hypotéky sú za **~4 %**. Rovnaký úver 150 000 € na 25 rokov: splátka zhruba **792 €**.\n\nRozdiel je **vyše 220 € mesačne** — pri nezmenenom úvere, len kvôli rozhodnutiam v Frankfurte. Presne toto zažili tisíce slovenských domácností pri refixácii. A za celé obdobie splácania to znamená desiatky tisíc eur navyše." },
        { t: "h", x: "Prečo sa sporiace účty dvíhajú pomalšie" },
        { t: "p", x: "Keď sadzby rástli, hypotéky zdraželi behom mesiacov — ale úroky na bežných účtoch zostávali dlho takmer nulové. Nie je to konšpirácia, je to biznis: banka zvýši úrok na vkladoch len vtedy, keď potrebuje peniaze získať alebo udržať. Slovenské banky mali vkladov dostatok, takže nemuseli súťažiť. Rozdiel medzi tým, čo inkasujú z úverov, a tým, čo platia za vklady, je ich [[úroková marža|Úroková marža]] — hlavný zdroj zisku. Preto v rokoch 2023 – 24 hlásili banky rekordné zisky." },
        { t: "warn", x: "Praktický dôsledok: **úroky sa oplatí aktívne hľadať**. Rozdiel medzi bežným účtom (takmer 0 %) a termínovaným vkladom či sporiacim účtom v inej banke môže byť aj niekoľko percent ročne. Banka ti sama od seba viac neponúkne." },
        { t: "region",
          sk: "Väčšina hypoték má fixáciu na 1 – 10 rokov. Sadzbu ECB pocítiš naplno až pri refixácii — vtedy sa splátka prepočíta na aktuálne trhové sadzby. Do tej doby ťa fixácia chráni (alebo ti bráni využiť pokles).",
          eu: "V južnej Európe (Španielsko, Taliansko) sú bežné variabilné hypotéky naviazané priamo na EURIBOR — splátka sa tam mení každých pár mesiacov a domácnosti pocítili zvyšovanie sadzieb prakticky okamžite.",
          us: "Americká 30-ročná hypotéka je fixná na celú dobu splácania a naviazaná skôr na výnosy dlhodobých štátnych dlhopisov než priamo na sadzbu Fedu. Preto sa v USA dá pri poklese sadzieb kedykoľvek refinancovať — a preto tam po roku 2022 vznikol „lock-in efekt“ (viac v module Banky a úvery)."
        },
        { t: "deep", title: "Prečo transmisia trvá tak dlho", x: "Centrálni bankári hovoria, že menová politika pôsobí s „dlhými a premenlivými oneskoreniami“ — plný efekt zmeny sadzieb sa v ekonomike prejaví až o **12 až 24 mesiacov**.\n\nDôvod je reťaz: sadzba sa najprv premietne do nových úverov, potom sa mení správanie firiem a domácností (investície, nákupy), až potom sa hýbe zamestnanosť a nakoniec ceny. K tomu na Slovensku pribúda fixácia — časť domácností pocíti zmenu až o roky.\n\nZ toho plynie najťažší problém centrálneho bankovníctva: musíš brzdiť dnes na základe odhadu, aká bude inflácia o dva roky. Ak brzdíš pridlho, spôsobíš recesiu, ktorá nebola potrebná. Ak prestaneš príliš skoro, inflácia sa vráti. Riadiš auto, ktoré reaguje na volant až o dva roky — presne preto sa robia chyby a preto vzniká hospodársky cyklus (ďalší modul)." }
      ],
      quiz: [
        { q: "ECB zvýši sadzby. Kedy a ako to pocítiš na svojej hypotéke so 5-ročnou fixáciou?",
          a: ["Okamžite, splátka sa zmení hneď v ďalšom mesiaci", "Až pri refixácii — vtedy sa sadzba prestaví na aktuálnu trhovú úroveň", "Vôbec, fixná hypotéka sa nikdy nemení"],
          c: 1,
          why: "Fixácia ťa chráni len počas dohodnutého obdobia. Po jej skončení banka sadzbu prestaví podľa trhu — to je moment, keď transmisia dobehne aj teba." },
        { q: "Prečo banky dvíhajú úroky na vkladoch pomalšie než na úveroch?",
          a: ["Zakazuje im to NBS", "Chránia si úrokovú maržu a nemusia súťažiť, kým majú vkladov dosť", "Vklady nie sú napojené na trhové sadzby"],
          c: 1,
          why: "Marža medzi úrokom z úverov a úrokom na vkladoch je hlavný zisk banky. Vyšší úrok na vklade ponúkne len vtedy, keď o tvoje peniaze reálne súťaží." },
        { q: "Čo je EURIBOR?",
          a: ["Sadzba, za ktorú si banky navzájom požičiavajú — základ variabilných úverov v eurozóne", "Oficiálna sadzba, ktorou ECB požičiava vládam", "Priemerná inflácia v eurozóne"],
          c: 0,
          why: "EURIBOR vzniká na medzibankovom trhu, kopíruje očakávania sadzieb ECB a je referenciou pre variabilné hypotéky a firemné úvery." }
      ],
      faq: [
        { q: "Prečo banka nedvihne úrok na mojom bežnom účte, keď má peniaze od ECB za 4 %?",
          a: "Pretože nemusí. Bežný účet je pre banku najlacnejší zdroj peňazí a väčšina ľudí ho nemení. Ak chceš zaplatené, musíš peniaze presunúť tam, kde o ne banka súťaží — na termínovaný vklad, sporiaci účet inej banky alebo do štátnych dlhopisov či fondov peňažného trhu." },
        { q: "Oplatí sa pri raste sadzieb splácať hypotéku rýchlejšie?",
          a: "Závisí od porovnania: ak je tvoja sadzba vyššia, než čo vieš bezpečne zarobiť inde, mimoriadna splátka je istý „výnos“ vo výške úroku. Pri hypotéke za 1 % to bolo nezmyselné, pri 5 % už dáva zmysel. Do rozhodnutia ale patrí aj to, či máš železnú rezervu — tú míňať netreba." },
        { q: "Prečo hypotéky zdraželi ešte skôr, než ECB zdvihla sadzby?",
          a: "Lebo trh sa riadi očakávaniami. Keď je jasné, že zvyšovanie príde, EURIBOR a výnosy dlhopisov stúpnu vopred a banky podľa nich prestavia cenníky. Samotné rozhodnutie ECB potom už len potvrdí to, čo je v cenách dávno zapracované." },
        { q: "Sledujú americké sadzby aj európske hypotéky?",
          a: "Nepriamo. Fed ovplyvňuje globálne finančné podmienky, kurz eura a výnosy dlhopisov, takže silný pohyb v USA sa v Európe odzrkadlí. Ale tvoja slovenská hypotéka sa cenovo odvíja od ECB a EURIBORU, nie priamo od Fedu." }
      ],
      cards: [
        { f: "Transmisný mechanizmus", b: "Sadzba centrálnej banky → medzibankový trh (EURIBOR) → úroky úverov a vkladov v bankách → dopyt a inflácia. Trvá to 1 – 2 roky." },
        { f: "Ako sa počíta úrok tvojej hypotéky?", b: "Zjednodušene: trhová sadzba (odvodená od ECB) + marža banky." },
        { f: "Prečo vklady rastú pomalšie než úvery?", b: "Banka si chráni úrokovú maržu a nemusí o vklady súťažiť, kým jej ich ľudia nechávajú aj tak." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m03-t04",
      title: "QE a QT: „tlačenie peňazí“ pre pokročilých",
      minutes: 7,
      sum: "Keď sú sadzby na nule a treba viac, centrálna banka nakupuje dlhopisy za novovytvorené rezervy — to je QE. Stláča dlhodobé výnosy a dvíha ceny aktív. QT je opačný proces, ktorým sa peniaze zo systému sťahujú.",
      blocks: [
        { t: "p", x: "Sadzby sú na nule, ekonomika stále nejde. Čo teraz? Odpoveď z roku 2008 sa volá [[kvantitatívne uvoľňovanie|Kvantitatívne uvoľňovanie]] (QE) — nástroj, ktorý ľudia poznajú pod nálepkou „tlačenie peňazí“. Nie je to celkom presné, ale nie je to ani ďaleko od pravdy." },
        { t: "h", x: "Ako QE funguje" },
        { t: "p", x: "Centrálna banka nakúpi na trhu štátne (a niekedy aj firemné) dlhopisy a zaplatí za ne peniazmi, ktoré v tej chvíli vzniknú — pripíše ich ako rezervy na účty bánk. Žiadne bankovky sa netlačia, je to elektronická operácia. Efekt je dvojaký: **(1)** veľký kupec zdvihne ceny dlhopisov, čím stlačí ich výnosy (a s nimi aj dlhodobé úroky vrátane hypoték), **(2)** do systému pribudne likvidita." },
        { t: "ex", title: "💡 Reálny príklad: ako narástli súvahy", x: "Súvaha [[Fedu|Fed]] mala pred krízou 2008 zhruba **0,9 bilióna dolárov**. Po troch kolách QE a pandemickom nákupe dosiahla v apríli 2022 vrchol okolo **9 biliónov** — desaťnásobok. Následné QT ju do konca roka 2025 stiahlo na zhruba 6,6 bilióna; Fed ukončil sťahovanie peňazí 1. decembra 2025, keď sa na peňažnom trhu začala míňať likvidita.\n\n[[ECB]] šla podobnou cestou: program APP od roku 2015 a pandemický **PEPP** z roku 2020 v objeme okolo 1,85 bilióna eur. Práve PEPP držal počas covidu pod kontrolou výnosy talianskych a španielskych dlhopisov — bez neho hrozila opakovaná dlhová kríza." },
        { t: "h", x: "QT: keď sa peniaze sťahujú späť" },
        { t: "p", x: "[[Kvantitatívne sprísňovanie|Kvantitatívne sprísňovanie]] je opačný proces. Centrálna banka nechá nakúpené dlhopisy dobehnúť do splatnosti a peniaze, ktoré jej štát vráti, už znovu neinvestuje — likvidita zo systému mizne. Robí sa to potichu a pomaly, lebo prudké sťahovanie peňazí by trhmi otriaslo." },
        { t: "h", x: "Vedľajšie účinky, o ktorých sa hovorí menej" },
        { t: "list", items: [
          "**Ceny aktív hore.** Lacné peniaze a nízke výnosy dlhopisov hnali investorov do akcií a nehnuteľností. Roky 2009 – 2021 boli jedným z najdlhších býčích trhov v histórii.",
          "**Nerovnosť.** Z rastu cien aktív profituje ten, kto aktíva vlastní. Kto len sporí na účte, nezískal nič — a to je najčastejšia kritika QE.",
          "**Závislosť trhov.** Trhy si zvykli, že centrálna banka v kríze priskočí na pomoc (žargónom „Fed put“), čo zvádza k podstupovaniu väčšieho rizika.",
          "**Nejasný účinok na infláciu.** QE po roku 2008 spotrebné ceny prakticky nezdvihlo — peniaze zostali vo finančnom systéme. Keď však v roku 2020 QE sprevádzali priame transfery ľuďom, inflácia prišla."
        ]},
        { t: "note", x: "Preto neplatí jednoduchá rovnica „QE = inflácia“. Rozhoduje, či sa nové peniaze dostanú do reálnej spotreby, alebo zostanú medzi bankami a investormi." },
        { t: "deep", title: "Je QE naozaj tlačenie peňazí?", x: "Technicky nie celkom. QE vymieňa jedno aktívum za druhé: investor odovzdá dlhopis a dostane rezervy. Celkové bohatstvo sa nemení, mení sa jeho **forma** — z menej likvidnej na likvidnejšiu. Preto ekonómovia namietajú, že hovoriť o tlačení peňazí je nepresné.\n\nNa druhej strane tie rezervy predtým neexistovali a vznikli rozhodnutím centrálnej banky. Ak by centrálna banka nakúpené dlhopisy nikdy nepredala a štát ich priebežne roluje, hranica medzi „dočasnou operáciou“ a „trvalým financovaním štátu“ sa stiera.\n\nPravda je niekde uprostred a záleží na tom, či sa QE naozaj odvinie späť. Fed aj ECB svoje súvahy po roku 2022 skutočne zmenšovali — čo je argument, že šlo o dočasný nástroj, nie o skryté financovanie vlád." }
      ],
      quiz: [
        { q: "Čo centrálna banka pri QE reálne robí?",
          a: ["Tlačí nové bankovky a posiela ich vládam", "Nakupuje dlhopisy a platí za ne novovytvorenými rezervami", "Znižuje povinné minimálne rezervy bánk"],
          c: 1,
          why: "QE je elektronická operácia: nákup dlhopisov za nové rezervy. Cieľom je stlačiť dlhodobé výnosy a dodať likviditu, keď už sadzby nemajú kam klesať." },
        { q: "Prečo QE po roku 2008 nevyvolalo vysokú infláciu spotrebných cien?",
          a: ["Peniaze zostali vo finančnom systéme a zdvihli ceny aktív, nie ceny v obchodoch", "Centrálne banky ich hneď stiahli späť", "Objem bol príliš malý"],
          c: 0,
          why: "Nové peniaze skončili v cenách akcií a nehnuteľností. Až keď v roku 2020 pribudli priame transfery domácnostiam, prejavilo sa to v spotrebiteľských cenách." },
        { q: "Čo znamená QT (kvantitatívne sprísňovanie)?",
          a: ["Zvyšovanie základnej sadzby", "Zákaz nákupu dlhopisov", "Centrálna banka necháva dlhopisy dobehnúť do splatnosti a nenahrádza ich — likvidita zo systému mizne"],
          c: 2,
          why: "QT je opak QE: súvaha sa zmenšuje a peniaze sa zo systému sťahujú, zvyčajne pomaly, aby to neotriaslo trhmi." }
      ],
      faq: [
        { q: "Kde tie peniaze z QE vlastne skončili?",
          a: "Väčšinou ako rezervy bánk v centrálnej banke a v cenách aktív. Banky nemuseli požičiavať viac — dopyt po úveroch bol slabý — takže sa peniaze nedostali do reálnej ekonomiky tak, ako sa čakalo. Preto rástli akcie a byty, nie ceny potravín." },
        { q: "Môže centrálna banka na nakúpených dlhopisoch prerobiť?",
          a: "Áno a stalo sa to. Po zvýšení sadzieb v rokoch 2022 – 23 stratili staré dlhopisy s nízkym kupónom hodnotu a centrálne banky vykázali účtovné straty. Nie je to však ako krach firmy — centrálna banka nepotrebuje zisk a stratu vie účtovne uniesť, aj keď to znamená menej peňazí odvedených štátu." },
        { q: "Prečo sa hovorí, že QE zvyšuje nerovnosť?",
          a: "Pretože zdvihlo najmä ceny aktív. Kto vlastnil akcie a nehnuteľnosti, zbohatol; kto mal len úspory na účte, nezískal nič a navyše mu inflácia ukrajovala. Je to jedna z hlavných kritík posledných dvoch dekád menovej politiky." },
        { q: "Bude QE znova, keď príde ďalšia kríza?",
          a: "Veľmi pravdepodobne áno — je to dnes štandardný nástroj. Skúsenosť z rokov 2021 – 22 však centrálne banky naučila opatrnosti, najmä pri kombinácii QE s masívnymi vládnymi transfermi priamo domácnostiam." }
      ],
      cards: [
        { f: "Čo je QE?", b: "Nákup dlhopisov centrálnou bankou za novovytvorené rezervy — stláča dlhodobé výnosy a dodáva likviditu, keď sú sadzby na dne." },
        { f: "Prečo QE zvyšuje ceny akcií a nehnuteľností?", b: "Stlačí výnosy bezpečných dlhopisov, takže investori hľadajú výnos inde — v rizikovejších aktívach." },
        { f: "QT", b: "Opak QE: dlhopisy sa nechajú dobehnúť do splatnosti a nenahradia sa, likvidita sa sťahuje." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m03-t05",
      title: "Zasadnutia, forward guidance a reč bankárov",
      minutes: 7,
      sum: "Trhy nehýbe samotné rozhodnutie o sadzbách — to býva zacenené vopred. Hýbe nimi rozdiel oproti očakávaniam a tón komunikácie. Preto je forward guidance plnohodnotný nástroj a slová jastrab a holubica majú konkrétny obsah.",
      blocks: [
        { t: "p", x: "Osemkrát do roka zasadá [[FOMC]], každých šesť týždňov Rada guvernérov ECB. V ten deň sa zastaví finančný svet — a to aj vtedy, keď sa nakoniec nič nezmení. Prečo?" },
        { t: "h", x: "Rozhoduje prekvapenie, nie rozhodnutie" },
        { t: "p", x: "Trhy sú stroj na očakávania. Ak všetci čakajú zvýšenie o 0,25 % a presne to príde, ceny sa takmer nepohnú — informácia už bola **v cenách zapracovaná**. Trhmi pohne až rozdiel: nečakaný krok, zmenený tón alebo posunutý výhľad. Preto sa niekedy stane, že Fed sadzby zdvihne a akcie rastú (trh čakal ešte tvrdší krok), inokedy nechá sadzby na mieste a trh padá (čakalo sa uvoľnenie)." },
        { t: "h", x: "Forward guidance: keď sú nástrojom slová" },
        { t: "p", x: "[[Forward guidance]] je vedomé riadenie očakávaní rečou. Keď centrálna banka povie „sadzby zostanú nízke ešte dlhý čas“, firmy a domácnosti podľa toho plánujú — a menová politika účinkuje skôr, než sa čokoľvek reálne zmení. Mario Draghi v roku 2012 zachránil eurozónu jednou vetou o tom, že ECB urobí čokoľvek, čo bude treba. Nemusel minúť nič; stačilo, že mu trh uveril." },
        { t: "h", x: "Slovník, ktorý ti odomkne titulky" },
        { t: "list", items: [
          "**[[Jastrab]]** — bankár, ktorý presadzuje vyššie sadzby a tvrdší boj s infláciou. Jastrabí tón = sadzby vyššie alebo dlhšie hore.",
          "**[[Holubica]]** — bankár preferujúci nižšie sadzby a podporu ekonomiky. Holubičí tón = trh začne čakať skoršie znižovanie.",
          "**Dot plot** — graf Fedu, kde každý člen výboru anonymnou bodkou naznačí, kde vidí sadzby v ďalších rokoch. Trhy ho pitvajú po bodkách.",
          "**Data dependent** — „rozhodneme sa podľa dát“. V praxi to znamená, že centrálna banka si necháva otvorené dvere na oboch stranách."
        ]},
        { t: "ex", title: "💡 Ako čítať titulok: „Fed drží sadzby, ale signalizuje jastrabí postoj“", x: "Preklad: sadzby sa dnes nezmenili, ale Fed naznačil, že zostanú vysoké dlhšie, než trh dúfal.\n\nDôsledky, ktoré z toho vieš odvodiť: **(1)** hypotéky a úvery hneď tak nezlacnejú, **(2)** akcie — najmä technologické — pravdepodobne klesnú, lebo vyššie sadzby znižujú dnešnú hodnotu ich budúcich ziskov, **(3)** dolár posilní, lebo kapitál tečie za vyšším výnosom, **(4)** výnosy dlhopisov stúpnu.\n\nJedna veta v titulku, štyri konkrétne dopady. Presne toto je zmysel tohto modulu." },
        { t: "note", x: "Tlačová konferencia po zasadnutí býva dôležitejšia než samotné rozhodnutie. Jedna neopatrná formulácia dokáže s trhmi pohnúť viac než zmena sadzby — preto sú prejavy centrálnych bankárov písané s presnosťou na slovo." },
        { t: "deep", title: "Prečo centrálni bankári hovoria tak zvláštne", x: "Alan Greenspan, šéf Fedu v rokoch 1987 – 2006, to zhrnul do legendárnej vety: „Ak som vám bol zrozumiteľný, zrejme ste ma nepochopili správne.“ Zámerná hmlistosť mala nechať banke voľné ruky.\n\nModerné centrálne bankovníctvo šlo opačným smerom: transparentnosť, zverejňované zápisnice, dot ploty, projekcie. Dôvod je jednoduchý — keď trh rozumie reakčnej funkcii banky, ceny sa prispôsobia samy a menová politika funguje lepšie.\n\nMá to však aj odvrátenú stranu: príliš konkrétny sľub sa môže stať pascou. V roku 2021 centrálne banky opakovali, že sadzby ešte dlho nezdvihnú — a keď inflácia vybuchla, museli sľub zlomiť. Odvtedy sa vrátili k opatrnejšiemu „rozhodneme sa podľa dát“." }
      ],
      quiz: [
        { q: "Fed zvýši sadzby presne tak, ako trh čakal. Čo sa najpravdepodobnejšie stane s cenami akcií?",
          a: ["Prudko padnú", "Veľký pohyb nenastane — rozhodnutie už bolo zacenené", "Prudko vzrastú"],
          c: 1,
          why: "Očakávané rozhodnutia sú v cenách vopred. Trhmi hýbe prekvapenie — rozdiel oproti konsenzu, alebo zmena tónu." },
        { q: "Čo je forward guidance?",
          a: ["Predpoveď HDP na budúci rok", "Riadenie očakávaní trhu komunikáciou o budúcich krokoch", "Zoznam bánk pod dohľadom"],
          c: 1,
          why: "Slová sú plnohodnotný nástroj: keď trh uverí sľubu o budúcich sadzbách, prispôsobí ceny hneď — aj bez reálnej zmeny sadzieb." },
        { q: "„Jastrabí“ postoj znamená, že bankár presadzuje...",
          a: ["nižšie sadzby a podporu zamestnanosti", "vyššie sadzby a tvrdší boj s infláciou", "zrušenie hotovosti"],
          c: 1,
          why: "Jastrab = tvrdšia menová politika (vyššie sadzby). Holubica = mäkšia (nižšie sadzby, podpora rastu)." }
      ],
      faq: [
        { q: "Ako sa dá zistiť, čo trh očakáva?",
          a: "Z cien úrokových derivátov — existujú nástroje ako FedWatch, ktoré z nich prepočítavajú pravdepodobnosť jednotlivých krokov. Bežný človek to sledovať nemusí, ale je dobré vedieť, že „konsenzus trhu“ nie je názor komentátorov, ale číslo odvodené z reálnych obchodov." },
        { q: "Prečo sa akcie hýbu, keď centrálna banka len rozpráva?",
          a: "Lebo hodnota akcie je súčtom očakávaných budúcich ziskov prepočítaných na dnešok. Keď sa zmení očakávaná úroková sadzba, zmení sa aj tento prepočet — a teda dnešná cena. Detailne v module Trhy v praxi." },
        { q: "Musím tieto zasadnutia sledovať?",
          a: "Ako investor rozhodne nie — dlhodobé investovanie na tom nestojí a snaha o časovanie podľa Fedu končí zvyčajne horšie než nič nerobiť. Ako človek, ktorý má hypotéku alebo plánuje úver, sa oplatí sledovať aspoň smerovanie sadzieb." },
        { q: "Prečo trhy reagujú na jedno slovo tak dramaticky?",
          a: "Pretože veľká časť objemu obchodov je algoritmická a reaguje na kľúčové formulácie v priebehu sekúnd. Ľudskí obchodníci potom reagujú na pohyb, ktorý algoritmy vyvolali. Prvá reakcia trhu preto býva prehnaná a často sa v ďalších dňoch koriguje." }
      ],
      cards: [
        { f: "Prečo trhy nereagujú na očakávané rozhodnutie?", b: "Je už zacenené. Trhmi hýbe rozdiel oproti očakávaniam a zmena tónu." },
        { f: "Jastrab vs. holubica", b: "Jastrab = za vyššie sadzby a tvrdší boj s infláciou. Holubica = za nižšie sadzby a podporu rastu." },
        { f: "Forward guidance", b: "Riadenie očakávaní slovami — účinkuje ešte skôr, než sa reálne niečo zmení." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m03-t06",
      title: "Prečo musí byť centrálna banka nezávislá",
      minutes: 6,
      sum: "Politici majú prirodzené pokušenie objednať si lacné peniaze pred voľbami a nechať infláciu na potom. Nezávislosť centrálnej banky tento cyklus prerušuje a ukotvuje očakávania. Turecko po roku 2021 ukázalo, čo sa deje, keď nezávislosť padne.",
      blocks: [
        { t: "p", x: "Prečo o úrokových sadzbách nerozhoduje vláda, ktorú si volíme, ale úradníci, ktorých nikto nevolil? Znie to nedemokraticky — a je za tým veľmi dobrý dôvod." },
        { t: "h", x: "Pokušenie, ktoré je silnejšie než dobrá vôľa" },
        { t: "p", x: "Predstav si politika pol roka pred voľbami. Nižšie sadzby znamenajú lacnejšie hypotéky, viac investícií, rýchlejší rast a spokojnejších voličov **hneď**. Inflácia, ktorú to spôsobí, príde až o rok či dva — teda po voľbách, a možno už za niekoho iného. Táto asymetria je taká silná, že sa jej ubráni málokto: krátkodobý zisk je istý a viditeľný, dlhodobá cena vzdialená a rozptýlená." },
        { t: "ex", title: "💡 Reálny príklad: Turecko 2021 – 2023", x: "Turecký prezident presadzoval nekonvenčnú tézu, že vysoké sadzby spôsobujú infláciu (celý zvyšok sveta tvrdí opak). Guvernérov centrálnej banky, ktorí nesúhlasili, postupne vymenil — za necelé štyri roky ich prešlo niekoľko.\n\nCentrálna banka sadzby **znižovala** napriek rastúcej inflácii. Výsledok: turecká líra stratila voči doláru väčšinu hodnoty, inflácia prekročila **85 % (október 2022)** a ľudia utekali k doláru, zlatu a nehnuteľnostiam.\n\nV roku 2023 prišiel obrat — nové vedenie centrálnej banky vytiahlo sadzby na desiatky percent, aby dôveru obnovilo. Náprava trvá roky a stojí oveľa viac, než čo sa dalo tým znižovaním získať." },
        { t: "h", x: "Ako sa nezávislosť zabezpečuje" },
        { t: "list", items: [
          "**Zákonná ochrana.** Nezávislosť ECB je zakotvená priamo v európskych zmluvách; vlády jej nesmú dávať pokyny a ECB nesmie financovať štáty.",
          "**Dlhé funkčné obdobia.** Prezident ECB má osemročný mandát bez možnosti opätovného vymenovania — nemá dôvod nikomu sa zavďačiť.",
          "**Jasný mandát.** Cieľ je vopred daný (cenová stabilita), takže sa dá kontrolovať, či ho banka plní. Nezávislosť teda nie je bezbrehá moc, ale nezávislosť v **spôsobe**, akým dosiahne zadaný cieľ.",
          "**Transparentnosť.** Zverejňované zápisnice, vypočutia v parlamente, tlačové konferencie — verejná kontrola bez politických pokynov."
        ]},
        { t: "note", x: "Ani zákon nechráni úplne. Verejný tlak na Fed zo strany americkej politiky bol v posledných rokoch opakovane veľmi hlasný. Nezávislosť napokon nestojí len na paragrafoch, ale na tom, že ju spoločnosť považuje za normu, ktorú sa neoplatí porušiť." },
        { t: "region",
          sk: "NBS je súčasťou Eurosystému, takže o sadzbách sa nerozhoduje v Bratislave. Guvernér NBS je členom Rady guvernérov ECB, kde hlasuje — no nie ako zástupca slovenskej vlády, ale v záujme celej eurozóny.",
          eu: "Nezávislosť ECB je jedna z najprísnejších na svete. Vznikla podľa vzoru nemeckej Bundesbanky, ktorej autorita bola priamym dôsledkom weimarskej hyperinflácie.",
          us: "Fed je nezávislý, ale zodpovedá sa Kongresu a jeho šéfa navrhuje prezident. Vzťah medzi Bielym domom a Fedom býva napätý — a práve preto sa nezávislosť Fedu berie ako lakmusový papierik dôveryhodnosti dolára."
        },
        { t: "deep", title: "Nezávislosť je vlastne investícia do dôveryhodnosti", x: "Ekonómovia to volajú problém časovej nekonzistentnosti (Kydland a Prescott zaň dostali Nobelovu cenu). Vláda má vždy motiváciu sľúbiť nízku infláciu, a potom ju predsa len trochu pustiť, lebo krátkodobo to pomôže rastu. Ľudia to však vedia dopredu, a preto sľubu neveria — a vyššie inflačné očakávania si zabudujú do miezd a cien. Výsledkom je vyššia inflácia bez akéhokoľvek zisku pre ekonomiku.\n\nNezávislá centrálna banka tento kruh pretína. Keď má zákonom daný mandát a nie je odvolateľná za nepopulárne kroky, jej sľubu sa dá veriť. Ušetrí sa tak inflácia, ktorú by inak platili všetci — a to bez toho, aby musela čokoľvek reálne urobiť.\n\nPreto ekonómovia sledujú útoky na nezávislosť centrálnych bánk s takou nervozitou. Dôveryhodnosť sa buduje dekády a dá sa zničiť za jedno volebné obdobie." }
      ],
      quiz: [
        { q: "Prečo majú politici pokušenie tlačiť na nižšie sadzby?",
          a: ["Prínos (rast, spokojní voliči) je okamžitý, kým inflácia príde až o rok či dva — často po voľbách", "Nižšie sadzby zvyšujú výber daní", "Zákon im to prikazuje"],
          c: 0,
          why: "Táto asymetria medzi okamžitým ziskom a odloženou cenou je presne dôvod, prečo je rozhodovanie o sadzbách zverené nezávislej inštitúcii." },
        { q: "Čo sa stalo v Turecku po roku 2021, keď centrálna banka znižovala sadzby napriek vysokej inflácii?",
          a: ["Inflácia klesla podľa plánu", "Líra prudko stratila hodnotu a inflácia prekročila 85 %", "Nič zvláštne, ekonomika rástla"],
          c: 1,
          why: "Klasický príklad, čo sa stane, keď menovú politiku prevezme politika. Náprava potom stojí oveľa viac než pôvodný krátkodobý zisk." },
        { q: "Nezávislosť centrálnej banky znamená, že...",
          a: ["si sama určuje cieľ aj mandát", "je nezávislá v spôsobe, ako dosiahnuť cieľ daný zákonom, no je verejne kontrolovateľná", "nikomu sa nezodpovedá"],
          c: 1,
          why: "Cieľ (cenová stabilita) je daný zákonom a plnenie sa dá kontrolovať. Nezávislosť sa týka nástrojov a načasovania, nie bezbrehej moci." }
      ],
      faq: [
        { q: "Nie je nedemokratické, aby o sadzbách rozhodovali nevolení ľudia?",
          a: "Je to vedomé rozhodnutie demokratickej väčšiny: parlamenty prijali zákony, ktoré právomoc delegovali odborníkom s jasným mandátom. Podobne fungujú aj súdy či regulátori. Cieľ určuje politika, nástroje odborníci — a plnenie sa verejne kontroluje." },
        { q: "Môže vláda guvernéra odvolať, ak sa jej rozhodnutia nepáčia?",
          a: "V EÚ prakticky nie — členov Rady guvernérov možno odvolať len pre neschopnosť či vážne pochybenie, nie za rozhodnutia o sadzbách, a spor rieši Súdny dvor EÚ. Práve to je jadro nezávislosti." },
        { q: "Ako sa nezávislosť prejaví na mne?",
          a: "Cez stabilitu. Keď trh verí, že centrálna banka infláciu ustráži, dlhodobé úroky sú nižšie a mena stabilnejšia — takže tvoja hypotéka je lacnejšia a úspory si držia hodnotu. Turecký scenár znamená opak: drahé úvery, prchajúca mena a útek k cudzej mene." },
        { q: "Existuje riziko, že bude centrálna banka nezávislá až príliš?",
          a: "Je to legitímna otázka. Kritici namietajú, že QE malo obrovské rozdeľovacie dôsledky (ceny aktív, nerovnosť), o ktorých by mala rozhodovať volená politika. Preto sa dnes kladie väčší dôraz na transparentnosť a vypočutia v parlamentoch — nezávislosť má byť podmienená verejnou zodpovednosťou." }
      ],
      cards: [
        { f: "Prečo musí byť centrálna banka nezávislá?", b: "Politici majú pokušenie objednať lacné peniaze pred voľbami a nechať infláciu na potom. Nezávislosť tento cyklus pretína a ukotvuje očakávania." },
        { f: "Turecko 2021 – 23", b: "Politický tlak na znižovanie sadzieb pri vysokej inflácii → prepad líry a inflácia nad 85 %." },
        { f: "Čo nezávislosť neznamená", b: "Nie je to bezbrehá moc: cieľ určuje zákon, plnenie sa verejne kontroluje. Nezávislé sú nástroje a načasovanie." }
      ]
    }
  ]
});
