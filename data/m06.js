// WallStreet — Modul 6: Štát, dane a dlh
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m06",
  order: 6,
  icon: "🧾",
  title: "Štát, dane a dlh",
  desc: "Štátny rozpočet, dlhopisy a dane — komu štát dlhuje a prečo štátny dlh nie je hypotéka.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m06-t01",
      title: "Rozpočet a deficit",
      minutes: 6,
      sum: "Štátny rozpočet sú príjmy (dane, odvody) a výdavky (dôchodky, zdravotníctvo, školstvo…) — keď výdavky vyhrajú, vznikne deficit, a nahromadené deficity tvoria štátny dlh. Maastrichtské kritériá žiadajú deficit do 3 % a dlh do 60 % HDP, no veľa krajín ich neplní. V recesii deficit správne rastie sám; problémom sú trvalé deficity v dobrých rokoch.",
      blocks: [
        { t: "p", x: "Predstav si domácnosť, ktorá minie vyše 50 miliárd € ročne, hospodári s peniazmi piatich miliónov ľudí — a keď jej nevyjde mesiac, jednoducho si požičia. To je štát. [[Štátny rozpočet]] je jeho ročný finančný plán: na jednej strane príjmy, na druhej výdavky, a rozdiel medzi nimi rozhoduje, či sa krajina zadlžuje." },
        { t: "h", x: "Odkiaľ peniaze prichádzajú a kam odchádzajú" },
        { t: "list", items: [
          "**Príjmy**: dane (DPH pri každom nákupe, dane z príjmov ľudí a firiem, spotrebné dane z paliva, alkoholu či tabaku) a odvody na sociálne a zdravotné poistenie.",
          "**Výdavky**: najviac zhltnú dôchodky a sociálne dávky, potom zdravotníctvo, školstvo a obrana — a čoraz rýchlejšie rastie položka, ktorú nikto nevolil: **úroky zo štátneho dlhu**."
        ]},
        { t: "p", x: "Keď výdavky prevýšia príjmy, vznikne [[deficit|Deficit]] — ročný schodok, ktorý štát kryje požičiavaním. A [[štátny dlh|Štátny dlh]] sú jednoducho nahromadené deficity za všetky minulé roky. Deficit je to, o koľko si tento rok prešvihol; dlh je celý účet, ktorý sa medzitým nazbieral. Oboje sa meria v pomere k [[HDP]] — výkonu celej ekonomiky — aby sa dali krajiny porovnávať." },
        { t: "ex", title: "💡 Reálny príklad: Slovensko a konsolidácia 2025", x: "V rokoch 2023 – 24 hospodárilo Slovensko s deficitom okolo **5 – 6 % HDP** — jedným z najvyšších v celej EÚ. Dlh sa pritom priblížil k hranici 60 % HDP. Preto prišla v roku 2025 **konsolidácia** za zhruba 2,7 miliardy €: DPH stúpla z 20 % na 23 %, najväčším firmám sa zvýšila daň z príjmu a pribudla daň z finančných transakcií.\n\nPrečo to tak bolelo? Lebo sa šetrilo neskoro — v rokoch, keď ekonomika rástla, sa deficity neriešili, a účet dobehol krajinu naraz." },
        { t: "h", x: "Pravidlá hry: Maastrichtské kritériá" },
        { t: "p", x: "[[Maastrichtské kritériá]] hovoria, ako má vyzerať zdravé hospodárenie v EÚ: deficit **do 3 % HDP** a dlh **do 60 % HDP**. Realita? Veľká časť krajín ich dlhodobo neplní — Francúzsko malo v roku 2024 deficit okolo 6 % HDP, Taliansko dlh cez 130 % a Grécko vyše 150 %. Pravidlá existujú, ale vymáhajú sa ťažko: EÚ vie krajinu zaradiť do procedúry nadmerného deficitu (Slovensko v nej je od roku 2024), no reálna pokuta nepadla prakticky nikdy." },
        { t: "h", x: "Automatické stabilizátory: deficit, ktorý sa robí sám" },
        { t: "p", x: "V [[recesii|Recesia]] deficit rastie aj bez jediného rozhodnutia vlády: firmy zarábajú menej, takže platia nižšie dane; ľudia prichádzajú o prácu, takže štát vypláca viac dávok. Hovorí sa tomu **automatické stabilizátory** — a je to tak správne. Štátne výdavky v kríze držia ekonomiku nad vodou presne vo chvíli, keď súkromný sektor šetrí. Keby štát v recesii škrtal spolu s ostatnými, pád by len prehĺbil." },
        { t: "warn", x: "Problém nie je deficit v kríze — problém sú **trvalé deficity aj v dobrých rokoch**. Tomu sa hovorí procyklická politika: v dobrých časoch prilievať, v zlých potom nútene škrtať — presný opak zdravého hospodárenia. Slovensko malo deficit okolo 5 % HDP aj v rokoch, keď ekonomika rástla a nezamestnanosť bola nízka. Preto konsolidácia 2025 prišla v najhoršom možnom čase: nie preto, že kríza je, ale preto, že sa nešetrilo, keď nebola." },
        { t: "region",
          sk: "Deficit okolo 5 – 6 % HDP v rokoch 2023 – 24, dlh tesne pod 60 % HDP. Konsolidácia má schodok stláčať postupne, no výdavky na dôchodky starnúcej populácie budú tlačiť opačným smerom ešte desaťročia.",
          eu: "Fiškálne pravidlá sa po pandémii reformovali (2024): limity 3 % a 60 % platia ďalej, ale cesta k nim sa dohaduje s každou krajinou individuálne. Nemecko má navyše vlastnú ústavnú „dlhovú brzdu“.",
          us: "Žiadne maastrichtské limity. USA jazdia na deficitoch 6 – 7 % HDP aj mimo krízy a dlh presiahol 120 % HDP — trhy im to zatiaľ tolerujú, lebo dolár je svetová rezervná mena."
        },
        { t: "deep", title: "Odkiaľ sa vzali 3 % a 60 %", x: "Čísla z Maastrichtskej zmluvy (1992) nie sú výsledkom hlbokej vedy. 60 % bol zhruba priemerný dlh vtedajších členov — a 3 % je deficit, pri ktorom sa dlh 60 % HDP stabilizuje, ak nominálny HDP rastie okolo 5 % ročne. Zmeň predpoklad o raste a „posvätné“ čísla prestanú sedieť.\n\nDôležitejšia je iná lekcia: pomer dlh/HDP môže klesať aj bez toho, aby štát čokoľvek splatil — stačí, že HDP rastie rýchlejšie než dlh. Presne tak sa USA a Británia „zbavili“ obrovských dlhov z druhej svetovej vojny: kombináciou rastu a [[inflácie|Inflácia]] ich za pár desaťročí rozpustili. Ekonómovia preto sledujú menej samotné číslo dlhu a viac rozdiel medzi úrokom, ktorý štát platí, a tempom, akým rastie jeho ekonomika." }
      ],
      quiz: [
        { q: "Aký je rozdiel medzi deficitom a štátnym dlhom?",
          a: ["Žiadny — sú to dve slová pre to isté", "Deficit je ročný schodok, dlh sú nahromadené deficity za minulé roky", "Deficit je dlh voči zahraničiu, dlh je dlh voči vlastným občanom"],
          c: 1,
          why: "Deficit meria jeden rok (výdavky mínus príjmy), dlh je celkový nahromadený účet. Kým existuje deficit, dlh rastie." },
        { q: "Prečo v recesii deficit rastie aj bez rozhodnutia vlády?",
          a: ["Klesnú daňové príjmy a stúpnu výdavky na dávky — automatické stabilizátory", "Vláda v recesii vždy schváli nové výdavky", "Centrálna banka štátu automaticky zvýši úroky"],
          c: 0,
          why: "Menej práce a ziskov znamená menej daní, viac nezamestnaných znamená viac dávok. Deficit tak rastie sám — a v kríze je to žiaduce, tlmí pád ekonomiky." },
        { q: "Kedy je deficit štátu naozajstný problém?",
          a: ["Vždy — štát má hospodáriť ako rodina, bez dlhov", "Len keď prekročí presne 3 % HDP", "Keď je trvalý — štát míňa nad pomery aj v rokoch, keď sa ekonomike darí"],
          c: 2,
          why: "V kríze je deficit v poriadku, dokonca užitočný. Nebezpečná je procyklická politika: trvalé schodky v dobrých rokoch, ktoré neskôr vynútia škrty v tých zlých." }
      ],
      faq: [
        { q: "Kam ide najviac peňazí zo slovenského rozpočtu?",
          a: "Zďaleka najväčšie položky sú dôchodky a sociálne výdavky spolu so zdravotníctvom — dokopy zhltnú vyše polovice. Nasleduje školstvo a rýchlo rastú úroky z dlhu: v roku 2024 stáli rádovo 1,5 miliardy € ročne a suma ďalej stúpa. Úroky sú zákerné tým, že za ne nedostaneš nič — platíš nimi minulé deficity." },
        { q: "Prečo štát nešetrí ako normálna domácnosť?",
          a: "Lebo jeho výdavky sú zároveň príjmami ekonomiky. Keď štát v kríze škrtá, firmám klesnú tržby, ľuďom mzdy — a daňové príjmy spadnú tiež, takže deficit sa ani nemusí zmenšiť. Šetriť má štát v dobrých rokoch, keď to ekonomika unesie. To je celé umenie fiškálnej politiky; väčšina vlád robí presný opak." },
        { q: "Čo presne znamená slovo konsolidácia?",
          a: "Balík opatrení, ktorým vláda znižuje deficit — vyššie dane, nižšie výdavky alebo oboje. Slovenská konsolidácia na rok 2025 mala hodnotu zhruba 2,7 miliardy € a ďalšie kolá majú nasledovať, lebo jedno samo schodok pod 3 % HDP nedostane." },
        { q: "Hrozí Slovensku bankrot?",
          a: "Nie bezprostredne — dlh okolo 60 % HDP je v európskom porovnaní priemer. Problém je trend: starnutie populácie bude tlačiť výdavky na dôchodky a zdravotníctvo nahor celé desaťročia. Ratingové agentúry preto Slovensko v rokoch 2023 – 25 opakovane varovali a známky mu zhoršili." }
      ],
      cards: [
        { f: "Deficit vs. štátny dlh", b: "Deficit = schodok za jeden rok. Štátny dlh = nahromadené deficity za všetky minulé roky." },
        { f: "Maastrichtské kritériá", b: "Deficit do 3 % HDP, dlh do 60 % HDP. Veľká časť krajín EÚ ich dlhodobo neplní." },
        { f: "Automatické stabilizátory", b: "V recesii deficit rastie sám (menej daní, viac dávok) — a je to správne, tlmí pád. Problém sú trvalé deficity v dobrých rokoch." }
      ]
    }
// __CHUNK__
  ]
});
