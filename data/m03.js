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

    // __NEXT__
  ]
});
