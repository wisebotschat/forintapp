// WallStreet — Modul 8: Trhy v praxi
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m08",
  order: 8,
  icon: "📊",
  title: "Trhy v praxi",
  desc: "Ako funguje burza, čo naozaj hýbe cenami a ako nepodľahnúť psychológii davu.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m08-t01",
      title: "Ako funguje burza",
      minutes: 6,
      sum: "Burza je organizované trhovisko cenných papierov, kde akcie kupuješ od iných investorov, nie od firmy — tá dostane peniaze len pri IPO. Cenu tvorí párovanie príkazov kupujúcich a predávajúcich a kvalitu trhu určuje likvidita.",
      blocks: [
        { t: "p", x: "Slovo „burza“ znie ako mramorová budova s kričiacimi maklérmi. Realita je prozaickejšia: [[burza|Burza]] je **organizované trhovisko cenných papierov** — dnes prakticky len počítačový systém s prísnymi pravidlami, otváracími hodinami a dohľadom, kde sa stretávajú kupujúci a predávajúci. Rovnaký princíp ako trhovisko so zeleninou, len sa tu obchodujú podiely vo firmách." },
        { t: "h", x: "Od koho vlastne kupuješ (toto väčšina ľudí netuší)" },
        { t: "p", x: "Keď klikneš „kúpiť [[akcia|Akcia]] Apple“, nekupuješ od Applu. Kupuješ od **iného investora**, ktorý práve predáva — Apple z tvojho obchodu nedostane ani cent. Firma dostala peniaze len raz: pri [[IPO]], teda primárnom úpise, keď akcie prvýkrát predala verejnosti. Všetko ostatné je **sekundárny trh** — investori si podiely nekonečne prehadzujú medzi sebou, ako sa predávajú ojazdené autá: Volkswagen tiež nedostane nič z toho, keď predáš svoj Golf susedovi." },
        { t: "h", x: "Ako vzniká cena: bid, ask a párovanie" },
        { t: "p", x: "Burza vedie elektronickú **knihu príkazov**. **Bid** je najvyššia cena, ktorú je ochotný zaplatiť kupujúci; **ask** je najnižšia, za ktorú je ochotný predať predávajúci. Rozdiel medzi nimi je **spread**. Keď sa bid a ask stretnú, počítač príkazy spáruje — a to je ten „kurz“, ktorý vidíš blikať. Cena akcie teda nie je nič oficiálne: je to jednoducho cena posledného obchodu." },
        { t: "p", x: "Kvalitu trhoviska určuje [[likvidita|Likvidita]] — ako rýchlo a lacno vieš nakúpiť či predať. Akcie Apple predáš za sekundu so spreadom pár centov, lebo na druhej strane vždy niekto čaká. Akcie malej firmy s pár obchodmi denne môžeš predávať hodiny a spread ťa vyjde na percentá. Nelikvidný trh je ako trhovisko o polnoci: teoreticky otvorené, ale kupca hľadáš márne." },
        { t: "h", x: "Kto je na parkete" },
        { t: "list", items: [
          "**Retail** — bežní ľudia cez aplikácie brokerov. Milióny malých príkazov.",
          "**Fondy** — podielové, penzijné a hedge fondy hýbu miliardami; jeden ich nákup sa delí na tisíce menších príkazov.",
          "**Algoritmy** — počítače obchodujúce v milisekundách. V USA robia odhadom **60 – 70 % objemu** obchodov. Väčšina „ľudí“ na burze sú dnes stroje."
        ]},
        { t: "ex", title: "💡 Reálny príklad: bežný deň s akciou Apple", x: "S akciami Apple sa zobchoduje bežne **50 – 80 miliónov kusov denne** — rádovo 10 – 15 miliárd dolárov, viac než ročný rozpočet Slovenska. Spread je pritom často jediný cent pri cene vyše 200 dolárov, teda zhruba 0,005 %.\n\nNa opačnom póle: na bratislavskej burze sa s akciami v niektoré dni nezobchoduje prakticky nič. Rovnaký nástroj, dva svety — rozdiel sa volá likvidita." },
        { t: "region",
          sk: "Burza cenných papierov v Bratislave formálne existuje, ale prakticky spí — obchody sú zriedkavé a takmer len s dlhopismi. Slovenský investor preto obchoduje svetové burzy cez zahraničného alebo domáceho brokera.",
          eu: "Najväčšie európske trhy: Euronext (Paríž, Amsterdam a ďalšie), Deutsche Börse s elektronickým systémom **Xetra** vo Frankfurte a londýnska LSE. Tokio je najväčšou burzou Ázie.",
          us: "NYSE a Nasdaq sú dve najväčšie burzy sveta — americké akcie tvoria zhruba **polovicu hodnoty všetkých akcií planéty**. Preto sa aj z Európy pozerá každý najprv na Wall Street."
        },
        { t: "p", x: "Na burzu nevstúpiš priamo — potrebuješ prostredníka, teda [[broker|Broker]], ktorý je členom burzy a posiela tam tvoje príkazy. Obchoduje sa v pevných hodinách: New York 9:30 – 16:00 miestneho času, teda 15:30 – 22:00 nášho — preto európske popoludnie na trhoch „ožíva“." },
        { t: "warn", x: "Mimo obchodných hodín (pre-market a after-hours) sa síce obchodovať dá, ale likvidita je mizerná a ceny divoko skáču. Zlá správa zverejnená večer môže akciu poslať o 10 % nižšie skôr, než sa bežný investor vôbec dostane k obchodovaniu." },
        { t: "deep", title: "Stroje, milisekundy a flash crash", x: "Vysokofrekvenční obchodníci (HFT) zarábajú na drobných rozdieloch cien tisíckami obchodov za sekundu — často plnia rolu tvorcov trhu, ktorí neustále kótujú bid aj ask a zužujú spready. Bežnému investorovi tým paradoxne pomáhajú: obchoduje lacnejšie než kedykoľvek v histórii.\n\nOdvrátená strana: keď algoritmy naraz zutekajú, likvidita zmizne v sekundách. **6. mája 2010** počas „flash crashu“ spadol index Dow Jones o zhruba 9 % za pár minút — a vzápätí sa vrátil späť. Niektoré akcie sa na okamih obchodovali za cent. Pre dlhodobého investora je to len kuriozita, ale vysvetľuje, prečo minútové pohyby cien niekedy nedávajú žiadny ľudský zmysel." }
      ],
      quiz: [
        { q: "Kúpiš cez brokera akcie Apple za 5 000 €. Koľko z toho dostane firma Apple?",
          a: ["Celých 5 000 € — je to predsa jej akcia", "Nič — peniaze idú inému investorovi, ktorý akcie predal", "Poplatok za používanie svojho mena na burze"],
          c: 1,
          why: "Bežné obchody prebiehajú na sekundárnom trhu medzi investormi. Firma dostala peniaze len pri IPO — odvtedy si jej akcie ľudia len prehadzujú medzi sebou." },
        { q: "Akcia malej firmy má bid 4,80 € a ask 5,40 €. Čo z toho vieš vyčítať?",
          a: ["Firma je podhodnotená o 60 centov", "Akcia dnes vzrástla o 12 %", "Trh je málo likvidný — už samotný nákup a predaj ťa vyjde draho"],
          c: 2,
          why: "Spread 60 centov pri cene okolo 5 € je vyše 10 % — kúpiš za 5,40 a okamžitým predajom dostaneš 4,80. Široký spread je typický znak nízkej likvidity." },
        { q: "Kto tvorí väčšinu objemu obchodov na amerických burzách?",
          a: ["Algoritmy a vysokofrekvenční obchodníci", "Bežní ľudia cez mobilné aplikácie", "Manažéri firiem obchodujúci vlastné akcie"],
          c: 0,
          why: "Stroje robia odhadom 60 – 70 % objemu. Retail je hlasný, ale objemovo menšinový — väčšina blikania cien je dielo počítačov." }
      ],
      faq: [
        { q: "Ak firma z môjho nákupu nič nemá, prečo jej na cene akcie tak záleží?",
          a: "Z viacerých dôvodov: manažéri sú často odmeňovaní akciami, vysoká cena umožňuje lacno získať ďalší kapitál predajom nových akcií, uľahčuje preberanie iných firiem a chráni pred nepriateľským prevzatím. Nízka cena zase láka nájazdníkov a naštve akcionárov, ktorí môžu vymeniť vedenie." },
        { q: "Čo sa stane s mojimi akciami, keď skrachuje môj broker?",
          a: "Akcie nie sú majetkom brokera — drží ich oddelene na tvoje meno (custody), takže krach brokera ich nezmaže; previedú sa k inému. Pre prípad zlyhania či podvodu existujú garančné schémy: v EÚ do 20 000 €, v USA SIPC až do 500 000 $. Preto vyberaj regulovaného brokera, nie exotiku bez licencie." },
        { q: "Prečo cena akcie poskakuje každú sekundu, keď sa vo firme nič nedeje?",
          a: "Každé bliknutie je reálny obchod — niekto potreboval peniaze, fond rebalansoval, algoritmus zareagoval na pohyb iného algoritmu. Krátkodobý pohyb je väčšinou len šum ponuky a dopytu, nie správa o firme. Podstatné pohyby prichádzajú s novými informáciami — o tom je ďalšia téma." },
        { q: "V akej mene nakupujem, keď kupujem americké akcie z Európy?",
          a: "Akcia sa obchoduje v dolároch, broker ti eurá zvyčajne automaticky zamení (za malý poplatok). Nesieš potom aj kurzové riziko euro/dolár — dolárová akcia môže vzrásť, ale ak dolár oslabí, v eurách zarobíš menej. Pri dlhodobom investovaní sa kurzové výkyvy zvyknú čiastočne vyrovnať." }
      ],
      cards: [
        { f: "Sekundárny trh", b: "Bežné obchody na burze prebiehajú medzi investormi navzájom. Firma dostane peniaze len pri IPO (primárny úpis)." },
        { f: "Bid / ask / spread", b: "Bid = najvyššia ponuka kupujúcich, ask = najnižšia cena predávajúcich, spread = rozdiel. Úzky spread = likvidný trh." },
        { f: "Prečo je likvidita dôležitá?", b: "Určuje, ako rýchlo a lacno vieš obchodovať. Apple predáš za sekundu so spreadom centov, akcie malej firmy predávaš draho a dlho." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m08-t02",
      title: "Čo naozaj hýbe cenami: očakávania",
      minutes: 8,
      sum: "Cena akcie odráža očakávané budúce zisky, nie minulé výsledky. Preto môže akcia po rekordnom zisku klesnúť — trh čakal ešte viac. Známa informácia je už v cene, hýbe len prekvapenie.",
      blocks: [
        { t: "p", x: "Toto je najdôležitejšia myšlienka celého modulu a ak si z appky zapamätáš len pár vecí, nech je toto jedna z nich: **cena akcie nie je odmena za minulosť, je to stávka na budúcnosť**." },
        { t: "h", x: "Cena = očakávané budúce zisky" },
        { t: "p", x: "Keď kupuješ akciu, kupuješ nárok na všetky budúce zisky firmy. To, čo firma zarobila vlani, je zaujímavé len ako vodítko k tomu, čo zarobí o päť rokov. Preto môžu akcie stratovej firmy stáť miliardy (trh verí, že raz bude zarábať) a akcie ziskovej firmy padať (trh sa bojí, že zisky prestanú rásť)." },
        { t: "h", x: "„Priced in“: informácia, ktorú poznáš, ti nepomôže" },
        { t: "p", x: "Trh je stroj na spracovanie informácií. Keď je niečo verejne známe, je to už **zapracované v cene** — takže z toho nezarobíš. Ak vieš, že firma ohlási skvelé výsledky, vedia to aj tisíce analytikov a cena to už odráža. Zarobiť sa dá len na tom, v čom sa trh mýli — a to je oveľa ťažšie, než sa zdá." },
        { t: "ex", title: "💡 Reálny príklad: rekordný zisk a padajúca akcia", x: "Firma ohlási štvrťročný zisk **2,0 miliardy dolárov** — historicky najviac. Akcia po zverejnení klesne o 8 %. Ako je to možné?\n\nAnalytici čakali **2,2 miliardy**. Cena akcie už zahŕňala očakávanie 2,2, takže výsledok 2,0 je pre trh sklamanie — a cena sa musí prispôsobiť nadol. Rekordný zisk je irelevantný; relevantný je rozdiel oproti konsenzu.\n\nEšte silnejšie funguje **guidance** — výhľad manažmentu na ďalšie štvrťroky. Firma môže vykázať skvelý kvartál, ale ak zníži výhľad, akcia padne oveľa viac, než by ju zdvihol dobrý výsledok. Trh sa vždy pozerá dopredu." },
        { t: "h", x: "Prečo sadzby hýbu akciami" },
        { t: "p", x: "Sto eur o desať rokov nemá dnes hodnotu sto eur — a čím vyššie sú úrokové sadzby, tým menej dnes stojí. Ak si vieš uložiť peniaze bezrizikovo za 5 %, budúce zisky firmy musia byť oveľa vyššie, aby ťa presvedčili podstúpiť riziko. Tomuto prepočtu sa hovorí **diskontovanie** a je to dôvod, prečo rast sadzieb zráža ceny akcií." },
        { t: "ex", title: "💡 Reálny príklad: prečo to najviac bolelo technológie", x: "V roku 2022 Fed zdvihol sadzby z nuly na vyše 5 %. Index S&P 500 stratil za rok zhruba **19 %**, ale technologický Nasdaq 100 vyše **32 %**.\n\nDôvod: hodnota rastových firiem stojí najmä na ziskoch v ďalekej budúcnosti (dnes zarábajú málo alebo nič, ale majú rásť). Práve vzdialené zisky sú na zmenu sadzieb najcitlivejšie. Naopak stabilné firmy s vysokou dividendou zniesli rok 2022 oveľa lepšie.\n\nPreto trhy visia na každom slove Fedu a ECB (modul Centrálne banky) — nie preto, že by sadzby menili zisky firiem zo dňa na deň, ale preto, že menia, koľko sú tie zisky dnes hodné." },
        { t: "note", x: "Odtiaľ pochádza burzová poučka **„buy the rumor, sell the news“** — kupuj na fáme, predávaj na správe. Kým je niečo len očakávanie, cena stúpa; keď sa to potvrdí, dôvod na ďalší rast zmizne." },
        { t: "deep", title: "Ako efektívny je trh naozaj", x: "Hypotéza efektívneho trhu (Eugene Fama, Nobelova cena) hovorí, že ceny okamžite odrážajú všetky dostupné informácie — a preto sa trh nedá dlhodobo poraziť bez vyššieho rizika. Prax jej dáva z veľkej časti za pravdu: to je presne dôvod, prečo väčšina aktívnych fondov zaostáva za indexom.\n\nDruhá strana (Robert Shiller, Nobelova cena v tom istom roku za opačný pohľad) namieta: ceny kolíšu oveľa viac, než by zodpovedalo zmenám v ziskoch firiem. Bubliny a paniky sú dôkaz, že trh nie je chladný počítač, ale dav ľudí s emóciami.\n\nPraktická syntéza pre bežného investora: trh je **dosť efektívny na to, aby si ho ťažko porazil**, no zároveň **dosť emocionálny na to, aby sa občas úplne pomýlil** — a tie momenty vidíš spätne, nie vopred. Preto je disciplína cennejšia než šikovnosť." }
      ],
      quiz: [
        { q: "Firma ohlási najvyšší zisk v histórii a jej akcia klesne. Najpravdepodobnejšie preto, že...",
          a: ["ide o účtovnú chybu", "trh čakal ešte lepší výsledok alebo firma zhoršila výhľad", "burza obmedzila obchodovanie"],
          c: 1,
          why: "Rozhoduje rozdiel oproti konsenzu a výhľad do budúcnosti, nie absolútna výška zisku. Očakávania sú v cene už dopredu." },
        { q: "Prečo rast úrokových sadzieb tlačí ceny akcií nadol?",
          a: ["Firmy musia zo zákona vyplácať vyššie dividendy", "Investori nesmú pri vysokých sadzbách kupovať akcie", "Budúce zisky majú pri vyšších sadzbách nižšiu dnešnú hodnotu a bezrizikové alternatívy sú atraktívnejšie"],
          c: 2,
          why: "Diskontovanie: čím vyššia sadzba, tým menej dnes stoja vzdialené budúce zisky. Najviac to bolí rastové firmy — Nasdaq v roku 2022 stratil vyše 30 %." },
        { q: "Čo znamená, že je informácia „priced in“?",
          a: ["Je už zapracovaná v cene, takže sa na nej nedá zarobiť", "Je dostupná len profesionálom", "Znamená to, že akcia bude určite rásť"],
          c: 0,
          why: "Verejne známa informácia je v cene. Zarobiť sa dá len na tom, v čom sa trh mýli — čo je podstatne ťažšie, než to znie." }
      ],
      faq: [
        { q: "Ako môže mať stratová firma hodnotu miliardy?",
          a: "Lebo trh oceňuje očakávané budúce zisky, nie súčasné. Amazon bol roky stratový, pretože zisk reinvestoval do rastu, a jeho hodnota rástla. Riziko je zrejmé: ak sa budúce zisky nedostavia, cena sa zrúti — presne to sa dialo firmám z bubliny 2000." },
        { q: "Má zmysel obchodovať podľa správ z médií?",
          a: "Spravidla nie. Kým sa správa dostane k tebe, trh ju spracoval v sekundách. To, čo čítaš, je zvyčajne vysvetlenie pohybu, ktorý sa už stal. Preto sa dlhodobé investovanie nestavia na správach, ale na horizonte a disciplíne." },
        { q: "Prečo trh niekedy rastie počas zlých správ?",
          a: "Lebo očakával ešte horšie. Ak trh počítal s recesiou a dáta ukážu len spomalenie, je to relatívne dobrá správa. Rovnako môže trh padať pri dobrých dátach — silná ekonomika totiž znamená vyššie sadzby dlhšie (viac v module Veľký obraz)." },
        { q: "Kto určuje „konsenzus analytikov“?",
          a: "Je to priemer odhadov analytikov veľkých bánk a investičných domov pre danú firmu (tržby, zisk na akciu). Zverejňujú ho finančné dátové služby a trh podľa neho meria, či bol výsledok prekvapením smerom hore alebo dole." }
      ],
      cards: [
        { f: "Čo určuje cenu akcie?", b: "Očakávané budúce zisky, nie minulé výsledky. Preto hýbe cenou rozdiel oproti očakávaniam." },
        { f: "„Priced in“", b: "Verejne známa informácia je už zapracovaná v cene — nedá sa na nej zarobiť." },
        { f: "Prečo rast sadzieb bolí najviac technológie?", b: "Ich hodnota stojí na vzdialených budúcich ziskoch, a tie sú na diskontovanie najcitlivejšie." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m08-t03",
      title: "Indexy: teplomer trhu",
      minutes: 6,
      sum: "Index je kôš akcií, ktorý meria výkon trhu. S&P 500 váži firmy podľa trhovej hodnoty, takže desať najväčších tvorí rekordných zhruba 40 % indexu (koniec 2025). Indexy sú zároveň benchmark aj základ pasívneho investovania.",
      blocks: [
        { t: "p", x: "„Trh dnes rástol o 1 %.“ Aký trh? Nikto nemeria všetkých pár desiatok tisíc firiem sveta — meria sa vzorka. A tou vzorkou je [[akciový index|Akciový index]]: kôš akcií, ktorý zastupuje celok." },
        { t: "h", x: "S&P 500: hlavný teplomer sveta" },
        { t: "p", x: "[[S&P 500]] obsahuje 500 najväčších amerických firiem a je vážený **trhovou kapitalizáciou** — čím hodnotnejšia firma, tým väčší podiel v indexe. To má dôležitý dôsledok: desať najväčších firiem tvorí **vyše tretiny celého indexu** — koncom roka 2025 rekordných ~40 %, najviac v histórii. Keď rastú technologickí giganti (skupina prezývaná Magnificent 7), rastie index, aj keby zvyšných 490 firiem stagnovalo." },
        { t: "ex", title: "💡 Reálny príklad: keď index ťahá hŕstka firiem", x: "V rokoch 2023 – 24 stál veľký kus rastu S&P 500 na niekoľkých technologických firmách naviazaných na umelú inteligenciu. Index vyzeral skvele, ale medián firmy v ňom sa hýbal oveľa menej.\n\nPre investora to znamená jednu vec: „diverzifikované“ portfólio kopírujúce S&P 500 je v skutočnosti do veľkej miery stávka na hŕstku amerických technologických gigantov. Nie je to chyba — je to fakt, ktorý treba poznať." },
        { t: "h", x: "Ďalšie indexy, ktoré uvidíš v správach" },
        { t: "list", items: [
          "**Nasdaq 100** — 100 najväčších nefinančných firiem na burze Nasdaq, silne technologický. Volatilnejší než S&P 500.",
          "**Dow Jones (30 firiem)** — najstarší index, vážený **cenou akcie**, nie hodnotou firmy. Je to historická kuriozita: firma s drahšou akciou má väčší vplyv, aj keď je menšia. Sleduje sa zo zvyku.",
          "**DAX 40** — Nemecko, teda výkladná skriňa európskeho priemyslu (a nepriamo aj barometer pre slovenské automobilky).",
          "**Euro Stoxx 50** — 50 najväčších firiem eurozóny.",
          "**MSCI World** — zhruba 1 300 firiem z 23 vyspelých krajín sveta (júl 2026: 1 282). Najbežnejší „jeden index pre celý svet“ (aj tak je v ňom USA väčšinovo)."
        ]},
        { t: "region",
          sk: "Slovenský index SAX existuje, ale bratislavská burza je prakticky nelikvidná — obchoduje sa na nej minimum. Slovenský investor sa preto prakticky vždy pozerá na zahraničné indexy.",
          eu: "Európske indexy dlhodobo zaostávali za americkými, najmä pre menšie zastúpenie technologických firiem a väčší podiel bánk a priemyslu.",
          us: "Americké indexy tvoria zhruba dve tretiny svetovej trhovej kapitalizácie — preto sa hovorí, že keď kýchne Wall Street, prechladne celý svet."
        },
        { t: "note", x: "Index je zároveň **benchmark**: podľa neho sa meria, či fond alebo investor odviedol dobrú prácu. Ak fond zarobil 8 %, kým jeho index urobil 11 %, bol to zlý rok — hoci je číslo kladné." },
        { t: "deep", title: "Ako sa index sám čistí", x: "Indexy majú vstavanú vlastnosť, ktorá sa často prehliada: pravidelne sa prevažujú. Firmy, ktoré upadajú, z indexu vypadnú a nahradia ich rastúce. Nikto sa o to nemusí starať — deje sa to automaticky podľa pravidiel.\n\nPreto index dlhodobo neklesá do nuly, aj keď jednotlivé firmy krachujú: v roku 1990 boli v čele indexov ropné a priemyselné giganty, dnes technologické. Kto držal index, sa tejto zmeny zúčastnil bez jediného rozhodnutia.\n\nOdvrátená strana: index vždy drží najviac toho, čo už narástlo, a najmenej toho, čo je lacné. V bubline preto kupuješ najviac práve nafúknutých firiem — v roku 2000 tvorili technológie rekordný podiel S&P 500 tesne pred prasknutím bubliny. Historicky sa to vždy vyrovnalo, ale cesta bola nepríjemná." }
      ],
      quiz: [
        { q: "Ako sú vážené firmy v indexe S&P 500?",
          a: ["Podľa trhovej kapitalizácie — hodnotnejšia firma má väčší podiel", "Rovnakým dielom, každá firma 0,2 %", "Podľa ceny jednej akcie"],
          c: 0,
          why: "Preto desať najväčších firiem tvorí vyše tretiny indexu — koncom 2025 rekordných ~40 %. (Podľa ceny akcie je vážený len historický Dow Jones.)" },
        { q: "Čo je MSCI World?",
          a: ["Index všetkých firiem sveta vrátane rozvíjajúcich sa trhov", "Index zhruba 1 400 – 1 600 firiem z vyspelých krajín", "Index 100 najväčších technologických firiem"],
          c: 1,
          why: "MSCI World pokrýva vyspelé trhy (rozvíjajúce sa má samostatný index). Aj v ňom majú americké firmy väčšinový podiel." },
        { q: "Na čo slúži index okrem merania trhu?",
          a: ["Ako benchmark na hodnotenie fondov a základ pasívneho investovania", "Na určovanie výšky dividend", "Na stanovenie daní z investícií"],
          c: 0,
          why: "Podľa indexu sa meria, či fond odviedol dobrú prácu — a pasívne ETF ho priamo kopírujú, čím sprístupňujú celý trh jedným nákupom." }
      ],
      faq: [
        { q: "Ako sa dá do indexu investovať?",
          a: "Cez indexové ETF, ktoré ho pasívne kopírujú (modul Investovanie). Samotný index si kúpiť nedá — je to len číslo, výpočet. ETF je nástroj, ktorý ten výpočet prevedie na reálne držané akcie." },
        { q: "Prečo sa stále spomína Dow Jones, keď má len 30 firiem?",
          a: "Zo zvyku a tradície — je najstarší (od roku 1896) a novinári ho majú v krvi. Odborne je S&P 500 oveľa lepší ukazovateľ. Váženie podľa ceny akcie je dnes už len historickou kuriozitou." },
        { q: "Znamená pokles indexu, že padli všetky firmy?",
          a: "Nie. Index je vážený priemer, takže pokles pár gigantov ho stiahne nadol aj vtedy, keď väčšina firiem rástla. Preto sa niekedy sleduje aj rovnovážne vážená verzia indexu — ukazuje, ako sa darí typickej firme." },
        { q: "Prečo je v svetových indexoch toľko USA?",
          a: "Pretože americké firmy tvoria zhruba dve tretiny svetovej trhovej kapitalizácie. Nie je to zaujatosť indexu, ale odraz reality trhov. Kto chce menšie zastúpenie USA, musí siahnuť po indexoch s inými pravidlami váženia alebo po regionálnych fondoch." }
      ],
      cards: [
        { f: "S&P 500", b: "500 najväčších firiem USA vážených trhovou hodnotou — top 10 tvorí vyše tretiny indexu (koniec 2025: rekordných ~40 %)." },
        { f: "Prečo index dlhodobo neklesá do nuly?", b: "Automaticky sa prevažuje: upadajúce firmy z neho vypadnú a nahradia ich rastúce." },
        { f: "Benchmark", b: "Index, podľa ktorého sa meria výkon fondu či investora. 8 % je zlý rok, ak index urobil 11 %." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m08-t04",
      title: "Býk, medveď a bubliny: psychológia davu",
      minutes: 8,
      sum: "Poklesy o 10 % sú bežné, o 20 % prichádzajú raz za dekádu a býčie trhy trvajú roky. Najväčšou hrozbou pre výnos investora nie je trh, ale jeho vlastné emócie — nákupy vo FOMO a predaje v panike.",
      blocks: [
        { t: "p", x: "Trh nie je graf, je to dav ľudí. A dav sa správa predvídateľne nepredvídateľne — striedavo príliš optimisticky a príliš vystrašene. Kto pozná vzorec, prestane sa báť." },
        { t: "h", x: "Slovník poklesov" },
        { t: "list", items: [
          "**[[Korekcia]]** — pokles o 10 % a viac. Deje sa v priemere raz za rok či dva. Absolútne normálne.",
          "**[[Medvedí trh|Medvedí trh]]** — pokles o 20 % a viac. Prichádza zhruba raz za dekádu, typicky zoberie 30 – 40 % a trvá okolo roka.",
          "**[[Býčí trh|Býčí trh]]** — obdobie rastu. Trvá roky (často 5 – 10) a vynáša stovky percent. Preto trhy väčšinu času rastú, hoci si ľudia pamätajú hlavne pády."
        ]},
        { t: "h", x: "Emocionálny cyklus investora" },
        { t: "p", x: "Optimizmus → nadšenie → **eufória** (na vrchole, keď „investuje“ každý a znie veta „tentokrát je to iné“) → nervozita → popieranie → strach → **panika** → kapitulácia (predaj na dne) → depresia → nádej → a znova optimizmus.\n\nSmutná pointa: maximálne finančné riziko podstupuješ v bode maximálnej eufórie a maximálnu príležitosť máš v bode maximálneho zúfalstva. Ľudské inštinkty velia presne naopak." },
        { t: "ex", title: "💡 Reálny príklad: prečo investori zarábajú menej než ich vlastné fondy", x: "Analýzy toku peňazí do fondov opakovane ukazujú rovnaký vzorec: ľudia posielajú najviac peňazí do fondov po tom, čo tie výrazne narástli, a vyberajú po prepade.\n\nVýsledok je paradox: investor má nižší výnos než fond, ktorý vlastní. Fond za desať rokov zarobí povedzme 9 % ročne, ale priemerný investor v ňom podstatne menej — lebo nakúpil draho a predal lacno. Tejto medzere sa hovorí **behavior gap** a je to najdrahšia chyba v investovaní.\n\nMarec 2020 je učebnicový: trhy spadli o vyše 30 % za mesiac, mnohí predali v panike — a do polroka boli trhy späť na vrchole." },
        { t: "h", x: "Bubliny: keď dav prestane počítať" },
        { t: "list", items: [
          "**Tulipánová mánia (1637)** — v Holandsku sa za cibuľku vzácneho tulipánu platilo toľko čo za dom. Prvá zdokumentovaná bublina histórie.",
          "**Dot-com (2000)** — internetové firmy bez ziskov s miliardovými valuáciami. Pets.com zbankrotoval devať mesiacov po vstupe na burzu; Nasdaq stratil od vrcholu vyše 78 % a na pôvodnú úroveň sa vrátil až po 15 rokoch.",
          "**Americké domy (2006)** — viera, že ceny nehnuteľností nemôžu celoštátne klesnúť. Mohli. Nasledovala kríza 2008 (modul Veľký obraz).",
          "**Meme akcie (2021)** — GameStop vyskočil za pár týždňov o stovky až tisíce percent, keď drobní investori z internetových fór stlačili investičné fondy stávkujúce na pokles (short squeeze). Väčšina tých, čo naskočili neskoro, prerobila."
        ]},
        { t: "p", x: "Spoločné znaky bubliny: **(1)** o investovaní hovoria všetci vrátane ľudí, ktorí sa oň nikdy nezaujímali, **(2)** valuácie sa odtrhnú od ziskov, **(3)** nakupuje sa na dlh a s pákou, **(4)** kritika sa odbíja vetou „tentokrát je to iné“." },
        { t: "note", x: "Warren Buffett to zhrnul do vety, ktorú stojí za to mať v hlave: **buď chamtivý, keď sa ostatní boja, a bojazlivý, keď sú ostatní chamtiví**. Ľahké povedať, ťažké urobiť — presne preto to funguje." },
        { t: "deep", title: "Prečo nás mozog pri investovaní ťahá zle", x: "Za chybami stoja konkrétne skreslenia, ktoré má v hlave každý. **Averzia k strate**: strata 1 000 € bolí zhruba dvakrát viac, než poteší zisk 1 000 € — preto ľudia predávajú, aby bolesť zastavili. **Stádovitosť**: keď všetci nakupujú, mozog to číta ako bezpečie, hoci je to opak. **Recency bias**: to, čo sa dialo naposledy, považujeme za to, čo sa bude diať ďalej.\n\nProti tomu nepomôže vedomosť, pomôže len systém. Preto skúsení investori používajú pravidlá, ktoré rozhodovanie odoberú emóciám: pravidelné investovanie fixnej sumy ([[DCA]]), vopred určené rozloženie portfólia a zákaz robiť zmeny v dňoch, keď trh prudko padá.\n\nA jedna štatistika na záver, ktorá disciplínu odmeňuje: kto za 20 rokov zmeškal len desať najlepších dní trhu, mal zhruba polovičný výnos. Tie dni pritom takmer vždy prichádzajú tesne po najhorších — teda presne vtedy, keď je psychicky najťažšie zostať." }
      ],
      quiz: [
        { q: "Trh klesol o 12 %. Ako sa taký pokles nazýva a ako často sa deje?",
          a: ["Medvedí trh, raz za dekádu", "Korekcia — deje sa v priemere raz za rok či dva", "Krach, raz za storočie"],
          c: 1,
          why: "Pokles o 10 – 20 % je korekcia a je úplne bežnou súčasťou fungovania trhu. O medveďom trhu sa hovorí až od 20 %." },
        { q: "Prečo priemerný investor zvyčajne zarobí menej než fond, ktorý vlastní?",
          a: ["Fondy si účtujú skryté poplatky", "Nakupuje po raste a predáva po páde — behavior gap", "Dane zoberú väčšinu výnosu"],
          c: 1,
          why: "Emócie ťahajú k nákupu v eufórii a predaju v panike. Táto medzera medzi výnosom fondu a výnosom investora je najdrahšia chyba v investovaní." },
        { q: "Ktorý z týchto javov NIE JE typickým znakom bubliny?",
          a: ["O investovaní hovoria všetci vrátane úplných laikov", "Nakupuje sa masívne na dlh a s pákou", "Valuácie sú pod historickým priemerom"],
          c: 2,
          why: "V bubline sú valuácie naopak výrazne nad priemerom a odtrhnuté od ziskov. Nízke valuácie sú znakom opačnej situácie — pesimizmu." }
      ],
      faq: [
        { q: "Ako mám vedieť, či je teraz bublina?",
          a: "Spoľahlivo to nevie nikto — bubliny sa dajú pomenovať až spätne. Existujú varovné signály (extrémne valuácie, masová účasť laikov, nákupy na páku, veta „tentokrát je to iné“), ale aj nafúknutý trh môže rásť roky. Preto sa nestavia na predpovediach, ale na horizonte a rozložení." },
        { q: "Čo mám robiť, keď trhy padnú o 30 %?",
          a: "Vzdelávacia odpoveď: historicky sa každý pokles širokého trhu skôr či neskôr zotavil a najhoršie výsledky mali tí, ktorí predali na dne. Rozhodujúce je mať železnú rezervu (aby si nemusel predávať) a investovať len peniaze, ktoré roky nepotrebuješ. Rozhodnutie však vždy zostáva na tebe a tvojej situácii." },
        { q: "Čo bol vlastne short squeeze pri GameStope?",
          a: "Fondy stávkovali na pokles akcie tak, že si ju požičali a predali (short). Keď cena namiesto poklesu prudko rástla, museli akciu nakúpiť späť, aby stratu zastavili — a tým cenu tlačili ešte vyššie. Špirála, v ktorej sa vynútené nákupy živili navzájom." },
        { q: "Znamená býčí trh, že sa oplatí kupovať, a medvedí, že predávať?",
          a: "To je presne opačná logika, než akú odmeňuje história — kupovať po raste a predávať po poklese je definícia behavior gapu. Fázu trhu navyše spoznáš spoľahlivo až spätne. Preto sa pravidelné investovanie robí bez ohľadu na fázu." }
      ],
      cards: [
        { f: "Korekcia vs. medvedí trh", b: "Korekcia = pokles 10 %+ (raz za rok-dva). Medvedí trh = 20 %+ (raz za dekádu, typicky −30 až −40 %)." },
        { f: "Behavior gap", b: "Investor zarobí menej než jeho vlastný fond, lebo nakupuje v eufórii a predáva v panike." },
        { f: "Znaky bubliny", b: "Investujú všetci vrátane laikov, valuácie odtrhnuté od ziskov, nákupy na páku a veta „tentokrát je to iné“." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m08-t05",
      title: "Valuácie jednoducho: P/E a spol.",
      minutes: 7,
      sum: "P/E hovorí, koľko rokov ziskov za firmu platíš. Historicky sa americký trh pohyboval okolo 15 – 20. Vysoké P/E neznamená automaticky zlý nákup a nízke automaticky dobrý — valuácie nefungujú na časovanie, ale na nastavenie očakávaní.",
      blocks: [
        { t: "p", x: "Ako zistíš, či je akcia drahá? Cena samotná nič nehovorí — akcia za 500 € môže byť lacná a akcia za 5 € drahá. Potrebuješ ju porovnať s tým, čo firma zarába. Na to slúži [[P/E]]." },
        { t: "h", x: "P/E: koľko rokov ziskov platíš" },
        { t: "p", x: "**P/E = cena akcie ÷ ročný zisk na akciu.** Ak má firma P/E 20, platíš dvadsaťnásobok jej ročného zisku — zjednodušene by ti pri nezmenených ziskoch trvalo 20 rokov, kým by ťa firma „zarobila späť“. Prevrátená hodnota (1 ÷ 20 = 5 %) sa dá čítať ako výnos, ktorý firma pri súčasnej cene prináša." },
        { t: "list", items: [
          "**P/E 10 a menej** — lacné. Buď je firma podhodnotená, alebo jej biznis upadá.",
          "**P/E 15 – 20** — historický priemer amerického trhu.",
          "**P/E 30 a viac** — trh čaká výrazný rast ziskov. Na vrchole dot-com bubliny v roku 2000 bol trh nad 30, čo skončilo známym spôsobom."
        ]},
        { t: "ex", title: "💡 Reálny príklad: keď „drahé“ nebolo drahé", x: "Amazon mal roky P/E v stovkách a hodnotoví investori ho označovali za absurdne predražený. Kto ho nekúpil práve preto, prišiel o jeden z najväčších rastových príbehov histórie — zisky nakoniec dorástli do ceny a ešte ju predbehli.\n\nOpačný príklad: mnohé európske banky a telekomunikačné firmy sa roky obchodovali s P/E pod 10 a boli „lacné“ dlho — lebo ich zisky stagnovali alebo klesali. Tomu sa hovorí **value trap**: lacné akcie, ktoré sú lacné z dobrého dôvodu.\n\nPointa: P/E nie je verdikt „kúp“ alebo „nekupuj“. Je to otázka — **čo musí firma dosiahnuť, aby dnešná cena dávala zmysel?**" },
        { t: "h", x: "Ďalšie metriky, ktoré uvidíš" },
        { t: "list", items: [
          "**Forward P/E** — počítané z odhadovaných budúcich ziskov. Aktuálnejšie, ale odhady analytikov bývajú systematicky optimistické.",
          "**Dividendový výnos** — ročná dividenda ÷ cena akcie. Pri zrelých firmách bežne 2 – 5 %; extrémne vysoký výnos býva varovaním, že trh čaká jej zníženie.",
          "**P/B (cena ÷ účtovná hodnota)** — užitočné pri bankách a firmách s veľkým majetkom, takmer bezcenné pri softvérových firmách, ktorých hodnota je v ľuďoch a značke."
        ]},
        { t: "warn", x: "Valuácie **nefungujú na časovanie**. Drahý trh môže drahnúť ďalšie roky a lacný ostať lacný celú dekádu. Kto v roku 2015 odmietol investovať, lebo bol trh „drahý“, prišiel o jeden z najlepších býčích trhov histórie." },
        { t: "deep", title: "Na čo valuácie naozaj slúžia", x: "Ak nefungujú na časovanie, na čo teda sú? Na **nastavenie očakávaní**. Historické dáta ukazujú pomerne stabilný vzťah: čím vyššie valuácie pri nákupe, tým nižší priemerný výnos v nasledujúcich 10 rokoch — a naopak.\n\nNie je to predpoveď na budúci rok, je to gravitácia v horizonte dekády. Kto nakupuje pri vysokých valuáciách, by mal počítať skôr s podpriemernými výnosmi (nie so stratou), a kto nakupuje po prepade, má štatisticky nakročené k nadpriemerným.\n\nPre bežného investora z toho plynie skromný, ale užitočný záver: valuácie nemajú meniť to, **či** investuješ, ale to, **čo od investície čakáš**. A práve realistické očakávania sú dôvod, prečo niekto v zlom roku vydrží a iný predá." }
      ],
      quiz: [
        { q: "Firma má P/E 25. Čo to znamená?",
          a: ["Platíš 25-násobok jej ročného zisku", "Firma vyplatí 25 % dividendu", "Akcia vzrástla o 25 %"],
          c: 0,
          why: "P/E = cena ÷ zisk na akciu. Prevrátená hodnota (1 ÷ 25 = 4 %) sa dá čítať ako výnos firmy pri súčasnej cene." },
        { q: "Akcia má P/E len 6. Čo z toho vyplýva?",
          a: ["Je to automaticky výhodný nákup", "Môže byť podhodnotená, ale aj lacná z dobrého dôvodu — value trap", "Firma nevypláca dividendu"],
          c: 1,
          why: "Nízke P/E často odráža klesajúce zisky alebo umierajúci biznis. Lacné a výhodné nie sú synonymá." },
        { q: "Na čo sa valuácie hodia najlepšie?",
          a: ["Na časovanie nákupu a predaja", "Na presné určenie ceny akcie o rok", "Na nastavenie realistických očakávaní dlhodobých výnosov"],
          c: 2,
          why: "Vysoké valuácie historicky predchádzali podpriemerným výnosom v nasledujúcej dekáde — ale na časovanie sú nepoužiteľné, drahé môže drahnúť roky." }
      ],
      faq: [
        { q: "Kde P/E nájdem?",
          a: "Uvádza ho každý finančný portál pri profile akcie aj pri indexoch. Pri indexoch sa zvyčajne uvádza agregované P/E celého koša — to je číslo, ktoré ti povie, či je trh ako celok drahý alebo lacný oproti histórii." },
        { q: "Prečo majú technologické firmy tak vysoké P/E?",
          a: "Lebo trh počíta s tým, že ich zisky porastú rýchlo. Vysoké P/E je teda stávka na budúci rast — ak sa nedostaví, cena spadne. Práve preto sú rastové akcie citlivé na sadzby aj na sklamania z výhľadu." },
        { q: "Existuje valuácia, ktorá funguje lepšie?",
          a: "Používa sa napríklad Shillerovo CAPE (P/E vyhladené priemerom ziskov za desať rokov), ktoré tlmí výkyvy hospodárskeho cyklu. Aj tak však platí, že žiadna metrika nedáva presný signál na nákup — dáva len rámec pre očakávania." },
        { q: "Má zmysel porovnávať P/E firiem z rôznych odvetví?",
          a: "Len opatrne. Banka, softvérová firma a ropný gigant majú prirodzene odlišné úrovne P/E kvôli rastu, stabilite a kapitálovej náročnosti. Zmysluplné je porovnávať firmu s jej vlastnou históriou a s konkurenciou v tom istom odvetví." }
      ],
      cards: [
        { f: "P/E", b: "Cena ÷ ročný zisk na akciu = koľko rokov ziskov za firmu platíš. Historický priemer trhu ~15 – 20." },
        { f: "Value trap", b: "Nízke P/E, ktoré je nízke z dobrého dôvodu — biznis firmy upadá. Lacné ≠ výhodné." },
        { f: "Na čo valuácie slúžia?", b: "Nie na časovanie, ale na nastavenie očakávaní: vyššie valuácie pri nákupe historicky znamenali nižšie výnosy v nasledujúcej dekáde." }
      ]
    }

  ]
});
