# INFO — „Wesołe liczenie” (żywa tablica stanu)

Ostatnia aktualizacja: **2026-12-15**, aktualna wersja gry: **v1.105** (`liczenie/index.html`).
Ten plik krótko pokazuje: **co się dzieje**, **co zostało zrobione**, **co jest w toku**, **co zostało do zrobienia** i **gdzie co leży w kodzie**.

## Co się teraz dzieje
- **Wszystkie etapy 1–7 planu `AUDYT.md` zakończone** (lokalne commity na gałęzi `main`).
- Statyczna weryfikacja (pomocnik) + test dymny w przeglądarce (start, sklep, Safari, wejście do gry, `?embed=1`): brak błędów JS i brak 404.
- Wszystkie nowe commity są jeszcze **lokalnie** (do wypchnięcia na GitHuba po zatwierdzeniu/konfiguracji dostępu).

## Co zostało zrobione (audyt i optymalizacja)

| Etap | Wersja / Commit | Zmiana |
|---|---|---|
| 0 | `v1.102` (`2f5a1e0`) | Naprawa 10 teł sklepu SVG, iframe `&v=102`, wyrównanie wersji w dokumentach |
| 1 | `v1.103` (`3006ca4`) | `parent.postMessage` (3 miejsca: `wl-win`, `wl-close`) używa `PARENT_ORIGIN` zamiast `"*"` |
| 2 | `v1.104` (`ccf14e9`) | Usunięty martwy kod JS z `liczenie.js`: `flyTo`, `emptyStar` (-27 linii) |
| 3 | `v1.105` (`0278692`) | Usunięte 13 nieużywanych klas CSS z `liczenie.css` (-132 linie) |
| 4 | `be59428` | Archiwizacja: `liczenie/archive/sklep/z_ogrod.png`, `archive/liczenie-karty/safari2.png`, `safari3.png` (`lektor/pani/` zostaje) |
| 5 | `7c4a82e` | Skrócenie `liczenie/CLAUDE.md` (~44 KB → 16 KB); historia do v1.54 w `liczenie/archive/CLAUDE-historia-do-v1.54.md` |
| 6 | `8edadd6` | Łatka: `js/games-menu.js` → `liczenie/?embed=1&v=105`, główny `index.html` → `games-menu.js?v=306`, wpis `§106` w `docs/REGULY.md` |
| 7 | ten commit | Test końcowy: statyczny (pomocnik: 18/18 zasobów istnieje) + przeglądarkowy dymny (start, sklep, Safari, wejście do rundy, `?embed=1` — 0 błędów JS i 0 błędów 404) |

## Co ma być zrobione
1. **Wypchnięcie na GitHuba (`git push`)** i potwierdzenie na GitHub Pages (https://arqdiusz.github.io/Latka-gra/liczenie/).
2. **Pełny test ręczny na prawdziwym telefonie** (pełna 5-zadaniowa runda, panel rodzica, cofnij, pełny ekran, raty, prezenty, wymiana gwiazdki, wąskie ekrany).
4. **Otwarte decyzje autora:**
   - `propozycje/` (15 MB) — zostawić czy uporządkować?
   - Wyłączone nagrania `lektor/pani/` (104 mp3, 1,5 MB) — na razie zostają.
   - Stare 64 rzeczy z 8 biomów (zostają ukryte czy kategoria „Różne”?).
   - Uśpiona zagadka (`?zestawy=zagadka`) — zostawić czy usunąć?
   - Skrócenie historycznych części `SKLEP.md`.
5. **Hasła (nie kodować bez polecenia):** `SKLEP`, `CZAS NA MALUCHY`.

## Mapa kodu `liczenie/liczenie.js` (szybka nawigacja)

| Linia | Sekcja |
|---:|---|
| 37 | Grafiki (`../assets/`, ikony, sprite'y) |
| 159 | Karty biomów i tła (`CARD_SVG`, `cardFor`) |
| 174 | Światy (`w-sad`, `w-cuk`, `w-lody`, `w-piknik`, `w-laka`) |
| 189 | Dźwięki (syntezator, bez plików) |
| 221 | Głos (synteza mowy `speechSynthesis`) |
| 385 | Nagrany lektor (`CLIPS_ENABLED = false`) |
| 545 | Zapis (`localStorage["wesole-liczenie-v1"]`, ustawienia rodzica) |
| 646 | Dobór zadań (poziomy, zakres, bez powtórek) |
| 802 | Skalowanie ekranu i ramka |
| 852 | Efekty (konfetti, gwiazdki, naklejki) |
| 905 | Klawiatura (2 rzędy po 6) |
| 934 | Stan gry (`G`) |
| 967 | Licznik gwiazdek (żetony, zamiany, loty) |
| 1132 | Nagłówek rundy |
| 1145 | Działanie na dole |
| 1174 | Scena (tace z owocami / motylkami) |
| 1359 | Kroki zadania |
| 1516 | Liczenie palcem |
| 1598 | Wpisywanie i sprawdzanie |
| 1732 | Koniec rundy (`wl-win` przez `postMessage`) |
| 1841 | Okienko „Nowość!” |
| 1897 | Panel rodzica |
| 2125 | Sklep (podstawy, ceny, portfel) |
| 2233 | Nowe zestawy ikon (`SETS`, `PRICE`, `FROZEN`) |
| 2348 | Strony sklepu, prezenty, raty, wymiana |
| 3046 | Ekran startowy |
| 3114 | Obsługa systemowego „Cofnij” i `wl-close` |

## Jak aktualizować ten plik
Po każdym zakończonym etapie lub większej zmianie: zaktualizuj datę/wersję na górze, dopisz wiersz w tabeli „Co zostało zrobione” i przesuń element z „Co ma być zrobione”. Szczegóły techniczne zmian trafiają do `STATUS.md`.
