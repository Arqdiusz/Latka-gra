# MAPA-KODU — gdzie co jest w „Wesołym liczeniu”

Stan: v1.115 (2026-12-17). Numery linii się przesuwają, więc **szukaj grepem po nazwie symbolu** (`grep -n "symbol" liczenie/liczenie.js`). Aktualny spis funkcji z liniami: `python3 liczenie/narzedzia/spis-kodu.py` (sekcja 4).

## 1. Pliki
| Plik | Rozmiar | Opis |
|---|---|---|
| `index.html` | 6 KB | Strona: wersja w `<title>` i `?v=N` przy CSS/JS, szkielet ekranów. |
| `liczenie.js` | 170 KB, ~3200 wierszy | **Cała gra**, jedno IIFE `(() => {…})()`; brak modułów. |
| `liczenie.css` | 52 KB, ~1320 wierszy | Style, podzielone nagłówkami `/* ── NAZWA ── */`. |
| `lektor/teksty.txt` | 3 KB | Wszystkie teksty lektora (`nazwa \| tekst`), do ewentualnego nagrania. |
| `assets/sklep/` | | Arkusze ikon `z_<zestaw>.png` (siatka, sprite przez `shopSpr`/`itemImg`). |
| `assets/karty/` | | Tła plansz SVG `<biom>1..3.svg`. |
| `assets/start/` | | Tła ekranu startu (SVG). |
| `ceny/` | | Tabele cen (`tabela-cen-v1.115.md`) i projekt schematu. |
| `propozycje/` | | Arkusze/generatory rysunków, `narzedzia/*.py` (skrypty czyszczące arkusze). |
| `narzedzia/spis-kodu.py` | | Generuje spis funkcji (sekcja 4). |
| `START.md` / `CLAUDE.md` / `STATUS.md` / `SKLEP.md` / `ARKUSZE-IKON.md` | | Dokumentacja: start, zasady, historia wersji, plan sklepu, ikony. |
| `AGENTS.md`, `PERPLEXITY.md`, `CHATGPT.md` | | Zadania dla pomocników AI. |

## 2. Układ `liczenie.js` (orientacyjne zakresy linii)
| Linie | Co | Szukaj |
|---|---|---|
| 1–60 | Stałe, `EMBED`, ikony SVG gwiazdek | `EMBED`, `ICON_SVG`, `STAR_PAL`, `starSvg` |
| 92–185 | Sprite’y sklepu, losowanie kupionych rzeczy na planszach, karty tła, światy | `shopSpr`, `mixOwn`, `cardFor`, `CARD_SVG`, `WORLDS` |
| 186–540 | **Dźwięk i lektor**: tony, głosy, `say`, warianty tekstów, nagrania (wyłączone) | `tone`, `speakNow`, `vary`, `say`, `V_*`, `CLIPS_ENABLED`, `clip*` |
| 544–660 | **Zapis i ustawienia**: `KEY`, `CFG0`, `fresh()`, `D`, `cfg` | `wesole-liczenie-v1`, `CFG0`, `fresh`, `store` |
| 658–780 | **Dobór zadań**, poziomy, `record` | `skills`, `makeNums`, `pickTask`, `record` |
| 782–810 | **Gwiazdki za zadanie i rundę** | `starsFor`, `roundStars`, `BLUE_N`, `ROUND_GOLD` |
| 800–935 | Skalowanie ekranu, ramka, konfetti, klawiatura liczbowa | `fit`, `applyFrame`, `FRAMES`, `buildPad` |
| 937–1130 | Runda, liczniki, zamiana gwiazdek w locie | `startRound`, `giveStars`, `convert`, `addGold`, `beginTask` |
| 1131–1620 | **Plansza zadania**: działanie, tace, owoce, chmurki, podpowiedzi, liczenie palcem | `buildEq`, `buildScene`, `fillTray`, `hint`, `goStep`, `tapItem`, `countTogether` |
| 1619–1830 | Sprawdzanie odpowiedzi, koniec zadania, koniec rundy, ekran startu/domu | `check`, `correct`, `taskDone`, `roundWin`, `goHome` |
| 1840–1900 | Okienko „Nowość” | `showNews` |
| 1900–2124 | **Panel rodzica** | `renderParent`, `seg`, `pPress` |
| 2125–2345 | **Dane sklepu**: `SHOP`, `SETS`, `PRICE`, `FROZEN`, `priceOf`, `START_SETS`, `KBS` (klawiatury) | patrz sekcja 3 |
| 2346–2760 | **UI sklepu**: portfel, strona startowa, kafelki biomów, strona zestawu, półka | `drawWallet`, `drawHome`, `drawBios`, `drawPage`, `fillShelf`, `openShop` |
| 2767–3075 | **Zakup**: okienko, raty, wymiana, zagadka, `doBuy` | `openBuy`, `showXchg`, `exchange`, `deposit`, `doBuy` |
| 3075–3200 | Ekran startowy, pełny ekran, wyjście | `startScreen`, `goFull`, `quitAsk`, `goBack` |

## 3. Gdzie zmienić X
| Co | Plik i symbol |
|---|---|
| **Cena rzeczy** | `liczenie.js`: tabele `PRICE` (długość zestawu 8/10/12 → lista cen po kolei), wyjątki `FROZEN` (cena per id), korekty w `priceOf(setId, len, i)` i zbiór `TYPE_B`. Waluty: `nb` niebieskie, `g` złote, `pk` różowe. Zasada: rzeczy już w grze nie drożeją. Po zmianie odśwież `ceny/tabela-cen-vX.md`. |
| **Mniej różowych / więcej złotych** | `PRICE[8|10|12]` (wpisy `{ pk: … }` zamień na `{ g: … }`), potem sprawdź `FROZEN` (tam też są `pk`). |
| **Nowy zestaw ikon** | `SETS` (wiersz `[id, nazwa, karta-tła, [[idIkony, nazwa], …]]`), arkusz `assets/sklep/z_<id>.png` (instrukcja: `ARKUSZE-IKON.md`), długość zestawu musi pasować do klucza `PRICE`; jeśli typ B, dopisz do `TYPE_B`; ewentualnie `START_SETS`. |
| **Nowe tło planszy** | `assets/karty/<biom>N.svg`; `CARD_SVG`/`CARD_N`/`cardFor`. Tło startu: `assets/start/`, `randStartBg`. |
| **Tekst lektora** | `liczenie.js`: `V_*` (stałe i warianty), `hintText`, `MAGIC`; **oraz** ten sam tekst w `lektor/teksty.txt`. Mowa: `say`, `speakNow`, `vary`. |
| **Kurs wymiany** | `BLUE_N` (5 nb = 1 zł), w `fresh/store` pętla `D.bar >= 10` (10 zł = 1 różowa), `convert`, `exchange`, `showXchg`, teksty `V_WYM*`. |
| **Liczba zadań w rundzie** | `CFG0.tasks` (domyślnie 5) i wybór w `renderParent`; progi w `roundStars`. |
| **Nagrody gwiazdek** | `starsFor` (za zadanie), `roundStars` (wzrost w rundzie), `ROUND_GOLD` (premia za rundę), `giveStars`, `addGold`. |
| **Panel rodzica** | `renderParent` (+ `seg`, `pPress`, `pNewQ`), ustawienia domyślne `CFG0`. CSS: sekcja `RODZIC`. |
| **Wersja gry** | `index.html`: `<title>Wesołe liczenie vX</title>` i `?v=N` przy `liczenie.css` i `liczenie.js`; potem `STATUS.md`, `START.md`, `INFO.md`. Iframe w Łatce: `../js/games-menu.js` (`&v=`). |
| **Klawiatury (kolory, efekty)** | `KBS`, `applyKb`, `keyFx`/`KFX`, `kbMini`. |
| **Dobór zadań / poziomy** | `skills`, `pickTask`, `makeNums`, `record`, `starsFor`. |
| **Zapis gracza** | `KEY`, `fresh()`, `D` (`blue`, `bar`, `pink`, `own`, `part`, `sets`), `store`. |
| **Wygląd** | `liczenie.css`, nagłówki sekcji (grep `/\* ──`). Sklep: `.shop*`, `.wallet`. |

## 4. Odświeżanie mapy
1. `python3 liczenie/narzedzia/spis-kodu.py` — funkcje i stałe z numerami linii (`-f` tylko funkcje).
2. Jeśli granice w sekcji 2 się mocno przesunęły (o >100 wierszy), popraw zakresy; nazwy symboli zwykle zostają.
3. Dopisując nową funkcję/stałą wartą znalezienia, dodaj ją do sekcji 2 lub 3. Bez bibliotek; skrypt to czysty Python 3.
