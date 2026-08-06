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
        { t: "p", x: "**[[Fed]]** (Federal Reserve, založený 1913 po sérii bankových paník) je centrálna banka USA. Má **duálny mandát**: cenovú stabilitu a zároveň maximálnu zamestnanosť — musí vyvažovať oboje. O sadzbách rozhoduje výbor [[FOMC]] na zasadnutiach **8× ročne**. Na čele stojí od roku 2018 Jerome Powell (funkčné obdobia sa, samozrejme, menia — dôležitejšia než meno je funkcia)." },
        { t: "p", x: "**[[ECB]]** (Európska centrálna banka, 1998, sídlo Frankfurt) riadi euro. Primárny cieľ má len jeden: **cenovú stabilitu** — zamestnanosť je až za ňou. Rozhoduje **Rada guvernérov**: šéfovia národných centrálnych bánk krajín eurozóny plus šesťčlenná Výkonná rada. Od roku 2019 ju vedie Christine Lagardová." },
        { t: "p", x: "**[[NBS]]** (Národná banka Slovenska) prestala mať vlastnú menovú politiku vstupom do eurozóny **1. 1. 2009** — odvtedy je súčasťou Eurosystému. Neznamená to, že je bezmocná: guvernér NBS sedí v Rade guvernérov ECB a **spolurozhoduje o sadzbách pre celú eurozónu**. A doma NBS dohliada na slovenské banky, poisťovne či dôchodkové spoločnosti." },
        { t: "ex", title: "💡 Reálny príklad: marec 2023, veriteľ poslednej inštancie v akcii", x: "Keď v marci 2023 skolabovala americká Silicon Valley Bank, vkladatelia začali v panike vyberať peniaze aj z ďalších bánk. Fed v priebehu dní spustil program, cez ktorý bankám požičal desiatky miliárd dolárov proti zástave dlhopisov — a panika sa zastavila skôr, než stihla položiť zdravé banky.\n\nPresne na toto centrálna banka existuje: v momente, keď si nikto nepožičia od nikoho, ona požičať môže — peniaze totiž vie vytvoriť. Bez tejto poistky by sa každá väčšia panika menila na kolaps celého systému, ako v roku 1907 v USA. Práve tá panika viedla o šesť rokov neskôr k založeniu Fedu." },
        { t: "region",
          sk: "NBS sídli v Bratislave v najvyššej budove širokého okolia. Sadzby sama neurčuje, ale jej guvernér o nich hlasuje vo Frankfurte — a NBS drží dohľad nad našimi bankami a finančným trhom.",
          eu: "ECB je nadnárodný unikát: jedna menová politika pre 20 štátov s rôznymi vládami, dlhmi a ekonomikami. Preto sú jej rozhodnutia vždy kompromisom.",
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
        { t: "ex", title: "💡 Reálny príklad: 2022 – 23, najprudšie brzdenie modernej éry", x: "Keď inflácia v roku 2022 vystrelila k 10 %, centrálne banky dupli na brzdu silou, akú nikto mladší ako 40 rokov nezažil. **Fed** zdvihol sadzby z 0 – 0,25 % na **5,25 – 5,50 %** za približne 18 mesiacov (marec 2022 – júl 2023). **ECB** zvýšila depozitnú sadzbu z **−0,5 % na 4,0 %** medzi júlom 2022 a septembrom 2023 — najrýchlejšie zvyšovanie v jej histórii.\n\nVýsledok: inflácia v eurozóne klesla z vrcholu 10,6 % (október 2022) späť k 2 % v roku 2024 — a od júna 2024 začala ECB sadzby postupne znižovať, Fed nasledoval od septembra. Ekonomika pritom nespadla do hlbokej recesie, čomu sa hovorí [[mäkké pristátie|Mäkké pristátie]]. Brzda teda zabrala — ale zaplatili ju dlžníci: o tom, ako presne, je ďalšia téma." },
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

    // __NEXT__
  ]
});
