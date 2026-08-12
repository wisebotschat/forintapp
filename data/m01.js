// WallStreet — Modul 1: Peniaze — základy
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m01",
  order: 1,
  icon: "💰",
  title: "Peniaze — základy",
  desc: "Čo sú peniaze, prečo fungujú, ako vznikajú a koľko ich vlastne je.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m01-t01",
      title: "Čo sú peniaze a prečo im veríme",
      minutes: 6,
      sum: "Peniaze plnia tri úlohy: prostriedok výmeny, účtovná jednotka a uchovávateľ hodnoty. Fungujú len vďaka spoločnej dôvere — samotný papier ani čísla v banke hodnotu nemajú, hodnotu im dáva to, že ich prijme každý.",
      blocks: [
        { t: "p", x: "Celá táto appka je o peniazoch — tak si najprv ujasnime, čo to vlastne je. Znie to ako banálna otázka, ale odpoveď je prekvapivo hlboká: peniaze sú **spoločenská dohoda**. Papierik s číslom 50 má hodnotu len preto, lebo všetci veríme, že ho zajtra niekto prijme ako platbu." },
        { t: "h", x: "Tri úlohy, ktoré peniaze musia plniť" },
        { t: "list", items: [
          "**Prostriedok výmeny** — namiesto výmeny tovaru za tovar platíš peniazmi, ktoré prijme každý.",
          "**Účtovná jednotka** — všetko sa dá oceniť rovnakou mierkou: rožok za 0,20 €, byt za 200 000 €. Vieš okamžite porovnávať hodnoty.",
          "**Uchovávateľ hodnoty** — dnešnú prácu si môžeš odložiť na neskôr. Zarobíš v auguste, minieš v decembri."
        ]},
        { t: "p", x: "Prečo peniaze vôbec vznikli? Predstav si svet bez nich — čistú výmenu tovarov, teda [[barter|Barter]]. Rybár chce chlieb, ale pekár nechce ryby. Tomu sa hovorí **problém dvojitej zhody potrieb**: obchod prebehne, len keď obaja chcú presne to, čo má ten druhý. Peniaze tento problém riešia — ryby predáš komukoľvek a chlieb kúpiš od kohokoľvek." },
        { t: "ex", title: "💡 Reálny príklad: peniaze vznikajú aj vo väzení", x: "V amerických väzniciach sú peniaze zakázané — a predsa tam vždy nejaké vzniknú. Roky fungovali ako mena cigarety, a keď v roku 2004 federálne väznice zakázali fajčenie, väzni spontánne prešli na... vrecká s makrelou z väzenského bufetu. Makrela mala stabilnú cenu (okolo 1 dolára), dala sa skladovať a takmer nikto ju nechcel jesť — ideálna „minca“.\n\nPresne takto vznikajú peniaze: komunita si sama vyberie, čomu bude veriť. Nepotrebuje na to zákon — ale zákon dôveru výrazne posilňuje." },
        { t: "p", x: "A prečo veríme práve euru či doláru? Tri dôvody: **(1)** štát ich vyhlásil za [[zákonné platidlo|Zákonné platidlo]], takže nimi zaplatíš kdekoľvek, **(2)** štát v nich vyberá dane — dopyt po mene je garantovaný zákonom, **(3)** centrálna banka stráži, aby ich hodnota neklesala prirýchlo (tomu sa venuje celý modul Centrálne banky)." },
        { t: "region",
          sk: "Platíme eurom od 1. januára 2009, dovtedy slovenskou korunou. Euro nám „stráži“ [[ECB]] vo Frankfurte spolu s [[NBS]] v Bratislave.",
          eu: "Euro používa 21 krajín eurozóny (naposledy sa pridalo Bulharsko 1. 1. 2026) — najväčší menový experiment histórie: jedna mena a jedna menová politika pre 21 rôznych vlád a rozpočtov.",
          us: "Dolár je navyše **svetová rezervná mena** — tvorí zhruba 57 % rezerv centrálnych bánk sveta (IMF, začiatok 2026) a platí sa ním väčšina svetového obchodu. To dáva USA obrovskú výhodu: celý svet chce ich menu."
        },
        { t: "note", x: "Keď sa dôvera v menu zlomí, peniaze prestanú fungovať zo dňa na deň — ľudia prejdú na barter, cudzie meny či zlato. Presne to sa deje pri [[hyperinflácii|Hyperinflácia]] (rozoberieme v module Inflácia)." },
        { t: "deep", title: "Najslabšia z troch úloh", x: "Moderné peniaze plnia prvé dve úlohy skvele, ale tretiu — uchovávateľ hodnoty — len priemerne. Už pri [[inflácii|Inflácia]] 2 % ročne stratí hotovosť za 35 rokov polovicu kúpnej sily.\n\nPreto skúsení ľudia držia v peniazoch len malú časť majetku a zvyšok v aktívach, ktoré infláciu dlhodobo prežijú: akcie, nehnuteľnosti, podiely vo firmách. Peniaze ber ako **krv obehu**, nie ako **trezor**. Táto myšlienka sa ti vráti v moduloch o investovaní." }
      ],
      quiz: [
        { q: "Prečo má 50-eurová bankovka hodnotu?",
          a: ["Je krytá zlatom v trezore ECB", "Všetci veríme, že ju ostatní prijmú, a štát ju vyžaduje ako platidlo aj pri daniach", "Papier a tlač bankovky stoja približne 50 €"],
          c: 1,
          why: "Moderné meny nie sú kryté zlatom a výroba bankovky stojí pár centov. Hodnota stojí na dôvere a na tom, že štát menu vynucuje (zákonné platidlo, dane)." },
        { q: "Rybár chce chlieb, ale pekár nechce ryby. Ako sa volá tento problém?",
          a: ["Problém dvojitej zhody potrieb", "Cantillonov efekt", "Problém čierneho pasažiera"],
          c: 0,
          why: "Barter funguje, len keď obe strany chcú presne to, čo ponúka tá druhá. Peniaze tento problém riešia — preto vznikli." },
        { q: "Ktorú zo svojich troch úloh plnia moderné peniaze najhoršie?",
          a: ["Prostriedok výmeny", "Účtovná jednotka", "Uchovávateľ hodnoty"],
          c: 2,
          why: "Inflácia kúpnu silu peňazí postupne požiera, preto sa na dlhodobé uchovanie hodnoty používajú skôr aktíva ako akcie či nehnuteľnosti." }
      ],
      faq: [
        { q: "Sú peniaze na mojom bankovom účte „skutočné“ peniaze?",
          a: "Áno — dnes je to dokonca väčšina všetkých peňazí. Fyzické bankovky tvoria len zhruba desatinu peňazí, zvyšok sú elektronické záznamy v bankách. Právne je vklad tvoja pohľadávka voči banke — banka ti tie peniaze dlhuje. Preto existuje ochrana vkladov do 100 000 € (viac v module Banky a úvery)." },
        { q: "Prečo sa nedá vrátiť k plateniu zlatom?",
          a: "Dalo by sa, ale malo by to veľké nevýhody: množstvo zlata rastie pomaly a nepredvídateľne podľa ťažby, takže ekonomika by nemala pružnú menu na riešenie kríz. Detailne to rozoberáme v ďalšej téme o zlatom štandarde." },
        { q: "Čo bolo najstaršou formou peňazí?",
          a: "História pozná mušle, dobytok, soľ či obrovské kamenné kotúče na ostrove Yap. Prvé mince razili v Lýdii (dnešné Turecko) okolo roku 600 pred n. l. Spoločný menovateľ všetkých foriem: vzácnosť, trvácnosť a dôvera komunity." },
        { q: "Prečo majú niektoré krajiny „silnú“ a iné „slabú“ menu?",
          a: "Sila meny odráža dôveru: stabilné inštitúcie, nízku infláciu, silnú ekonomiku. Preto sú dolár, euro či švajčiarsky frank žiadané po celom svete, kým meny krajín s vysokou infláciou nechce držať nikto. Kurzom mien sa venuje modul Veľký obraz." }
      ],
      cards: [
        { f: "Tri úlohy peňazí?", b: "1) Prostriedok výmeny, 2) účtovná jednotka, 3) uchovávateľ hodnoty." },
        { f: "Prečo funguje mena, ktorá nie je ničím krytá?", b: "Stojí na dôvere — a štát ju robí zákonným platidlom a vyberá v nej dane, takže dopyt po nej je garantovaný." },
        { f: "Problém dvojitej zhody potrieb", b: "Pri bartri musia obe strany chcieť presne to, čo má tá druhá. Peniaze tento problém riešia — preto vznikli." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m01-t02",
      title: "Od zlata k fiat mene: krátka história",
      minutes: 7,
      sum: "Peniaze prešli cestou od zlatých mincí cez bankovky kryté zlatom až po dnešné fiat meny, ktoré nie sú kryté ničím okrem dôvery. Zlom nastal v roku 1971, keď USA zrušili výmenu dolárov za zlato.",
      blocks: [
        { t: "p", x: "Aby si pochopil dnešné peniaze, potrebuješ vedieť, ako sme sa k nim dostali. Je to príbeh v troch krokoch: **kov → papier krytý kovom → čistý papier**." },
        { t: "h", x: "Krok 1: hodnota v samotnej minci" },
        { t: "p", x: "Tisíce rokov boli peniazmi drahé kovy — zlaté a strieborné mince. Hodnota bola v materiáli: roztavená minca mala takmer rovnakú cenu ako minca. Panovníci síce mince občas „riedili“ lacnejšími kovmi — a spôsobovali tým prvé inflácie — ale princíp bol jasný: peniaze = vzácny kov." },
        { t: "h", x: "Krok 2: papier ako potvrdenka za zlato" },
        { t: "p", x: "Nosiť zlato je nepraktické a nebezpečné. Ľudia si ho ukladali u zlatníkov a neskôr v bankách, ktoré im vydali **potvrdenku**. Časom sa začalo platiť rovno potvrdenkami — a bola na svete bankovka. Vznikol [[zlatý štandard|Zlatý štandard]]: každá bankovka bola prísľubom konkrétneho množstva zlata v trezore." },
        { t: "p", x: "Po druhej svetovej vojne dostal systém pevné pravidlá. Dohoda z [[Bretton Woods]] (1944): dolár je naviazaný na zlato (35 dolárov za uncu) a ostatné meny sú naviazané na dolár. Dolár sa tak stal stredom svetového finančného systému — a je ním dodnes." },
        { t: "h", x: "Krok 3: Nixonov šok a čistý papier" },
        { t: "p", x: "Systém mal chybu: USA míňali viac, než dokázali kryť zlatom (vojna vo Vietname, sociálne programy), a krajiny začali húfne meniť doláre za zlato. **15. augusta 1971** prezident Nixon výmenu dolárov za zlato „dočasne“ pozastavil. To dočasne trvá dodnes. Od roku 1971 žije celý svet — prvýkrát v histórii — výhradne na menách bez akéhokoľvek krytia, teda na type meny, ktorý voláme [[fiat mena|Fiat mena]]." },
        { t: "ex", title: "💡 Reálny príklad: čo urobil rok 1971 s dolárom", x: "V roku 1971 stála unca zlata **35 dolárov**. V lete 2026 sa obchodovala okolo **4 300 dolárov** — teda zhruba **stodvadsaťnásobok**.\n\nNeznamená to, že zlato je dnes stodvadsaťkrát užitočnejšie. Znamená to, že dolár oproti zlatu stratil vyše **99 %** svojej hodnoty.\n\nPresne taký je život fiat meny: pomaly (a občas rýchlo) stráca kúpnu silu. Prečo to centrálne banky do istej miery dokonca chcú, sa dozvieš v module Inflácia." },
        { t: "note", x: "Ceny zlata, akcií či mien sa menia každý deň — čísla v tejto appke sú preto vždy označené obdobím, ku ktorému platia (tu leto 2026). Ber ich ako ilustráciu rádu veľkosti, nie ako aktuálny kurz. Aktuálnu cenu si vždy over v reálnom čase." },
        { t: "p", x: "Slovo **fiat** je z latinčiny — „nech sa stane“. Fiat mena má hodnotu, lebo to štát nariadil a ľudia tomu veria. Nič viac za ňou nie je. Znie to desivo, ale má to obrovskú výhodu: množstvo peňazí sa dá riadiť podľa potrieb ekonomiky — v kríze pridať, pri prehrievaní ubrať." },
        { t: "region",
          sk: "Slovenská koruna vznikla 8. februára 1993 po rozdelení Česko-Slovenska a zanikla 31. decembra 2008 — od 1. januára 2009 platíme eurom (konverzný kurz 30,1260 Sk za euro). Odvtedy o našej menovej politike rozhoduje ECB, ktorej súčasťou je aj NBS.",
          eu: "Euro vzniklo 1. januára 1999 (najprv bezhotovostne), bankovky a mince prišli 1. januára 2002 — a platí dodnes. Je to fiat mena spravovaná ECB pre celú eurozónu.",
          us: "Dolár zaviedol zákon Coinage Act z 2. apríla 1792 a v obehu je nepretržite dodnes — patrí k najstarším stále používaným menám sveta. Krytie zlatom stratil v roku 1971, odvtedy je čistý fiat. Zároveň je svetovou rezervnou menou, takže jeho „tlačenie“ pocíti celý svet."
        },
        { t: "note", x: "Fiat mena nie je automaticky zlá — umožňuje hasiť krízy, čo zlatý štandard nevedel. Vyžaduje však disciplínu centrálnych bánk. Kde disciplína zlyhala, prišla vysoká inflácia — príklady uvidíš v module Inflácia." },
        { t: "deep", title: "Prečo sa k zlatu nevraciame", x: "Zlatý štandard znie lákavo — mena, ktorú vláda nemôže riediť. Má však vážne mínusy: **(1)** množstvo peňazí určuje ťažba zlata, nie potreby ekonomiky; **(2)** v kríze centrálna banka nemôže pomôcť — počas Veľkej hospodárskej krízy v 30. rokoch sa krajiny, ktoré sa zlata držali dlhšie, zotavovali pomalšie a bolestivejšie; **(3)** hrozí deflácia, ktorá je pre ekonomiku zákernejšia než mierna inflácia.\n\nPreto dnes zlatý štandard nepoužíva ani jedna krajina sveta. Zlato však nezmizlo: centrálne banky ho ďalej hromadia ako poistku (v posledných rokoch nakupujú najmä Čína, Poľsko či Turecko) a investori ho držia ako ochranu pred infláciou a krízami." }
      ],
      quiz: [
        { q: "Čo sa stalo 15. augusta 1971?",
          a: ["USA zrušili výmenu dolárov za zlato — svet prešiel na čisté fiat meny", "Bola podpísaná dohoda z Bretton Woods", "Zaviedlo sa euro"],
          c: 0,
          why: "Nixon „dočasne“ pozastavil výmenu dolárov za zlato. Odvtedy nie je žiadna významná mena krytá zlatom." },
        { q: "Čo znamenala dohoda z Bretton Woods (1944)?",
          a: ["Všetky meny sveta boli kryté striebrom", "Dolár bol naviazaný na zlato (35 $/unca) a ostatné meny na dolár", "Európa prijala spoločnú menu"],
          c: 1,
          why: "Bretton Woods spravil z dolára stred svetového finančného systému — postavenie, ktoré si drží dodnes." },
        { q: "Čím je krytá dnešná 100-eurová bankovka?",
          a: ["Zlatom v trezoroch ECB", "Štátnymi dlhopismi členských krajín", "Ničím — jej hodnota stojí na dôvere a postavení zákonného platidla"],
          c: 2,
          why: "Fiat mena nemá žiadne krytie. Funguje, kým ľudia veria, že si za ňu zajtra kúpia zhruba toľko čo dnes." }
      ],
      faq: [
        { q: "Nie sú nekryté peniaze jednoducho podvod?",
          a: "Nie je to podvod, je to dohoda — ale krehká. Fiat systém umožňuje riadiť ekonomiku (v kríze peniaze pridať, pri prehriatí ubrať), čo zlatý štandard nedokázal. Cena za to: systém stojí a padá na disciplíne centrálnych bánk. Keď disciplína zlyhá, príde vysoká inflácia — a tá je v histórii fiat mien pomerne častá." },
        { q: "Prečo centrálne banky stále kupujú zlato, keď meny už nie sú kryté?",
          a: "Ako poistku a diverzifikáciu rezerv. Zlato nie je záväzkom žiadneho štátu — nedá sa „vypnúť“ sankciami ani znehodnotiť cudzou politikou. Po roku 2022 nákupy zlata centrálnymi bankami výrazne zrýchlili." },
        { q: "Bola slovenská koruna krytá zlatom?",
          a: "Nie. Koruna (1993 – 2008) už bola fiat mena ako všetky moderné meny. NBS držala zlaté a devízové rezervy, ale nešlo o krytie v zmysle zlatého štandardu — výmenu bankoviek za zlato nikto negarantoval." },
        { q: "Čo znamená, že je dolár „svetová rezervná mena“?",
          a: "Centrálne banky a firmy po celom svete držia úspory a uzatvárajú obchody v dolároch — ropa, lodná doprava, dlhy rozvojových krajín. USA vďaka tomu majú lacnejšie pôžičky a veľký geopolitický vplyv. A svet zase pocíti každé rozhodnutie Fedu." }
      ],
      cards: [
        { f: "Bretton Woods (1944)", b: "Dolár naviazaný na zlato (35 $/unca), ostatné meny na dolár. Systém skončil v roku 1971." },
        { f: "Nixonov šok (1971)", b: "USA zrušili výmenu dolárov za zlato → celý svet odvtedy žije na nekrytých fiat menách." },
        { f: "Hlavná nevýhoda zlatého štandardu?", b: "Množstvo peňazí určuje ťažba zlata, nie potreby ekonomiky — v kríze sa nedá pružne pomôcť." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m01-t03",
      title: "Ako vznikajú nové peniaze",
      minutes: 7,
      sum: "Väčšinu nových peňazí netvorí štátna tlačiareň, ale komerčné banky: schválený úver znamená nové peniaze pripísané na účet a splátka istiny znamená ich zánik. Centrálna banka tlačí len hotovosť a nastavuje cenu peňazí.",
      blocks: [
        { t: "p", x: "Toto je možno najväčšie prekvapenie celej appky: **nové peniaze nevznikajú v štátnej tlačiarni**. Vyše 90 % peňazí vytvárajú obyčajné komerčné banky — vždy, keď niekomu schvália úver." },
        { t: "h", x: "Úver = nové peniaze" },
        { t: "p", x: "Keď ti banka schváli hypotéku 150 000 €, nestane sa to, čo si väčšina ľudí predstavuje. Banka **nezoberie** 150 000 € z vkladov iných klientov. Jednoducho ti na účet **pripíše** nových 150 000 € — klik, a v ekonomike je o 150 000 € viac. Úver vytvoril vklad, ktorý predtým neexistoval." },
        { t: "p", x: "Platí to aj naopak: keď úver splácaš, [[istina|Istina]] pri každej splátke **zaniká** — tie peniaze miznú z obehu. (Úrok nezaniká, ten je príjmom banky.) Množstvo peňazí v ekonomike preto dýcha: rastie, keď sa veľa požičiava, a klesá, keď sa viac spláca, než požičiava." },
        { t: "ex", title: "💡 Reálny príklad: kúpa bytu", x: "Banka ti pripíše hypotéku 150 000 € → zaplatíš predávajúcemu → on má o 150 000 € viac na účte vo svojej banke. V ekonomike práve pribudlo 150 000 € úplne nových peňazí.\n\nPočas 30 rokov splácania tieto peniaze postupne zanikajú — a banka si ako svoj príjem ponechá úroky, pri dnešných sadzbách pokojne 70 000 – 100 000 €. Preto banky chcú požičiavať: tvorba peňazí je ich biznis model." },
        { t: "h", x: "Čo banky brzdí, aby netvorili peniaze donekonečna" },
        { t: "list", items: [
          "**Dopyt** — niekto si musí chcieť požičať a veriť, že splatí.",
          "**Bonita klientov** — banka požičia len tomu, kto pravdepodobne splatí. Zlé úvery znamenajú jej vlastné straty.",
          "**Regulácia a kapitál** — banka musí držať vlastný kapitál v pomere k úverom ([[kapitálová primeranosť|Kapitálová primeranosť]]); na Slovensku to stráži NBS a ECB.",
          "**Cena peňazí** — [[základná úroková sadzba|Základná úroková sadzba]] centrálnej banky určuje, za koľko banky samy získavajú peniaze. Vyššia sadzba = drahšie úvery = menej požičiavania = pomalšia tvorba peňazí."
        ]},
        { t: "p", x: "A hotovosť? Bankovky a mince tlačí výhradne centrálna banka, ale tvoria len zhruba desatinu všetkých peňazí. Bankomat ti len mení elektronické peniaze za papierové — nové peniaze pri tom nevznikajú." },
        { t: "note", x: "Keď v správach počuješ, že „centrálna banka tlačí peniaze“, zvyčajne nejde o bankovky, ale o [[kvantitatívne uvoľňovanie|Kvantitatívne uvoľňovanie]] (QE) — nákup dlhopisov za novovytvorené rezervy. Rozoberieme v module Centrálne banky." },
        { t: "deep", title: "Učebnice vs. realita", x: "Staršie učebnice opisujú „multiplikátor vkladov“: banka vezme vklad 100 €, desatinu odloží ako rezervu a zvyšok požičia ďalej. Bank of England v roku 2014 v známom dokumente „Money creation in the modern economy“ potvrdila, že realita funguje **naopak**: banky najprv tvoria úvery (a tým vklady) a potrebné rezervy si zabezpečia potom. Úvery nelimitujú vklady — limituje ich kapitál, regulácia a ochota požičiavať.\n\nZaujímavý dôsledok: nové peniaze nevstupujú do ekonomiky rovnomerne. Najprv ich dostanú tí, ktorí majú prístup k úverom a aktívam — míňajú ich ešte pri starých cenách, takže na tvorbe peňazí relatívne získavajú. Hovorí sa tomu [[Cantillonov efekt|Cantillon efekt]]." }
      ],
      quiz: [
        { q: "Kde vzniká väčšina nových peňazí v modernej ekonomike?",
          a: ["V štátnej tlačiarni bankoviek", "V komerčných bankách pri poskytovaní úverov", "V mincovni pri razbe mincí"],
          c: 1,
          why: "Vyše 90 % peňazí sú elektronické vklady, ktoré vznikajú úvermi komerčných bánk. Hotovosť je len malá časť peňazí." },
        { q: "Čo sa deje s peniazmi, keď splácaš istinu úveru?",
          a: ["Banka ich požičia ďalšiemu klientovi", "Zanikajú — miznú z obehu", "Odchádzajú do centrálnej banky"],
          c: 1,
          why: "Tvorba peňazí úverom funguje aj opačne: splátka istiny peniaze ruší. Úrok si banka ponecháva ako svoj príjem." },
        { q: "Ako centrálna banka najsilnejšie ovplyvňuje, koľko nových peňazí banky vytvoria?",
          a: ["Určuje každej banke mesačný limit úverov", "Cez základnú úrokovú sadzbu — zdražuje či zlacňuje požičiavanie", "Tlačí menej bankoviek"],
          c: 1,
          why: "Vyššia sadzba znamená drahšie úvery, menší záujem o požičiavanie a pomalšiu tvorbu peňazí. To je jadro menovej politiky." }
      ],
      faq: [
        { q: "Takže banka mi požičiava peniaze, ktoré nemá? Nie je to podvod?",
          a: "Banka nepožičiava cudzie vklady — vytvára nové peniaze, čo je legálna a prísne regulovaná podstata moderného bankovníctva. Ručí vlastným kapitálom: keď úvery zlyhajú, straty idú z jej vrecka. Preto je pri požičiavaní opatrná a kontroluje ju NBS aj ECB. Čo sa stane, keď to zlyhá, rozoberáme v module Banky a úvery." },
        { q: "Prečo štát jednoducho nevytvorí peniaze pre všetkých?",
          a: "Lebo peniaze nie sú bohatstvo — bohatstvo sú tovary a služby, ktoré si za ne kúpiš. Keby každý dostal na účet milión, ceny by vyleteli (viac peňazí by naháňalo rovnaké množstvo tovarov). Presne tak vznikli všetky hyperinflácie histórie. Tvorba peňazí musí zhruba kopírovať rast ekonomiky." },
        { q: "Vytvára peniaze aj štát cez rozpočet?",
          a: "Bežne nie — štát hospodári cez dane a požičiavanie (dlhopisy), čím peniaze len presúva. Nové peniaze vznikajú, keď štátne dlhopisy skupuje centrálna banka (QE) alebo keď banky úverujú. Hranica medzi „požičiavaním“ a „tlačením“ sa však v krízach stiera — o tom modul Štát, dane a dlh." },
        { q: "Koľko percent peňazí je hotovosť?",
          a: "V eurozóne zhruba desatina. Zvyšok sú elektronické vklady v bankách. Peniaze sú dnes najmä „čísla v počítačoch“ — a je to úplne normálne." }
      ],
      cards: [
        { f: "Ako vzniká väčšina nových peňazí?", b: "Úvermi komerčných bánk — schválený úver pripíše na účet nový vklad. Splátka istiny peniaze zase ruší." },
        { f: "Koľko peňazí tvorí hotovosť?", b: "Len zhruba 10 %. Zvyšok sú elektronické vklady v bankách." },
        { f: "Cantillonov efekt", b: "Kto dostane nové peniaze ako prvý (bližšie k zdroju úverov), relatívne získava — míňa ešte pri starých cenách." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m01-t04",
      title: "Menová zásoba: koľko peňazí existuje",
      minutes: 6,
      sum: "Množstvo peňazí sa meria menovými agregátmi M0 až M3 — od hotovosti po termínované vklady. Viac peňazí neznamená automaticky infláciu: rozhoduje, kam nové peniaze tečú a ako rýchlo obiehajú.",
      blocks: [
        { t: "p", x: "Koľko peňazí vlastne existuje? Odpoveď závisí od toho, čo všetko za „peniaze“ považuješ — presne na to slúžia [[menové agregáty|Menové agregáty]] M0 až M3. Ber ich ako matriošku: každý širší obsahuje ten užší plus niečo navyše." },
        { t: "list", items: [
          "**M0 (menová báza)** — hotovosť v obehu + rezervy bánk v centrálnej banke. Jediné peniaze, ktoré tvorí priamo centrálna banka.",
          "**M1** — hotovosť + peniaze na bežných účtoch. Všetko, čím vieš zaplatiť okamžite.",
          "**M2** — M1 + termínované vklady so splatnosťou do 2 rokov a sporiace vklady s výpovednou lehotou do 3 mesiacov.",
          "**M3** — M2 + obchodovateľné „skoro-peniaze“: repo obchody, podielové listy fondov peňažného trhu a dlhové cenné papiere so splatnosťou do 2 rokov. Najširšia miera, ktorú sleduje ECB. (Presne podľa oficiálnej definície ECB — a zaujímavosť: vklady viazané nad 2 roky nie sú v žiadnom agregáte, ECB ich už berie ako investíciu, nie ako peniaze.)"
        ]},
        { t: "ex", title: "💡 Rádové čísla (jar 2026)", x: "**Eurozóna:** hotovosť v obehu ~1,6 bilióna €, M1 zhruba 10,5 bilióna € a M3 okolo 17 biliónov € (rástla tempom ~3 % ročne).\n\nVidíš ten pomer? Hotovosť je necelá desatina — peniaze sú dnes predovšetkým vklady.\n\n**USA:** M1 približne 19,4 bilióna $ a M2 na rekordných ~22,5 bilióna $." },
        { t: "h", x: "Ako to meria Amerika" },
        { t: "p", x: "USA používajú rovnakú logiku, ale s dvoma zvláštnosťami. Po prvé: [[Fed]] oficiálne sleduje len **M1 a M2** — agregát M3 prestal publikovať už v marci 2006 (usúdil, že nič navyše nehovorí). Po druhé: v **máji 2020** Fed zmenil definíciu M1 a zarátal do nej aj sporiace vklady. M1 tým cez noc vyskočila z ~5 na vyše 16 biliónov dolárov — nie preto, že by sa natlačili peniaze, ale preto, že sa zmenilo pravítko. Preto sú dnes americké M1 (~19,4 bil. $) a M2 (~22,5 bil. $) tak blízko pri sebe." },
        { t: "note", x: "Poučenie z toho: keď porovnávaš menové štatistiky medzi krajinami alebo v čase, vždy si over, ČO presne daný agregát obsahuje. Európska M1 a americká M1 dnes nie sú to isté — a graf americkej M1 s obrím skokom v roku 2020 nie je „hyperinflačné tlačenie“, ale zmena definície." },
        { t: "h", x: "Viac peňazí = inflácia?" },
        { t: "p", x: "Intuícia hovorí: viac peňazí → vyššie ceny. Dlhodobo na tom veľa je, ale krátkodobo to takto mechanicky nefunguje. Rozhodujú dve veci: **ako rýchlo peniaze obiehajú** ([[rýchlosť obehu peňazí|Rýchlosť obehu peňazí]] — koľkokrát sa jedno euro za rok otočí) a **kam nové peniaze tečú**." },
        { t: "ex", title: "💡 Reálny príklad: dve epizódy „tlačenia“, dva rôzne konce", x: "**Epizóda 1 — QE po roku 2008:** centrálne banky roky pumpovali nové peniaze do finančného systému, no inflácia spotrebných cien zostala prekvapivo nízka. Peniaze totiž zostali „hore“ — vo finančnom sektore a v cenách aktív. Akcie a nehnuteľnosti zdraželi, rožky nie.\n\n**Epizóda 2 — COVID 2020 – 21:** štáty poslali peniaze priamo ľuďom a firmám (kompenzácie, dotácie, lacné úvery). Menová zásoba M2 v USA vyskočila o vyše 40 % za dva roky — a v rokoch 2021 – 22 prišla najvyššia inflácia za 40 rokov.\n\nRozdiel? V druhej epizóde peniaze tiekli rovno do spotreby, kým ponuka tovarov bola obmedzená (zatvorené fabriky, rozbité dodávateľské reťazce). Rovnaký „stroj“, iný kanál — úplne iný výsledok.\n\n**Epilóg:** keď Fed v rokoch 2022 – 23 dupol na brzdu, americká M2 medziročne **klesla** — prvýkrát od 30. rokov 20. storočia. Inflácia následne vychladla a M2 sa vrátila k rastu; na jar 2026 bola na novom rekorde ~22,5 bilióna $." },
        { t: "note", x: "Sleduj preto nielen KOĽKO peňazí vzniká, ale KAM tečú: do spotreby (tlak na ceny tovarov a služieb) alebo do aktív (tlak na ceny akcií a nehnuteľností)." },
        { t: "deep", title: "Rovnica MV = PQ", x: "Ekonómovia to zhŕňajú rovnicou výmeny: **M × V = P × Q** — množstvo peňazí × rýchlosť obehu = cenová hladina × reálna produkcia. Keď rastie M a V sa nemení, musí rásť P (ceny) alebo Q (produkcia).\n\nFígeľ je v tom, že V nie je stála: po roku 2008 dlhodobo klesala (ľudia aj banky peniaze držali, neobiehali), čo efekt QE tlmilo. Po roku 2020 sa spotreba naplno rozbehla — a efekt peňazí sa prejavil v cenách.\n\nPoučenie: Miltonovo Friedmanovo „inflácia je vždy a všade menový jav“ platí dlhodobo; krátkodobo rozhoduje správanie ľudí a kanál, ktorým peniaze do ekonomiky vstupujú." }
      ],
      quiz: [
        { q: "Čo obsahuje menový agregát M1?",
          a: ["Len bankovky a mince v obehu", "Hotovosť + zostatky na bežných účtoch", "Všetky vklady vrátane termínovaných"],
          c: 1,
          why: "M1 sú peniaze okamžite použiteľné na platby: hotovosť a bežné účty. Sporiace a termínované vklady patria do širších agregátov M2/M3." },
        { q: "Prečo QE po roku 2008 nespôsobilo vysokú infláciu spotrebných cien?",
          a: ["Nové peniaze zostali vo finančnom systéme a v cenách aktív, do spotreby netiekli", "Centrálne banky peniaze tajne stiahli späť", "Inflácia v skutočnosti bola vysoká, len sa nemerala"],
          c: 0,
          why: "Peniaze z QE skončili v cenách akcií a nehnuteľností, nie v košíku spotrebiteľa. Covidové peniaze naopak tiekli priamo do spotreby — a inflácia prišla." },
        { q: "Aký podiel peňazí v eurozóne tvorí fyzická hotovosť?",
          a: ["Približne polovicu", "Zhruba desatinu", "Vyše 90 %"],
          c: 1,
          why: "Peniaze sú dnes prevažne elektronické vklady. Hotovosť tvorí len približne desatinu." }
      ],
      faq: [
        { q: "Znamená rast menovej zásoby vždy infláciu?",
          a: "Nie automaticky. Ak peniaze obiehajú pomaly alebo končia v aktívach, spotrebné ceny nemusia rásť aj celé roky. Ale rýchly rast peňazí, ktorý tečie do spotreby, infláciu historicky spoľahlivo priniesol — covidové roky sú učebnicový príklad." },
        { q: "Prečo existuje toľko agregátov? Nestačil by jeden?",
          a: "Každý odpovedá na inú otázku. M1 hovorí, koľko sa dá minúť okamžite (dôležité pre infláciu), M3 zachytáva aj úspory „na ceste“ k minutiu. Centrálne banky ich sledujú všetky naraz a hľadajú v nich signály o budúcnosti." },
        { q: "Kde tieto čísla nájdem, keby som chcel?",
          a: "ECB publikuje agregáty eurozóny každý mesiac, americké M2 nájdeš v databáze FRED. Nemusíš ich sledovať — ale keď v správach začuješ „menová zásoba klesá najrýchlejšie za dekádu“, budeš presne vedieť, o čom hovoria." }
      ],
      cards: [
        { f: "M1 vs. M3", b: "M1 = hotovosť + bežné účty (na okamžité platby). M3 = M2 + repo obchody, fondy peňažného trhu a dlhové cenné papiere do 2 rokov (definícia ECB)." },
        { f: "Rovnica výmeny", b: "M × V = P × Q — peniaze × rýchlosť obehu = cenová hladina × produkcia." },
        { f: "Prečo covidové peniaze priniesli infláciu a QE 2008 nie?", b: "Covidové tiekli priamo do spotreby pri obmedzenej ponuke; QE zostalo vo finančnom systéme a zdvihlo ceny aktív." }
      ]
    }

  ]
});
