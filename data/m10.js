// WallStreet — Modul 10: Veľký obraz
window.APP_DATA = window.APP_DATA || { modules: [], glossary: [], finalTest: [] };

APP_DATA.modules.push({
  id: "m10",
  order: 10,
  icon: "🌍",
  title: "Veľký obraz",
  desc: "Menové kurzy, svetový obchod, anatómia krízy 2008 a umenie čítať ekonomické správy.",
  topics: [

    // ------------------------------------------------------------------
    {
      id: "m10-t01",
      title: "Menové kurzy: prečo EUR/USD lieta",
      minutes: 7,
      sum: "Kurz je cena jednej meny v druhej a hýbe ním najmä rozdiel úrokových sadzieb, inflácia, rast a útek do bezpečia. Silné euro zlacňuje dovoz a sťažuje export, slabé naopak — a pre exportné Slovensko to nie je maličkosť.",
      blocks: [
        { t: "p", x: "[[Menový kurz|Menový kurz]] je jednoducho cena jednej meny vyjadrená v druhej. EUR/USD 1,10 znamená, že za euro dostaneš 1,10 dolára. Určuje ho ponuka a dopyt na devízovom trhu — najväčšom trhu sveta, kde denne prejdú bilióny dolárov." },
        { t: "h", x: "Čo kurzom naozaj hýbe" },
        { t: "list", items: [
          "**Rozdiel úrokových sadzieb** — najsilnejší faktor v krátkom horizonte. Kapitál tečie tam, kde dostane vyšší výnos.",
          "**Inflácia** — mena krajiny s vysokou infláciou dlhodobo oslabuje, lebo stráca kúpnu silu.",
          "**Hospodársky rast a dôvera** — silná ekonomika priťahuje investície, a teda dopyt po jej mene.",
          "**Útek do bezpečia** — v krízach svet nakupuje doláre a švajčiarske franky bez ohľadu na výnos. Paradoxne aj vtedy, keď kríza vznikla v USA."
        ]},
        { t: "ex", title: "💡 Reálny príklad: parita v roku 2022", x: "Fed začal zvyšovať sadzby skôr a rýchlejšie než ECB — kým americké sadzby mierili nad 3 %, eurozóna ešte len opúšťala záporné územie. Kapitál tiekol za vyšším výnosom do dolára.\n\nK tomu prišla vojna na Ukrajine: energetická kríza zasiahla Európu oveľa tvrdšie než USA, ktoré sú energeticky sebestačné.\n\nVýsledok: EUR/USD spadol **prvýkrát od roku 2002 pod paritu 1 : 1**. Slovák na dovolenke v USA platil o pätinu viac než rok predtým — a dovážaná ropa, ktorá sa fakturuje v dolároch, zdražela dvakrát: raz cenou, raz kurzom." },
        { t: "h", x: "Kto na akom kurze zarába" },
        { t: "p", x: "[[Apreciácia|Apreciácia]] (posilnenie meny) zlacňuje dovoz a zahraničné dovolenky, ale sťažuje život exportérom — ich tovar je pre cudzincov drahší. [[Depreciácia|Depreciácia]] funguje presne opačne: pomáha exportu, no zdražuje všetko dovezené a tým dováža infláciu." },
        { t: "region",
          sk: "Slovensko je extrémne exportná ekonomika (najmä autá), takže na kurze eura voči doláru a ďalším menám nám veľmi záleží. Zároveň platí: prijatím eura sme sa vzdali možnosti oslabiť vlastnú menu na podporu exportu — vymenili sme tento nástroj za stabilitu a odbúranie kurzového rizika v rámci eurozóny.",
          eu: "Kurz eura je pre ECB dôležitý najmä ako kanál inflácie: slabé euro zdražuje dovoz energií a surovín. ECB však kurz oficiálne necieli.",
          us: "Silný dolár znižuje americkú infláciu (lacnejší dovoz), ale škodí americkým exportérom a zdražuje dlhy krajín, ktoré si požičali v dolároch — preto sa hovorí, že dolár je mena USA, ale problém celého sveta."
        },
        { t: "note", x: "Firmy, ktoré obchodujú v cudzích menách, si kurzové riziko zvyčajne zaisťujú (hedging) — dohodnú si kurz dopredu. Nie je to špekulácia, ale poistka: zaručí im, že vedia, koľko na obchode zarobia, aj keby kurz medzitým skočil." },
        { t: "deep", title: "Prečo kurzy dlhodobo nikto nepredpovedá", x: "Existuje teória parity kúpnej sily: dlhodobo by sa kurzy mali ustáliť tak, aby ten istý tovar stál v oboch krajinách rovnako. Populárnym testom je Big Mac index — porovnanie ceny rovnakého hamburgeru naprieč krajinami.\n\nV horizonte dekád to zhruba platí, v horizonte rokov vôbec. Kurzy sa dlhé obdobia pohybujú ďaleko od „férovej“ hodnoty, lebo ich ženú toky kapitálu, sadzby a nálada — nie ceny hamburgerov.\n\nPraktický dôsledok pre investora: predpovedať kurz je ešte ťažšie než predpovedať akciový trh, pretože ide o rozdiel dvoch ekonomík naraz. Preto sa dlhodobé investovanie zvyčajne kurzom netrápi — v horizonte dekád sa výkyvy priemerujú a rozhodujúci je výnos podkladových aktív." }
      ],
      quiz: [
        { q: "Fed zvyšuje sadzby rýchlejšie než ECB. Čo sa najpravdepodobnejšie stane s dolárom?",
          a: ["Posilní — kapitál tečie za vyšším výnosom", "Oslabí, lebo vyššie sadzby brzdia ekonomiku", "Nič, kurzy na sadzby nereagujú"],
          c: 0,
          why: "Úrokový diferenciál je najsilnejší krátkodobý faktor kurzov. Presne to zrazilo EUR/USD v roku 2022 prvýkrát od roku 2002 pod paritu." },
        { q: "Euro výrazne posilní voči doláru. Kto na tom zarobí?",
          a: ["Slovenskí exportéri áut", "Dovozcovia a ľudia cestujúci do USA", "Nikto, kurz nemá reálne dopady"],
          c: 1,
          why: "Silné euro zlacňuje dovoz a zahraničné dovolenky. Exportérom naopak sťažuje predaj, lebo ich tovar je pre cudzincov drahší." },
        { q: "Čoho sme sa prijatím eura vzdali?",
          a: ["Možnosti vyberať vlastné dane", "Členstva v EÚ", "Možnosti oslabiť vlastnú menu na podporu exportu"],
          c: 2,
          why: "Vlastná menová politika (vrátane devalvácie) je cena za stabilitu a odbúranie kurzového rizika v rámci eurozóny." }
      ],
      faq: [
        { q: "Mám sa pri investovaní báť kurzového rizika?",
          a: "V krátkom horizonte kurz výsledkom zamáva, v dlhom sa výkyvy priemerujú a rozhoduje výnos podkladových aktív. Väčšina dlhodobých investorov preto menové zaistenie nerieši — navyše stojí poplatok. Iné je to pri peniazoch, ktoré budeš potrebovať o rok či dva." },
        { q: "Prečo je dolár v krízach silný, aj keď kríza vznikla v USA?",
          a: "Lebo svet má dlhy a obchody denominované v dolároch a v panike po nich zhŕňa. V roku 2008 aj v marci 2020 dolár prudko posilnil práve vtedy, keď boli USA epicentrom problémov — je to dôsledok jeho postavenia rezervnej meny." },
        { q: "Ako sa dá sledovať sila meny voči viacerým menám naraz?",
          a: "Pomocou indexov (napríklad dolárový index DXY alebo efektívny kurz eura), ktoré vážia kurz voči košu obchodných partnerov. Sú lepším meradlom než jeden kurzový pár, lebo ekonomika obchoduje s celým svetom, nie len s USA." },
        { q: "Oplatí sa mať úspory v dolároch?",
          a: "Ako menová diverzifikácia to má logiku, ale nesie kurzové riziko a tvoje výdavky sú v eurách. Pre bežného človeka býva praktickejšie riešiť menové rozloženie cez globálne investície (kde je dolárová expozícia prirodzene prítomná) než držať hotovosť v cudzej mene." }
      ],
      cards: [
        { f: "Hlavný krátkodobý motor kurzov", b: "Rozdiel úrokových sadzieb — kapitál tečie za vyšším výnosom." },
        { f: "Silné euro vs. slabé euro", b: "Silné = lacnejší dovoz a dovolenky, ťažší export. Slabé = pomáha exportu, ale dováža infláciu." },
        { f: "EUR/USD pod paritou (2022)", b: "Rýchlejšie zvyšovanie sadzieb Fedu + energetická kríza v Európe zrazili euro prvýkrát od roku 2002 pod 1 dolár." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m10-t02",
      title: "Svetový obchod: prebytky, deficity a clá",
      minutes: 7,
      sum: "Obchodná bilancia je rozdiel exportu a importu. Deficit nie je automaticky prehra — v prípade USA súvisí s postavením dolára. Clá platí najmä domáci spotrebiteľ a pre otvorené Slovensko je svetový obchod existenčná téma.",
      blocks: [
        { t: "p", x: "[[Obchodná bilancia|Obchodná bilancia]] je jednoduchý rozdiel: koľko krajina vyvezie mínus koľko dovezie. Prebytok znamená, že predáva viac než nakupuje, deficit naopak. Politici z toho robia otázku prehry a výhry — ekonómovia to vidia komplikovanejšie." },
        { t: "h", x: "Prečo americký deficit nie je porážka" },
        { t: "p", x: "USA majú chronický tovarový deficit rádovo bilión dolárov ročne. Znie to ako katastrofa, no má to druhú stranu: keď Amerika platí za dovezený tovar dolármi, tie doláre sa vracajú späť ako investície do amerických dlhopisov, akcií a firiem. Deficit v obchode je zrkadlovým obrazom prílevu kapitálu — a je udržateľný práve preto, že dolár je rezervná mena, ktorú svet chce držať." },
        { t: "p", x: "Na druhej strane stoja prebytkové ekonomiky — Nemecko a Čína, ktoré vyvážajú viac, než dovážajú. Ani to nie je automaticky výhra: prebytok znamená, že krajina viac vyrába, než sama spotrebuje, a jej domáci dopyt zaostáva." },
        { t: "h", x: "Komparatívna výhoda: prečo sa obchod oplatí obom" },
        { t: "p", x: "Kľúčová myšlienka ekonómie (David Ricardo, 1817): obchod sa oplatí aj vtedy, keď je jedna krajina lepšia úplne vo všetkom. Rozhoduje totiž relatívna výhoda — čo vieš robiť najlepšie **v pomere k tomu ostatnému, čo by si mohol robiť**.\n\nPríklad: špičkový chirurg vie možno rýchlejšie upratovať než upratovačka. Napriek tomu neupratuje — jeho hodina na operačnej sále má oveľa vyššiu hodnotu. Presne tak funguje deľba práce medzi krajinami." },
        { t: "h", x: "Clá: kto ich naozaj platí" },
        { t: "p", x: "Clo je daň na dovezený tovar. Politicky sa predáva ako „nech to zaplatí cudzí exportér“, no ekonomické štúdie z obdobia amerických ciel po roku 2018 opakovane ukázali, že drvivú väčšinu ceny zaplatili **domáci dovozcovia a spotrebitelia** — cez vyššie ceny v obchodoch." },
        { t: "ex", title: "💡 Reálny príklad: obchodné vojny a ich cena", x: "Od roku 2018 zaviedli USA rozsiahle clá na čínsky tovar, Čína odpovedala clami na americké poľnohospodárske produkty. Nasledovali ďalšie kolá v ďalších rokoch.\n\nVýsledok podľa výskumov: ceny dotknutého tovaru v USA vzrástli zhruba o výšku cla, americkí farmári prišli o odbyt (a dostali kompenzácie zo štátneho rozpočtu) a časť výroby sa nepresunula späť do USA, ale do Vietnamu a Mexika.\n\nTrend, ktorý z toho vzišiel, sa volá **friendshoring** — presun výroby nie domov, ale do spriatelených krajín. Globalizácia sa neruší, len prekresľuje mapu." },
        { t: "h", x: "Prečo je to pre Slovensko existenčná téma" },
        { t: "p", x: "Slovensko patrí medzi najotvorenejšie ekonomiky sveta — hodnota exportu zodpovedá rádovo úrovni okolo 90 % HDP a dominujú mu automobily. Znamená to, že o našej zamestnanosti a raste sa rozhoduje aj v Berlíne, Pekingu a Detroite. Clá, obchodné vojny či prechod na elektromobilitu nie sú pre nás abstraktné správy zo sveta, ale otázka pracovných miest." },
        { t: "note", x: "Globalizácia po roku 1990 dramaticky zlacnila tovar (elektronika, oblečenie) a vytiahla stovky miliónov ľudí z chudoby. Zároveň vytvorila závislosti, ktoré ukázal covid — nedostatok čipov zastavil aj slovenské automobilky a nedostatok liekov odhalil, ako málo sa ich vyrába v Európe." },
        { t: "deep", title: "Kto na globalizácii prehral", x: "Ekonómovia dlho tvrdili, že voľný obchod prospieva všetkým. Agregátne to platí — celkový koláč je väčší. Problém je v rozdelení: zisky sú rozptýlené (všetci majú lacnejšiu elektroniku), zatiaľ čo straty sú koncentrované (celé regióny prídu o továreň).\n\nVýskum takzvaného „China shocku“ ukázal, že americké okresy zasiahnuté čínskou konkurenciou sa nezotavili ani po dekáde — pracovné miesta sa nepresunuli inam, len zmizli. Podobné to bolo v častiach Európy.\n\nZ toho plynie politický dôsledok, ktorý formuje dnešný svet: ak sa víťazi s porazenými nepodelia (cez rekvalifikácie a podporu regiónov), politická podpora voľného obchodu sa rozpadne. Vzostup protekcionizmu po roku 2016 nebol náhoda, ale účet za ignorovanie tejto asymetrie." }
      ],
      quiz: [
        { q: "Kto v praxi zaplatí clo na dovezený tovar?",
          a: ["Prevažne domáci dovozcovia a spotrebitelia cez vyššie ceny", "Výhradne zahraničný exportér", "Rozdelí sa presne na polovicu medzi krajiny"],
          c: 0,
          why: "Štúdie ciel po roku 2018 ukázali, že ceny v USA vzrástli zhruba o výšku cla. Clo je fakticky daň pre vlastných občanov." },
        { q: "Prečo je americký obchodný deficit dlhodobo udržateľný?",
          a: ["USA majú zákaz dovozu nad určitú hranicu", "Doláre za dovoz sa vracajú späť ako investície do amerických aktív — dolár je rezervná mena", "Deficit sa každoročne odpisuje"],
          c: 1,
          why: "Obchodný deficit je zrkadlom prílevu kapitálu. Postavenie dolára ako rezervnej meny umožňuje, aby to fungovalo dekády." },
        { q: "Čo hovorí princíp komparatívnej výhody?",
          a: ["Obchodovať sa oplatí len krajinám s podobnou úrovňou rozvoja", "Obchod sa oplatí obom stranám aj vtedy, keď je jedna lepšia úplne vo všetkom", "Každá krajina má vyrábať všetko sama"],
          c: 1,
          why: "Rozhoduje relatívna, nie absolútna výhoda — každý sa má sústrediť na to, kde je jeho hodina najhodnotnejšia." }
      ],
      faq: [
        { q: "Prečo teda politici clá zavádzajú, keď doplácajú ich vlastní ľudia?",
          a: "Lebo náklady sú rozptýlené a takmer neviditeľné (každý zaplatí o pár eur viac), zatiaľ čo prínosy sú koncentrované a viditeľné (zachránená fabrika, konkrétne pracovné miesta). Politicky sa oplatí chrániť viditeľné, aj keď je to spolu drahšie." },
        { q: "Je pre Slovensko závislosť od automobilového priemyslu problém?",
          a: "Je to výhoda aj riziko naraz. Priniesla vysokú zamestnanosť a technologický transfer, no zároveň koncentruje ekonomiku do jedného odvetvia, ktoré prechádza zásadnou zmenou (elektromobilita, konkurencia z Číny). V ekonomike platí to isté ako v portfóliu — koncentrácia zvyšuje riziko." },
        { q: "Znamená prebytok obchodnej bilancie, že sa krajine darí?",
          a: "Nie automaticky. Prebytok môže znamenať silný export, ale aj slabý domáci dopyt — teda ľudí, ktorí málo míňajú. Nemecko je za svoj vysoký prebytok kritizované práve preto, že dlho podinvestovalo doma." },
        { q: "Čo znamená friendshoring?",
          a: "Presun výroby z geopoliticky rizikových krajín do spriatelených, nie nutne späť domov. Je to reakcia na covid a napätie s Čínou: cieľom nie je najnižšia cena, ale spoľahlivosť dodávok. Pre spotrebiteľa to zvyčajne znamená mierne vyššie ceny." }
      ],
      cards: [
        { f: "Kto platí clá?", b: "Prevažne domáci dovozcovia a spotrebitelia cez vyššie ceny — clo je fakticky daň pre vlastných občanov." },
        { f: "Komparatívna výhoda", b: "Obchod sa oplatí obom aj vtedy, keď je jedna strana lepšia vo všetkom — rozhoduje relatívna, nie absolútna výhoda." },
        { f: "Prečo je svetový obchod pre SR kľúčový?", b: "Patríme k najotvorenejším ekonomikám sveta, export je rádovo na úrovni ~90 % HDP a dominujú mu autá." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m10-t03",
      title: "Anatómia krízy: 2008 krok za krokom",
      minutes: 9,
      sum: "Kríza 2008 vznikla z lacných peňazí, rizikových hypoték a ich zabalenia do cenných papierov s falošne vysokým ratingom. Pád Lehman Brothers 15. 9. 2008 zmrazil finančný systém a spustil globálnu recesiu.",
      blocks: [
        { t: "p", x: "Toto je príbeh, v ktorom sa spoja všetky pojmy z celej appky. Prejdime si ho krok za krokom — a všimni si, ako sa v každej fáze zdalo všetkým zúčastneným, že robia rozumnú vec." },
        { t: "h", x: "2001 – 2004: lacné peniaze a honba za výnosom" },
        { t: "p", x: "Po prasknutí dot-com bubliny a útokoch 11. septembra zrazil Fed sadzby na 1 %. Bezpečné dlhopisy prestali niesť výnos a investori po celom svete začali hľadať niečo, čo aspoň nejaký prinesie. Odpoveďou sa stal americký hypotekárny trh — veď ceny domov predsa nikdy celoštátne neklesli." },
        { t: "h", x: "2004 – 2006: hypotéky pre každého" },
        { t: "p", x: "Dopyt po hypotekárnych produktoch bol taký veľký, že bolo treba vyrábať stále nové hypotéky. Vznikli [[subprime hypotéky|Subprime hypotéka]] — úvery pre ľudí so slabou bonitou. Prišli aj takzvané NINJA úvery (no income, no job, no assets) a hypotéky s nízkou úvodnou splátkou, ktorá po dvoch rokoch prudko vyskočila.\n\nSprostredkovateľ dostal províziu okamžite a riziko putovalo ďalej — nemal dôvod pýtať sa, či dlžník splatí." },
        { t: "h", x: "Ako sa riziko schovalo: sekuritizácia" },
        { t: "p", x: "Tisíce hypoték sa zabalili do jedného cenného papiera ([[MBS]]) a rozdelili na tranže podľa rizika. Z týchto balíkov sa vyrábali ďalšie balíky (CDO). Logika znela presvedčivo: jednotlivé hypotéky sú rizikové, ale všetky naraz predsa nezlyhajú.\n\nRatingové agentúry týmto konštrukciám udelili najvyššie známky **AAA** — teda rovnaké, aké má americký štát. Konflikt záujmov bol pritom očividný: agentúry platili tí, ktorých produkty hodnotili. [[Sekuritizácia|Sekuritizácia]] tak nepremenila riziko na bezpečie, len ho rozptýlila po celom svete tak, že nikto nevedel, kde presne sedí." },
        { t: "h", x: "2006 – 2007: prvé praskliny" },
        { t: "p", x: "Fed medzitým sadzby zdvihol nad 5 %. Úvodné nízke splátky sa začali resetovať na vyššie, dlžníci prestávali platiť a ceny domov po dekádach rastu **klesli**. Predpoklad, na ktorom stála celá konštrukcia, padol.\n\nV lete 2007 skolabovali dva hedžové fondy banky Bear Stearns. V septembri stáli Briti v radoch pred pobočkami Northern Rock — prvý [[run na banku|Run na banku]] v Británii po zhruba 150 rokoch." },
        { t: "h", x: "15. september 2008: Lehman Brothers" },
        { t: "ex", title: "💡 Deň, ktorý zmenil finančný svet", x: "V marci 2008 zachránil Fed banku Bear Stearns predajom konkurencii za zlomok jej pôvodnej hodnoty. Trh z toho vyvodil, že veľké banky štát nenechá padnúť.\n\n**15. septembra 2008** to však americká vláda pri banke Lehman Brothers neurobila — a Lehman ohlásil najväčší bankrot v dejinách USA (aktíva rádovo 600 miliárd dolárov).\n\nNasledoval okamžitý mráz: banky si prestali navzájom požičiavať, lebo nikto nevedel, kto ďalší má v súvahe toxické papiere. Medzibankový trh, ktorý je pre finančný systém tým, čím je krv pre telo, sa zastavil. Do dní nasledoval záchranný zásah pri poisťovni AIG (rádovo 180 miliárd $) a americký Kongres schválil program TARP v objeme **700 miliárd dolárov**. Fed spustil prvé kolo QE." },
        { t: "h", x: "Dopady a poučenia" },
        { t: "list", items: [
          "Nezamestnanosť v USA vyskočila k **10 %**, milióny ľudí prišli o domy.",
          "Recesia sa preliala do celého sveta vrátane Slovenska, ktorého export sa prepadol.",
          "O dva roky neskôr z nej vyrástla **európska dlhová kríza** (Grécko 2010 – 12), lebo záchrany bánk a prepad príjmov nafúkli štátne dlhy.",
          "Reformy: **Dodd-Frank** v USA a **Basel III** globálne — banky dnes držia podstatne viac kapitálu a podstupujú záťažové testy."
        ]},
        { t: "warn", x: "Najdôležitejšie poučenie: kríza nebola nepredvídateľná „čierna labuť“. Varovania existovali roky dopredu, jednotlivci na ne upozorňovali — ale nikto nechcel vystúpiť z rozbehnutého vlaku, kým sa zarábalo. Ako povedal šéf Citigroup ešte v roku 2007: kým hrá hudba, treba tancovať." },
        { t: "deep", title: "Čo sme opravili a čo nie", x: "**Opravené:** banky držia niekoľkonásobne viac kapitálu než v roku 2007, prechádzajú záťažovými testami, sekuritizácia je regulovaná a ratingové agentúry čelia dohľadu. Systémovo dôležité banky majú prísnejšie pravidlá a plány riešenia krízy.\n\n**Neopravené:** problém „too big to fail“ zostal — banky sú dnes ešte väčšie a trh stále počíta s tým, že štát v krajnej núdzi zasiahne. To je morálny hazard v čistej podobe: kto vie, že zisk je jeho a stratu zaplatí štát, podstupuje väčšie riziko.\n\nA riziko sa presunulo: veľká časť úverovania sa presunula mimo bánk do menej regulovaného „tieňového bankovníctva“ — fondov a nebankových veriteľov. Ďalšia kríza sa preto pravdepodobne nebude opakovať v tej istej podobe. Krízy sa nekopírujú, len rýmujú: vždy je v nich nadmerná páka, kolektívna slepota a presvedčenie, že tentokrát je to iné." }
      ],
      quiz: [
        { q: "Čo bola subprime hypotéka?",
          a: ["Hypotéka pre dlžníka so slabou bonitou", "Hypotéka so zárukou štátu", "Hypotéka s úrokom pod nulou"],
          c: 0,
          why: "Ich masové poskytovanie (aj bez dokladovania príjmu) a následné zlyhania spustili krízu 2008." },
        { q: "Prečo dostali balíky rizikových hypoték rating AAA?",
          a: ["Boli kryté zlatom", "Predpokladalo sa, že všetky hypotéky naraz nezlyhajú — a agentúry platili tí, ktorých produkty hodnotili", "Zaručil sa za ne americký štát"],
          c: 1,
          why: "Diverzifikačný predpoklad zlyhal, keď ceny domov klesli celoštátne. Konflikt záujmov ratingových agentúr celý problém znásobil." },
        { q: "Čo sa stalo bezprostredne po páde Lehman Brothers 15. 9. 2008?",
          a: ["Trhy sa upokojili, lebo problém bol vyriešený", "Banky si prestali navzájom požičiavať a medzibankový trh zamrzol", "Fed okamžite znížil sadzby na nulu a nič ďalšie nebolo treba"],
          c: 1,
          why: "Nikto nevedel, kto ďalší má v súvahe toxické papiere, takže dôvera zmizla. Nasledovali záchrana AIG, program TARP za 700 miliárd $ a prvé QE." }
      ],
      faq: [
        { q: "Prečo nechali Lehman padnúť, keď Bear Stearns zachránili?",
          a: "Kombinácia dôvodov: politický odpor voči ďalšej záchrane bánk z peňazí daňovníkov, presvedčenie, že trh je na pád pripravený, a fakt, že sa nenašiel kupec ochotný prevziať záväzky. Spätne sa to hodnotí ako podcenenie systémových dôsledkov." },
        { q: "Mohla sa kríza predvídať?",
          a: "Sčasti áno a niekoľko ľudí ju predvídalo (o čom vznikli knihy aj filmy). Problém nebol v nedostatku informácií, ale v stimuloch: kým rast pokračoval, každý zúčastnený zarábal a nikto nechcel byť ten, kto prestane. To je poučenie, ktoré platí pre každú bublinu." },
        { q: "Môže sa to zopakovať?",
          a: "V tej istej podobe skôr nie — banky sú lepšie kapitalizované a hypotekárne štandardy prísnejšie (na Slovensku ich stráži NBS cez limity LTV, DTI a DSTI). Riziko sa však presunulo do menej regulovaných oblastí, takže ďalšia kríza pravdepodobne príde odinakiaľ." },
        { q: "Ako sa kríza dotkla Slovenska?",
          a: "Nepriamo, ale silno. Slovenské banky toxické papiere prakticky nedržali, no ako exportná ekonomika sme dostali zásah cez prepad dopytu po autách a strojoch. HDP v roku 2009 klesol a nezamestnanosť vzrástla — bez toho, aby sme spravili čokoľvek zlé." }
      ],
      cards: [
        { f: "Reťaz krízy 2008", b: "Lacné peniaze → honba za výnosom → subprime hypotéky → sekuritizácia (MBS/CDO) s ratingom AAA → pokles cien domov → zlyhania → Lehman → zamrznutie systému." },
        { f: "15. september 2008", b: "Pád Lehman Brothers — najväčší bankrot v dejinách USA. Banky si prestali veriť a medzibankový trh zamrzol." },
        { f: "Čo sa po kríze zmenilo", b: "Basel III a Dodd-Frank: viac kapitálu a záťažové testy. „Too big to fail“ však zostalo a riziko sa presunulo do tieňového bankovníctva." }
      ]
    },

    // ------------------------------------------------------------------
    {
      id: "m10-t04",
      title: "Ako čítať ekonomické správy ako profík",
      minutes: 8,
      sum: "Záverečná téma je dekodér: rozlíšiť dezinfláciu od zlacnenia, medziročné čísla od anualizovaných, pochopiť, prečo dobrá správa môže zraziť trhy, a mať checklist na každý ekonomický titulok.",
      blocks: [
        { t: "p", x: "Toto je posledná téma appky a je zámerne praktická. Všetko, čo si sa naučil, tu poskladáme do nástroja, ktorý použiješ zajtra ráno pri čítaní správ." },
        { t: "h", x: "1. „Inflácia klesla na 3 %“ ≠ zlacnenie" },
        { t: "p", x: "Najčastejší omyl vôbec. Klesla **miera rastu cien**, nie ceny. Ceny naďalej rastú, len pomalšie — to je [[dezinflácia|Dezinflácia]]. Aby ceny reálne klesli, musela by prísť deflácia, ktorú si nikto neželá. Cenová hladina po inflačnej vlne jednoducho zostáva vyššia." },
        { t: "h", x: "2. Pozor na to, čím sa číslo delí" },
        { t: "list", items: [
          "**Medziročne (y/y)** — oproti rovnakému mesiacu vlani. Štandard pre infláciu, tlmí sezónnosť.",
          "**Medzikvartálne (q/q)** — oproti predošlému štvrťroku. Aktuálnejšie, ale rozkolísanejšie.",
          "**Anualizované** — americká špecialita: kvartálny rast sa prepočíta, ako keby trval celý rok. Preto znie americký HDP „+3,2 %“ oproti európskemu „+0,3 %“ dramaticky lepšie, hoci môže ísť o podobné tempo. Vždy si over, ktoré číslo čítaš."
        ]},
        { t: "h", x: "3. Prečo dobrá správa niekedy zrazí akcie" },
        { t: "p", x: "Titulok: „Trh práce prekonal očakávania, pribudlo rekordne veľa pracovných miest.“ A akcie padnú. Prečo?\n\nReťaz uvažovania trhu: silný trh práce → ekonomika je horúca → inflačný tlak pretrváva → centrálna banka udrží sadzby vysoko dlhšie → budúce zisky firiem majú dnes nižšiu hodnotu → ceny akcií klesnú.\n\nToto je moment, keď človek, ktorý prešiel touto appkou, rozumie správam lepšie než ten, kto ich sleduje roky." },
        { t: "h", x: "4. Rozhoduje prekvapenie, nie číslo" },
        { t: "p", x: "Trh nehýbe údaj sám o sebe, ale jeho rozdiel oproti konsenzu. Inflácia 3,2 % je skvelá správa, ak sa čakalo 3,5 %, a zlá, ak sa čakalo 3,0 %. Preto sa v analýzach vždy uvádza „oproti očakávaniam“ — bez tejto informácie číslo nič nehovorí." },
        { t: "ex", title: "💡 Preklad troch typických titulkov", x: "**„ECB znížila sadzby o 25 bázických bodov“** → sadzby dole o 0,25 %. Nové hypotéky časom zlacnejú, úroky na vkladoch klesnú skôr než tie na úveroch. (Bázický bod = stotina percenta.)\n\n**„Inverzia výnosovej krivky sa prehlbuje“** → trh čaká spomalenie a budúce znižovanie sadzieb. Historicky recesný signál, ale s časovaním až dva roky a nie neomylný — inverzia 2022 – 24 recesiu neprivolala.\n\n**„Jadrová inflácia zostáva lepkavá“** → inflácia bez energií a potravín neklesá tak, ako centrálna banka chce. Preklad do praxe: znižovanie sadzieb sa odďaľuje." },
        { t: "h", x: "5. Checklist na každú ekonomickú správu" },
        { t: "list", items: [
          "**Kto to meria?** Štatistický úrad, centrálna banka, súkromná anketa (PMI)? Metodika rozhoduje.",
          "**Za aké obdobie?** Mesiac, kvartál, rok — a je to konečný údaj alebo revidovateľný odhad?",
          "**Oproti čomu?** Medziročne, medzikvartálne, anualizovane?",
          "**Čo čakal trh?** Bez konsenzu nevieš, či ide o dobrú alebo zlú správu.",
          "**Je to jeden údaj, alebo trend?** Jeden mesiac je šum. Tri mesiace v rovnakom smere sú signál."
        ]},
        { t: "note", x: "Kde brať dáta bez filtra novinárov: **Eurostat** a **ŠÚ SR** (európske a slovenské štatistiky), **ECB** a **NBS** (menové dáta), **FRED** (americká databáza s tisíckami grafov zadarmo). Nemusíš ich sledovať denne — stačí vedieť, kde overiť číslo z titulku." },
        { t: "warn", x: "A zdravá skepsa na záver: ekonómovia recesie systematicky nepredpovedajú. Prieskumy prognóz opakovane ukázali, že drvivá väčšina recesií nebola predpovedaná ani rok vopred. Keď teda niekto sebavedomo tvrdí, čo spravia trhy budúci rok, vieš, ako to zaradiť." },
        { t: "deep", title: "Tvoj dekodér: čo si vlastne odnášaš", x: "Prešiel si celú appku. Poskladajme, čo ti to dalo dohromady.\n\nKeď zajtra začuješ, že **centrálna banka zdvihla sadzby**, vieš: zdražia hypotéky (transmisia, modul 3), pribrzdí sa tvorba peňazí úvermi (modul 1), ochladí sa dopytová inflácia (modul 2), spomalí sa ekonomika (modul 4), banky si zlepšia maržu (modul 5), zdražie obsluha štátneho dlhu (modul 6), klesnú ceny dlhopisov (modul 7), utrpia rastové akcie (modul 8) a posilní mena (modul 10).\n\nJedna veta v správach — deväť súvislostí, ktoré vieš vysvetliť. **To je presne ten rozdiel medzi počúvaním správ a ich chápaním.**\n\nA posledná vec, ktorú stojí za to povedať nahlas: cieľom tejto appky nebolo, aby si vedel predpovedať trhy. To nevie nikto. Cieľom bolo, aby si sa v tomto svete prestal cítiť ako návštevník — aby si vedel položiť správnu otázku, rozpoznať nezmysel a rozhodovať sa o vlastných peniazoch so zdravým rozumom. Zvyšok je už len prax." }
      ],
      quiz: [
        { q: "Titulok hlási: „Inflácia klesla na 2,5 %.“ Čo to znamená pre ceny v obchodoch?",
          a: ["Ceny klesli o 2,5 %", "Ceny naďalej rastú, len pomalším tempom", "Ceny sa vrátili na úroveň spred dvoch rokov"],
          c: 1,
          why: "Klesla miera inflácie, nie cenová hladina. Aby ceny naozaj klesli, musela by prísť deflácia — a tú si nikto neželá." },
        { q: "Prečo môže silná správa z trhu práce zraziť akciové trhy?",
          a: ["Investori nemajú radi zamestnanosť", "Silná ekonomika znamená vyššie sadzby dlhšie, čo znižuje dnešnú hodnotu budúcich ziskov", "Je to náhoda bez logiky"],
          c: 1,
          why: "Trh prekladá dáta do očakávaní o sadzbách. Horúca ekonomika = centrálna banka brzdí dlhšie = tlak na valuácie." },
        { q: "Čo je najdôležitejšia otázka pri hodnotení každého ekonomického údaja?",
          a: ["Je číslo vyššie alebo nižšie než minulý mesiac?", "Kto ho zverejnil ako prvý?", "Aký bol konsenzus trhu — teda čo sa čakalo?"],
          c: 2,
          why: "Bez očakávaní číslo nič nehovorí. Inflácia 3,2 % je dobrá správa pri konsenze 3,5 % a zlá pri konsenze 3,0 %." }
      ],
      faq: [
        { q: "Musím sledovať ekonomické správy každý deň?",
          a: "Rozhodne nie a pre investora je to skôr škodlivé — denné správy zvádzajú k zbytočným zmenám. Užitočnejšie je pozerať sa raz za čas na veľké trendy (inflácia, sadzby, trh práce) a rozumieť im, než mať prehľad o každom údaji." },
        { q: "Ako spoznám kvalitný ekonomický článok?",
          a: "Uvádza zdroj dát, porovnáva s očakávaniami, rozlišuje medziročné a medzikvartálne čísla a nepredstiera istotu o budúcnosti. Naopak varovný signál: dramatické prídavné mená, žiadne čísla a sebavedomé predpovede bez uvedenia rizík." },
        { q: "Prečo sa ekonomické dáta neskôr revidujú?",
          a: "Lebo prvé odhady vychádzajú z neúplných podkladov a dopĺňajú sa, ako prichádzajú ďalšie údaje. Revízie HDP či zamestnanosti bývajú niekedy väčšie než pôvodná správa — ďalší dôvod nerobiť z jedného čísla závery." },
        { q: "Čo si mám z celej appky odniesť, ak nič iné?",
          a: "Štyri veci: peniaze vznikajú úvermi a inflácia im ukrajuje hodnotu; sadzby centrálnej banky sa cez transmisiu dotknú tvojej hypotéky aj sporenia; trh oceňuje očakávania, nie minulosť; a najväčší vplyv na tvoje financie majú tri nudné veci — koľko odkladáš, ako dlho a aké platíš poplatky." }
      ],
      cards: [
        { f: "„Inflácia klesla na 3 %“", b: "Ceny stále rastú, len pomalšie (dezinflácia). Zlacnenie by bola deflácia." },
        { f: "Prečo dobrá správa z trhu práce zrazí akcie?", b: "Silná ekonomika → sadzby vyššie dlhšie → nižšia dnešná hodnota budúcich ziskov." },
        { f: "Checklist na ekonomickú správu", b: "Kto meria? Za aké obdobie? Oproti čomu? Čo čakal trh? Je to jeden údaj alebo trend?" }
      ]
    }

  ]
});
