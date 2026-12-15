# INFO — „Wesołe liczenie” (żywa tablica stanu)

Ostatnia aktualizacja: **2026-12-15**, aktualna wersja gry: **v1.111** (`liczenie/index.html`).
Ten plik krótko pokazuje: **co się dzieje**, **co zostało zrobione**, **co jest w toku**, **co zostało do zrobienia** i **gdzie co leży w kodzie**.

## Co się teraz dzieje
- Aktualna wersja **v1.111**: klapki wycofane z katalogu sklepu i plansz; domyślną i nową darmową ikoną „Letnich skarbów” są okulary przeciwsłoneczne.
- Zachowany został pusty indeks 0 arkusza, więc pozostałe grafiki i ceny nie zmieniają położenia. Stary wpis zakupu klapków w zapisie nie jest usuwany.
- Pełny test ręczny na telefonie nadal jest do wykonania; patrz lista poniżej.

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
| 7 | `9dfc6ef` | Test końcowy audytu: 18/18 zasobów oraz test dymny (start, sklep, Safari, runda, `?embed=1`) |
| 8 | v1.108–v1.111 | Nowy zakup po lewej i wyznacza biom; druga ikona jest różnorodna; klapki wycofane ze sklepu i plansz, domyślna ikona „Letnich skarbów” to okulary |

## Co ma być zrobione
1. **Pełny test ręczny na prawdziwym telefonie** (pełna runda, panel rodzica, cofnij, pełny ekran, raty, prezenty, wymiana gwiazdki, wąskie ekrany).
2. **Otwarte decyzje autora:** `propozycje/` (15 MB), stare 64 rzeczy z biomów, uśpiona zagadka, skrócenie historycznych części `SKLEP.md`.
3. Nagrania `lektor/pani/` pozostają wyłączone i w repozytorium.

## Mapa kodu `liczenie/liczenie.js` (szybka nawigacja)

| Linia | Sekcja |
|---:|---|
| 37 | Grafiki i ikony |
| 155 | Karty biomów i tła (`CARD_SVG`, `cardFor`) |
| 170 | Światy |
| 185 | Dźwięki |
| 217 | Głos (`speechSynthesis`) |
| 381 | Nagrany lektor (`CLIPS_ENABLED`) |
| 642 | Dobór zadań |
| 798 | Skalowanie ekranu |
| 930 | Stan gry |
| 1088 | Początek planszy (`beginTask`, mieszanie kupionych ikon) |
| 1728 | Koniec rundy |
| 1897 | Panel rodzica |
| 2121 | Sklep: zestawy, ceny i własność |
| 2234 | Zestawy ikon (`SETS`) |
| 2276 | Cennik i zamrożone ceny |
| 2327 | Połączenie ikon sklepu (`SHOP_ALL`) |
| 2354 | Widoczność rzeczy i odblokowywanie |
| 2524 | Lista biomów w sklepie |
| 2603 | Strony sklepu |
| 3043 | Ekran startowy |
| 3110 | Obsługa „Cofnij” |

## Jak aktualizować ten plik
Po każdym zakończonym etapie lub większej zmianie: zaktualizuj datę/wersję na górze, dopisz wiersz w tabeli „Co zostało zrobione” i przesuń element z „Co ma być zrobione”. Szczegóły techniczne zmian trafiają do `STATUS.md`.
