// WallStreet — Modul 9: Osobné financie
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m09",
  order: 9,
  icon: "🎯",
  title: "Osobné financie",
  desc: "Rozpočet, rezerva, dlhy, dôchodok a poistky — základy, na ktorých stojí všetko ostatné.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m09-t01",
      title: "Rozpočet a železná rezerva",
      minutes: 7,
      sum: "Zdravé financie stoja na dvoch veciach: prehľade o tom, kam idú peniaze, a železnej rezerve na 3 – 6 mesiacov výdavkov. Bez rezervy je investovanie postavené na vode — pri prvom probléme predávaš v najhoršom momente.",
      blocks: [
        { t: "p", x: "Predošlé moduly boli o tom, ako funguje svet peňazí. Tento je o tom, ako funguje tvoja peňaženka — a bez neho zvyšok nemá na čom stáť. Nezáleží, ako dobre rozumieš ETF, ak ti prázdny účet núti predať ich v najhoršej chvíli." },
        { t: "h", x: "Krok 1: zisti, kam peniaze idú" },
        { t: "p", x: "Znie to banálne, ale takmer nikto to nevie presne. Jeden mesiac zapisovania (alebo prehľad z bankovej appky) väčšinou odhalí prekvapenie: predplatné, ktoré nepoužívaš, obedy vonku za stovky eur mesačne, drobné nákupy, ktoré sa nasčítajú. Rozpočet nie je o odriekaní — je o tom, aby si vedel, čo si za svoje peniaze kupuješ." },
        { t: "h", x: "Krok 2: rámec 50/30/20" },
        { t: "list", items: [
          "**50 % potreby** — bývanie, energie, jedlo, doprava, splátky, poistky. To, bez čoho to nejde.",
          "**30 % chcenia** — reštaurácie, dovolenky, koníčky, predplatné. Život sa má aj žiť.",
          "**20 % budúcnosť** — rezerva, investície, mimoriadne splátky drahých dlhov."
        ]},
        { t: "p", x: "Je to štartovací rámec, nie zákon. Kto býva v Bratislave, ten sa do 50 % nezmestí; kto býva u rodičov, ten môže odkladať oveľa viac. Zmysel je v poradí dôležitosti, nie v presných percentách." },
        { t: "h", x: "Krok 3: zaplať najprv sebe" },
        { t: "p", x: "Najsilnejší trik v osobných financiách: **trvalý príkaz nastavený na deň po výplate**. Peniaze na sporenie a investície odídu skôr, než ich stihneš minúť. Odstráni to z rovnice vôľu — a vôľa je nespoľahlivá. Kto odkladá „to, čo zvýši“, spravidla nezvýši nič." },
        { t: "h", x: "Železná rezerva: základ všetkého" },
        { t: "p", x: "[[Železná rezerva|Železná rezerva]] je **3 až 6 mesiacov tvojich výdavkov** (nie príjmov) na oddelenom, okamžite dostupnom účte. Nie je zainvestovaná, nie je viazaná, neslúži na výnos. Slúži na to, aby ťa nečakaný problém nezložil." },
        { t: "ex", title: "💡 Reálny príklad: rovnaká situácia, dva rozdielne konce", x: "Rodinné výdavky **1 600 € mesačne**, rezerva teda **5 000 – 9 000 €**. Príde nečakaná strata práce a zároveň pokazená práčka.\n\n**Bez rezervy:** kreditka s úrokom 20 %, prípadne predaj investícií — a pravdepodobne práve v období, keď trhy padli, lebo krízy chodia spolu. Dvojitá strata.\n\n**S rezervou:** minieš 2 000 €, tri mesiace v pokoji hľadáš prácu, investície zostanú nedotknuté a pracujú ďalej. Rovnaká smola, úplne iný výsledok.\n\nPreto sa hovorí, že rezerva nie je investícia — je to poistka, ktorá chráni všetky ostatné investície." },
        { t: "note", x: "Kde rezervu držať? Na sporiacom účte alebo krátkodobom termínovanom vklade — musí byť dostupná do pár dní. To, že jej inflácia mierne ukrajuje, je cena za istotu, nie chyba." },
        { t: "region",
          sk: "Vklady v slovenských a európskych bankách sú chránené do **100 000 € na osobu a banku**. Pri bežnej rezerve teda o garanciu netreba mať obavy.",
          us: "Ochranu vkladov zabezpečuje FDIC do 250 000 $ na vkladateľa a banku."
        },
        { t: "deep", title: "Koľko presne — tri alebo šesť mesiacov?", x: "Odpoveď závisí od toho, aký stabilný je tvoj príjem a koľko ľudí na ňom závisí.\n\n**Bližšie k trom mesiacom:** stabilná práca v odvetví s dopytom po ľuďoch, dvojpríjmová domácnosť, žiadne deti, nízke fixné náklady, možnosť rýchlo si nájsť inú prácu.\n\n**Bližšie k šiestim (aj viac):** podnikanie alebo nepravidelný príjem, jediný živiteľ rodiny, vysoké fixné náklady (hypotéka, deti), špecializovaná profesia s dlhým hľadaním novej pozície.\n\nDruhá vec je poradie. Väčšina finančne gramotných ľudí odporúča tento postup: **(1)** malá základná rezerva (~1 000 €) na drobné pohromy, **(2)** splatenie drahých dlhov nad ~10 % úroku, **(3)** doplnenie plnej rezervy, **(4)** až potom investovanie. Dôvod je matematický — istý „výnos“ zo splatenia dlhu za 20 % porazí neistý výnos z investície." }
      ],
      quiz: [
        { q: "Aká má byť veľkosť železnej rezervy?",
          a: ["Tri až šesť mesiacov tvojich výdavkov", "Presne jeden mesačný plat", "Desať percent ročného príjmu"],
          c: 0,
          why: "Počíta sa z výdavkov, nie z príjmov — rezerva má pokryť to, čo naozaj musíš platiť, keď príjem vypadne." },
        { q: "Prečo sa rezerva nemá investovať do akcií?",
          a: ["Zakazuje to zákon", "Akcie nie sú dosť výnosné", "Potrebuješ ju práve vtedy, keď trhy zvyknú padať — predával by si v najhoršom momente"],
          c: 2,
          why: "Straty práce a poklesy trhov prichádzajú v rovnakých obdobiach. Úlohou rezervy je istota a dostupnosť, nie výnos." },
        { q: "Čo znamená princíp „zaplať najprv sebe“?",
          a: ["Nastaviť trvalý príkaz na sporenie hneď po výplate, ešte pred míňaním", "Vždy si najprv kúpiť to, čo chceš", "Splácať najprv vlastné dlhy voči rodine"],
          c: 0,
          why: "Peniaze odídu skôr, než ich stihneš minúť — automatizácia odstráni z rovnice vôľu, ktorá je nespoľahlivá." }
      ],
      faq: [
        { q: "Mám najprv sporiť, alebo splácať dlhy?",
          a: "Bežne odporúčaný postup: malá rezerva (~1 000 €), potom splatiť drahé dlhy nad zhruba 10 % úroku (kreditky, spotrebáky), potom doplniť plnú rezervu a až potom investovať. Splatenie dlhu za 20 % je istý výnos 20 % — to neprekoná takmer žiadna investícia." },
        { q: "Čo ak mi z výplaty nezostáva nič?",
          a: "Začni s tým, že mesiac zapisuješ výdavky — takmer vždy sa nájde 5 – 10 %, ktoré miznú bez úžitku. A začni s malou sumou, aj 20 € mesačne. Návyk je dôležitejší než suma; keď príde zvýšenie platu, zvýšiš odkladanú čiastku a životná úroveň sa nezhorší." },
        { q: "Má zmysel mať viac účtov?",
          a: "Áno a veľmi. Osvedčené je oddeliť bežný účet (na výdavky), sporiaci účet (rezerva) a investičný účet. Peniaze, ktoré nevidíš na bežnom účte, sa oveľa ťažšie míňajú — je to psychológia, nie účtovníctvo." },
        { q: "Ako často mám rozpočet kontrolovať?",
          a: "Raz mesačne stačí — desať minút na prehľad, či sedia veľké položky. Denné zapisovanie každého kávového nákupu je pre väčšinu ľudí neudržateľné a po pár týždňoch sa vzdajú. Lepší je jednoduchý systém, ktorý vydržíš roky." }
      ],
      cards: [
        { f: "Železná rezerva", b: "3 – 6 mesiacov výdavkov na oddelenom, okamžite dostupnom účte. Nie investícia — poistka, ktorá chráni investície." },
        { f: "Pravidlo 50/30/20", b: "50 % potreby, 30 % chcenia, 20 % rezerva a investície. Štartovací rámec, nie dogma." },
        { f: "Zaplať najprv sebe", b: "Trvalý príkaz na sporenie hneď po výplate — odstráni z rovnice vôľu." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m09-t02",
      title: "Dobrý dlh, zlý dlh",
      minutes: 7,
      sum: "Dobrý dlh buduje majetok alebo príjem a má nízky úrok — typicky rozumná hypotéka. Zlý dlh financuje spotrebu, ktorá stráca hodnotu, a stojí 15 – 25 % ročne. Rozdiel medzi nimi rozhoduje o tom, či ti dlh pomáha alebo ťa dusí.",
      blocks: [
        { t: "p", x: "Dlh nie je ani dobrý, ani zlý — je to nástroj. To, čo rozhoduje, je odpoveď na dve otázky: **čo si zaň kupujem** a **koľko za neho platím**." },
        { t: "h", x: "Dobrý dlh" },
        { t: "p", x: "[[Dobrý dlh|Dobrý dlh]] financuje niečo, čo si hodnotu drží alebo prináša príjem, a má nízky úrok." },
        { t: "list", items: [
          "**Rozumná hypotéka na vlastné bývanie** — bývať musíš tak či tak, takže splátka nahrádza nájom a časť z nej si odkladáš do vlastného majetku. Navyše inflácia reálnu hodnotu dlhu postupne znižuje, kým hodnota nehnuteľnosti zvyčajne rastie.",
          "**Vzdelanie s návratnosťou** — ak zvýši tvoju hodnotu na trhu práce natoľko, že sa investícia vráti. Nie každý kurz sa vráti, ale ten správny áno.",
          "**Úver na rozbeh podnikania**, ktoré generuje príjem — s tým, že podnikateľské riziko je reálne a treba ho vedieť uniesť."
        ]},
        { t: "h", x: "Zlý dlh" },
        { t: "p", x: "Financuje spotrebu, ktorá hodnotu stráca — a je drahý. Kombinácia oboch je zákerná: platíš vysoký úrok za niečo, čo o rok nemá skoro žiadnu cenu." },
        { t: "ex", title: "💡 Reálny príklad: kreditka za 2 000 €", x: "Kúpiš dovolenku na kreditku za **2 000 €** s úrokom **20 % ročne** a splácaš len minimálne splátky.\n\nZa tri roky zaplatíš na úrokoch **vyše 700 €** — teda tretinu ceny dovolenky navyše, za zážitok, ktorý dávno skončil. Ak by si splácal ešte pomalšie, dlh sa pri 20 % zdvojnásobí zhruba za **3,6 roka** (pravidlo 72).\n\nTo isté funguje s dlhom naopak ako s investovaním: [[zložený úrok|Zložený úrok]] tu pracuje proti tebe s rovnakou neúprosnosťou, s akou by inak pracoval pre teba." },
        { t: "list", items: [
          "**Kreditka s revolvingom** — 15 – 25 % ročne. Najdrahšia bežne dostupná forma dlhu.",
          "**Spotrebák na dovolenku, elektroniku či svadbu** — 8 – 15 %, financuje niečo, čo hodnotu nemá.",
          "**„Kúp teraz, zaplať neskôr“** — vyzerá nevinne (často 0 % pri splatení načas), ale je navrhnuté tak, aby si míňal viac; pri omeškaní nastupujú tvrdé sankcie.",
          "**Leasing na zbytočne drahé auto** — nové auto stratí veľkú časť hodnoty v prvých rokoch a ty ju splácaš aj s úrokom."
        ]},
        { t: "h", x: "Zdravé stropy" },
        { t: "p", x: "Súčet všetkých splátok by nemal presiahnuť zhruba **30 – 40 % čistého príjmu** (banky používajú prísnejší ukazovateľ [[DSTI]], ktorý ráta so životným minimom). Nad touto hranicou ťa akýkoľvek výpadok príjmu položí." },
        { t: "h", x: "Ako sa drahých dlhov zbaviť" },
        { t: "list", items: [
          "**Lavína (avalanche)** — spláca sa najprv dlh s najvyšším úrokom. Matematicky najlacnejšie, ušetríš najviac.",
          "**Snehová guľa (snowball)** — spláca sa najprv najmenší dlh. Matematicky drahšie, ale psychologicky silnejšie: každý zaplatený dlh dodá motiváciu pokračovať.",
          "**Konsolidácia** — spojenie drahých úverov do jedného lacnejšieho. Pomôže, ale len ak si zároveň neotvoríš kreditky nanovo."
        ]},
        { t: "warn", x: "Obe stratégie sú legitímne. Najlepšia je tá, ktorú naozaj dotiahneš — matematicky optimálny plán, ktorý po dvoch mesiacoch vzdáš, je horší než ten „neoptimálny“, ktorý dokončíš." },
        { t: "deep", title: "Prečo inflácia pomáha dlžníkom s hypotékou", x: "Zoberieš si hypotéku 150 000 € s fixnou sadzbou. Suma dlhu je nominálne zamrznutá — o desať rokov budeš stále dlžiť tých istých (povedzme) 100 000 €.\n\nLenže za tých desať rokov vzrastú mzdy aj ceny. Ak inflácia bežala priemerne 3 % ročne, dnešných 100 000 € má kúpnu silu zhruba 74 000 € v pôvodných peniazoch. Dlh sa reálne „vyparil“, hoci si nezaplatil ani cent navyše.\n\nToto je jeden z dôvodov, prečo sa rozumná hypotéka počíta k dobrému dlhu — a zároveň dôvod, prečo pri drahom spotrebnom dlhu tento efekt nepomôže: úrok 20 % ročne prekoná akúkoľvek bežnú infláciu mnohonásobne. Inflácia pomáha len tomu, kto má **lacný** dlh." }
      ],
      quiz: [
        { q: "Ktorý z týchto dlhov patrí medzi „dobré“?",
          a: ["Kreditka na dovolenku", "Rozumná hypotéka na vlastné bývanie", "Spotrebák na nový telefón"],
          c: 1,
          why: "Hypotéka financuje majetok, ktorý si hodnotu drží, nahrádza nájom a má nízky úrok. Zvyšné dve možnosti financujú spotrebu drahým úverom." },
        { q: "Dlh 2 000 € na kreditke s úrokom 20 %. Za ako dlho sa zdvojnásobí, ak nesplácaš?",
          a: ["Približne za 3,6 roka", "Približne za 10 rokov", "Približne za 20 rokov"],
          c: 0,
          why: "Pravidlo 72: 72 ÷ 20 ≈ 3,6 roka. Zložený úrok tu pracuje proti tebe rovnako silno, ako by inak pracoval pre teba." },
        { q: "Aký je rozdiel medzi stratégiou lavíny a snehovej gule?",
          a: ["Lavína spláca najprv najvyšší úrok (lacnejšie), snehová guľa najmenší dlh (motivačnejšie)", "Lavína je pre hypotéky, snehová guľa pre kreditky", "Lavína je zakázaná v EÚ"],
          c: 0,
          why: "Matematicky vyhráva lavína, psychologicky často snehová guľa. Najlepšia je tá stratégia, ktorú naozaj dotiahneš." }
      ],
      faq: [
        { q: "Je hypotéka vždy dobrý dlh?",
          a: "Nie automaticky. Dobrým dlhom je vtedy, keď je splátka udržateľná (spolu s ostatnými splátkami do ~30 – 40 % čistého príjmu), máš rezervu a nekupuješ si nehnuteľnosť výrazne nad svoje možnosti. Prehnaná hypotéka na hrane rozpočtu je riziko, nie majetok." },
        { q: "Mám radšej splácať hypotéku mimoriadne, alebo investovať?",
          a: "Porovnaj úrok hypotéky s výnosom, ktorý vieš realisticky dosiahnuť. Pri sadzbe 1 % dávalo investovanie zmysel takmer vždy; pri 5 % je mimoriadna splátka istý „výnos“ 5 % bez rizika a bez dane. Do rovnice patrí aj to, ako veľmi ti dlh psychicky sedí na pleciach." },
        { q: "Je kreditka vždy zlá?",
          a: "Nie — zlý je revolving, teda nesplatenie do konca bezúročného obdobia. Kto kartu spláca vždy celú a načas, využíva bezúročné obdobie a niekedy aj bonusy zadarmo. Problém začína dňom, keď zostane nesplatený zostatok." },
        { q: "Čo je konsolidácia a kedy má zmysel?",
          a: "Spojenie viacerých drahých úverov do jedného s nižším úrokom a jednou splátkou. Zmysel má vtedy, keď reálne klesne RPMN a zároveň si nezvýšiš celkovú sumu dlhu. Časté zlyhanie: ľudia konsolidujú a kreditky si vzápätí opäť vyčerpajú." }
      ],
      cards: [
        { f: "Dobrý vs. zlý dlh", b: "Dobrý buduje majetok alebo príjem a má nízky úrok (hypotéka). Zlý financuje spotrebu, ktorá stráca hodnotu, za 15 – 25 %." },
        { f: "Zdravý strop na splátky", b: "Všetky splátky spolu do zhruba 30 – 40 % čistého príjmu." },
        { f: "Prečo inflácia pomáha dlžníkovi s hypotékou?", b: "Dlh je nominálne fixný, ale mzdy a ceny rastú — reálna váha dlhu klesá. Platí len pri lacnom dlhu." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m09-t03",
      title: "Dôchodok: slovenské piliere vs. USA",
      minutes: 8,
      sum: "Prvý pilier je priebežný — tvoje odvody platia dnešných dôchodcov. Druhý pilier je tvoj osobný účet a od roku 2023 sporí mladým v indexových fondoch. Tretí pilier má zmysel najmä pre príspevok zamestnávateľa.",
      blocks: [
        { t: "p", x: "Dôchodok znie ako téma pre päťdesiatnikov. V skutočnosti je to téma pre dvadsiatnikov — a to z jediného dôvodu: čas je jediná zložka, ktorú si neskôr nedokúpiš." },
        { t: "h", x: "Prečo to riešiť v 25" },
        { t: "p", x: "Sto eur mesačne odkladaných od 25. roku pri priemernom výnose 7 % ročne narastie do 65 rokov na zhruba **250 000 €**. To isté od 35. roku dá približne **120 000 €** — teda **menej než polovicu**, hoci si vložil len o desať rokov menej. Rozdiel neurobila tvoja disciplína, urobil ho čas.\n\nK tomu prichádza demografia: na jedného dôchodcu pripadá stále menej pracujúcich, takže štátny dôchodok bude v pomere k mzde skromnejší než dnes." },
        { t: "h", x: "Slovenský systém: tri piliere" },
        { t: "list", items: [
          "**1. pilier (priebežný)** — tvoje odvody nejdú na tvoj účet, ale platia dôchodky **dnešným** dôchodcom. Tvoj dôchodok raz zaplatia tí, ktorí budú vtedy pracovať. Je to medzigeneračná dohoda, ktorej silu určuje demografia.",
          "**[[2. pilier|Druhý pilier]] (starobné dôchodkové sporenie)** — časť tvojich odvodov ide na **tvoj osobný účet** a investuje sa. Peniaze sú tvoje a dedia sa.",
          "**[[3. pilier|Tretí pilier]] (doplnkové dôchodkové sporenie)** — dobrovoľné sporenie navyše, zvyčajne cez zamestnávateľa."
        ]},
        { t: "ex", title: "💡 Reálny príklad: zmena, ktorá stála mladým sporiteľom státisíce", x: "Druhý pilier mal dlhé roky vážnu chybu: väčšina sporiteľov skončila v konzervatívnych dlhopisových fondoch. Aj dvadsaťroční ľudia s horizontom 40 rokov tak mali peniaze v nástrojoch s minimálnym výnosom — pri vtedajších nulových sadzbách sotva pokryli infláciu.\n\nOd **roku 2023** platí predvolená stratégia: mladší sporitelia sú automaticky v **pasívnych indexových akciových fondoch** a do dlhopisov sa presúvajú až s blížiacim sa dôchodkom.\n\nRozdiel medzi dlhopisovým a akciovým fondom pri 40-ročnom horizonte znamená pri rovnakých vkladoch rozdiel v státisícoch eur. Ak si v druhom pilieri a nikdy si sa oň nezaujímal, práve toto je vec, ktorú sa oplatí skontrolovať." },
        { t: "p", x: "**Tretí pilier** má jednu vlastnosť, ktorá z neho robí takmer vždy dobrý obchod: **príspevok zamestnávateľa**. Ak ti firma prispieva, sú to peniaze navyše k tvojej mzde — okamžitý výnos, ktorý inde nedostaneš. K tomu prichádza obmedzená daňová úľava na vlastné príspevky. Pozor však na poplatky fondu a na to, že peniaze sú viazané do dôchodku." },
        { t: "region",
          sk: "Tri piliere: priebežný, osobný účet (2. pilier, od 2023 s indexovou predvolenou stratégiou) a dobrovoľné DDS (3. pilier). Vstup do druhého piliera je pre mladých automatický s možnosťou vystúpiť.",
          us: "**[[401(k)]]** je zamestnanecký účet s daňovým odkladom a takzvaným employer match — zamestnávateľ dorovná časť tvojich vkladov. Nevyužiť match je ako odmietnuť zvýšenie platu. K tomu individuálne účty IRA a Roth IRA (vklad po zdanení, výbery na dôchodku bez dane).",
          eu: "Systémy sa líšia krajinu od krajiny, ale trend je rovnaký: štátny priebežný pilier sa oslabuje a rastie dôraz na osobné sporenie."
        },
        { t: "note", x: "Nech si v ktoromkoľvek pilieri, platí to isté ako pri investovaní: **poplatky a výnos fondu rozhodujú viac než výška vkladu**. Raz za rok sa oplatí pozrieť, v akom fonde vlastne si." },
        { t: "deep", title: "Prečo priebežný systém demografiu neustojí sám", x: "Priebežný pilier funguje ako dohoda medzi generáciami: dnešní pracujúci platia dnešných dôchodcov s tým, že ich raz zaplatí generácia po nich. Kým bolo na jedného dôchodcu päť pracujúcich, bolo to pohodlné.\n\nProblém je aritmetika: ľudia žijú dlhšie a rodí sa menej detí. Pomer sa posúva k dvom pracujúcim na jedného dôchodcu a časom ešte nižšie. Riešenia sú len tri a všetky sú nepopulárne — vyššie odvody, neskorší odchod do dôchodku alebo nižšie dôchodky. V praxi príde kombinácia všetkých troch.\n\nZ toho neplynie panika, ale praktický záver: štátny dôchodok pravdepodobne pokryje základné potreby, nie životnú úroveň, na akú si zvyknutý. Rozdiel spraví to, čo si odložíš sám — a čím skôr začneš, tým menej ťa to bude mesačne stáť." }
      ],
      quiz: [
        { q: "Kam idú tvoje odvody v prvom (priebežnom) pilieri?",
          a: ["Na tvoj osobný účet, kde sa investujú", "Na výplatu dôchodkov dnešným dôchodcom", "Do rezervného fondu, ktorý ti ich raz vráti aj s úrokom"],
          c: 1,
          why: "Priebežný systém je medzigeneračná dohoda: dnešní pracujúci platia dnešných dôchodcov. Preto ho ohrozuje starnutie populácie." },
        { q: "Prečo bola zmena predvolenej stratégie druhého piliera od roku 2023 taká dôležitá?",
          a: ["Mladí sporitelia sú teraz automaticky v indexových akciových fondoch namiesto dlhopisových — rozdiel je pri 40 rokoch v státisícoch", "Znížili sa odvody", "Peniaze sa dajú vybrať kedykoľvek"],
          c: 0,
          why: "Konzervatívne dlhopisové fondy s dlhým horizontom pripravovali mladých o výnos. Akciové indexové fondy sú pre dlhý horizont vhodnejšie." },
        { q: "Prečo sa príspevok zamestnávateľa do tretieho piliera (alebo match v 401(k)) oplatí využiť?",
          a: ["Je oslobodený od všetkých daní navždy", "Je to okamžitý príspevok navyše k tvojej mzde — inde taký výnos nedostaneš", "Peniaze sa dajú vybrať kedykoľvek bez sankcií"],
          c: 1,
          why: "Zamestnávateľ pridáva peniaze k tvojim vkladom. Nevyužiť to je ako dobrovoľne odmietnuť časť odmeny za prácu." }
      ],
      faq: [
        { q: "Mám vstúpiť do druhého piliera?",
          a: "Vzdelávacia odpoveď: pre mladého človeka s dlhým horizontom má osobný účet investovaný v akciových indexových fondoch historicky lepší očakávaný výnos než čisto priebežný systém — a peniaze sú dedičné. Konečné rozhodnutie závisí od tvojej situácie a je len na tebe; appka poradenstvo neposkytuje." },
        { q: "Kedy si môžem peniaze z druhého a tretieho piliera vybrať?",
          a: "Až v dôchodkovom veku (pri treťom pilieri za prísnych podmienok aj skôr, ale s nevýhodami). Práve viazanosť je cena za daňové výhody a príspevok zamestnávateľa — treba s ňou rátať a nespoliehať sa na tieto peniaze pred dôchodkom." },
        { q: "Stačí mi na dôchodok len štát?",
          a: "Štátny dôchodok tvorí v pomere k poslednej mzde stále menšiu časť a demografia tento pomer ďalej stláča. Realistický plán počíta so štátnym dôchodkom ako so základom a s vlastným sporením ako s tým, čo urobí rozdiel v životnej úrovni." },
        { q: "Je lepší tretí pilier alebo vlastné investovanie do ETF?",
          a: "Tretí pilier má navrch vtedy, keď ti prispieva zamestnávateľ — ten príspevok žiadne ETF nedobehne. Vlastné investovanie má navrch v likvidite (peniaze nie sú viazané) a často aj v poplatkoch. Mnoho ľudí využíva oboje: pilier do výšky príspevku zamestnávateľa, zvyšok samostatne." }
      ],
      cards: [
        { f: "Tri slovenské piliere", b: "1. priebežný (platíš dnešných dôchodcov), 2. tvoj osobný investovaný účet, 3. dobrovoľné DDS s príspevkom zamestnávateľa." },
        { f: "100 € mesačne od 25 vs. od 35 rokov", b: "Do 65 rokov ~250 000 € vs. ~120 000 €. Desať rokov navyše zdvojnásobilo výsledok." },
        { f: "Zmena 2. piliera od 2023", b: "Predvolene indexové akciové fondy pre mladších sporiteľov namiesto dlhopisových — obrovský rozdiel na dlhom horizonte." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m09-t04",
      title: "Poistenie s rozumom",
      minutes: 7,
      sum: "Poisťuj katastrofy, ktoré ťa finančne zložia, nie drobnosti, ktoré zvládne rezerva. Životné poistenie má zmysel, keď od tvojho príjmu niekto závisí — a poistenie sa oplatí držať oddelene od investovania.",
      blocks: [
        { t: "p", x: "Poistenie je jedna z mála oblastí, kde väčšina ľudí platí veľa za to, čo nepotrebuje, a málo (alebo nič) za to, čo by ich naozaj zachránilo." },
        { t: "h", x: "Zlaté pravidlo: poisťuj katastrofy, nie drobnosti" },
        { t: "p", x: "Rozbitý displej za 200 € nie je katastrofa — na to máš rezervu. Katastrofa je to, čo ťa finančne zloží: dlhodobá invalidita, smrť živiteľa s hypotékou na krku, vyhorený dom, škoda, ktorú spôsobíš niekomu inému. Poistenie sa oplatí kupovať práve na tieto veľké, málo pravdepodobné a zničujúce udalosti — nie na malé a pravdepodobné, kde si dlhodobo len platíš vlastné škody plus maržu poisťovne." },
        { t: "h", x: "Ktoré poistky majú zmysel takmer vždy" },
        { t: "list", items: [
          "**Poistenie nehnuteľnosti a domácnosti** — lacné, kryje veľkú škodu. Pri hypotéke ho banka aj tak vyžaduje.",
          "**Poistenie zodpovednosti za škodu** — pár desiatok eur ročne a kryje situácie, keď spôsobíš škodu inému (vytopený sused, zrazený chodec pri bicyklovaní). Jedna z najlepších hodnôt za peniaze vôbec.",
          "**PZP na auto** — povinné zo zákona. Havarijné poistenie podľa hodnoty auta: pri novom aute áno, pri pätnásťročnom skôr nie.",
          "**Rizikové životné poistenie** — ale len ak od tvojho príjmu niekto závisí (deti, partner, spoločná hypotéka). Ak si slobodný bez záväzkov, poisťovať smrť nemá koho chrániť.",
          "**Poistenie invalidity a dlhodobej práceneschopnosti** — často podceňované, hoci strata schopnosti pracovať je finančne horšia než smrť: príjem vypadne a výdavky ostanú."
        ]},
        { t: "h", x: "Kde sa najčastejšie prerába" },
        { t: "p", x: "Investičné životné poistenie (IŽP) sa na Slovensku dlhé roky predávalo masovo — ako „poistenie a sporenie v jednom“. V praxi má tento produkt zvyčajne vysoké a neprehľadné poplatky, nízke poistné krytie a výnos, ktorý zaostáva za jednoduchými investičnými nástrojmi. Časť poistného navyše v prvých rokoch odchádza na provízie." },
        { t: "warn", x: "Všeobecne uznávaný princíp: **poistenie a investovanie drž oddelene**. Rizikové poistenie na to, čo ťa zloží, plus samostatné lacné investovanie. Nie je to absolútne pravidlo pre každú situáciu, ale pre veľkú väčšinu ľudí je kombinovaný produkt drahšia cesta k horšiemu výsledku. Ak už zmluvu máš, oplatí sa dať si ju nezávisle prepočítať, než ju zrušíš — pri starých zmluvách môžu byť podmienky výhodnejšie než dnes." },
        { t: "ex", title: "💡 Reálny príklad: koľko krytia vlastne treba", x: "Rodina, hypotéka **120 000 €**, dve deti, jediný hlavný príjem **1 400 € čistého**.\n\nZmysluplné krytie životného poistenia sa zvyčajne odvodzuje od dvoch vecí: zostatku hypotéky a niekoľkoročného výpadku príjmu. V tomto prípade rádovo **150 000 – 200 000 €** — aby rodina nemusela pri strate živiteľa predávať dom.\n\nRizikové životné poistenie s takouto sumou stojí mladého zdravého človeka rádovo desiatky eur mesačne. Rovnaká suma poistného v IŽP by pritom vykryla len zlomok tejto sumy — zvyšok by šiel na sporiacu zložku a poplatky." },
        { t: "region",
          sk: "Štátna sieť existuje: Sociálna poisťovňa vypláca nemocenské, invalidný dôchodok a pozostalostné dávky. Sú však skromné a počítať treba s tým, že životnú úroveň neudržia.",
          us: "V USA je kritickou položkou zdravotné poistenie — liečba bez neho dokáže domácnosť zruinovať; zdravotné náklady patria k najčastejším príčinám osobných bankrotov."
        },
        { t: "deep", title: "Prečo intuícia pri poistení klame", x: "Ľudia systematicky **preceňujú malé riziká** (rozbitý telefón, ukradnutý bicykel) a **podceňujú veľké** (invalidita, dlhodobá strata príjmu). Poisťovne to vedia a produktové portfólio tomu zodpovedá — najlepšie sa predávajú drobné pripoistenia s vysokou maržou.\n\nExistuje jednoduchý test, ktorý ti povie, či sa poistka oplatí: **„Zaplatím túto škodu z rezervy bez toho, aby sa mi zrútil život?“** Ak áno, nepoisťuj sa. Ak nie, poisti sa — a to na plnú sumu, nie symbolicky.\n\nDruhé pravidlo: **spoluúčasť je tvoj priateľ**. Vyššia spoluúčasť znižuje poistné a zároveň ťa núti riešiť malé škody z rezervy, čo je presne to, na čo rezerva slúži." }
      ],
      quiz: [
        { q: "Ktorá udalosť je typický kandidát na poistenie?",
          a: ["Rozbitý displej telefónu", "Dlhodobá invalidita, ktorá ti vezme príjem", "Pokazená práčka"],
          c: 1,
          why: "Poisťujú sa katastrofy, ktoré nezaplatíš z rezervy. Drobné škody sú presne to, na čo rezerva slúži." },
        { q: "Kedy má životné poistenie zmysel?",
          a: ["Vždy a pre každého", "Keď od tvojho príjmu finančne závisia iní — deti, partner, spoločná hypotéka", "Len pre ľudí nad 60 rokov"],
          c: 1,
          why: "Životné poistenie nechráni teba, ale tých, ktorí by po tvojej smrti prišli o príjem. Bez závislých osôb nemá koho chrániť." },
        { q: "Prečo sa odporúča držať poistenie a investovanie oddelene?",
          a: ["Zakazuje to zákon", "Kombinované produkty typu IŽP majú zvyčajne vysoké poplatky, nízke krytie a slabší výnos", "Poisťovne neinvestujú"],
          c: 1,
          why: "Rizikové poistenie na katastrofy plus samostatné lacné investovanie dáva vo väčšine prípadov vyššie krytie aj vyšší výnos za rovnaké peniaze." }
      ],
      faq: [
        { q: "Mám zrušiť svoje investičné životné poistenie?",
          a: "Nerušiť unáhlene. Pri starších zmluvách môžu byť podmienky (napríklad krytie chorôb) výhodnejšie než dnes a predčasné ukončenie býva spojené so stratou. Rozumný postup je dať si zmluvu nezávisle prepočítať a rozhodnúť sa až podľa čísel — appka konkrétne odporúčanie dať nemôže." },
        { q: "Na akú sumu sa mám poistiť?",
          a: "Bežné vodítko: zostatok hypotéky plus niekoľkoročný výpadok príjmu domácnosti. Cieľom je, aby rodina nemusela predávať bývanie a mala čas prispôsobiť sa novej situácii." },
        { q: "Prečo je poistenie zodpovednosti také dôležité?",
          a: "Lebo škoda, ktorú spôsobíš inému, môže byť rádovo vyššia než tvoj majetok — vytopený bytový dom, vážne zranenie chodca. Za pár desiatok eur ročne kryje riziko, ktoré by ťa inak sprevádzalo roky." },
        { q: "Oplatí sa poistiť telefón alebo predĺžená záruka na elektroniku?",
          a: "Spravidla nie. Cena poistenia zvyčajne prevýši očakávanú škodu a tieto produkty patria k najziskovejším pre predajcu. Ide presne o typ drobnej škody, na ktorý má slúžiť rezerva." }
      ],
      cards: [
        { f: "Zlaté pravidlo poistenia", b: "Poisťuj katastrofy, ktoré ťa finančne zložia, nie drobnosti, ktoré zaplatíš z rezervy." },
        { f: "Kedy má zmysel životné poistenie?", b: "Keď od tvojho príjmu závisia iní — deti, partner, spoločná hypotéka." },
        { f: "Poistenie vs. investovanie", b: "Drž ich oddelene: rizikové poistenie na katastrofy + samostatné lacné investovanie." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m09-t05",
      title: "Najčastejšie chyby s peniazmi",
      minutes: 8,
      sum: "Najdrahšie chyby nie sú zlé investičné tipy, ale odkladanie začiatku, panické predaje, časovanie trhu, ignorovanie poplatkov a míňanie každého zvýšenia platu. Všetky sa dajú odstrániť systémom, nie disciplínou.",
      blocks: [
        { t: "p", x: "Prešiel si celý kurz. Táto téma je zoznam vecí, ktoré ťa môžu pripraviť o výsledok — a všetky sa dajú vopred obísť." },
        { t: "h", x: "1. Odkladanie začiatku (najdrahšia zo všetkých)" },
        { t: "p", x: "Sto eur mesačne od 25. roku dá do 65 rokov pri 7 % ročne zhruba **250 000 €**. Od 35. roku len okolo **120 000 €**. Desať rokov odkladu stálo viac než polovicu výsledku — a nedá sa to dobehnúť ani zdvojnásobením vkladov. Najlepší čas začať bol pred desiatimi rokmi, druhý najlepší je teraz." },
        { t: "h", x: "2. Časovanie trhu" },
        { t: "p", x: "[[Market timing|Market timing]] znie rozumne: predať pred pádom, kúpiť na dne. Problém je, že to nikto nerobí spoľahlivo — a cena za omyl je vysoká." },
        { t: "ex", title: "💡 Reálny príklad: desať dní, ktoré rozhodujú", x: "Analýzy amerického trhu opakovane ukazujú to isté: investor, ktorý bol na trhu **celých 20 rokov**, mal približne dvojnásobný výsledok oproti tomu, kto zmeškal len **desať najlepších dní** z tých piatich tisíc.\n\nHáčik: tie najlepšie dni prichádzajú takmer vždy tesne po najhorších — v období paniky, keď je psychicky najťažšie zostať. Kto vyskočí, aby sa vyhol prepadu, spravidla zmešká aj odraz.\n\nPreto sa hovorí: **time in the market bije timing the market**." },
        { t: "h", x: "3. Panický predaj" },
        { t: "p", x: "Marec 2020: trhy padli o vyše 30 % za mesiac, mnohí predali. Do pol roka boli trhy späť na vrchole. To isté v roku 2008 — kto vydržal, mal do niekoľkých rokov späť všetko a viac; kto predal na dne, si stratu natrvalo zabetónoval. Pokles je stratou len na papieri, kým nepredáš." },
        { t: "h", x: "4. Nulová diverzifikácia" },
        { t: "p", x: "Všetko v jednej akcii, v jednej kryptomene alebo v jednom byte znamená, že jedna zlá udalosť rozhodne o celom tvojom majetku. Špeciálne zákerný prípad: mať väčšinu majetku v akciách vlastného zamestnávateľa — pri krachu firmy prídeš naraz o prácu aj o úspory. [[Diverzifikácia|Diverzifikácia]] je jediná vec, ktorá znižuje riziko bez toho, aby znižovala očakávaný výnos." },
        { t: "h", x: "5. Ignorovanie poplatkov" },
        { t: "p", x: "Rozdiel 2 % vs. 0,2 % ročne pri 200 € mesačne za 30 rokov znamená zhruba **65 000 €**. Výnos trhu neovplyvníš, poplatky áno — a predsa sa im venuje zlomok pozornosti oproti výberu „správnej akcie“." },
        { t: "h", x: "6. Lifestyle inflation" },
        { t: "p", x: "Zvýšenie platu o 300 € sa takmer okamžite premení na drahší nájom, lepšie auto a viac reštaurácií. Po roku máš vyšší príjem a rovnako prázdny účet. Jednoduchý protijed: pri každom zvýšení platu **automaticky zvýš trvalý príkaz na investovanie** o polovicu prírastku. Životná úroveň stúpne aj tak — a majetok tiež." },
        { t: "h", x: "7. FOMO nákupy" },
        { t: "p", x: "[[FOMO]] je nákup toho, o čom práve hovoria všetci — teda spravidla na vrchole. Meme akcie 2021, krypto na konci býčieho trhu, „istá“ investícia od známeho. Pravidlo, ktoré ťa ochráni: **ak sa o niečom hovorí v novinách ako o istote, si neskoro**." },
        { t: "note", x: "Všimni si spoločnú črtu: ani jedna z týchto chýb nie je o inteligencii. Sú o emóciách a o chýbajúcom systéme. Preto sa proti nim nebojuje disciplínou, ale automatizáciou a vopred nastavenými pravidlami." },
        { t: "h", x: "Checklist zdravých financií" },
        { t: "list", items: [
          "**1.** Mám prehľad o výdavkoch a viem, koľko mi mesačne zostáva.",
          "**2.** Mám železnú rezervu na 3 – 6 mesiacov výdavkov.",
          "**3.** Nemám drahé dlhy (nad ~10 % úroku).",
          "**4.** Investujem automaticky, každý mesiac, bez ohľadu na to, čo robí trh.",
          "**5.** Viem, aké mám poplatky, a sú nízke.",
          "**6.** Mám pokryté katastrofy poistením, drobnosti nie.",
          "**7.** Nechávam veci pracovať a nešahám na ne pri každej správe."
        ]},
        { t: "deep", title: "Prečo je nudná stratégia najlepšia stratégia", x: "Väčšina ľudí hľadá lepšiu stratégiu — akciu, ktorá vystrelí, moment, kedy vstúpiť, systém, ktorý porazí trh. Pritom najväčší rozdiel v konečnom výsledku nerobí výber investície, ale tri nudné veci: **koľko odkladáš**, **ako dlho** a **koľko platíš na poplatkoch**.\n\nJe to nepohodlná pravda, lebo tieto tri veci sú neromantické a nedajú sa o nich rozprávať pri pive. Zato ich máš plne pod kontrolou — na rozdiel od trhu, ktorý neovplyvníš.\n\nA ešte jedna vec, ktorú kurz nemôže naučiť, len pripomenúť: peniaze nie sú cieľ, sú nástroj. Zmyslom finančnej gramotnosti nie je maximalizovať číslo na účte, ale mať slobodu rozhodovať sa — zmeniť prácu, prežiť krízu, pomôcť rodine, nemusieť sa báť. Ak ťa appka doviedla sem, túto slobodu máš na dosah." }
      ],
      quiz: [
        { q: "Investor, ktorý za 20 rokov zmeškal len desať najlepších dní trhu, skončil s...",
          a: ["vyšším výnosom — vyhol sa aj poklesom", "zhruba polovičným výnosom", "rovnakým výnosom"],
          c: 1,
          why: "Najlepšie dni prichádzajú tesne po najhorších, v období paniky. Kto vyskočí pred prepadom, spravidla zmešká aj odraz." },
        { q: "Ktorá chyba stojí mladého človeka matematicky najviac?",
          a: ["Výber o niečo drahšieho brokera", "Odkladanie začiatku investovania o roky", "Investovanie malých súm"],
          c: 1,
          why: "Zložený úrok odmeňuje čas viac než sumu. Desať rokov odkladu môže znamenať polovičný výsledok — a to sa už nedá dobehnúť." },
        { q: "Čo je lifestyle inflation a ako sa proti nej brániť?",
          a: ["Rast cien v obchodoch; brániť sa nedá", "Každé zvýšenie platu sa hneď premietne do výdavkov; brániť sa dá automatickým zvýšením investovanej sumy", "Zdražovanie luxusného tovaru; brániť sa dá nákupom v zahraničí"],
          c: 1,
          why: "Ak sa časť každého zvýšenia platu automaticky presmeruje do investícií, životná úroveň aj majetok rastú súčasne." }
      ],
      faq: [
        { q: "Čo mám robiť, keď mi portfólio kleslo o 30 %?",
          a: "Vzdelávacia odpoveď: historicky bolo najhoršou reakciou predať. Poklesy sú súčasťou toho, prečo akcie dlhodobo vynášajú viac než vklady — bez rizika by nebola prémia. Kľúčové je mať rezervu (aby si nemusel predávať) a horizont. Rozhodnutie však závisí od tvojej situácie a je vždy na tebe." },
        { q: "Ako sa ubrániť tomu, aby som konal impulzívne?",
          a: "Automatizáciou a pravidlami: trvalý príkaz na investovanie, vopred určené rozloženie portfólia a osobné pravidlo nerobiť žiadne zmeny v dňoch, keď trh prudko padá. Systém funguje aj vtedy, keď vôľa zlyháva." },
        { q: "Naozaj nemá zmysel vyberať jednotlivé akcie?",
          a: "Zmysel to mať môže, ale je to iná disciplína s vyšším rizikom a nárokmi na čas. Bežne odporúčaný prístup je jadro portfólia v širokom indexe a prípadné jednotlivé akcie len ako menšia časť, ktorej stratu unesieš. Appka pritom neodporúča konkrétne nástroje." },
        { q: "Ako viem, že som na dobrej ceste?",
          a: "Prejdi si checklist v tejto téme. Ak máš prehľad o výdavkoch, rezervu, žiadne drahé dlhy, automatické investovanie s nízkymi poplatkami a pokryté katastrofy poistením, si vo výrazne lepšej pozícii než väčšina ľudí — bez ohľadu na výšku príjmu." }
      ],
      cards: [
        { f: "Time in the market vs. timing the market", b: "Zmeškať 10 najlepších dní z 20 rokov znamená zhruba polovičný výnos. Najlepšie dni chodia tesne po najhorších." },
        { f: "Lifestyle inflation", b: "Každé zvýšenie platu hneď minuté. Protijed: automaticky zvýšiť investovanú sumu o časť prírastku." },
        { f: "Tri veci, ktoré rozhodujú najviac", b: "Koľko odkladáš, ako dlho a aké máš poplatky — nie to, ktorú akciu vyberieš." }
      ]
    }

  ]
});
