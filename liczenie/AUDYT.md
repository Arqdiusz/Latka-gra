# AUDYT — „Wesołe liczenie” (2026-12-14, stan v1.101 → v1.102)

Zakres: bloki A (inwentaryzacja) i B (kod). Test w przeglądarce: start i sklep bez błędów 404 i JS, 7200 zadań z generatora w zakresie. Nie sprawdzano pełnej rundy, panelu rodzica ani wąskich ekranów.

## Wdrożenie (2026-12-14)
- v1.102 scalona na `main` przez PR #2 (rebase, commit `2f5a1e0`), bez konfliktów. Arek potwierdził na GitHub Pages, że v1.102 jest widoczna; test tła sklepu w toku.
- Poprzedni wątek audytu zatrzymał się na etapie 1 (postMessage z konkretnym originem). Tej zmiany nie ma w repo (nie było commita), trzeba ją zrobić od nowa.
- Decyzja Arka: motylki zostają, bez zmian.

## Naprawione w v1.102
1. Tła strony zestawu w sklepie (`liczenie.css`): 10 reguł wskazywało na nieistniejące `karty/<biom>1.png` (zostały tylko SVG), więc zestawy Las, Plaża, Boisko, Zima, Wieś, Kosmos, Słodycze miały płaski kolor. Teraz `…1.svg?v=2`.
2. `js/games-menu.js`: iframe `&v=53` → `&v=102`.
3. Wersje w `START.md` (v1.56 → v1.102) i nagłówek „Status” w `CLAUDE.md` (v1.54).

## Plan etapów (każdy osobny commit i test)
1. `postMessage` z konkretnym originem w `liczenie.js` (3 miejsca) — **ZROBIONE w v1.103** (`PARENT_ORIGIN`).
2. Martwy kod JS: `emptyStar`, `flyTo` — **ZROBIONE w v1.104**.
3. Nieużywane klasy CSS (po ręcznej weryfikacji) — **ZROBIONE w v1.105** (13 klas usuniętych z `liczenie.css`).
4. Do `archive/`: `z_ogrod.png`, duplikaty `safari2.png`/`safari3.png` — **ZROBIONE** (`liczenie/archive/sklep/z_ogrod.png`, `archive/liczenie-karty/safari2.png`, `safari3.png`). Nagrania `lektor/pani/` zostają.
5. Skrócenie `CLAUDE.md` (historia do `archive/`) — **ZROBIONE** (`liczenie/CLAUDE.md`: ~44 KB → 16 KB; historia w `liczenie/archive/CLAUDE-historia-do-v1.54.md`).
6. Podbicie `?v=` przy `games-menu.js` w głównym `index.html` (305 → 306), `js/games-menu.js` (`v=102` → `v=105`) i wpis `§106` w `docs/REGULY.md` — **ZROBIONE** (za zgodą Arka).
7. Test końcowy i aktualizacja dokumentów — **ZROBIONE** (statyczny: 18/18 zasobów istnieje; przeglądarkowy dymny: start, sklep, Safari, wejście do gry i `?embed=1` bez błędów JS i 404; pełna runda/panel rodzica/telefon do testu ręcznego).

## Otwarte (do decyzji)
- **Łatka:** żeby poprawka iframe dotarła do graczy, trzeba podbić `?v=` przy `js/games-menu.js` w głównym `index.html` (teraz 305) i wersję Łatki wg jej zasad (`docs/REGULY.md`). Poza zakresem `liczenie/`.
- `postMessage(…, "*")` w `liczenie.js` (3 miejsca): wpisać konkretny origin. Ryzyko niskie (Łatka sprawdza `e.source`).
- `lektor/pani/` (104 mp3, 1,5 MB) wyłączone (`CLIPS_ENABLED = false`), 69 wierszy `teksty.txt` bez nagrania. Przenieść do `archive/` albo zostawić.
- `assets/sklep/z_ogrod.png` bez zestawu w kodzie.
- `assets/karty/safari2.png`, `safari3.png`: duplikaty obok SVG. Karty nr 2 i 3 w SVG ładują się dynamicznie, nie ruszać bez sprawdzenia.
- Martwy kod: `emptyStar`, `flyTo` (`liczenie.js`).
- CSS: klasy bez użycia w JS/HTML do ręcznej weryfikacji: `bbar endBtn homeCol miniBar pinkBox pinkShelf prog sbar shopTab shopTabs shopTtl trophies winStickers` (`w-laka`, `w-cuk`, `w-lody`, `w-piknik` są składane dynamicznie).
- `propozycje/` 15 MB (narzędzia, zdjęcia ikon autora), nie ładowane przez grę.
- Skrócić historyczne części `CLAUDE.md` (44 KB) i `SKLEP.md`.
- Do sprawdzenia: pełna runda, panel rodzica, tryb `?embed=1`, wąskie i wysokie ekrany.

## W porządku
- Wersje w `index.html` zgodne ze `STATUS.md`.
- Brak `alert/prompt/confirm`, `<input>`, service workera, manifestu, `console.log`.
- Zapis `localStorage` odporny na uszkodzony JSON i brakujące pola.
- Wszystkie id lektora użyte w kodzie są w `lektor/teksty.txt`.
- Generator zadań: poprawny na wszystkich 8 poziomach i trybach działań.
