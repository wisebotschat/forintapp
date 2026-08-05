# WallStreet — škola peňazí 🏛️

Offline vzdelávacia appka (PWA) v slovenčine: peniaze, inflácia, centrálne banky, ekonomické
cykly, banky a úvery, štát a dane, investovanie, trhy, osobné financie a veľký obraz ekonomiky.

- **10 modulov · 51 tém** — každá s reálnymi príkladmi, porovnaním 🇸🇰/🇪🇺/🇺🇸, kvízom a FAQ
- **Záverečný test** (60 otázok A/B/C) s rozborom chýb a diplomom
- **Slovník** 119 pojmov, **kalkulačky** (zložený úrok, hypotéka, inflácia), **kartičky na
  opakovanie**, poznámky, odznaky a séria dní
- **AI tlačidlo** pri každej téme — otvorí Claude s kontextom témy (beží na tvojom Claude
  predplatnom, žiadne API kľúče)
- Všetko okrem AI funguje **úplne offline**; progres sa ukladá len v tvojom zariadení

## Ako appku sprevádzkovať (GitHub Pages)

1. Na GitHube otvor **Settings → Pages**.
2. V časti **Build and deployment** vyber Source: **Deploy from a branch**.
3. Vyber vetvu s appkou a priečinok **/ (root)** a ulož.
4. O minútu-dve bude appka bežať na `https://<tvoj-ucet>.github.io/<nazov-repa>/`.

## Inštalácia do mobilu

1. Otvor adresu appky v mobile (Chrome na Androide, Safari na iPhone).
2. **Android:** menu ⋮ → „Pridať na plochu“ / „Inštalovať aplikáciu“.
   **iPhone:** Zdieľať ⬆️ → „Pridať na plochu“.
3. Appka pribudne na plochu, otvára sa na celú obrazovku a po prvom otvorení funguje offline.

## Štruktúra

```
index.html          – kostra aplikácie
css/style.css       – dizajn (svetlý/tmavý režim)
js/                 – logika (router, obsah, testy, nástroje)
data/m01–m10.js     – obsah modulov
data/glossary.js    – slovník pojmov
data/finaltest.js   – záverečný test
sw.js, manifest.json, icons/ – offline režim a inštalovateľnosť (PWA)
```

Obsah má vzdelávací charakter — nie je to investičné ani daňové poradenstvo.
