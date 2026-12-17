# Projekt przesunięcia rzeczy z różowych do złotych (etap projektowy, bez zmian w grze)

Stan wyjściowy: v1.115 (`tabela-cen-v1.115.md`). Wdrożenie dopiero po akceptacji Arka. Przeliczenia: 1 zł = 5 nb, 1 ró = 10 zł = 50 nb.

## 1. Wniosek
Wystarczy **46 obniżek**, tyle co poprzednio: w każdym zestawie najdroższe różowe rzeczy (2 ró i 3 ró) stają się złotymi. Wynik: **niebieskie 97 / złote 144 / różowe 46** (34% / 50% / 16%). Dziś 97 / 98 / 92.

## 2. Wzorzec per typ zestawu (ta sama reguła wszędzie)
Reguła do powiedzenia dziecku: **„W każdym zestawie są tylko dwie rzeczy za różowe: za 1 i za 2. Resztę da się kupić niebieskimi albo złotymi.”**
Zmieniają się wyłącznie ostatnie pozycje zestawu (te najdroższe), więc zasada „nowe na końcu” zostaje.

| Typ (zestawy) | Pozycje po kolei (nb = niebieskie, zł = złote, ró = różowe) | nb | zł | ró |
|---|---|---|---|---|
| **A**, 12 rzeczy (11 zestawów: Owoce, Safari, Ptaki, Zabawki, Warzywa, Kosmos, Zimowe pupile, Leśne, Instrumenty, Woda i lód, Małe stworki) | 1nb 2nb 1zł 2zł 2zł 3zł 1ró 2ró 2nb 3nb **3zł 5zł** | 4 | 6 | 2 |
| **B**, 12 rzeczy (9 zestawów: Domowe, Słodycze, Zimowe skarby, Boisko, Zima, W powietrzu, W ogrodzie, Domowe gospodarstwo, Domowe pupile) | 1nb 2nb 1zł 2zł 2zł 3zł 2nb 3nb 1ró 2ró **3zł 5zł** | 4 | 6 | 2 |
| **8 rzeczy** (Rybki, Dalekie kraje, Na mieście, Smakołyki, Plaża) | 1nb 2nb 1zł 2zł 2nb 3zł 1ró **5zł** | 3 | 4 | 1 |
| **7 rzeczy** (Letnie skarby) | 2nb 1zł 2zł 2nb 3zł 1ró **5zł** | 2 | 4 | 1 |

Pogrubione to jedyne zmiany. Nowa cena w grze: **5 zł** (dotąd nie było; drabinka złotych 1, 2, 3, 5 zł; piątka to „cała rączka”, a 10 zł = różowa).
Rozrost zestawu 8 → 12 (nowe rzeczy na końcu, stare bez zmian): dokładamy 1 nb (3 nb), 2 zł (3 zł, 5 zł) i 1 ró (2 ró), czyli zestaw dochodzi do wzorca 4/6/2.

## 3. Rozkład końcowy vs rekomendacja Perplexity
| | Perplexity | Projekt | Uwaga |
|---|---|---|---|
| niebieskie | 105 (37%) | 97 (34%) | Bez zmian względem dziś; więcej nb wymagałoby obniżania złotych, a 4 nb to już prawie 1 zł. |
| złote | 140 (49%) | 144 (50%) | Zgodne. |
| różowe | 42 (15%) | 46 (16%) | Zgodne (po 2 na zestaw 12). |

Drabinki: niebieskie 1:25, 2:52, 3:20 (Perplexity 1:25, 2:30, 3:30, 4:20). Odstępstwo: brak 4 nb (portfel mieści max 4 nb, cena 4 nb wymusza rate/wymianę), a 2 nb zostaje bardzo częste przez wzorzec per zestaw.
Złote 1:26, 2:46, 3:46, 5:26 (Perplexity 1:35, 2:40, 3:30, 5:20, 8:15). Odstępstwo: bez 8 zł, bo 8 zł jest zbyt blisko 10 zł (= 1 ró) i łamie czytelność dla 6-latka; 5 zł nowy, ale mieści się w portfelu złotych (do 9).
Różowe 1 ró: 26, 2 ró: 20, 3 ró: 0 (Perplexity 1:25, 2:12, 3:5). Odstępstwo: wzorzec per zestaw „1 i 2” zamiast rozrzutu 1/2/3. 3 ró (30 zł) znika, najdroższa rzecz w grze to 2 ró (20 zł).
Różowe zostają rzadkie (16%), ale w każdym zestawie jest po dwie, więc cel w zasięgu zawsze jest.

## 4. Lista zmian (46 pozycji, wszystko obniżki)
Tabela kontrolna w nb-ekwiwalencie (przed → po). **Zero podwyżek**: każda pozycja maleje.

| Zestaw | Typ | Rzecz | Przed | Po | nb-ekw. przed → po |
|---|---|---|---|---|---|
| Domowe zwierzątka (domowe) | B | Konik | 2 ró | 3 zł | 100 → 15 |
| Domowe zwierzątka (domowe) | B | Kaczuszka | 3 ró | 5 zł | 150 → 25 |
| Rybki (rybki) | 8 | Orka | 2 ró | 5 zł | 100 → 25 |
| Słodycze (slodycze) | B | Arbuzowy lód | 2 ró | 3 zł | 100 → 15 |
| Słodycze (slodycze) | B | Puchar lodów | 3 ró | 5 zł | 150 → 25 |
| Owoce (owoce) | A | Arbuz | 2 ró | 3 zł | 100 → 15 |
| Owoce (owoce) | A | Ananas | 3 ró | 5 zł | 150 → 25 |
| Safari (safari) | A | Flaming | 2 ró | 3 zł | 100 → 15 |
| Safari (safari) | A | Wielbłąd | 3 ró | 5 zł | 150 → 25 |
| Ptaki (ptaki) | A | Dzięcioł | 2 ró | 3 zł | 100 → 15 |
| Ptaki (ptaki) | A | Rudzik | 3 ró | 5 zł | 150 → 25 |
| Zabawki (zabawki) | A | Autko | 2 ró | 3 zł | 100 → 15 |
| Zabawki (zabawki) | A | Bączek | 3 ró | 5 zł | 150 → 25 |
| Warzywa (warzywa) | A | Dynia | 2 ró | 3 zł | 100 → 15 |
| Warzywa (warzywa) | A | Groszek | 3 ró | 5 zł | 150 → 25 |
| Kosmos (kosmos) | A | Satelita | 2 ró | 3 zł | 100 → 15 |
| Kosmos (kosmos) | A | Łazik | 3 ró | 5 zł | 150 → 25 |
| Zimowe pupile (zimapupile) | A | Foczka | 2 ró | 3 zł | 100 → 15 |
| Zimowe pupile (zimapupile) | A | Wiewiórka | 3 ró | 5 zł | 150 → 25 |
| Leśne zwierzątka (las) | A | Wilczek | 2 ró | 3 zł | 100 → 15 |
| Leśne zwierzątka (las) | A | Pręgowiec | 3 ró | 5 zł | 150 → 25 |
| Instrumenty (instrumenty) | A | Marakasy | 2 ró | 3 zł | 100 → 15 |
| Instrumenty (instrumenty) | A | Tamburyn | 3 ró | 5 zł | 150 → 25 |
| Dalekie kraje (daleko) | 8 | Krokodylek | 2 ró | 5 zł | 100 → 25 |
| Woda i lód (woda) | A | Delfin | 2 ró | 3 zł | 100 → 15 |
| Woda i lód (woda) | A | Ośmiornica | 3 ró | 5 zł | 150 → 25 |
| Małe stworki (stworki) | A | Świetlik | 2 ró | 3 zł | 100 → 15 |
| Małe stworki (stworki) | A | Mrówka | 3 ró | 5 zł | 150 → 25 |
| Zimowe skarby (skarby) | B | Ostrokrzew | 2 ró | 3 zł | 100 → 15 |
| Zimowe skarby (skarby) | B | Czapka Mikołaja | 3 ró | 5 zł | 150 → 25 |
| Boisko (boisko) | B | Medal | 2 ró | 3 zł | 100 → 15 |
| Boisko (boisko) | B | Puchar | 3 ró | 5 zł | 150 → 25 |
| Na mieście (fastfood) | 8 | Burger | 2 ró | 5 zł | 100 → 25 |
| Smakołyki (wypieki) | 8 | Burrito | 2 ró | 5 zł | 100 → 25 |
| Plaża (plazaset) | 8 | Skrzynia skarbów | 2 ró | 5 zł | 100 → 25 |
| Letnie skarby (letnie) | 7 | Kokos z parasolką | 2 ró | 5 zł | 100 → 25 |
| Zima (zimanowe) | B | Choinka | 2 ró | 3 zł | 100 → 15 |
| Zima (zimanowe) | B | Śnieżna kula | 3 ró | 5 zł | 150 → 25 |
| W powietrzu (wpowietrzu) | B | Samolot | 2 ró | 3 zł | 100 → 15 |
| W powietrzu (wpowietrzu) | B | Samolocik | 3 ró | 5 zł | 150 → 25 |
| W ogrodzie (wogrodzie) | B | Budka lęgowa | 2 ró | 3 zł | 100 → 15 |
| W ogrodzie (wogrodzie) | B | Kosz warzyw | 3 ró | 5 zł | 150 → 25 |
| Domowe gospodarstwo (gospodarstwo) | B | Pies pasterski | 2 ró | 3 zł | 100 → 15 |
| Domowe gospodarstwo (gospodarstwo) | B | Indyk | 3 ró | 5 zł | 150 → 25 |
| Domowe pupile (pupile) | B | Myszka | 2 ró | 3 zł | 100 → 15 |
| Domowe pupile (pupile) | B | Kanarek | 3 ró | 5 zł | 150 → 25 |

Kontrola: najmniejsza obniżka to 3 ró → 5 zł (150 → 25 nb), 2 ró → 3 zł (100 → 15 nb); żadna rzecz nie drożeje, wszystkie 241 pozostałych bez zmian. Nowe rzeczy (8 → 12) wchodzą na końcu po cenach wzorca.

## 5. Kod (do wdrożenia po akceptacji)
- `PRICE[12]` ostatnie dwie pozycje: `{ pk: 2 }, { pk: 3 }` → `{ g: 3 }, { g: 5 }` (typ A i B tak samo); `PRICE[8]` ostatnia: `{ pk: 2 }` → `{ g: 5 }`; dla zestawu 7 (Letnie) ostatnia pozycja tak samo.
- `FROZEN` obejmuje tylko pozycje 0–7 starych zestawów (w typie A to pozycje 1 ró i 2 ró, zostają); zmieniane pozycje 10–11 typu A/B przechodzą przez `PRICE`/`priceOf`, więc `FROZEN` bez zmian. Zestawy 8-rzeczowe i Letnie (7): obniżka ostatniej pozycji w `priceOf` (`len === 8`, `i === 7`; Letnie sprawdzić osobno w kodzie, bo `PRICE[7]` nie istnieje).
- „Tańszy” tryb (`cfg.cheap`): 5 zł → 3 zł, bez zmian w mechanice. Sprawdzić rysowanie ceny „5” (ikonki gwiazdek, szerokość kafelka) i portfel złotych (≤9, `D.bar >= 10` → różowa).
- Test regresji: dla każdej rzeczy cena w nb-ekwiwalencie nie rośnie względem v1.115.

## 6. Ryzyka i opcje
- Lektor i podpisy: dotąd cena ≤3, teraz 5 zł (nowy kafelek ceny, „piąta złota”). Do sprawdzenia na telefonie.
- Różowych nadal 46; jeśli Arek chce „jedna na zestaw”, to 1 ró na pozycji 12 (o 20 mniej: 26) — decyzja po testach.
- Gracze, którzy już kupili: bez zwrotu różnicy.
- Zarobki na rundę (4–6 nb + 4–6 zł) niezmierzone; 5 zł to ok. 1 runda.
