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
    }

  ]
});
