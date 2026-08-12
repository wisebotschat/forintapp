// WallStreet — Modul 2: Inflácia
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m02",
  order: 2,
  icon: "🎈",
  title: "Inflácia",
  desc: "Prečo ceny rastú, kto to meria a čo to robí s tvojimi peniazmi.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m02-t01",
      title: "Čo je inflácia a ako sa meria",
      minutes: 6,
      sum: "Inflácia je rast všeobecnej cenovej hladiny — čiže pokles kúpnej sily peňazí. Meria sa cez spotrebný kôš stoviek položiek s váhami podľa spotreby; na Slovensku ju počíta ŠÚ SR ako CPI a harmonizovaný HICP, ktorý sleduje ECB.",
      blocks: [
        { t: "p", x: "Výplata prišla rovnaká ako vlani — a predsa si z nej kúpiš menej. To je [[inflácia|Inflácia]]: **rast všeobecnej cenovej hladiny**. Kľúčové slovo je „všeobecnej“ — nejde o to, že zdraželo maslo (to zvládne aj slabá úroda), ale o to, že rastie priemer cien naprieč celou ekonomikou. Ten istý jav sa dá povedať aj z druhej strany: každé euro si kúpi menej. Inflácia je pokles [[kúpnej sily|Kúpna sila]] peňazí." },
        { t: "h", x: "Nákupný košík za celé Slovensko" },
        { t: "p", x: "Infláciu nikto neodhaduje „od oka“. Štatistický úrad SR skladá [[spotrebný kôš|Spotrebný kôš]] — stovky položiek (rádovo 700 cenových reprezentantov): od rožka cez nájomné a benzín až po strihanie či mobilný paušál. Každá položka má **váhu** podľa toho, koľko z rozpočtu na ňu priemerná domácnosť míňa — potraviny vážia viac než kinolístky. Štatistici mesačne zozbierajú desaťtisíce cien a z váženého priemeru vznikne index. Jeho zmena = inflácia." },
        { t: "list", items: [
          "**[[CPI]]** — národný index spotrebiteľských cien: košík presne podľa spotreby slovenských domácností.",
          "**[[HICP]]** — harmonizovaný index: jednotná metodika pre celú EÚ, aby sa dali krajiny férovo porovnávať. Práve ním meria svoj 2 % cieľ [[ECB]].",
          "**Medziročná zmena** — ceny oproti rovnakému mesiacu pred rokom. Toto číslo počuješ v správach.",
          "**Medzimesačná zmena** — ceny oproti minulému mesiacu. Ukazuje čerstvú dynamiku, býva rozkolísanejšia."
        ]},
        { t: "h", x: "Jadrová inflácia: pohľad bez šumu" },
        { t: "p", x: "Ceny energií a potravín vedia poskočiť pre mráz, vojnu či rozmar ropného kartelu — z dôvodov, ktoré s domácou ekonomikou nesúvisia a rýchlo sa menia. Preto sa počíta aj [[jadrová inflácia|Jadrová inflácia]]: inflácia **bez energií a potravín**. Nie preto, že by neboli dôležité — ale preto, že jadro ukazuje podložie, na ktoré vie [[centrálna banka|Centrálna banka]] naozaj vplývať. Keď je vysoké aj jadro, zdražovanie už presiaklo do celej ekonomiky a samo neodíde." },
        { t: "warn", x: "Pocitová inflácia býva vyššia než meraná — a nie je to sprisahanie. Mozog si pamätá ceny vecí, ktoré kupuješ často (pečivo, benzín, kávu), a zdraženie ťa bolí viac, než ťa teší zlacnenie. Televízor, ktorý za dekádu zlacnel o polovicu, si pri pokladni nevšimneš. A košík je priemer — tvoj osobný košík môže rásť rýchlejšie." },
        { t: "ex", title: "💡 Reálny príklad: slovenská inflácia 2022 – 23", x: "V roku 2022 vyskočila slovenská inflácia v priemere takmer na **13 %** a začiatkom roka 2023 vrcholila **nad 15 %** — najvyššie čísla od 90. rokov. Ťahali ju potraviny (začiatkom 2023 medziročne okolo +28 %) a energie zdražené po ruskej invázii na Ukrajinu.\n\nEurozóna pritom vrcholila „len“ na 10,6 % v októbri 2022. Slovensko bolo nad priemerom aj preto, že potraviny a energie majú v našom košíku väčšiu váhu — pri nižších príjmoch ide väčšia časť výplaty na základné veci. V roku 2024 sa inflácia vrátila k zhruba 3 %, v roku 2025 ju konsolidačné zvýšenie DPH a energie podržali na priemere 4 % a začiatkom roka 2026 sa pohybovala okolo 3,5 % — stále mierne nad priemerom eurozóny." },
        { t: "region",
          sk: "Infláciu meria Štatistický úrad SR — každý mesiac publikuje CPI aj HICP. Potraviny tvoria zhruba pätinu nášho košíka, viac než v bohatších krajinách EÚ, preto nás potravinové šoky bolia nadpriemerne.",
          eu: "HICP za všetky krajiny skladá Eurostat rovnakou metodikou. Cieľ 2 % pre eurozónu stráži ECB — a pozerá na HICP, nie na národné indexy.",
          us: "CPI počíta úrad BLS, ale Fed sa riadi radšej indexom **PCE** — má širší záber a vychádza obvykle o pár desatín nižšie. Americký vrchol tejto vlny: 9,1 % v júni 2022."
        },
        { t: "deep", title: "Prečo košík nikdy nesedí presne na teba", x: "Oficiálna inflácia je priemer za milióny domácností — tvoja osobná závisí od toho, čo kupuješ. Dôchodca s výdavkami na lieky a energie zažíva iné číslo než študent, ktorému rastie nájom.\n\nŠtatistici navyše robia jemné korekcie. Keď mobil zdražie, ale má dvojnásobný výkon, časť rastu ceny „odpočítajú“ ako vyššiu kvalitu (hedonické úpravy). Keď hovädzie zdražie a ľudia prejdú na kuracie, košík sa časom prispôsobí. Slávna Boskinova komisia (1996) odhadla, že americké CPI kvôli podobným efektom infláciu skôr **nadhodnocovalo**, zhruba o 1 p. b. ročne. Nie je to sprisahanie ani exaktná veda — je to najlepší možný odhad. Len ho nečítaj ako výpis z vlastnej peňaženky." }
      ],
      quiz: [
        { q: "V správach povedia: „Inflácia v januári dosiahla 4 %.“ Čo to presne znamená?",
          a: ["Ceny sú v priemere o 4 % vyššie než v januári pred rokom", "Ceny vzrástli o 4 % za samotný január", "Každý tovar zdražel presne o 4 %"],
          c: 0,
          why: "Číslo zo správ je medziročná zmena celého košíka. Je to priemer — niečo zdraželo viac, niečo menej, niečo aj zlacnelo." },
        { q: "Prečo jadrová inflácia vylučuje energie a potraviny?",
          a: ["Lebo pre rozpočet domácností nie sú podstatné", "Ich ceny prudko kolíšu pre počasie a svetové trhy, takže prekrývajú domáci cenový trend", "Lebo ich ceny určuje štát, nie trh"],
          c: 1,
          why: "Energie a potraviny sú najvolatilnejšie položky a ich šoky prichádzajú zvonku. Jadro ukazuje trend, na ktorý vie reagovať centrálna banka." },
        { q: "Prečo sa ti inflácia často zdá vyššia, než ukazuje štatistika?",
          a: ["Štatistici čísla zámerne znižujú", "Košík obsahuje iba lacné výrobky", "Najviac vnímaš často kupované položky ako potraviny a benzín, kým tiché zlacňovanie iných vecí prehliadaš"],
          c: 2,
          why: "Pocitovú infláciu ťahajú časté nákupy a zapamätané zdraženia. Meraná inflácia váži celý košík vrátane položiek, ktoré nerastú." }
      ],
      faq: [
        { q: "Kto tie ceny reálne chodí zisťovať?",
          a: "Terénni zisťovatelia ŠÚ SR v predajniach po celom Slovensku, čoraz viac dopĺňaní automatickým zberom — cenami z e-shopov a dátami z pokladníc reťazcov. Dokopy ide o desaťtisíce cien každý mesiac, vždy za tie isté položky na tých istých miestach, aby sa porovnávalo porovnateľné." },
        { q: "Ktoré číslo je „to správne“ — CPI či HICP?",
          a: "Obe. Líšia sa metodikou a pokrytím (napríklad náklady vlastného bývania), na Slovensku sa bežne komunikuje CPI, kým ECB a Eurostat pracujú s HICP. Rozdiel býva pár desatín bodu a oba indexy sa hýbu rovnakým smerom — dôležité je porovnávať vždy ten istý index v čase." },
        { q: "Počíta sa do inflácie aj rast cien bytov?",
          a: "Len čiastočne. Kúpa bytu sa štatisticky berie ako investícia, nie spotreba — do košíka vstupuje bývanie cez nájomné, energie a náklady na údržbu. Preto sa prudké zdražovanie nehnuteľností v inflácii ukáže len slabo. Je to známa slabina merania a jeden z dôvodov, prečo sa mladým zdá oficiálne číslo podhodnotené." },
        { q: "Po prechode na euro vraj „všetko zdraželo“ — prečo to štatistiky nepotvrdili?",
          a: "Namerali efekt len v desatinách percentuálneho bodu. Zaokrúhľovalo sa nahor najmä pri drobnostiach, ktoré kupuješ často — káva, pečivo, obed — a presne tie formujú pocit. Veľké položky ako nájom či elektronika sa prepočítali férovo, ale tie si pri pokladni „neodžiješ“. Klasická ukážka rozdielu medzi pocitovou a meranou infláciou." }
      ],
      cards: [
        { f: "Inflácia", b: "Rast všeobecnej cenovej hladiny = pokles kúpnej sily peňazí. Meria sa cez vážený spotrebný kôš." },
        { f: "CPI vs. HICP", b: "CPI = národný index ŠÚ SR. HICP = harmonizovaný index na porovnávanie v EÚ — práve ním meria svoj cieľ ECB." },
        { f: "Jadrová inflácia", b: "Inflácia bez energií a potravín. Odfiltruje výkyvy zvonku a ukáže trend, na ktorý vie pôsobiť centrálna banka." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m02-t02",
      title: "Tri príčiny inflácie",
      minutes: 7,
      sum: "Inflácia vzniká troma cestami: priveľkým dopytom (dopytová), zdražením vstupov ako energie (nákladová) a očakávaniami, ktoré roztočia mzdovo-cenovú špirálu. Sadzby centrálnej banky liečia hlavne prvú príčinu, s druhou si poradia len ťažko.",
      blocks: [
        { t: "p", x: "„Ceny rastú.“ Fajn — ale prečo? Odpoveď rozhoduje o tom, čo s tým vôbec ide spraviť. Inflácia má tri hlavné zdroje a každý si žiada iný liek." },
        { t: "h", x: "1. Dopytová inflácia: priveľa peňazí naháňa primálo tovaru" },
        { t: "p", x: "Ľudia majú z čoho míňať — rastú mzdy, štát rozdáva podporu, banky ochotne požičiavajú. Dopyt predbehne to, čo ekonomika stíha vyrobiť, a firmy zistia, že môžu zdvihnúť ceny bez toho, aby prišli o zákazníkov. Klasika: **priveľa peňazí naháňa primálo tovaru**." },
        { t: "ex", title: "💡 Reálny príklad: covidové peniaze 2021", x: "Americké domácnosti dostali priame šeky (tri kolá, dokopy až 3 200 $ na osobu) plus štedré podpory v nezamestnanosti. Miera úspor vyskočila na rekordné úrovne a keď sa ekonomika otvorila, tie peniaze sa vyliali do obchodov.\n\nLenže továrne a prístavy boli ešte polorozbité po lockdownoch. Dopyt hore, ponuka dole — a americká inflácia vyletela z 1,4 % (január 2021) na **9,1 % v júni 2022**, najviac za 40 rokov." },
        { t: "h", x: "2. Nákladová inflácia: zdraželi vstupy" },
        { t: "p", x: "Firmy nezdražujú, lebo môžu, ale lebo musia — vyletela cena energií, surovín, dopravy či práce. Táto inflácia prichádza zvonku a je zákernejšia: dvíha ceny a zároveň brzdí ekonomiku (drahé energie ubíjajú výrobu)." },
        { t: "ex", title: "💡 Reálny príklad: energetický šok 2022", x: "Po invázii na Ukrajinu vo februári 2022 vyletela cena zemného plynu v Európe na násobky bežnej úrovne. Zdraželo všetko, čo sa musí zohriať, previezť alebo vyrobiť — od pekárne po hutu.\n\nInflácia v eurozóne dosiahla vrchol **10,6 % v októbri 2022**, na Slovensku sa vyšplhala nad 15 %. Zásadné je, že toto nespôsobil prehriaty dopyt — a práve preto boli sadzby v tomto prípade len obmedzene účinný nástroj." },
        { t: "h", x: "3. Očakávania a mzdovo-cenová špirála" },
        { t: "p", x: "Tretia príčina žije v hlavách. Keď ľudia uveria, že o rok bude drahšie, začnú sa podľa toho správať: odbory pýtajú vyššie mzdy, firmy zdvíhajú ceny dopredu, nájomné sa indexuje. Vyššie mzdy zvýšia náklady, tie zdvihnú ceny, tie si vyžiadajú ďalšie mzdy — a špirála sa točí sama. Presne toto sú [[inflačné očakávania|Inflačné očakávania]] a preto o ne centrálne banky bojujú tak zúrivo." },
        { t: "note", x: "V praxi sa príčiny miešajú. Inflácia 2021 – 23 bola najprv dopytová (stimuly), potom nákladová (energie) a nakoniec hrozilo, že sa zabetónuje v očakávaniach. Práve strach z tretej fázy hnal centrálne banky k rýchlemu zdvíhaniu sadzieb." },
        { t: "region",
          sk: "Ako malá otvorená ekonomika dovážame väčšinu energií — nákladová inflácia nás preto zasiahne tvrdšie a rýchlejšie než veľké krajiny. V roku 2023 sme mali jednu z najvyšších inflácií v eurozóne.",
          eu: "ECB rieši jednu menovú politiku pre 21 krajín s rôznou infláciou — keď je v Nemecku 6 % a v Pobaltí 20 %, jedna sadzba nesadne nikomu presne.",
          us: "USA sú energeticky sebestačné (bridlicová ropa a plyn), takže energetický šok 2022 ich zasiahol oveľa menej. Ich inflácia bola prevažne dopytová — a preto ju sadzby Fedu zvládli zlomiť rýchlejšie."
        },
        { t: "deep", title: "Prečo sadzby liečia dopytovú infláciu a s nákladovou si nevedia rady", x: "Zvýšenie sadzieb funguje cez ochladenie dopytu: drahšie úvery znamenajú menej hypoték, menej investícií, opatrnejšie míňanie. Ak bola inflácia dopytová, presne to problém rieši.\n\nAk však zdražel plyn, sadzby s tým nespravia nič — centrálna banka nevie vyťažiť viac plynu. Zvýšenie sadzieb v takej situácii len pridusí ekonomiku, ktorá už aj tak trpí. Vzniká krutá dilema: neurobiť nič a riskovať, že sa inflácia usadí v očakávaniach, alebo brzdiť a riskovať recesiu.\n\nUčebnicová odpoveď: pri jednorazovom nákladovom šoku ho centrálna banka „prehliadne“ (look through), ak sú očakávania pevne ukotvené. V rokoch 2022 – 23 sa banky rozhodli neriskovať a zdvihli sadzby aj tak — s odstupom to vyzerá ako správna voľba." }
      ],
      quiz: [
        { q: "Zdražel plyn a s ním všetko ostatné. O aký typ inflácie ide?",
          a: ["Dopytovú", "Nákladovú", "Očakávanú"],
          c: 1,
          why: "Zdraženie vstupov (energie, suroviny, doprava) tlačí ceny nahor zo strany nákladov. Táto inflácia navyše zároveň brzdí ekonomiku." },
        { q: "Prečo sú inflačné očakávania také nebezpečné?",
          a: ["Znižujú výber daní", "Nedajú sa merať", "Sú sebanapĺňajúce — roztočia mzdovo-cenovú špirálu, ktorá pokračuje aj po odznení pôvodnej príčiny"],
          c: 2,
          why: "Keď ľudia čakajú zdražovanie, pýtajú vyššie mzdy a firmy dvíhajú ceny dopredu. Inflácia potom beží sama od seba — preto centrálne banky bojujú hlavne o dôveryhodnosť." },
        { q: "S ktorou príčinou inflácie si vedia úrokové sadzby poradiť najlepšie?",
          a: ["S dopytovou", "S nákladovou", "So všetkými rovnako"],
          c: 0,
          why: "Sadzby fungujú cez ochladenie dopytu. Keď zdražie dovezená energia, centrálna banka s tým nespraví nič — vie len tlmiť následky." }
      ],
      faq: [
        { q: "Nie je inflácia jednoducho chamtivosť firiem?",
          a: "Marže firiem počas roku 2022 v niektorých sektoroch naozaj vzrástli a ekonómovia o „greedflation“ vedú spor. Ale chamtivosť nie je nová — firmy chceli zarábať aj v roku 2019, keď bola inflácia pod 2 %. Zdvihnúť ceny dokážeš len vtedy, keď máš dostatok ochotných zákazníkov alebo keď rastú náklady všetkým naraz. Chamtivosť je skôr zosilňovač než príčina." },
        { q: "Prečo mzdy rastú pomalšie než ceny?",
          a: "Mzdy sa zjednávajú raz ročne, ceny sa menia priebežne. Preto v prvej fáze inflácie reálne mzdy klesajú (ľudia chudobnejú) a doháňajú to až s odstupom. Presne to zažilo Slovensko v rokoch 2022 – 23: nominálne mzdy rástli, ale kúpna sila klesla." },
        { q: "Môže inflácia vzniknúť aj bez tlačenia peňazí?",
          a: "Krátkodobo áno — nákladový šok (vojna, neúroda, kolaps dodávateľských reťazcov) zdvihne ceny aj pri stabilnom množstve peňazí. Dlhodobo sa však vysoká inflácia bez rastu množstva peňazí neudrží: bez ďalších peňazí by ľudia jednoducho museli obmedziť iné nákupy a priemer cien by sa ustálil." },
        { q: "Prečo centrálne banky nezasiahli skôr, už v roku 2021?",
          a: "Verili, že ide o dočasný jav po covide („transitory“) — rozbité dodávateľské reťazce sa mali samy spraviť. Keď prišla vojna a inflácia sa zabetónovala, museli reagovať prudko a neskoro. Bola to jedna z najkritizovanejších chýb centrálneho bankovníctva posledných dekád." }
      ],
      cards: [
        { f: "Tri príčiny inflácie?", b: "1) Dopytová (priveľa dopytu a peňazí), 2) nákladová (zdraženie vstupov), 3) očakávania a mzdovo-cenová špirála." },
        { f: "Prečo sadzby nepomôžu proti nákladovej inflácii?", b: "Sadzby chladia dopyt, ale nevyrobia viac plynu ani čipov. Pri nákladovom šoku len pridusia ekonomiku, ktorá už aj tak trpí." },
        { f: "Mzdovo-cenová špirála", b: "Očakávaná inflácia → vyššie mzdové požiadavky → vyššie náklady firiem → vyššie ceny → ešte vyššie očakávania." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m02-t03",
      title: "Prečo je cieľ práve 2 %",
      minutes: 6,
      sum: "ECB aj Fed cielia infláciu 2 %. Nula je príliš riskantná — hrozí deflácia, meranie infláciu mierne nadhodnocuje a mierny rast cien slúži ako mazivo pre mzdy. Hlavný zmysel cieľa je ukotviť očakávania ľudí a firiem.",
      blocks: [
        { t: "p", x: "Prečo vlastne 2 %? Nebolo by najlepšie, keby ceny nerástli vôbec? Znie to logicky — a je to omyl. Cieľ 2 % nie je náhodné číslo, stojí za ním tvrdá historická skúsenosť." },
        { t: "h", x: "Prečo nie nula" },
        { t: "list", items: [
          "**Vankúš proti deflácii.** Keby bol cieľ 0 %, každý menší šok by ekonomiku zrazil pod nulu — do [[deflácie|Deflácia]], ktorá je oveľa horšia a ťažšie liečiteľná než mierna inflácia.",
          "**Meranie nie je presné.** Indexy cien mierne nadhodnocujú skutočnú infláciu (nestíhajú za zlepšovaním kvality tovarov a za tým, ako ľudia nahrádzajú drahé lacnejším). Nameraných 2 % je v realite skôr 1 – 1,5 %.",
          "**Mazivo pre mzdy.** Ľudia takmer nikdy neprijmú zníženie platu v eurách. Pri 2 % inflácii však stačí mzdu nezvýšiť a reálna cena práce klesne sama — ekonomika sa dokáže prispôsobiť bez prepúšťania.",
          "**Priestor na znižovanie sadzieb.** Pri 2 % inflácii sú sadzby v dobrých časoch okolo 3 – 4 %, takže v kríze má centrálna banka čo znižovať. Pri nulovej inflácii sú sadzby na nule a náboje došli."
        ]},
        { t: "ex", title: "💡 Reálny príklad: cieľ sa narodil na Novom Zélande", x: "Prvou krajinou s oficiálnym inflačným cieľom bol v roku **1990 Nový Zéland** — po dekáde dvojcifernej inflácie. Číslo 0 – 2 % vzniklo skôr pragmaticky než z hlbokej teórie; guvernér ho vraj v rozhovore povedal takmer od oka.\n\nA fungovalo to. Inflácia klesla a ukotvila sa. Model postupne prevzal celý svet: Kanada, Británia, Švédsko a nakoniec [[ECB]] aj [[Fed]] (ten oficiálne až v roku 2012). Dnes je 2 % globálny štandard." },
        { t: "h", x: "Prečo je cieľ vôbec dôležitý" },
        { t: "p", x: "Hlavný zmysel cieľa nie je trafiť presne 2,0 % — to sa aj tak stane málokedy. Zmysel je **ukotviť očakávania**. Keď firmy aj odbory veria, že inflácia bude o pár rokov späť na dvoch percentách, plánujú podľa toho mzdy aj ceny — a tým sa cieľ z veľkej časti naplní sám. Dôveryhodná centrálna banka teda dosahuje výsledok už len tým, že jej ľudia veria." },
        { t: "note", x: "Cieľ je **symetrický**: 1 % inflácia je pre centrálnu banku rovnaký problém ako 3 %. Znie to prekvapivo, ale príliš nízka inflácia je varovný signál slabého dopytu — a predsieň deflácie." },
        { t: "region",
          eu: "ECB má cieľ „2 % v strednodobom horizonte“, symetricky — od roku 2021 pripúšťa aj prechodné prestrelenie nad cieľ. Slovensko ako člen eurozóny nemá vlastný cieľ, platí ten spoločný.",
          us: "Fed v roku 2020 zaviedol priemerné cielenie: po období pod cieľom mohol nechať infláciu bežať nad 2 %, aby priemer sedel. Načasovanie bolo nešťastné — o rok inflácia vybuchla — a pri revízii rámca v auguste 2025 Fed „priemerovanie“ zrušil a vrátil sa k jednoduchému flexibilnému cieľu 2 %."
        },
        { t: "deep", title: "Nemal by byť cieľ radšej 4 %?", x: "Časť ekonómov (napríklad Olivier Blanchard) navrhuje zvýšiť cieľ na 3 – 4 %. Logika: vyššia inflácia znamená vyššie bežné sadzby, a teda väčší priestor na ich znižovanie v kríze — presne to, čo po roku 2008 chýbalo, keď sa sadzby zasekli na nule a bolo treba vymýšľať QE.\n\nProtiargument je silnejší: dôveryhodnosť sa buduje dekády a stráca za mesiace. Keby centrálna banka zmenila cieľ práve vtedy, keď sa jej nedarí ho plniť, ľudia by to prečítali ako kapituláciu — „keď sa im nedarí trafiť dvojku, posunú latku, a nabudúce zase“. Očakávania by sa odkotvili.\n\nPreto ani po inflačnej vlne 2021 – 23 žiadna veľká centrálna banka cieľ nezmenila. Dvojka zostáva — nie preto, že je dokonalá, ale preto, že je zavedená a všetci jej rozumejú." }
      ],
      quiz: [
        { q: "Prečo centrálne banky necielia nulovú infláciu?",
          a: ["Nula by znamenala príliš vysoké dane", "Hrozila by deflácia, meranie infláciu nadhodnocuje a mierna inflácia uľahčuje prispôsobovanie miezd", "Nula sa nedá zmerať"],
          c: 1,
          why: "Dvojpercentný cieľ je bezpečnostný vankúš. Deflácia je oveľa nebezpečnejšia než mierna inflácia a ekonomika potrebuje trochu priestoru na prispôsobovanie." },
        { q: "Čo znamená, že je inflačný cieľ symetrický?",
          a: ["Inflácia pod cieľom je rovnaký problém ako inflácia nad ním", "Cieľ platí rovnako pre všetky krajiny sveta", "Cieľ sa každý rok mení o rovnakú hodnotu"],
          c: 0,
          why: "Príliš nízka inflácia signalizuje slabý dopyt a hrozbu deflácie. Centrálna banka reaguje na odchýlku oboma smermi." },
        { q: "Aký je hlavný zmysel zverejneného inflačného cieľa?",
          a: ["Presne trafiť 2,0 % každý mesiac", "Ukotviť očakávania ľudí a firiem, aby sa cieľ z veľkej časti napĺňal sám", "Určiť, koľko bankoviek sa vytlačí"],
          c: 1,
          why: "Keď trh verí, že sa inflácia vráti k dvom percentám, plánuje podľa toho mzdy aj ceny. Dôveryhodnosť je najsilnejší nástroj centrálnej banky." }
      ],
      faq: [
        { q: "Znamená cieľ 2 %, že mi peniaze každý rok o 2 % zoslabnú?",
          a: "Presne tak — a je to zámer. Za 35 rokov to znamená polovičnú kúpnu silu hotovosti. Preto sa peniaze, ktoré nepotrebuješ v najbližších rokoch, oplatí držať v aktívach, ktoré infláciu prekonávajú (viac v module Investovanie)." },
        { q: "Kto vlastne určil, že to bude 2 %?",
          a: "Nikto to nevypočítal z rovnice — vzniklo to pragmaticky na Novom Zélande v roku 1990 a svet to prebral, lebo to fungovalo. Je to konvencia, ktorá drží, pretože jej všetci rozumejú a veria." },
        { q: "Čo sa stane, keď inflácia dlhodobo prestrelí cieľ?",
          a: "Centrálna banka zdvihne sadzby, čím zdraží úvery, ochladí dopyt a infláciu stlačí späť. Cena za to býva pomalší rast alebo recesia — presne to riešili Fed aj ECB v rokoch 2022 – 24. Mechanizmus rozoberá modul Centrálne banky." },
        { q: "Prečo mi teda banka na účte dáva menej ako 2 %?",
          a: "Lebo banka nemusí súťažiť o tvoj vklad, ak jej peniaze nechávaš aj tak. Sadzby na vkladoch dvíhajú banky vždy pomalšie než sadzby úverov — chránia si maržu. Detailne v module Banky a úvery." }
      ],
      cards: [
        { f: "Prečo je inflačný cieľ 2 %, a nie 0 %?", b: "Vankúš proti deflácii, meranie infláciu mierne nadhodnocuje, mierna inflácia je „mazivo“ pre mzdy a necháva priestor na znižovanie sadzieb." },
        { f: "Symetrický cieľ", b: "Odchýlka nadol je rovnako problém ako nahor — príliš nízka inflácia znamená slabý dopyt a riziko deflácie." },
        { f: "Prvá krajina s inflačným cieľom?", b: "Nový Zéland, 1990. Model prebral celý svet vrátane ECB a Fedu." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m02-t04",
      title: "Deflácia, dezinflácia, stagflácia",
      minutes: 7,
      sum: "Tri pojmy, ktoré sa neustále pletú: deflácia je pokles cien (nebezpečná), dezinflácia je spomalenie ich rastu (ceny stále rastú) a stagflácia je kombinácia stagnácie a inflácie — nočná mora centrálnych bánk.",
      blocks: [
        { t: "p", x: "Tri slová, ktoré znejú podobne a znamenajú úplne iné veci. Keď ich rozlíšiš, budeš ekonomickým správam rozumieť lepšie než väčšina ľudí — vrátane nejedného novinára." },
        { t: "h", x: "Dezinflácia: ceny rastú pomalšie" },
        { t: "p", x: "[[Dezinflácia|Dezinflácia]] znamená, že inflácia klesá — ale zostáva kladná. Ceny **stále rastú**, len miernejším tempom. Toto je zďaleka najčastejší omyl pri čítaní správ: keď zaznie „inflácia klesla z 10 % na 3 %“, veľa ľudí čaká, že v obchode bude lacnejšie. Nebude. Ceny rastú ďalej, len pomalšie." },
        { t: "ex", title: "💡 Reálny príklad: čo naozaj znamenala dezinflácia 2023 – 24", x: "Slovenská inflácia spadla z vyše 15 % (začiatok 2023) na jednotky percent v priebehu roka 2024. Titulky hlásali víťazstvo — a ľudia sa v obchode čudovali, prečo nič nezlacnelo.\n\nMatematika: ak niečo v roku 2022 stálo 1 €, po +15 % stálo 1,15 € a po ďalších +3 % stojí 1,18 €. Cenová hladina sa **nevracia späť** — len prestala rásť tak rýchlo. Aby ceny reálne klesli, musela by prísť deflácia. A tú si, ako uvidíš o chvíľu, nikto nepraje." },
        { t: "h", x: "Deflácia: ceny klesajú (a to je zle)" },
        { t: "p", x: "Deflácia znie ako sen — všetko lacnie. Lenže roztáča špirálu, ktorá dusí ekonomiku: **(1)** ľudia odkladajú nákupy (načo kupovať dnes, keď o pol roka bude lacnejšie), **(2)** firmám klesajú tržby, prepúšťajú a znižujú mzdy, **(3)** reálna hodnota dlhov rastie — dlžíš rovnakú sumu, ale zarábaš menej, takže dlh ťažkne, **(4)** menej spotreby znamená ďalší pokles cien a kruh sa uzatvára." },
        { t: "ex", title: "💡 Reálny príklad: japonské stratené dekády", x: "Po prasknutí obrovskej realitnej a akciovej bubliny v roku 1990 sa Japonsko prepadlo do deflácie, z ktorej sa vyhrabávalo **vyše 20 rokov**. Ceny stagnovali alebo klesali, firmy nezvyšovali mzdy, ľudia nemíňali.\n\nJaponská centrálna banka vyskúšala všetko: nulové sadzby (ako prvá na svete už v roku 1999), QE, dokonca záporné sadzby a nákup akciových fondov. Index Nikkei sa na svoju úroveň z roku 1989 vrátil až po viac než troch dekádach. Preto sa centrálne banky deflácie boja oveľa viac než inflácie." },
        { t: "h", x: "Stagflácia: to najhoršie z oboch svetov" },
        { t: "p", x: "[[Stagflácia|Stagflácia]] = stagnujúca ekonomika + vysoká inflácia naraz. Do 70. rokov ekonómovia verili, že to ani nie je možné (vysoká inflácia mala chodiť s nízkou nezamestnanosťou). Ropné šoky 1973 a 1979 ich vyviedli z omylu: ropa zdražela štvornásobne, ekonomika spadla do recesie a ceny pritom leteli hore." },
        { t: "warn", x: "Prečo je stagflácia nočná mora centrálnej banky? Lebo jej dva lieky idú proti sebe. Zvýšiť sadzby proti inflácii znamená prehĺbiť recesiu. Znížiť ich proti recesii znamená rozdúchať infláciu. Nech spraví čokoľvek, niečo pokazí — a preto sa v takej situácii vyberá menšie zlo." },
        { t: "deep", title: "Prečo je deflácia horšia než inflácia", x: "Proti inflácii má centrálna banka jasný a mocný nástroj: zdvihni sadzby dosť vysoko a inflácia klesne. Bolí to, ale funguje to — Volcker to dokázal v roku 1980 pri sadzbách okolo 20 %.\n\nProti deflácii nástroj chýba. Sadzby sa dajú znížiť len na nulu (a mierne pod ňu), potom narazíš na takzvanú **nulovú spodnú hranicu**. Zvyšok — QE, forward guidance, záporné sadzby — sú improvizácie s neistým účinkom, ako ukázalo práve Japonsko.\n\nEšte horšie: reálna úroková sadzba je nominálna mínus inflácia. Pri deflácii −2 % a nulových sadzbách platíš reálne 2 % aj z bezúročného dlhu. Menová politika sa tak v deflácii samovoľne sprísňuje presne vtedy, keď by mala uvoľňovať. To je pasca, z ktorej sa vychádza roky." }
      ],
      quiz: [
        { q: "V správach zaznie: „Inflácia klesla z 8 % na 3 %.“ Čo to znamená pre ceny v obchode?",
          a: ["Ceny klesli o 5 %", "Ceny naďalej rastú, len pomalšie — ide o dezinfláciu", "Ceny sa vrátili na úroveň spred dvoch rokov"],
          c: 1,
          why: "Klesla miera inflácie, nie ceny. Dezinflácia = pomalšie zdražovanie. Skutočný pokles cien by bola deflácia." },
        { q: "Prečo je deflácia pre ekonomiku nebezpečná?",
          a: ["Ľudia odkladajú nákupy, firmám klesajú tržby a reálna váha dlhov rastie", "Vždy vedie k hyperinflácii", "Znemožňuje vyberanie daní"],
          c: 0,
          why: "Deflačná špirála sa sama posilňuje a centrálna banka proti nej nemá účinný nástroj — sadzby už nemá kam znižovať. Japonsko v nej uviazlo dve dekády." },
        { q: "Čo robí stagfláciu takou zlou situáciou pre centrálnu banku?",
          a: ["Nedá sa merať", "Vyskytuje sa príliš často", "Sadzbami sa dá liečiť len jeden z dvoch problémov — a druhý sa tým zhorší"],
          c: 2,
          why: "Zvýšenie sadzieb zrazí infláciu, ale prehĺbi recesiu. Zníženie pomôže rastu, ale rozdúcha infláciu. Východisko neexistuje, len menšie zlo." }
      ],
      faq: [
        { q: "Takže ceny už nikdy neklesnú na pôvodnú úroveň?",
          a: "V priemere nie — a je to normálne. Cenová hladina dlhodobo rastie, klesnúť môžu len jednotlivé položky (elektronika, letenky, energie po odznení šoku). Preto sa hodnota úspor musí brániť výnosom, nie čakaním na zlacnenie." },
        { q: "Ako sa dá spoznať stagflácia?",
          a: "Podľa kombinácie: inflácia nad cieľom, stagnujúci alebo klesajúci HDP a rastúca nezamestnanosť. V rokoch 2022 – 23 sa svet stagflácii priblížil (vysoká inflácia + slabý rast), ale trh práce zostal silný, takže do nej nakoniec nespadol." },
        { q: "Prečo ľudia deflácii fandia, keď je taká zlá?",
          a: "Lebo si predstavia lacnejšie nákupy pri rovnakom plate. Lenže deflácia zvyčajne prichádza spolu s poklesom miezd a prepúšťaním — nižšie ceny sú symptóm chorej ekonomiky, nie darček. Krátkodobé zlacnenie ropy či elektroniky je iný príbeh, to nie je deflácia." },
        { q: "Je pokles cien nehnuteľností deflácia?",
          a: "Nie. Deflácia sa týka všeobecnej cenovej hladiny spotrebného koša. Ceny aktív (byty, akcie) sa merajú osobitne a môžu klesať aj počas inflácie — presne to sa dialo v roku 2022, keď zdražovali potraviny a zároveň lacneli akcie aj byty." }
      ],
      cards: [
        { f: "Dezinflácia vs. deflácia", b: "Dezinflácia = ceny rastú pomalšie (inflácia klesá, ale je kladná). Deflácia = ceny naozaj klesajú." },
        { f: "Prečo je deflácia nebezpečnejšia než inflácia?", b: "Špirála sa sama posilňuje a centrálna banka nemá nástroj — sadzby už nemá kam znižovať. Japonsko v nej uviazlo dve dekády." },
        { f: "Stagflácia", b: "Stagnácia + inflácia naraz (70. roky, ropné šoky). Sadzby liečia jedno a zhoršujú druhé." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m02-t05",
      title: "Hyperinflácia: keď sa peniaze rozpadnú",
      minutes: 7,
      sum: "Hyperinflácia je extrémny rozpad meny, neformálne od 50 % mesačne. Vždy má rovnakú príčinu: štát financuje výdavky tlačením peňazí, až sa zrúti dôvera. Končí sa menovou reformou alebo prechodom na cudziu menu.",
      blocks: [
        { t: "p", x: "[[Hyperinflácia|Hyperinflácia]] nie je „veľmi vysoká inflácia“. Je to kvalitatívne iný jav: **peniaze prestanú fungovať ako peniaze**. Bežná definícia (od ekonóma Philipa Cagana) hovorí o 50 % mesačne — pri takom tempe ceny za rok narastú viac než stonásobne." },
        { t: "h", x: "Weimar 1923: bankovkami sa kúrilo" },
        { t: "p", x: "Nemecko po prvej svetovej vojne dlžilo obrovské reparácie a nemalo z čoho platiť. Riešenie: tlačiť. Ceny sa nakoniec zdvojnásobovali každé štyri dni. Bochník chleba, ktorý v roku 1922 stál pár mariek, stál na jeseň 1923 stovky miliárd. Robotníci dostávali výplatu dvakrát denne a hneď bežali nakupovať, kým peniaze mali aspoň nejakú hodnotu." },
        { t: "ex", title: "💡 Detail, ktorý si zapamätáš", x: "Fotografie z Weimaru ukazujú ľudí, ako kúria bankovkami v peci a deti stavajú z balíkov peňazí veže. Nešlo o recesiu — kúriť peniazmi bolo **jednoducho lacnejšie** než kúpiť si za ne drevo.\n\nHyperinfláciu ukončila menová reforma v novembri 1923: nová Rentenmark v pomere 1 : 1 000 000 000 000 (bilión) k starej marke. Fungovalo to okamžite — nie kvôli magickému krytiu, ale preto, že sa vláda dôveryhodne zaviazala prestať tlačiť." },
        { t: "h", x: "Maďarsko 1946: absolútny rekord histórie" },
        { t: "p", x: "Najextrémnejšiu hyperinfláciu v dejinách zažilo po druhej svetovej vojne Maďarsko. Ceny sa zdvojnásobovali rádovo **za pätnásť hodín**. Vytlačila sa bankovka s nominálnou hodnotou sto triliónov pengő a plánovala sa ešte tisícnásobne väčšia. V auguste 1946 pengő nahradil forint — v takom pomere, že hodnota všetkých pengő v obehu vtedy zodpovedala zlomku jedného centu." },
        { t: "h", x: "Moderné prípady" },
        { t: "list", items: [
          "**Zimbabwe 2008** — inflácia dosiahla astronomické úrovne, obiehala bankovka 100 biliónov zimbabwianskych dolárov. Krajina napokon vlastnú menu opustila a prešla na americký dolár.",
          "**Venezuela po roku 2016** — kolaps ropných príjmov plus tlačenie peňazí; milióny ľudí emigrovali a ekonomika sa fakticky dolarizovala.",
          "**Turecko a Argentína** — chronicky vysoká inflácia (desiatky percent ročne), ktorá síce nedosahuje hyperinfláciu, ale spoľahlivo ničí úspory a dôveru v menu."
        ]},
        { t: "note", x: "Spoločný menovateľ je vždy rovnaký: **štát financuje svoje výdavky tlačením peňazí**, lebo si nevie požičať ani vybrať dane. Keď ľudia stratia dôveru, začnú sa meny zbavovať čo najrýchlejšie, tým zrýchlia jej obeh — a špirála sa roztočí naplno." },
        { t: "region",
          sk: "Slovensko hyperinfláciu nezažilo. Po rozdelení Československa v roku 1993 sme mali vysokú, ale zvládnutú infláciu; euro nás dnes chráni dôveryhodnosťou ECB.",
          eu: "Práve nemecká skúsenosť z Weimaru je dôvod, prečo je ECB inštitucionálne posadnutá cenovou stabilitou — bola stavaná podľa vzoru Bundesbanky.",
          us: "USA hyperinfláciu nezažili, no majú vlastnú lekciu: dvojcifernú infláciu 70. rokov, ktorú zlomil až Volcker sadzbami okolo 20 %."
        },
        { t: "deep", title: "Prečo hyperinflácia nehrozí v eurozóne", x: "Kľúčová poistka je inštitucionálna: [[ECB]] má **zakázané priamo financovať vlády** (článok 123 európskych zmlúv). Nemôže teda dať štátu peniaze na výdavky, čo je presne mechanizmus každej hyperinflácie v histórii.\n\nČasto sa namieta: „veď QE je to isté, ECB predsa kupovala štátne dlhopisy“. Rozdiel je podstatný — ECB ich kupovala na sekundárnom trhu (od bánk, nie od štátu), v ohraničených objemoch a s deklarovaným zámerom ich zase odpredať. Aj preto tie bilióny z QE nespôsobili hyperinfláciu, ale zdvihli najmä ceny aktív.\n\nDruhá poistka je dôvera. Hyperinflácia je vždy kríza dôvery, nie iba aritmetika. Kým ľudia veria, že euro bude o rok fungovať, drží sa. A práve preto centrálni bankári tak úzkostlivo strážia svoju povesť — je to ich najcennejšie aktívum." }
      ],
      quiz: [
        { q: "Čo je spoločnou príčinou prakticky všetkých hyperinflácií v histórii?",
          a: ["Príliš vysoké dane", "Štát financuje svoje výdavky tlačením peňazí a stráca sa dôvera v menu", "Príliš rýchly hospodársky rast"],
          c: 1,
          why: "Weimar, Maďarsko 1946, Zimbabwe aj Venezuela — vždy vláda, ktorá si nevie požičať ani vybrať dane, a preto tlačí." },
        { q: "Prečo nemôže rovnakým spôsobom skončiť euro?",
          a: ["Euro je kryté zlatom", "ECB má zákonom zakázané priamo financovať vlády", "Eurozóna nemá štátny dlh"],
          c: 1,
          why: "Zákaz priameho financovania vlád (článok 123) odstraňuje presne ten mechanizmus, ktorý stojí za každou hyperinfláciou. QE prebieha na sekundárnom trhu a v ohraničenom rozsahu." },
        { q: "Ako sa hyperinflácia zvyčajne končí?",
          a: ["Sama od seba, keď ľudia prestanú nakupovať", "Zákazom zvyšovania cien", "Menovou reformou alebo prechodom na cudziu menu — vždy s dôveryhodným záväzkom prestať tlačiť"],
          c: 2,
          why: "Weimar zastavila Rentenmark, Maďarsko forint, Zimbabwe prijalo dolár. Kľúčom nie je technická výmena bankoviek, ale dôveryhodný sľub, že tlačenie skončilo." }
      ],
      faq: [
        { q: "Môže sa hyperinflácia stať na Slovensku?",
          a: "Prakticky vylúčené, kým sme v eurozóne. Hyperinflácia potrebuje vládu, ktorá si dá tlačiť peniaze vlastnou centrálnou bankou — a to nám ako členovi eurozóny nie je umožnené. Riziko by teoreticky vzniklo až pri rozpade eurozóny a návrate k vlastnej mene." },
        { q: "Čo si ľudia zachránili počas hyperinflácie?",
          a: "Reálne veci a cudzie meny: nehnuteľnosti, zlato, dobytok, stroje, doláre. Kto držal úspory v domácej mene, prišiel prakticky o všetko. Kto mal dlh v domácej mene s fixným úrokom, ten ho naopak splatil za bezcenné peniaze — inflácia je vždy presun bohatstva od veriteľov k dlžníkom." },
        { q: "Prečo pri hyperinflácii nestačí tlačiť väčšie bankovky?",
          a: "Lebo problém nie je nedostatok núl, ale strata dôvery. Každá nová bankovka s vyšším nominálom potvrdzuje, že mena umiera, a ľudia sa jej zbavujú ešte rýchlejšie — čím tempo inflácie ďalej rastie." },
        { q: "Je vysoká inflácia v Turecku alebo Argentíne hyperinflácia?",
          a: "Nie, hoci je bolestivá. Hyperinflácia sa počíta na desiatky percent mesačne, kým tieto krajiny majú desiatky percent ročne. Rozdiel je zásadný: mena je stále používaná, len rýchlo stráca hodnotu, takže ľudia utekajú k doláru a k reálnym aktívam." }
      ],
      cards: [
        { f: "Hranica hyperinflácie", b: "Neformálne ~50 % mesačne (Caganova definícia). Za rok to znamená viac než stonásobný rast cien." },
        { f: "Príčina každej hyperinflácie", b: "Štát financuje výdavky tlačením peňazí + kolaps dôvery v menu." },
        { f: "Prečo hyperinflácia nehrozí v eurozóne?", b: "ECB má zákonom zakázané priamo financovať vlády — chýba mechanizmus, ktorý stojí za každou hyperinfláciou." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m02-t06",
      title: "Inflácia a tvoje peniaze",
      minutes: 7,
      sum: "Rozhodujúci je reálny výnos — nominálny mínus inflácia. Na inflácii strácajú držitelia hotovosti a sporitelia, získavajú dlžníci s fixným úrokom, najviac zo všetkých štát. Obrana existuje: aktíva, ktoré rastú aspoň tak rýchlo ako ceny.",
      blocks: [
        { t: "p", x: "Teória je fajn, ale poďme na to, čo inflácia robí konkrétne s tvojimi peniazmi. Toto je téma, ktorá ti z celého modulu ušetrí najviac eur." },
        { t: "h", x: "Jediné číslo, ktoré rozhoduje: reálny výnos" },
        { t: "p", x: "[[Nominálny výnos|Nominálny výnos]] je to, čo vidíš na papieri. [[Reálny výnos|Reálny výnos]] je to, čo ti naozaj zostane po inflácii. Približne platí: **reálny ≈ nominálny − inflácia**." },
        { t: "ex", title: "💡 Reálny príklad: sporiaci účet, ktorý prerába", x: "Banka ti na sporiacom účte dáva **3 %**, inflácia je **5 %**. Nominálne máš po roku z 10 000 € pekných 10 300 €.\n\nLenže tovar, ktorý stál 10 000 €, stojí teraz 10 500 €. Reálne si prišiel o 200 € kúpnej sily. Účet, ktorý „zarába“, ťa v skutočnosti ochudobňuje — a presne toto sa dialo miliónom ľudí v rokoch 2022 – 23, keď inflácia bežala vysoko nad úrokmi na vkladoch." },
        { t: "h", x: "Čo spraví inflácia s peniazmi pod vankúšom" },
        { t: "p", x: "Zoberme **10 000 €** v hotovosti a nechajme ich ležať:" },
        { t: "list", items: [
          "Pri **2 % inflácii**: po 10 rokoch majú kúpnu silu asi **8 200 €**, po 20 rokoch asi **6 700 €**.",
          "Pri **5 % inflácii**: po 10 rokoch asi **6 100 €**, po 20 rokoch len **3 800 €**.",
          "[[Pravidlo 72]] to zhrnie rýchlo: 72 ÷ inflácia = počet rokov, kým kúpna sila klesne na polovicu. Pri 6 % je to zhruba **12 rokov**."
        ]},
        { t: "note", x: "V appke máš na to kalkulačku: **Nástroje → Inflácia**. Zadaj si vlastnú sumu a uvidíš to na svojich číslach." },
        { t: "h", x: "Kto tratí a kto získava" },
        { t: "list", items: [
          "**Tratia:** držitelia hotovosti, sporitelia s úrokom pod infláciou, ľudia s fixným príjmom (dôchodcovia s pomaly valorizovanými dôchodkami), veritelia s fixným úrokom.",
          "**Získavajú:** dlžníci s fixným úrokom — dlh zostáva rovnaký, ale eurá, ktorými ho splácajú, majú menšiu hodnotu. Vlastníci reálnych aktív (nehnuteľnosti, akcie, firmy), ktorých ceny rastú spolu s infláciou.",
          "**Najväčší víťaz:** štát. Je najväčším dlžníkom s fixnými kupónmi a inflácia mu reálnu váhu dlhu potichu znižuje. Zároveň mu rastú daňové príjmy s cenami. Preto sa hovorí, že inflácia je daň, ktorú nikto neodhlasoval."
        ]},
        { t: "ex", title: "💡 Reálny príklad: hypotéka, ktorú zjedla inflácia", x: "Zoberieš si hypotéku 150 000 € s fixnou sadzbou 1 % v roku 2021. Potom prídu roky s infláciou okolo 10 %.\n\nSplátka zostane rovnaká, ale tvoja mzda medzitým vzrastie a ceny tiež. Dlh, ktorý bol pri podpise násobkom tvojho ročného príjmu, je po pár rokoch relatívne menším bremenom. Tvoja strata z inflácie na úsporách sa čiastočne kompenzuje ziskom na dlhu.\n\nPozor však na fixáciu — táto výhoda platí len dovtedy, kým ti banka sadzbu neprestaví (viac v module Banky a úvery)." },
        { t: "h", x: "Ako sa brániť" },
        { t: "p", x: "Hotovosť má v rozpočte svoje miesto — [[železnú rezervu|Železná rezerva]] treba mať okamžite dostupnú a je v poriadku, že reálne mierne stráca. Ale peniaze, ktoré nepotrebuješ v najbližších rokoch, potrebujú prácu: aktíva, ktorých hodnota rastie aspoň tak rýchlo ako ceny. Historicky to zvládali akcie a nehnuteľnosti, čiastočne zlato. Celý modul Investovanie je presne o tomto." },
        { t: "deep", title: "Inflácia a dane: zákerná kombinácia", x: "Predstav si, že máš investíciu, ktorá za rok narástla presne o infláciu — 5 %. Reálne si nezarobil nič, tvoja kúpna sila je rovnaká.\n\nLenže štát zdaňuje **nominálny** zisk. Ak zaplatíš daň 19 % z tohto zisku, reálne si po zdanení v mínuse, hoci si reálne nič nezarobil. Ekonómovia tomu hovoria inflačná daň z kapitálu.\n\nTo isté platí pri sporiacich účtoch — z úroku sa zráža daň, hoci úrok nestíha ani infláciu. Preto sú daňové úľavy pre dlhodobých investorov (na Slovensku [[časový test|Časový test]] — oslobodenie akcií a ETF po roku držby) také cenné: eliminujú aspoň túto vrstvu strát." }
      ],
      quiz: [
        { q: "Sporiaci účet nesie 2 %, inflácia je 4 %. Čo sa deje s tvojimi peniazmi?",
          a: ["Reálne strácaš približne 2 % kúpnej sily ročne", "Reálne zarábaš 2 %", "Nič, úrok a inflácia sa navzájom vyrušia"],
          c: 0,
          why: "Reálny výnos ≈ nominálny − inflácia = 2 − 4 = −2 %. Nominálne eur pribúda, ale kúpiš si za ne menej." },
        { q: "Kto na neočakávanej inflácii najviac získava?",
          a: ["Sporitelia s vysokými vkladmi", "Dlžníci s fixným úrokom — vrátane štátu", "Ľudia s fixným dôchodkom"],
          c: 1,
          why: "Dlh je nominálne fixný, ale spláca sa znehodnotenými peniazmi. Najväčší dlžník s fixnými kupónmi býva štát — preto sa inflácii hovorí neodhlasovaná daň." },
        { q: "Pri inflácii 6 % ročne kúpna sila tvojich úspor klesne na polovicu približne za...",
          a: ["6 rokov", "12 rokov", "36 rokov"],
          c: 1,
          why: "Pravidlo 72: 72 ÷ 6 = 12 rokov. To isté pravidlo funguje aj opačne — pri výnose 6 % sa investícia za 12 rokov zdvojnásobí." }
      ],
      faq: [
        { q: "Mám teda hotovosť vôbec držať?",
          a: "Áno, ale len toľko, koľko potrebuješ: železnú rezervu na 3 – 6 mesiacov výdavkov a peniaze na plánované výdavky v najbližších rokoch. Tie majú byť dostupné, aj keď reálne mierne strácajú — to je cena za istotu. Zvyšok by mal pracovať." },
        { q: "Chráni ma pred infláciou zlato?",
          a: "Dlhodobo (v horizonte dekád) zlato kúpnu silu drží, ale krátkodobo môže výrazne kolísať a niekedy pri inflácii aj klesať — v roku 2022 sa mu nedarilo, hoci inflácia bola vysoká. Zlato je skôr poistka proti krízam a strate dôvery než spoľahlivá ochrana pred infláciou rok po rok." },
        { q: "Prečo mi banka nedá aspoň toľko, koľko je inflácia?",
          a: "Lebo nemusí. Banky súťažia o vklady len vtedy, keď potrebujú peniaze na požičiavanie. Keď majú vkladov dosť, úroky nedvíhajú — vedia, že väčšina ľudí peniaze aj tak nechá ležať. Rozdiel medzi úrokom na úveroch a na vkladoch je ich zisk (modul Banky a úvery)." },
        { q: "Existujú protiinflačné dlhopisy?",
          a: "Áno — americké TIPS alebo európske inflačne viazané dlhopisy majú istinu naviazanú na infláciu. Chránia kúpnu silu, ale nesú len malý reálny výnos navyše. Pre bežného slovenského sporiteľa sú ťažšie dostupné a väčšinou ich nahradí kombinácia akcií a hotovostnej rezervy." }
      ],
      cards: [
        { f: "Reálny výnos", b: "≈ nominálny výnos − inflácia. Jediné číslo, ktoré hovorí, či reálne bohatneš." },
        { f: "Kto na inflácii tratí a kto získava?", b: "Tratia držitelia hotovosti a veritelia s fixným úrokom. Získavajú dlžníci s fixným úrokom — najviac štát." },
        { f: "10 000 € pod vankúšom pri 5 % inflácii", b: "Po 10 rokoch kúpna sila ~6 100 €, po 20 rokoch ~3 800 €." }
      ]
    }
  ]
});
