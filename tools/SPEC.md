# SPEC — obsah appky „WallStreet" (štýl a formát)

Appka WallStreet je offline vzdelávacia PWA v slovenčine. Učí inteligentného začiatočníka rozumieť peniazom,
ekonomike a investovaniu na úrovni profesionála (cieľ: úroveň 10-ročného investora, bankára a finančného poradcu).
Regionálne zameranie: Slovensko / EÚ / USA. Vzorom kvality, tónu a štruktúry je `data/m01.js` — pred písaním si ho prečítaj.

## Formát témy (JavaScript objekt v `topics: [...]` modulu)

```js
{
  id: "mXX-tYY",
  title: "…",
  minutes: 7,              // ≈ počet slov blokov / 180, min. 4
  sum: "…",                // 2–3 vety zhrnutia (používa sa aj v AI prompte)
  blocks: [ … ],
  quiz: [ … ],             // PRESNE 3
  faq: [ … ],              // 3–4
  cards: [ … ]             // 2–3
}
```

Bloky:
- `{ t: "p", x: "odsek" }` · `{ t: "h", x: "podnadpis" }` · `{ t: "list", items: ["…", "…"] }`
- `{ t: "ex", title: "💡 Reálny príklad: …", x: "…" }` — POVINNÝ aspoň 1, ideálne 2; skutočné udalosti, roky, čísla
- `{ t: "region", sk: "…", eu: "…", us: "…" }` — porovnanie 🇸🇰/🇪🇺/🇺🇸, kde sa regióny naozaj líšia
- `{ t: "note", x: "…" }` dobré vedieť · `{ t: "warn", x: "…" }` pozor / častý omyl
- `{ t: "deep", title: "…", x: "…" }` — PRESNE 1 na tému, rozklikávacie „Do hĺbky", bez emoji v title

Inline: `**tučné**`. Odseky vnútri ex/note/warn/deep oddeľ `\n\n`. Žiadne iné HTML ani markdown.

Kvíz: `{ q, a: [3 možnosti], c: index správnej 0–2, why: "1–2 vety" }` — testuje POCHOPENIE (prečo / čo sa stane keď), nie memorovanie; uveriteľné nesprávne možnosti; rôzne `c` v rámci témy.
FAQ: `{ q, a }` — otázky, ktoré by položil začiatočník; idú o krok ďalej, neopakujú text.
Kartičky: `{ f: "otázka/pojem", b: "stručná odpoveď" }`.

## Slovník — odkazy `[[…]]`

`[[Inflácia]]` alebo vyskloňovane `[[inflácii|Inflácia]]`. Cieľ za `|` sa musí PRESNE zhodovať s pojmom v `data/glossary.js`
(prečítaj ho). Odkazuj len prvý výskyt pojmu v téme, max ~8 odkazov na tému, nie v nadpisoch a kvízoch.
Nový pojem, ktorý v slovníku chýba, môžeš použiť len ak ho zároveň vrátiš v `newTerms` (pojem + definícia v štýle slovníka).

## Štýl

- Tykanie, priateľský a sebavedomý tón — múdry kamarát pri káve. Jednoduchá slovenčina, každý odborný pojem najprv ľudsky vysvetliť.
- Každý odsek nesie informáciu. Konkrétnosť: reálne roky, čísla, mená, sumy (€ pre SK/EÚ, $ pre USA).
- Slovenské úvodzovky „takto", NIKDY rovné " vo vnútri reťazcov (rozbili by JS). Pomlčky s medzerami — takto.
- Rozsah témy 450–700 slov naprieč blokmi.

## Fakty a dátumy (najdôležitejšie)

- Dnes je **1. 12. 2026**. Každé časovo citlivé číslo (sadzba, cena, dlh, inflácia, počet) musí mať **výslovné obdobie** („k novembru 2026", „v roku 2025").
- Len overené fakty. Prednosť má **oficiálny vydavateľ** (ECB, NBS, ŠÚ SR, Finančná správa, Sociálna poisťovňa, Fed, BLS, IMF…).
  Priamy prístup na tieto weby je v prostredí blokovaný → overuj cez `WebSearch` s `allowed_domains` = oficiálna doména; nástroj načítaš cez `ToolSearch` (`select:WebSearch`).
- Číslo, ktoré nevieš overiť, nepíš — alebo zaokrúhli a označ „približne".
- Appka vzdeláva, neradí: pri investíciách, daniach a kryptomenách pridaj `warn`, že nejde o poradenstvo a pravidlá si treba overiť.

## Technická kontrola

`node --check <súbor>` musí prejsť. Kvíz presne 3, FAQ 3–4, kartičky 2–3, ex ≥ 1, deep = 1.
