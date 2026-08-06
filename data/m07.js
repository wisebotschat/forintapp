// WallStreet — Modul 7: Investovanie: nástroje
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m07",
  order: 7,
  icon: "📈",
  title: "Investovanie: nástroje",
  desc: "Zložený úrok, akcie, ETF, dlhopisy, nehnuteľnosti aj krypto — čím sa dá budovať majetok.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m07-t01",
      title: "Zložený úrok: ôsmy div sveta",
      minutes: 7,
      sum: "Zložený úrok znamená, že výnosy zarábajú ďalšie výnosy — majetok rastie exponenciálne a najviac pridáva v neskorých rokoch. Preto čas bije sumu: kto začne skôr, vyhráva aj s menšími vkladmi. A tá istá matematika pracuje proti tebe pri drahom dlhu.",
      blocks: [
        { t: "p", x: "Ak si z celého modulu zapamätáš jedinú vec, nech je to táto. [[Zložený úrok]] je úrok z úrokov: výnos ti nezarába len to, čo si vložil, ale aj všetky výnosy z minulých rokov. Znie to nenápadne — a je to najsilnejšia sila osobných financií. Einstein ho vraj nazval ôsmym divom sveta (citát je pravdepodobne vymyslený, matematika nie)." },
        { t: "h", x: "Prvé roky nuda, potom lavína" },
        { t: "p", x: "Zložené úročenie je exponenciála — a exponenciála klame ľudskú intuíciu, ktorá myslí lineárne. Vlož **10 000 €** pri výnose **7 % ročne**: za 10 rokov máš zhruba **20 000 €**, za 20 rokov okolo **39 000 €**, za 30 rokov približne **76 000 €**. Všimni si tempo: prvá dekáda zarobila ~10 000 €, tretia už vyše **37 000 €** — bez jediného ďalšieho vkladu. Snehová guľa sa nabaľuje čoraz rýchlejšie, lebo úroky zarábajú vlastné úroky." },
        { t: "p", x: "S pravidelnými vkladmi je to ešte silnejšie: **100 € mesačne** pri 7 % ročne znamená za 40 rokov zhruba **240 000 – 260 000 €** — hoci z vlastného vrecka si vložil len **48 000 €**. Zvyšných vyše 200 000 € je čistá práca zloženého úroku." },
        { t: "h", x: "Čas bije sumu" },
        { t: "p", x: "Porovnaj Annu a Borisa. Anna investuje 100 € mesačne od 25 do 35 rokov a potom **prestane** — vloží spolu 12 000 € a nechá ich ležať do 65-ky. Boris začne v 35 a poctivo投 investuje 100 € mesačne celých 30 rokov — vloží 36 000 €. Výsledok pri 7 %: Anna približne **135 000 €**, Boris približne **120 000 €**. Anna vložila tretinu peňazí a má viac — jej eurá pracovali dlhšie." },
        { t: "p", x: "A kto investuje 100 € mesačne od 25 až do 65 bez prestávky, skončí na spomínanom štvrť milióne — oproti ~120 000 € toho, kto začal o dekádu neskôr. Rozdiel zhruba **140 000 €**; pri 200 € mesačne je to už okolo **280 000 €**. Ten rozdiel nespravila suma ani výber akcií, ale desať rokov času. Preto je pri investovaní najdôležitejší dátum ten dnešný." },
        { t: "p", x: "Na rýchle počítanie z hlavy slúži [[Pravidlo 72]]: vydeľ číslo 72 ročným výnosom a máš počet rokov, za ktoré sa suma zdvojnásobí. Pri 7 % je to 72 ÷ 7 ≈ **10 rokov**. Pri 2 % na sporiacom účte 36 rokov. Pri 10 % len sedem." },
        { t: "ex", title: "💡 Reálny príklad: Buffett je produkt času, nie len talentu", x: "Warren Buffett kúpil prvú akciu ako 11-ročný v roku 1941 a investuje dodnes. Jeho majetok je rádovo 140 miliárd $ — a vyše **90 % z toho zarobil po svojich 60. narodeninách**. Nie preto, že by na starobu investoval lepšie, ale preto, že exponenciála najviac pridáva na konci: posledné zdvojnásobenia sú najväčšie.\n\nJeho firma Berkshire Hathaway zhodnocovala od roku 1965 v priemere okolo 20 % ročne — pri takom výnose sa majetok zdvojnásobí každé ~3,6 roka. Keby Buffett investoval „len“ od tridsiatky do šesťdesiatky ako bežný smrteľník, svet by jeho meno nikdy nepoznal. Jeho vlastné slová: „Môj život je produkt zloženého úroku.“" },
        { t: "warn", x: "Tá istá matematika vie pracovať **proti tebe**. Kreditná karta s úrokom **20 % ročne**: nesplatený dlh sa podľa Pravidla 72 zdvojnásobí za ~**3,6 roka** — dlh 2 000 € je o sedem rokov 8 000 €, ak ho ignoruješ. Kým tvoje investície potrebujú na zdvojnásobenie dekádu, drahý dlh to stihne trikrát. Preto zdravý poriadok krokov: najprv splatiť drahé dlhy, až potom investovať — žiadna bežná investícia dlhodobo spoľahlivo neprekoná 20 %." },
        { t: "deep", title: "Nominálne vs. reálne čísla", x: "Všetky prepočty vyššie sú v [[nominálnom výnose|Nominálny výnos]] — nepočítajú s infláciou. Pri inflácii 2 – 3 % je [[reálny výnos|Reálny výnos]] zo 7 % v skutočnosti 4 – 5 %: tvojich 76 000 € z prvého príkladu bude mať o 30 rokov [[kúpnu silu|Kúpna sila]] zhruba 31 000 – 42 000 € dnešných eur. Stále výborné — len si nepleť čísla na účte s tým, čo si za ne kúpiš.\n\nZ toho plynú dve poučenia. Po prvé, dlhodobé ciele (dôchodok) si prepočítavaj radšej cez reálne výnosy — konzervatívnejšie 4 – 5 % namiesto 7 %. Po druhé, hotovosť „pod vankúšom“ má nominálny výnos nula, teda **garantovane záporný reálny výnos** — zložený úrok inflácie ju v tichosti požiera presne tou istou exponenciálou, len opačným smerom. Spomeň si na modul Inflácia." }
      ],
      quiz: [
        { q: "Anna investovala 12 000 € (od 25 do 35 a dosť), Boris 36 000 € (od 35 do 65). Prečo má Anna v 65-ke viac?",
          a: ["Mala šťastie na lepšie roky trhu", "Jej peniaze sa úročili o desať rokov dlhšie — exponenciála najviac pridáva v posledných rokoch", "Platila nižšie poplatky za účet"],
          c: 1,
          why: "Pri zloženom úročení je čas silnejší než suma vkladov. Annine skoré eurá stihli viac zdvojnásobení než Borisove neskoré." },
        { q: "Pri výnose 6 % ročne sa investícia podľa Pravidla 72 zdvojnásobí zhruba za:",
          a: ["12 rokov", "6 rokov", "24 rokov"],
          c: 0,
          why: "72 ÷ 6 = 12. Pravidlo 72 je rýchla pomôcka na odhad zdvojnásobenia — funguje na výnosy aj na úroky z dlhov." },
        { q: "Máš dlh na kreditke s úrokom 20 % a zvýšených 200 € mesačne. Čo hovorí matematika zloženého úroku?",
          a: ["Investuj — akcie dlhodobo zarábajú viac", "Polovicu investuj, polovicou splácaj — diverzifikácia", "Najprv splať dlh: pri 20 % sa zdvojnásobuje za ~3,6 roka a to žiadna bežná investícia spoľahlivo neprekoná"],
          c: 2,
          why: "Splatenie dlhu s úrokom 20 % je matematicky „garantovaný výnos“ 20 % — nič také ti trh dlhodobo neponúkne. Exponenciála pracuje aj proti dlžníkovi." }
      ],
      faq: [
        { q: "Kde také 7 % ročne vôbec dostanem? Banka mi dáva 2 %.",
          a: "Sedem percent nie je sadzba z letáku, ale rádový dlhodobý priemer širokých akciových trhov — rozoberáme ho v ďalších témach. Nie je garantovaný a cesta k nemu vedie cez roky s +25 % aj −30 %. Sporiaci účet ti dlhodobo taký výnos nedá nikdy; jeho úloha je iná — držať rezervu, nie budovať majetok." },
        { q: "Má vôbec zmysel začínať s 20 € mesačne?",
          a: "Áno — a väčší, než čakáš: 20 € mesačne pri 7 % je za 40 rokov vyše 50 000 €. Ešte cennejší je návyk: kto investuje malé sumy automaticky, časom ich zvyšuje. Opačná stratégia „počkám, kým budem mať veľa“ zvyčajne znamená stratené roky — a roky sú v tejto matematike to najdrahšie." },
        { q: "Naozaj to Einstein nazval ôsmym divom sveta?",
          a: "Výrok sa mu pripisuje, ale žiadny dôveryhodný zdroj ho nedoložil — prvé zmienky sa objavujú dávno po jeho smrti v reklamách finančníkov. Na sile myšlienky to nič nemení: exponenciálny rast je proti ľudskej intuícii a kto ho pochopí skôr, má obrovský náskok." },
        { q: "Prečo počítame s hladkými 7 %, keď trh raz spraví +20 % a inokedy −20 %?",
          a: "Priemer je zjednodušenie na pochopenie mechanizmu — reálna cesta je kľukatá a poradie dobrých a zlých rokov ovplyvní aj výsledok (najmä ak priebežne vkladáš alebo vyberáš). Dlhodobé priemery sa však ukázali prekvapivo stabilné, takže na rádové plánovanie sú v poriadku. Len nikdy nečakaj, že prídu rovnomerne." }
      ],
      cards: [
        { f: "Pravidlo 72", b: "72 ÷ ročný výnos ≈ roky na zdvojnásobenie. Pri 7 % ~10 rokov; dlh na kreditke s 20 % sa zdvojnásobí za ~3,6 roka." },
        { f: "Zložený úrok", b: "Úrok z úrokov: výnosy zarábajú ďalšie výnosy, rast je exponenciálny — prvé roky nuda, posledné lavína." },
        { f: "Čas vs. suma", b: "100 €/mes. od 25-ky = ~250 000 € v 65-ke; od 35-ky len ~120 000 €. Dekáda odkladu stojí státisíce." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m07-t02",
      title: "Akcie a dividendy",
      minutes: 7,
      sum: "Akcia je skutočný podiel na firme — zarábaš rastom jej ceny a dividendami. Trhy dlhodobo rastú okolo 10 % ročne nominálne, ale s prepadmi −30 až −50 %, ktoré musí dlhodobý investor ustáť. Vyberať jednotlivých budúcich víťazov je extrémne ťažké — aj giganti padajú.",
      blocks: [
        { t: "p", x: "Keď kupuješ akciu, nekupuješ blikajúce číslo v aplikácii. [[Akcia]] je **skutočný kúsok firmy** — jej fabrík, značky, patentov a budúcich ziskov. Kúpou akcie Volkswagenu si spolumajiteľ Volkswagenu: máš právo na podiel na zisku a hlas na valnom zhromaždení. S desiatimi akciami ťa predstavenstvo počúvať nebude, no princíp je rovnaký ako pri majiteľovi s 20 % — vlastníš biznis, nie lístok do lotérie." },
        { t: "h", x: "Dva zdroje výnosu" },
        { t: "list", items: [
          "**Rast ceny** — firma zarába viac, jej podiely majú vyššiu hodnotu. Kúpiš za 50 €, o roky predáš za 80 € — rozdiel je tvoj [[kapitálový výnos|Kapitálový výnos]].",
          "**[[Dividenda]]** — časť zisku, ktorú ti firma pravidelne vypláca na účet, typicky 1 – 4 % z ceny akcie ročne. Nevyplácajú všetky: rastové firmy zisk radšej reinvestujú do ďalšieho rastu."
        ]},
        { t: "h", x: "Prečo akcie dlhodobo rastú" },
        { t: "p", x: "Nie je to mágia ani pyramída, ale tri prízemné dôvody. **(1)** Zisky firiem dlhodobo rastú — svet bohatne a produktivita stúpa. **(2)** [[Inflácia]] sa prelieva do tržieb: keď všetko zdražie o 5 %, zdražejú aj výrobky firiem. Akcia je podiel na reálnom biznise, nie kôpka hotovosti — preto dlhodobo patrí k najlepším ochranám pred infláciou. **(3)** Firmy zisky reinvestujú: stavajú fabriky, vyvíjajú produkty, kupujú konkurentov — a tým zisky ďalej zvyšujú. Zložený úrok prezlečený za biznis." },
        { t: "p", x: "Čísla: americký trh (index [[S&P 500]]) dodal za posledné storočie v priemere okolo **10 % ročne** nominálne, po odpočítaní inflácie zhruba **7 %**. Ale pozor na slovo **priemer** — neznamená „každý rok“. Cesta vedie cez [[medvedie trhy|Medvedí trh]]: dot-com 2000 – 02 **−49 %**, finančná kríza 2007 – 09 **−57 %**, covid v marci 2020 **−34 %** za mesiac, rok 2022 **−25 %**. Prepad o 30 – 50 % nie je nehoda, je to vstupné. Dlhodobý priemer si vyzdvihne len ten, kto prepady ustojí bez panického predaja." },
        { t: "ex", title: "💡 Reálny príklad: aj giganti padajú", x: "Nokia bola v roku 2000 jednotkou svetového trhu mobilov a najhodnotnejšou firmou Európy — po nástupe iPhonu stratila vyše 90 % hodnoty. Kodak digitálny fotoaparát sám vynašiel, a v roku 2012 aj tak skrachoval. General Electric bol v roku 2000 najhodnotnejšou firmou sveta — v roku 2018 ho po vyše sto rokoch vyradili z indexu Dow Jones. A Enron, siedma najväčšia firma USA, sa v roku 2001 vyparil v účtovnom podvode za pár týždňov.\n\nV roku 2000 vyzerali všetky štyri neporaziteľne. Vybrať minulých víťazov vie každý — vybrať budúcich je extrémne ťažké a pravidelne sa mýlia aj profesionáli s armádou analytikov." },
        { t: "p", x: "Z toho plynie kľúčová otázka: má vôbec zmysel vyberať jednotlivé akcie? Väčšina bežných investorov časom dospela k opačnému záveru — nevyberať vôbec a kúpiť **celý trh naraz**. Ako presne sa to robí jedným nákupom, je téma ďalšej kapitoly o ETF." },
        { t: "warn", x: "Častý omyl: skúsiť prepady „preskočiť“ — predať, kým to padá, a vrátiť sa, „až sa to upokojí“. Tomu sa hovorí [[market timing|Market timing]] a dlhodobo na ňom stroskotáva väčšina ľudí: najlepšie dni trhu chodia tesne vedľa najhorších. Kto bol v rokoch 2003 – 2022 stále zainvestovaný v S&P 500, zarobil násobne; kto vynechal len 10 najlepších dní, mal zhruba polovičný výsledok (prepočty J.P. Morgan). Ísť „na chvíľu bokom“ je najdrahší zvyk akciového investora." },
        { t: "region",
          sk: "Slováci držia väčšinu úspor v bankách; akcie priamo vlastní len pár percent ľudí. Bratislavská burza prakticky nežije — slovenský investor kupuje zahraničné akcie cez brokera, o tom posledná téma modulu.",
          eu: "Európske domácnosti investujú do akcií výrazne menej než americké — podiel má zhruba pätina. EÚ sa to snaží meniť projektom únie kapitálových trhov, zatiaľ pomaly.",
          us: "Akcie vlastní zhruba **60 % domácností**, najmä cez dôchodkové účty. Keď padá trh, cíti to väčšina krajiny — preto je burza v USA aj politická téma."
        },
        { t: "deep", title: "Bessembinderov šok: trh ťahá hŕstka víťazov", x: "Profesor Hendrik Bessembinder preskúmal všetkých ~26 000 amerických akcií z rokov 1926 – 2016. Zistenie, ktoré prekvapilo aj profesionálov: **väčšina jednotlivých akcií zarobila za život menej než krátkodobé štátne pokladničné poukážky** — a celé čisté bohatstvo, ktoré akciový trh nad túto úroveň vytvoril, dodali len **4 % firiem**. Polovicu z neho dokonca len 90 spoločností.\n\nTrh teda dlhodobo rastie vďaka hŕstke extrémnych víťazov (v posledných dekádach Apple, Microsoft, Nvidia…), ktorých vopred nepozná nikto. Dôsledok: keď kúpiš pár jednotlivých akcií, štatisticky najskôr držíš priemerné až stratové firmy — a víťazov minieš. Keď kúpiš celý trh, máš víťazov garantovane v košíku. Toto je matematické jadro argumentu pre indexové investovanie z ďalšej témy." }
      ],
      quiz: [
        { q: "Prečo akcie dlhodobo rastú aj vo svete s infláciou?",
          a: ["Centrálne banky ich cielene podporujú nákupmi", "Lebo počet akcií na trhu neustále klesá", "Firmy premietajú vyššie ceny do tržieb a zisky reinvestujú — akcia je podiel na reálnom biznise"],
          c: 2,
          why: "Zisky firiem dlhodobo rastú s ekonomikou a inflácia sa prelieva do tržieb. Preto sú akcie dlhodobo jednou z najlepších ochrán kúpnej sily." },
        { q: "Americký trh priemeruje dlhodobo ~10 % ročne. Čo to v praxi znamená?",
          a: ["Cesta k priemeru vedie cez prepady −30 až −50 %, ktoré treba ustáť", "Väčšina rokov skončí blízko +10 %", "Po každom slabom roku príde silný, takže sa to do roka vyrovná"],
          c: 0,
          why: "Priemer sa skladá z divokých rokov: +25 % aj −40 %. Kto pri prepade panicky predá, dlhodobý priemer nikdy nedostane." },
        { q: "Čo ukazujú príbehy Nokie, Kodaku a General Electric?",
          a: ["Technologické firmy sú zlá investícia", "Aj dominantní giganti môžu padnúť — vybrať budúcich víťazov je extrémne ťažké", "Európske akcie sú rizikovejšie než americké"],
          c: 1,
          why: "Všetky tri firmy vyzerali vo svojom čase neporaziteľne. Dominancia dneška negarantuje nič — preto je stávka na jednotlivé firmy taká riskantná." }
      ],
      faq: [
        { q: "Ak firma skrachuje, môžem prísť o viac, než som investoval?",
          a: "Nie. Akcionár ručí len svojím vkladom — akcia môže spadnúť na nulu, ale dlhy firmy od teba nikto vymáhať nemôže. Výnimka je obchodovanie na páku (za požičané peniaze) — tam sa prerobiť viac dá, a preto do začiatočníckych rúk nepatrí." },
        { q: "Sú dividendové akcie „bezpečnejšie“? Dividenda je predsa istota.",
          a: "Nie je. Firma môže dividendu kedykoľvek znížiť či zrušiť — v covidovom roku 2020 to urobili desiatky veľkých firiem. A v deň výplaty klesne cena akcie zhruba o vyplatenú sumu: dividenda nie sú peniaze zadarmo, len presun hodnoty z ceny akcie na tvoj účet. Rozhoduje celkový výnos, nie jeho forma." },
        { q: "Trh je na historických maximách — nemám počkať na pokles?",
          a: "Rastúci trh trávi na maximách veľkú časť času, nové maximum je jeho normálny stav, nie signál pádu. Štúdie opakovane ukazujú, že čakanie na korekciu vychádza v priemere horšie než skorý nákup — pokles síce raz príde, ale často z úrovne vyššej, než je tá dnešná. Je to len iná podoba market timingu." },
        { q: "Čo znamená, že je akcia „drahá“?",
          a: "Cena sa neposudzuje v eurách, ale voči zisku firmy — napríklad pomerom P/E: koľko rokov súčasného zisku platíš za podiel. Vysoký pomer znamená, že trh čaká rýchly rast — a veľký priestor na sklamanie. Samotná cena akcie (5 € vs. 500 €) o drahote nehovorí vôbec nič." }
      ],
      cards: [
        { f: "Dva zdroje výnosu z akcie", b: "Rast ceny (kapitálový výnos) + dividenda (vyplácaný podiel na zisku)." },
        { f: "Dlhodobý výnos amerického trhu", b: "Okolo 10 % ročne nominálne (~7 % po inflácii) — ale s prepadmi −30 až −50 %, ktoré treba ustáť." },
        { f: "Prečo nestačí kúpiť pár „istých“ firiem?", b: "Aj giganti padajú (Nokia, Kodak, GE) a väčšinu rastu trhu tvorí hŕstka firiem, ktorú vopred nikto nepozná." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m07-t03",
      title: "Dlhopisy pre investora",
      minutes: 7,
      sum: "Dlhopis je pôžička, za ktorú dostávaš kupón. Je bezpečnejší než akcie, ale nie bezrizikový — keď rastú sadzby, ceny dlhopisov klesajú. Rok 2022 to ukázal brutálne: dlhopisové fondy stratili dvojciferné percentá.",
      blocks: [
        { t: "p", x: "Akcia znamená, že firmu spoluvlastníš. Dlhopis znamená, že jej (alebo štátu) požičiavaš. Si veriteľ: dostávaš dohodnutý [[kupón|Kupón]] a na konci ti vrátia nominálnu hodnotu. Žiadne prekvapenia — pokiaľ dlžník nepadne." },
        { t: "h", x: "Prečo sú dlhopisy bezpečnejšie" },
        { t: "p", x: "Veriteľ je v poradí pred vlastníkom. Keď firma skrachuje, najprv sa vyplácajú veritelia a až z toho, čo zvýši (zvyčajne nič), akcionári. Preto sú dlhopisy menej volatilné a preto tvoria základ konzervatívnych portfólií." },
        { t: "h", x: "Ale bezrizikové nie sú" },
        { t: "p", x: "Existujú dve riziká. Prvé je **kreditné** — dlžník nesplatí. Pri nemeckých či amerických štátnych dlhopisoch je zanedbateľné, pri rizikových firmách veľmi reálne. Druhé je **úrokové** a to prekvapí aj skúsených: keď rastú sadzby, ceny existujúcich dlhopisov klesajú." },
        { t: "ex", title: "💡 Reálny príklad: prečo mechanizmus funguje takto", x: "Kúpiš dlhopis za 1 000 € s kupónom 1 % — nesie ti 10 € ročne. O rok neskôr vydávajú nové dlhopisy s kupónom 4 %, teda 40 € ročne.\n\nKto by od teba kúpil tvoj starý dlhopis za plnú tisícku, keď za tie isté peniaze má štvornásobný výnos? Nikto. Tvoj dlhopis musí zlacnieť natoľko, aby jeho výnos dorovnal trh — pri dlhej splatnosti to znamená pokles ceny o desiatky percent.\n\nA presne toto sa stalo v **roku 2022**: pri najrýchlejšom zvyšovaní sadzieb za dekády stratili „bezpečné“ dlhopisové fondy 10 – 17 %. Bol to najhorší rok v modernej histórii amerických dlhopisov — a mnohých konzervatívnych investorov to zaskočilo viac než pokles akcií." },
        { t: "h", x: "Aké dlhopisy existujú" },
        { t: "list", items: [
          "**Štátne** — najbezpečnejšie (nemecké, americké Treasuries). Nižší výnos, ale minimálne kreditné riziko.",
          "**Korporátne investičného stupňa** — solídne firmy, o niečo vyšší výnos.",
          "**High-yield (junk)** — rizikové firmy, výrazne vyšší kupón a reálna šanca, že nezaplatia. V kríze padajú spolu s akciami, takže ako tlmič nefungujú.",
          "**Dlhopisové ETF a fondy** — praktický spôsob, ako dlhopisy vlastniť s rozložením rizika. Pozor: fond na rozdiel od jedného dlhopisu nemá dátum splatnosti, takže cenový pokles sa nemusí „vysedieť“ rovnako."
        ]},
        { t: "note", x: "Klasické portfólio 60/40 (60 % akcie, 40 % dlhopisy) fungovalo dekády, lebo dlhopisy zvyčajne rástli, keď akcie padali. Rok 2022 bol výnimkou — padlo oboje naraz, lebo šlo o šok zo sadzieb, nie z ekonomiky." },
        { t: "region",
          sk: "Bežný človek si vie kúpiť dlhopisové ETF cez brokera; ministerstvo financií občas vydáva aj dlhopisy pre obyvateľstvo. Termínovaný vklad je pre malé sumy jednoduchšia alternatíva s ochranou vkladov do 100 000 €.",
          us: "Americké Treasuries sú globálny štandard „bezrizikového“ aktíva — od ich výnosu sa odvíja ocenenie prakticky všetkého ostatného na svete."
        },
        { t: "deep", title: "Durácia: číslo, ktoré ti povie, koľko môžeš stratiť", x: "Citlivosť dlhopisu na zmenu sadzieb sa meria duráciou. Zjednodušene: ak má dlhopis (alebo fond) duráciu 7 rokov, znamená to, že pri raste sadzieb o 1 percentuálny bod jeho cena klesne zhruba o **7 %** — a naopak.\n\nPreto sa v roku 2022 najviac prepadli fondy dlhých štátnych dlhopisov s duráciou 15 – 20 rokov: pokles presiahol 30 %. Krátkodobé dlhopisy s duráciou 1 – 2 roky stratili len pár percent.\n\nPraktický záver: durácia ti hovorí, akú stávku na sadzby vlastne robíš. Kto čaká pokles sadzieb, chce dlhú duráciu (viac zarobí). Kto chce pokoj, drží krátku. A kto v roku 2021 kúpil dlhé dlhopisy s kupónom pod 1 %, dostal drahú lekciu o tom, že „bezpečné“ neznamená „bez rizika straty“." }
      ],
      quiz: [
        { q: "Úrokové sadzby v ekonomike vzrastú. Čo sa stane s cenou dlhopisov, ktoré už vlastníš?",
          a: ["Vzrastie", "Klesne", "Nezmení sa, kupón je fixný"],
          c: 1,
          why: "Staré dlhopisy s nižším kupónom sú oproti novým neatraktívne, takže ich cena musí klesnúť, kým sa ich výnos nedorovná trhu." },
        { q: "Prečo bol rok 2022 pre dlhopisy taký zlý?",
          a: ["Vlny bankrotov štátov", "Najrýchlejší rast sadzieb za dekády zrazil ceny existujúcich dlhopisov", "Investori ich prestali kupovať kvôli krypto­menám"],
          c: 1,
          why: "Nešlo o kreditné zlyhania, ale o úrokové riziko. Dlhopisové fondy stratili 10 – 17 %, tie s dlhou duráciou aj viac než 30 %." },
        { q: "Ktorá dvojica dlhopisov nesie najvyššie kreditné riziko?",
          a: ["Nemecké štátne", "Americké Treasuries", "High-yield (junk) korporátne"],
          c: 2,
          why: "Vyšší kupón je odmena za reálnu možnosť, že firma nesplatí. V kríze tieto dlhopisy padajú spolu s akciami, takže portfólio netlmia." }
      ],
      faq: [
        { q: "Ak cena môjho dlhopisu klesla, prišiel som o peniaze?",
          a: "Len na papieri, pokiaľ ho dodržíš do splatnosti — vtedy dostaneš nominál a všetky kupóny podľa dohody. Strata sa realizuje až predajom. Pri dlhopisovom fonde je to zložitejšie: ten splatnosť nemá, priebežne nakupuje nové dlhopisy, takže sa jeho hodnota zotavuje postupne cez vyššie kupóny." },
        { q: "Majú dlhopisy zmysel pre mladého človeka?",
          a: "Vzdelávacia odpoveď, nie rada: čím dlhší horizont, tým menšiu úlohu dlhopisy v portfóliách zvyčajne hrajú — ich úlohou je tlmiť výkyvy, čo mladý investor s 30-ročným horizontom nepotrebuje tak veľmi. Zmysel dávajú, keď sa horizont skracuje alebo keď ťa výkyvy pripravujú o spánok." },
        { q: "Aký je rozdiel medzi dlhopisom a termínovaným vkladom?",
          a: "Vklad je krytý ochranou vkladov do 100 000 €, má istý úrok a nemá trhovú cenu. Dlhopis sa obchoduje, môže stratiť aj získať na cene a garanciu nemá — zato býva pri vyšších sumách výnosnejší a dostupný v cudzích menách." },
        { q: "Prečo sa hovorí o dlhopisoch ako o „nudnej“ časti portfólia?",
          a: "Lebo ich úlohou nie je zbohatnúť, ale nezruinovať sa. Držia hodnotu, keď akcie padajú, a poskytujú predvídateľný príjem. V roku 2022 túto úlohu výnimočne nesplnili, čo bola pre mnohých nepríjemná lekcia." }
      ],
      cards: [
        { f: "Vzťah ceny dlhopisu a sadzieb", b: "Idú proti sebe: rast sadzieb zrazí ceny existujúcich dlhopisov (a naopak)." },
        { f: "Durácia", b: "Citlivosť na sadzby: durácia 7 znamená pokles ceny o ~7 % pri raste sadzieb o 1 percentuálny bod." },
        { f: "Prečo dlhopisy v portfóliu?", b: "Tlmia výkyvy a dávajú predvídateľný príjem — nie sú tam na to, aby zarobili najviac." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m07-t04",
      title: "ETF a indexové fondy: revolúcia pre bežných ľudí",
      minutes: 8,
      sum: "ETF je fond na burze, ktorý pasívne kopíruje index — jedným nákupom vlastníš stovky firiem za poplatok v stotinách percenta. Väčšina drahých aktívnych fondov index dlhodobo neprekoná, a preto sa pasívne indexovanie stalo štandardom.",
      blocks: [
        { t: "p", x: "V predošlej téme sme skončili pri probléme: vybrať budúcich víťazov je takmer nemožné. Riešenie existuje a je prekvapivo jednoduché — **nevyberať vôbec a kúpiť celý trh**." },
        { t: "h", x: "Čo je ETF" },
        { t: "p", x: "[[ETF]] je fond obchodovaný na burze. Väčšina ETF pasívne kopíruje nejaký [[index|Akciový index]]: kúpi akcie v presne takom pomere, v akom sú v indexe, a nesnaží sa nič vyberať. Kúpiš jednu jedinú položku a naraz vlastníš podiel v stovkách firiem — okamžitá [[diverzifikácia|Diverzifikácia]] za cenu jedného obchodu." },
        { t: "h", x: "Poplatky: tichý rozdiel medzi bohatstvom a priemerom" },
        { t: "p", x: "Ročný poplatok fondu sa označuje [[TER]]. Pri širokých indexových ETF je bežne **0,03 – 0,3 %**, pri aktívne spravovaných [[podielových fondoch|Podielový fond]] v bankách často **1,5 – 2 % a viac** (plus niekedy vstupný poplatok). Rozdiel vyzerá malý, ale platí sa každý rok z celého majetku a skladá sa rovnako ako výnos — len proti tebe." },
        { t: "ex", title: "💡 Reálny príklad: čo spraví 1,8 % rozdielu za 30 rokov", x: "Investuješ **200 € mesačne 30 rokov** pri hrubom výnose 7 % ročne.\n\n**ETF s TER 0,2 %:** na konci máš zhruba **235 000 €**.\n**Fond s TER 2,0 %:** na konci máš zhruba **170 000 €**.\n\nRozdiel je približne **65 000 €** — viac než celková suma, ktorú si za tie roky vložil (72 000 €). Nezaplatil si za lepší výsledok, zaplatil si za správu, ktorá vo väčšine prípadov index ani neprekoná." },
        { t: "h", x: "Prečo aktívne fondy prehrávajú" },
        { t: "p", x: "Znie to neuveriteľne: platení profesionáli s celými tímami analytikov dlhodobo prehrávajú s indexom, ktorý nič nerobí. Dáta zo štúdií **SPIVA** sú konzistentné roky — v horizonte 15 rokov zaostane za svojím indexom zhruba **90 % aktívnych fondov**.\n\nDôvod je matematický: všetci investori dokopy tvoria trh, takže priemerný investor musí mať priemerný výsledok — pred poplatkami. Po odpočítaní poplatkov je priemerný aktívny investor nutne pod indexom. Nie je to o inteligencii, je to o aritmetike." },
        { t: "ex", title: "💡 Reálny príklad: muž, ktorému sa smiali", x: "Jack Bogle spustil v roku 1976 prvý indexový fond pre bežných ľudí. Konkurencia ho nazvala „Bogleho bláznovstvom“ — kto by chcel fond, ktorý sa ani nesnaží prekonať trh?\n\nDnes spravuje ním založená spoločnosť Vanguard majetok v biliónoch dolárov a pasívne investovanie je najrozšírenejší spôsob, ako bežní ľudia sporia na dôchodok. Warren Buffett vo svojom testamente odporučil manželke presne toto: väčšinu do lacného indexového fondu na S&P 500." },
        { t: "h", x: "Praktické pojmy, ktoré uvidíš v názve ETF" },
        { t: "list", items: [
          "**[[UCITS]]** — európska regulácia fondov (diverzifikácia, likvidita, ochrana investora). Európski investori kupujú takmer výlučne UCITS ETF.",
          "**Akumulačné (Acc)** — dividendy sa automaticky reinvestujú vnútri fondu. Pre dlhodobé budovanie majetku jednoduchšie a na Slovensku daňovo praktickejšie.",
          "**Distribučné (Dist)** — dividendy sa vyplácajú na účet. Vhodné, keď chceš z portfólia príjem.",
          "**Jadrové indexy** — MSCI World (~1 500 firiem z vyspelých krajín), FTSE All-World (aj rozvíjajúce sa trhy), S&P 500 (USA)."
        ]},
        { t: "warn", x: "Toto je vzdelávacie vysvetlenie mechanizmu, nie investičné odporúčanie. Aj široké ETF môže v zlom roku stratiť 30 – 40 % a výber konkrétneho nástroja závisí od tvojej situácie, horizontu a schopnosti zniesť pokles." },
        { t: "deep", title: "Kde má pasívne investovanie svoje hranice", x: "Dve výhrady stoja za zmienku. Prvá: indexy vážené trhovou kapitalizáciou automaticky nakupujú viac toho, čo už narástlo. V roku 2024 tvorilo desať najväčších firiem zhruba tretinu S&P 500 — „diverzifikované“ portfólio tak stojí do veľkej miery na hŕstke technologických gigantov.\n\nDruhá: ak by pasívne investovali úplne všetci, nikto by neurčoval, koľko má firma stáť, a trh by prestal plniť svoju funkciu. V praxi je to zatiaľ teoretický problém — aktívnych obchodníkov je stále dosť.\n\nPraktický záver nie je „nepoužívať index“, ale vedieť, čo držíš. Kombinácia svetového indexu namiesto čisto amerického znižuje koncentráciu na jednu krajinu a jeden sektor." }
      ],
      quiz: [
        { q: "Čo v praxi znamená, že ETF pasívne kopíruje index?",
          a: ["Manažér vyberá najlepšie akcie z indexu", "Fond drží akcie v rovnakom pomere ako index a nič nevyberá", "Fond investuje len do dlhopisov"],
          c: 1,
          why: "Pasívny fond nič neanalyzuje — presne preto je lacný. Kupuješ celý trh, nie stávku manažéra." },
        { q: "Prečo aktívne fondy dlhodobo zaostávajú za indexom?",
          a: ["Manažéri nemajú informácie", "Zákon im zakazuje kupovať víťazov", "Všetci investori dokopy sú trh, takže po odpočítaní poplatkov je priemerný aktívny výsledok nutne pod indexom"],
          c: 2,
          why: "Je to aritmetika, nie kvalita ľudí. Štúdie SPIVA potvrdzujú, že na 15 rokoch zaostane zhruba 90 % aktívnych fondov." },
        { q: "Aký je typický rozdiel v ročnom poplatku medzi indexovým ETF a aktívnym podielovým fondom?",
          a: ["Približne 0,2 % vs. 2 % — na 30 rokoch to znamená desiatky tisíc eur", "Rozdiel je zanedbateľný", "ETF sú spravidla drahšie"],
          c: 0,
          why: "Poplatok sa platí každý rok z celého majetku a skladá sa rovnako ako výnos, len proti tebe. Preto je to jedna z mála vecí, ktoré má investor plne pod kontrolou." }
      ],
      faq: [
        { q: "Čo sa stane s mojimi peniazmi, ak správca ETF skrachuje?",
          a: "Majetok fondu je zo zákona oddelený od majetku správcu — nie je súčasťou konkurznej podstaty. Fond by prevzal iný správca alebo by sa zlikvidoval a investorom vyplatil podiel podľa hodnoty. To je jeden z hlavných dôvodov, prečo sa v Európe držia regulované UCITS fondy." },
        { q: "Je lepší S&P 500 alebo MSCI World?",
          a: "Vzdelávacie porovnanie: S&P 500 je čisto americký, historicky s vyšším výnosom, ale s koncentráciou na jednu krajinu a technologický sektor. MSCI World rozkladá riziko do vyspelých krajín sveta (aj tak je v ňom USA väčšinovo). Ktorý zvoliť, závisí od toho, koľko koncentrácie chceš zniesť — appka ti dáva rámec, rozhodnutie je tvoje." },
        { q: "Čo ak kúpim ETF tesne pred krachom trhu?",
          a: "Je to reálne riziko a preto sa hovorí o horizonte. Historicky sa široký trh z každého prepadu zotavil, ale trvalo to od mesiacov po viac rokov. Práve preto sa investujú len peniaze, ktoré niekoľko rokov nepotrebuješ, a preto sa často investuje postupne ([[DCA]]) namiesto jednorazovo." },
        { q: "Prečo mi v banke ponúkajú vlastné fondy a nie ETF?",
          a: "Lebo na vlastných fondoch zarábajú priebežné poplatky. Nie je to nezákonné ani automaticky nevýhodné, ale je dobré poznať cenu — pýtaj sa vždy na TER, vstupný poplatok a či existuje lacnejšia indexová alternatíva na to isté." }
      ],
      cards: [
        { f: "Čo je ETF?", b: "Fond na burze, ktorý pasívne kopíruje index — jedným nákupom vlastníš stovky firiem." },
        { f: "TER 0,2 % vs. 2 % pri 200 €/mes. na 30 rokov", b: "Rozdiel zhruba 65 000 € — viac než všetko, čo si za tie roky vložil." },
        { f: "Prečo aktívne fondy prehrávajú s indexom?", b: "Investori spolu tvoria trh, takže po poplatkoch je priemerný aktívny výsledok nutne pod indexom. Na 15 rokoch zaostane ~90 % fondov." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m07-t05",
      title: "Nehnuteľnosti, zlato, komodity",
      minutes: 7,
      sum: "Investičný byt má unikátnu výhodu páky cez hypotéku, ale aj koncentráciu, starosti a nelikviditu. Zlato je poistka bez cashflow, komodity skôr nástroj na pochopenie ekonomiky než na budovanie majetku.",
      blocks: [
        { t: "p", x: "Akcie a dlhopisy nie sú jediná cesta. Slováci majú tradične najradšej tehlu — pozrime sa na ňu triezvo, aj s tým, čo sa väčšinou nespomína." },
        { t: "h", x: "Investičný byt: čísla bez emócií" },
        { t: "p", x: "Výnos z prenájmu na Slovensku býva **3 – 5 % ročne** z ceny bytu (po odpočítaní nákladov a daní často menej), k tomu prípadný rast ceny nehnuteľnosti. Nič ohromujúce v porovnaní s akciami — až kým nepridáš vec, ktorú iné aktíva neponúkajú: **páku cez hypotéku**." },
        { t: "ex", title: "💡 Reálny príklad: ako páka násobí zisk aj stratu", x: "Byt za **200 000 €**, vlastné peniaze **40 000 €**, hypotéka **160 000 €**.\n\nAk cena bytu vzrastie o 10 % (na 220 000 €), zarobíš 20 000 € — čo je **50 % z tvojho vkladu**. Páka zisk znásobila päťkrát.\n\nAk však cena klesne o 10 % (na 180 000 €), stratil si 20 000 €, teda **polovicu vlastných peňazí** — a hypotéku splácaš ďalej v plnej výške. Páka funguje presne rovnako oboma smermi a to je vec, na ktorú sa v dobrých časoch zabúda." },
        { t: "h", x: "Čo sa pri nehnuteľnostiach nespomína" },
        { t: "list", items: [
          "**Koncentrácia.** Jeden byt v jednom meste je opak diverzifikácie — stavíš celý majetok na jednu lokalitu.",
          "**Starosti.** Nájomníci, opravy, neobsadenosť, papierovačky. Je to podnikanie, nie pasívny príjem.",
          "**Nelikvidita.** Predaj trvá mesiace a v zlom období možno len so zľavou. ETF predáš za sekundu.",
          "**Vstupné a priebežné náklady.** Daň z prevodu, právnik, provízia, zariadenie, fond opráv, daň z nehnuteľnosti, daň z príjmu z prenájmu."
        ]},
        { t: "p", x: "Alternatívou bez starostí je [[REIT]] — fond nehnuteľností obchodovaný na burze, ktorý vlastní budovy a nájmy vypláca ako dividendy. Dostaneš expozíciu na realitný trh v jednom nákupe, bez nájomníkov a bez páky (ale aj bez jej výhod)." },
        { t: "h", x: "Zlato: poistka, nie stroj na výnos" },
        { t: "p", x: "Zlato nič nevyrába, neplatí úrok ani dividendu — jeho hodnota je čisto v tom, čo zaň niekto zaplatí. Preto ho neoceníš ako firmu. Historicky drží kúpnu silu v horizonte dekád a osvedčuje sa v krízach dôvery (vojny, sankcie, kolaps meny). Ako ochrana pred infláciou však funguje nespoľahlivo: v roku 2022 bola inflácia vysoká a zlato pritom nikam nešlo." },
        { t: "p", x: "[[Komodity]] (ropa, meď, pšenica) sú pre bežného človeka skôr **kľúč k pochopeniu ekonomiky** než investičný nástroj — cena ropy poháňa infláciu, meď je barometer priemyslu. Priame investovanie do nich je komplikované (futures kontrakty) a dlhodobo neprináša výnos ako firmy, ktoré rastú." },
        { t: "warn", x: "Vzdelávací obsah, nie investičné poradenstvo. Pri nehnuteľnosti kupovanej na páku obzvlášť platí, že rozhodnutie závisí od tvojich príjmov, rezervy a schopnosti uniesť obdobie bez nájomníka." },
        { t: "deep", title: "Prečo sa nehnuteľnosti zdajú výnosnejšie, než sú", x: "Nehnuteľnosti majú psychologickú výhodu: ich cenu nevidíš každý deň. Akciové portfólio ti aplikácia prekreslí každú sekundu a v zlom roku ťa desí; byt „nikdy neklesol“, lebo ho nikto nepreceňuje. Volatilita je pritom skrytá, nie neexistujúca — čo dokázali americké domy po roku 2006 (pokles rádovo o tretinu) alebo japonské po roku 1990.\n\nDruhá vec je, že ľudia počítajú hrubý výnos. Od nájmu treba odpočítať dane, fond opráv, poistenie, opotrebenie, mesiace bez nájomníka a vlastný čas. Čistý výnos býva o dosť nižší, než sa hovorí pri káve.\n\nA tretia: rast cien bytov v rokoch 2015 – 2021 bol z veľkej časti dôsledkom nulových sadzieb — lacná hypotéka zvýšila, koľko si ľudia môžu dovoliť požičať, a to sa premietlo do cien. Keď sadzby vyskočili, trh zamrzol. Nie je to zákon prírody, že tehla vždy rastie." }
      ],
      quiz: [
        { q: "Kúpiš byt za 200 000 € s vlastným vkladom 40 000 €. Cena klesne o 10 %. Koľko si stratil zo svojich peňazí?",
          a: ["10 %", "50 %", "Nič, kým byt nepredám"],
          c: 1,
          why: "Pokles o 20 000 € je polovica tvojho vkladu 40 000 €. Páka násobí stratu rovnako ako zisk — a hypotéku splácaš ďalej v plnej výške." },
        { q: "Čo je hlavná nevýhoda zlata ako investície?",
          a: ["Negeneruje žiadny príjem — neplatí úrok ani dividendu", "Nedá sa kúpiť v Európe", "Jeho cena je zákonom fixovaná"],
          c: 0,
          why: "Zlato je poistka proti kríze a strate dôvery, nie stroj na výnos. Bez cashflow sa nedá oceniť ako firma — hodnotu má len z ceny, ktorú zaň niekto zaplatí." },
        { q: "Aká je hlavná výhoda REIT oproti kúpe bytu?",
          a: ["Garantovaný výnos", "Diverzifikácia a likvidita bez starostí s nájomníkmi a opravami", "Možnosť použiť vyššiu páku"],
          c: 1,
          why: "REIT dáva expozíciu na nehnuteľnosti v jednom nákupe, predáš ho okamžite a nemusíš riešiť nájomníkov. Nemá však páku ako hypotéka." }
      ],
      faq: [
        { q: "Je lepší investičný byt alebo ETF?",
          a: "Vzdelávacie porovnanie: byt ponúka páku a hmatateľnosť, ETF likviditu, diverzifikáciu a nulové starosti. Historicky mali široké akciové indexy vyšší výnos než nehnuteľnosti, ale bez páky. Odpoveď závisí od toho, koľko máš vlastných zdrojov, času a chuti spravovať majetok — appka ti dáva kritériá, nie odporúčanie." },
        { q: "Koľko zlata sa zvyčajne drží v portfóliu?",
          a: "Bežne sa hovorí o malom jednociferném podiele ako o poistke. Väčší podiel znamená, že veľká časť majetku nič nevyrába. Zlato sa nekupuje na výnos, ale na scenáre, v ktorých zlyhá dôvera v meny a systém." },
        { q: "Prečo centrálne banky nakupujú zlato, keď nič nevynáša?",
          a: "Lebo nie je záväzkom žiadneho štátu — nedá sa zmraziť sankciami ani znehodnotiť cudzou menovou politikou. Po roku 2022 nákupy zlata centrálnymi bankami zrýchlili, najmä v krajinách, ktoré chcú byť menej závislé od dolára." },
        { q: "Oplatí sa kupovať fyzické zlato, alebo radšej ETF na zlato?",
          a: "Fyzické zlato máš pod kontrolou, ale rieši sa úschova, poistenie a rozdiel medzi nákupnou a predajnou cenou. Zlaté ETC/ETF sú lacnejšie a likvidnejšie, no držíš nárok voči emitentovi. Pre malé sumy býva praktickejší druhý variant, pre scenáre úplnej straty dôvery v systém prvý." }
      ],
      cards: [
        { f: "Ako funguje páka pri investičnom byte?", b: "Vlastný vklad je zlomok ceny, takže percentuálny pohyb ceny sa na tvojich peniazoch znásobí — v zisku aj v strate." },
        { f: "Prečo je zlato poistka, nie investícia?", b: "Negeneruje príjem. Drží kúpnu silu v dekádach a chráni v krízach dôvery, ale nevyrába výnos ako firmy." },
        { f: "REIT", b: "Fond nehnuteľností na burze — nájmy ako dividendy, plná likvidita, žiadni nájomníci ani opravy." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m07-t06",
      title: "Krypto: triezvy pohľad",
      minutes: 7,
      sum: "Bitcoin má pevný limit 21 miliónov a decentralizovanú sieť — jedni v ňom vidia digitálne zlato, druhí čistú špekuláciu. Nesporná je extrémna volatilita s opakovanými prepadmi o 70 – 80 % a riziká okolo búrz a podvodov.",
      blocks: [
        { t: "p", x: "Kryptomeny sú téma, pri ktorej sa ľudia rozdelia na dva tábory a prestanú počúvať. Skúsme to inak: najprv fakty, potom oba pohľady, a záver si sprav sám." },
        { t: "h", x: "Čo Bitcoin technicky je" },
        { t: "list", items: [
          "**Pevný limit 21 miliónov mincí** — zapísaný v protokole. Na rozdiel od fiat mien ich nikto nemôže „dotlačiť“.",
          "**Decentralizovaná sieť** — žiadna centrálna banka ani firma, ktorá by mohla transakcie zastaviť či menu znehodnotiť.",
          "**Halving** — odmena pre ťažiarov sa každé štyri roky polovičí, takže prísun nových mincí sa spomaľuje.",
          "**Verejná databáza (blockchain)** — každá transakcia je overiteľná, hoci účty sú pseudonymné."
        ]},
        { t: "h", x: "Argument „digitálne zlato“" },
        { t: "p", x: "Zástancovia tvrdia: v prostredí, kde centrálne banky rozšírili peňažnú zásobu o bilióny, má obmedzené a nekonfiškovateľné aktívum hodnotu. [[Bitcoin]] sa dá preniesť cez hranicu v hlave (stačí si pamätať frázu), nepodlieha sankciám a jeho ponuka je matematicky daná. Vstup veľkých inštitúcií a schválenie amerických spotových ETF v roku **2024** brali ako dôkaz dospievania." },
        { t: "h", x: "Argument „špekulácia“" },
        { t: "p", x: "Kritici (vrátane mnohých ekonómov) namietajú: aktívum bez cashflow sa nedá oceniť — nemá zisky, nájom ani kupón, takže jeho cena stojí čisto na tom, čo zaň zaplatí ďalší kupujúci. Ako platidlo sa Bitcoin v praxi takmer nepoužíva a jeho [[volatilita|Volatilita]] mu bráni plniť úlohu uchovávateľa hodnoty v krátkom horizonte." },
        { t: "ex", title: "💡 Reálny príklad: čo znamená volatilita v praxi", x: "Bitcoin má za sebou opakované prepady o **70 – 80 %** z vrcholu — v rokoch 2014, 2018 aj 2022. Kto kúpil na vrchole konca roku 2021 (okolo 69 000 $), videl o rok neskôr hodnotu okolo 16 000 $.\n\nK tomu prišiel kolaps burzy **FTX v novembri 2022**: jedna z najväčších búrz sveta skrachovala a klientske peniaze v miliardách dolárov zmizli, jej zakladateľ skončil odsúdený. Ponaučenie, ktoré v tomto svete zľudovelo: „not your keys, not your coins“ — čo držíš na cudzej burze, nie je celkom tvoje." },
        { t: "h", x: "Riziká, ktoré netreba romantizovať" },
        { t: "list", items: [
          "**Krachy a hacky búrz** — Mt. Gox, FTX a desiatky menších.",
          "**Podvody a memecoiny** — projekty bez obsahu, ktorých jediným účelom je predať ich niekomu ďalšiemu.",
          "**Strata prístupu** — zabudnutý kľúč znamená nenávratne stratené mince. Neexistuje zákaznícka linka.",
          "**Regulácia v pohybe** — EÚ zaviedla pravidlá **MiCA**, daňové a licenčné podmienky sa naprieč krajinami stále menia."
        ]},
        { t: "warn", x: "Toto nie je investičné odporúčanie a appka ti nehovorí, či krypto kupovať. Všeobecne uznávaný princíp opatrnosti znie: ak vôbec, tak len malý podiel portfólia a výlučne peniaze, ktorých úplnú stratu unesieš bez následkov na svoj život." },
        { t: "deep", title: "Ako o krypte uvažovať bez emócií", x: "Užitočné je oddeliť tri veci, ktoré sa v debate miešajú. **Technológia** (blockchain) je reálna a má využitie v evidencii a prevodoch — o tom sa nesporí. **Bitcoin ako aktívum** je otvorená otázka: môže sa etablovať ako digitálne zlato, alebo zostať špekuláciou; história je príliš krátka na istý záver. **Zvyšok trhu** — tisíce tokenov bez obsahu — je z veľkej časti prostredie, kde noví ľudia platia starým.\n\nDruhá pomôcka: uvažuj v podieloch, nie v príbehoch. Otázka nie je „verím Bitcoinu?“, ale „aký podiel majetku znesie stratu 80 % bez toho, aby to zmenilo môj život?“. Kto si takto určí strop vopred, nepredáva v panike a nekupuje vo FOMO.\n\nA tretia: pozor na to, že tento trh nemá ochranu vkladov ani garančné fondy. To, čo v bankovom svete rieši zákon, tu musíš zvládnuť sám." }
      ],
      quiz: [
        { q: "Aký je celkový limit počtu bitcoinov?",
          a: ["Neobmedzený, ako pri fiat menách", "21 miliónov", "100 miliónov"],
          c: 1,
          why: "Limit je zapísaný v protokole a je jadrom argumentu o „digitálnom zlate“. Nemení to však nič na volatilite ani na tom, že aktívum negeneruje príjem." },
        { q: "Prečo časť ekonómov považuje Bitcoin za špekuláciu?",
          a: ["Lebo ho nikto nepoužíva", "Lebo negeneruje žiadny cashflow, takže jeho cena stojí len na ochote ďalšieho kupujúceho zaplatiť viac", "Lebo je zakázaný v EÚ"],
          c: 1,
          why: "Bez ziskov, nájmu či kupónu nemá aktívum vnútornú oceniteľnú hodnotu. To je hlavná odborná námietka — nie technológia sama o sebe." },
        { q: "Čo znamená heslo „not your keys, not your coins“?",
          a: ["Kryptomeny na cudzej burze fakticky nekontroluješ — pri jej krachu o ne môžeš prísť", "Kľúče treba meniť každý rok", "Bez kľúča sa nedá obchodovať"],
          c: 0,
          why: "Krach FTX v roku 2022 to ukázal v praxi: klienti mali zostatky na obrazovke, ale mince fyzicky nekontrolovali — a prišli o ne." }
      ],
      faq: [
        { q: "Je Bitcoin ochrana pred infláciou?",
          a: "Zatiaľ to dáta nepotvrdzujú. V roku 2022, keď bola inflácia najvyššia za 40 rokov, Bitcoin stratil väčšinu hodnoty — správal sa ako rizikové technologické aktívum, nie ako zlato. Príbeh o ochrane pred infláciou je hypotéza, nie overený fakt." },
        { q: "Ako sa krypto zdaňuje na Slovensku?",
          a: "Pravidlá sa v ostatných rokoch menili a na kryptomeny sa nevzťahuje ročný časový test ako na akcie a ETF z burzy — sú riešené samostatným režimom so zvýhodnením po dlhšej dobe držby. Konkrétne sadzby a podmienky si vždy over pre aktuálny rok alebo s daňovým poradcom; appka daňové poradenstvo neposkytuje." },
        { q: "Čo je MiCA?",
          a: "Európske nariadenie o trhoch s kryptoaktívami, ktoré zavádza licencie pre poskytovateľov, pravidlá pre stablecoiny a informačné povinnosti. Znižuje riziko krachov typu FTX, ale nechráni ťa pred poklesom ceny — trhové riziko zostáva plne na tebe." },
        { q: "Prečo Bitcoin rastie, keď mnohí ekonómovia tvrdia, že nemá hodnotu?",
          a: "Pretože cena je výsledkom ponuky a dopytu, nie akademického konsenzu. Dopyt ženie kombinácia obmedzenej ponuky, príbehu o digitálnom zlate, vstupu inštitúcií a špekulácie. To isté však platí aj naopak — keď dopyt zoslabne, cena padá rovnako prudko, ako rástla." }
      ],
      cards: [
        { f: "Bitcoin: kľúčové parametre", b: "Pevný limit 21 miliónov mincí, decentralizovaná sieť, halving každé ~4 roky." },
        { f: "Hlavná odborná námietka voči kryptu", b: "Negeneruje cashflow, takže sa nedá oceniť — cena stojí čisto na ochote ďalšieho kupujúceho." },
        { f: "Rozumný princíp opatrnosti", b: "Ak vôbec, tak malý podiel portfólia a len peniaze, ktorých stratu unesieš. Prepady o 70 – 80 % sa už opakovali trikrát." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m07-t07",
      title: "Broker, poplatky a dane z investícií",
      minutes: 8,
      sum: "Broker je tvoj prístup na burzu — rozhoduje regulácia, ochrana aktív a poplatky. Poplatky sú tichý zabijak výnosu. Na Slovensku platí zásadná výhoda: akcie a ETF z regulovaného trhu sú po roku držby oslobodené od dane.",
      blocks: [
        { t: "p", x: "Vieš, čo chceš kúpiť. Ostáva praktická časť: kde, za koľko a čo z toho zdaní štát. Táto téma ušetrí najviac peňazí zo všetkých." },
        { t: "h", x: "Broker: na čo sa naozaj pozerať" },
        { t: "list", items: [
          "**Regulácia v EÚ** — licencia európskeho regulátora a členstvo v garančnom systéme. Neregulovaným platformám s vysokou pákou sa vyhni.",
          "**Oddelenie klientskeho majetku** — tvoje cenné papiere musia byť vedené oddelene od majetku brokera, takže jeho krach ich neohrozí.",
          "**Poplatky** — za nákup, za vedenie účtu, za konverziu meny (často prehliadaná položka), za výber peňazí.",
          "**Prístup na burzy a ponuka** — či vôbec ponúka nástroje, ktoré chceš, a v akej mene."
        ]},
        { t: "p", x: "Dva základné typy pokynov: **market** (kúp hneď za aktuálnu cenu) a **limit** (kúp len za cenu, ktorú určíš, alebo lepšiu). Pri bežných indexových nákupoch stačí market; limit sa hodí pri menej likvidných nástrojoch." },
        { t: "h", x: "Poplatky: tichý zabijak" },
        { t: "ex", title: "💡 Reálny príklad: 0,2 % vs. 2 % pri 200 € mesačne", x: "Investuješ **200 € mesačne 30 rokov**, hrubý výnos 7 % ročne. Vložíš spolu 72 000 €.\n\n**Pri nákladoch 0,2 % ročne:** približne **235 000 €**.\n**Pri nákladoch 2,0 % ročne:** približne **170 000 €**.\n\nRozdiel **~65 000 €** neurobil trh ani tvoja šikovnosť — urobili ho poplatky. Výnos neovplyvníš, poplatky áno. Preto sa nimi oplatí zaoberať viac než výberom „najlepšej akcie“." },
        { t: "h", x: "Dane: slovenská výhoda, ktorú väčšina ľudí nepozná" },
        { t: "p", x: "Na Slovensku platí [[časový test|Časový test]]: zisk z predaja akcií a ETF **obchodovaných na regulovanom trhu** je po **jednom roku držby oslobodený od dane z príjmu**. Pri predaji do roka sa zisk zdaňuje bežnou sadzbou (19 %, nad hranicou vyššieho pásma 25 %) a pribúda odvod do zdravotnej poisťovne." },
        { t: "p", x: "**Dividendy** sa zdaňujú osobitne zrážkovou daňou, ktorej sadzba sa v ostatných rokoch viackrát menila (pohybovala sa rádovo v rozmedzí 7 – 10 %), a pri zahraničných dividendách hrá rolu aj zrážka v krajine pôvodu. Práve preto sú pre dlhodobých investorov praktické **akumulačné** ETF, ktoré dividendy reinvestujú vnútri fondu." },
        { t: "warn", x: "Daňové pravidlá sa menia a toto je vzdelávacie zhrnutie, nie daňové poradenstvo. Pred podaním daňového priznania si aktuálne sadzby a podmienky over na stránke finančnej správy alebo s daňovým poradcom." },
        { t: "region",
          sk: "Časový test = po roku držby oslobodenie od dane zo zisku pri akciách a ETF z regulovaného trhu. Mimoriadne štedré pravidlo v porovnaní so svetom — priamo odmeňuje dlhodobé investovanie.",
          eu: "Ostatné krajiny bývajú prísnejšie: Nemecko a Rakúsko zdaňujú kapitálové zisky bez ohľadu na dobu držby (rádovo štvrtinovou sadzbou), Česko má vlastný časový test s ďalšími podmienkami.",
          us: "Rozlišujú sa krátkodobé zisky (do roka, zdaňované ako bežný príjem) a dlhodobé (0 / 15 / 20 % podľa príjmu). K tomu daňovo zvýhodnené účty [[401(k)]] a IRA. Logika je rovnaká ako u nás: štát odmeňuje trpezlivosť."
        },
        { t: "deep", title: "Prečo štáty odmeňujú dlhodobých investorov", x: "Nie je to filantropia. Dlhodobý kapitál je pre ekonomiku užitočnejší než špekulatívne preskakovanie: firmy potrebujú stabilných vlastníkov, ktorí financujú investície na roky dopredu. Daňová výhoda je nástroj, ako toto správanie podporiť.\n\nZ pohľadu investora to má praktický dôsledok: **daň je jeden z najsilnejších argumentov proti častému obchodovaniu**. Keď predáš so ziskom do roka, odovzdáš štátu pätinu — a tú už ti zložený úrok nikdy nezúročí. Kto drží dlhšie ako rok, má na Slovensku výnos čistý.\n\nSpočítaj si to spolu: nižšie poplatky + odložená alebo nulová daň + zložený úrok. Toto trio je dôvod, prečo trpezlivý investor s nudnou stratégiou dlhodobo poráža aktívneho obchodníka aj vtedy, keď ten druhý vyberá akcie lepšie." }
      ],
      quiz: [
        { q: "Predáš ETF so ziskom po 14 mesiacoch držby. Ako sa na Slovensku zdaní zisk?",
          a: ["19 % daňou z príjmu", "Je oslobodený — splnil si ročný časový test", "7 % zrážkovou daňou"],
          c: 1,
          why: "Pri cenných papieroch obchodovaných na regulovanom trhu je zisk po roku držby oslobodený od dane. Predaj do roka by sa zdanil bežnou sadzbou." },
        { q: "Prečo sú poplatky dôležitejšie, než sa zdá?",
          a: ["Platia sa každý rok z celého majetku a ich efekt sa skladá — pri 30 rokoch ide o desiatky tisíc eur", "Sú odpočítateľné z daní", "Určujú, akú akciu môžeš kúpiť"],
          c: 0,
          why: "Rozdiel 0,2 % vs. 2 % pri 200 € mesačne za 30 rokov predstavuje zhruba 65 000 €. Výnos trhu neovplyvníš, poplatky áno." },
        { q: "Čo znamená, že sú klientske aktíva u brokera oddelené?",
          a: ["Broker ich môže požičiavať tretím stranám", "Nie sú súčasťou jeho majetku, takže jeho krach ich priamo neohrozí", "Sú uložené v centrálnej banke"],
          c: 1,
          why: "Oddelenie majetku je základná ochrana investora v regulovaných jurisdikciách — preto sa pri výbere brokera pozerá najprv na licenciu a reguláciu." }
      ],
      faq: [
        { q: "Musím podávať daňové priznanie, ak som nič nepredal?",
          a: "Zo samotného držania cenných papierov daňová povinnosť nevzniká. Riešiť sa to začne pri predaji (kde môže platiť oslobodenie po roku) a pri prijatých dividendách. Konkrétny postup si over pre aktuálny rok — pravidlá sa menia." },
        { q: "Je lepší akumulačný alebo distribučný ETF?",
          a: "Pre dlhodobé budovanie majetku býva praktickejší akumulačný: dividendy sa reinvestujú vnútri fondu, takže sa nemusia riešiť každý rok a hneď pracujú ďalej. Distribučný má zmysel, keď chceš z portfólia pravidelný príjem." },
        { q: "Koľko peňazí treba na začiatok?",
          a: "Dnes stačia desiatky eur — mnohí brokeri umožňujú kupovať zlomky ETF. Dôležitejšie než suma je pravidelnosť a to, aby si mal predtým hotovostnú rezervu. Malé pravidelné sumy s dlhým horizontom porazia jednorazový veľký vklad „keď na to raz bude čas“." },
        { q: "Ako spoznám, že broker nie je dôveryhodný?",
          a: "Varovné signály: chýbajúca licencia európskeho regulátora, agresívne sľuby výnosov, tlak na páku a rýchle obchodovanie, nejasné poplatky, problémy s výberom peňazí. Overiť licenciu si vieš v registri NBS alebo príslušného európskeho regulátora." }
      ],
      cards: [
        { f: "Slovenský časový test", b: "Zisk z akcií a ETF z regulovaného trhu je po roku držby oslobodený od dane. Predaj do roka sa zdaňuje." },
        { f: "Prečo riešiť poplatky viac než výber akcií?", b: "Výnos trhu neovplyvníš, poplatky áno — 0,2 % vs. 2 % znamená pri 30 rokoch desiatky tisíc eur." },
        { f: "Na čo pozerať pri brokerovi?", b: "Licencia európskeho regulátora, oddelenie klientskych aktív, poplatky (aj za konverziu meny) a ponuka nástrojov." }
      ]
    }

  ]
});
