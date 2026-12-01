# Nástroje na kontrolu appky

Pomocné skripty pre vývoj, appka ich nepoužíva a nie sú v offline cache.
Spúšťajú sa z koreňa repa (Node 18+, prehliadačové testy potrebujú Playwright a Chromium).

| Skript | Čo robí |
|---|---|
| `node tools/validate.js` | Štruktúra obsahu: kvíz = 3, FAQ, kartičky, príklad a „Do hĺbky“ v každej téme, odkazy `[[…]]` do slovníka, odkazy záverečného testu, `index.html` + `sw.js` |
| `node tools/smoke.js` | Každá obrazovka v tmavom aj svetlom režime sa vykreslí bez JS chyby |
| `node tools/contrast.js` | Kontrast textu podľa WCAG AA v oboch režimoch |
| `node tools/flows-test.js` | Ovládanie: test a návrat na rozbor chýb, ochrana rozbehnutého testu, kalkulačky s desatinnou čiarkou, kartičky, hlásenia, klávesnica |
| `node tools/update-test.js` | Nainštalovaná appka funguje offline a po nasadení sa aktualizuje na jedno spustenie |
| `node tools/shots.js [priečinok]` | Screenshoty hlavných obrazoviek |
| `node tools/outline.js` | Osnova kurzu (témy, zhrnutia, kvízy) ako Markdown |
| `node tools/apply_corrections.js <json> [--apply]` | Presné opravy textu „citácia → náhrada“ (bez `--apply` len skúška) |
| `node tools/insert_topics.js <json> [--apply]` | Vloženie nových tém, pojmov a otázok záverečného testu |

Formát a štýl obsahu: [`SPEC.md`](SPEC.md).
