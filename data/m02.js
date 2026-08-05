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
        { t: "ex", title: "💡 Reálny príklad: slovenská inflácia 2022 – 23", x: "V roku 2022 vyskočila slovenská inflácia v priemere takmer na **13 %** a začiatkom roka 2023 vrcholila **nad 15 %** — najvyššie čísla od 90. rokov. Ťahali ju potraviny (začiatkom 2023 medziročne okolo +28 %) a energie zdražené po ruskej invázii na Ukrajinu.\n\nEurozóna pritom vrcholila „len“ na 10,6 % v októbri 2022. Slovensko bolo nad priemerom aj preto, že potraviny a energie majú v našom košíku väčšiu váhu — pri nižších príjmoch ide väčšia časť výplaty na základné veci. V roku 2024 sa inflácia vrátila k zhruba 3 %." },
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

    // __TOPICS_END__
  ]
});
