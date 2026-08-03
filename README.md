# Forint → Euro kamera 📷💶

Mobilná appka (PWA): namieriš kameru na cenovku v obchode a ceny v maďarských
forintoch sa **priamo v obraze prelepia cenou v eurách** – podobne ako keď
Google Prekladač prekladá text cez fotoaparát.

## Ako to funguje

- Po otvorení sa spustí zadná kamera telefónu.
- Rozpoznávanie textu (OCR) beží **priamo v telefóne** – žiadne fotky sa nikam neposielajú.
- Nájdené forintové ceny (napr. `1 299 Ft`) sa prekryjú zeleným štítkom s cenou v eurách.
- Výmenný kurz sa automaticky sťahuje z internetu (a uloží sa aj pre offline použitie);
  ceruzkou vpravo hore ho vieš kedykoľvek nastaviť ručne.
- Tlačidlá dole: 🔦 baterka, ⏸/▶ pauza skenovania, 📷 okamžité rozpoznanie.

## Ako appku spustiť na mobile

Kamera vo webovej appke funguje len cez **HTTPS**, preto appku treba niekam nasadiť.
Najjednoduchšie je GitHub Pages – je to zadarmo a repo už obsahuje pripravený workflow:

1. Na GitHube otvor **Settings → Pages**.
2. V časti **Build and deployment** vyber **Source: GitHub Actions**.
3. Mergni túto vetvu do `main` (alebo pushnutím do `main` sa workflow spustí sám).
4. Appka bude o chvíľu dostupná na `https://<tvoj-ucet>.github.io/forintapp/`.
5. Otvor túto adresu na mobile, povoľ kameru a cez menu prehliadača zvoľ
   **„Pridať na plochu“** – odvtedy sa appka správa ako normálna aplikácia.

### Lokálne testovanie na počítači

```bash
python3 -m http.server 8000
# otvor http://localhost:8000 (na localhost kamera funguje aj bez HTTPS)
```

## Technické detaily

- Čistý HTML/CSS/JS, bez build kroku.
- OCR: [Tesseract.js](https://tesseract.projectnaptha.com/) (načíta sa z CDN a uloží do cache).
- Kurz EUR/HUF: [open.er-api.com](https://www.exchangerate-api.com/) so záložným kurzom 1 € = 363 Ft.
- Service worker – appka po prvom otvorení funguje aj offline.

## Tipy na presnosť

- Drž telefón pokojne a rovnobežne s cenovkou, ideálne pri dobrom svetle (🔦 pomôže).
- Ak sa cena nechytá, stlač 📷 – urobí jedno sústredené rozpoznanie aktuálneho záberu.
- Rozpoznávajú sa čísla od 20 Ft; malé čísla (čísla regálov a pod.) sa ignorujú.
