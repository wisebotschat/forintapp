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
    }

  ]
});
