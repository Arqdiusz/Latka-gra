# Projekt jednolitego schematu cen (etap 1: tylko projekt, bez zmian w grze)

Stan: v1.112, dane z `tabela-cen-v1.112.md` (26 aktywnych zestawów, 287 rzeczy; stare 8 zestawów nie wracają na plansze i nie są liczone). Wdrożenie dopiero po akceptacji Arka.

**Aktualizacja 2026-12-17: decyzja Arka — jeden kurs 5 niebieskich = 1 złota w obie strony, mówiony tak samo wszędzie (wymiana 1 zł = 3 nb z v1.54 znika). Szczegóły: `propozycje/wymiana-projekt.md`.**

## 0. Fakty z kodu, które zmieniają założenia
- **Portfel mieści najwyżej 4 niebieskie** (`BLUE_N = 5`: piąta zamienia się w złotą; dziś wymiana daje `min(3, 4 − niebieskie)`, po zmianie ma być „dopłata w locie”, zob. wymiana-projekt.md). Dziecko nie „ma 6–8 niebieskich”: ma ich zwykle 0–4, a resztę już w złotych. Dlatego **cena w niebieskich nie powinna przekraczać 3** (4 jest możliwe, ale kupienie wymaga raty lub wymiany).
- **10 złotych = 1 różowa** (`D.bar >= 10`). Różowa to więc 10 zł, czyli ok. 50 niebieskich.
- Jedna rzecz = jedna cena w jednym kolorze. Raty (`D.part`) pozwalają odkładać po trochu, więc każda cena jest osiągalna.
- Zarobek na rundę (5 zadań, `roundStars` + `ROUND_GOLD = 2`): szacunkowo 4–6 nb i 4–6 zł. **Wartość do sprawdzenia na telefonie**, nie mierzona.
- Obecnie niebieskie mają tylko 51 rzeczy (18%): 1 nb ×25, 2 nb ×26. Złote 122 (z tego 3 zł ×35), różowe 114 (40% katalogu!).

## 1. Wzorzec cen (ten sam w każdym zestawie)
Drabinka w każdym kolorze jest taka sama: **1, 2, 2, 3**.

| Zestaw | niebieskie | złote | różowe |
|---|---|---|---|
| 12 rzeczy | 1, 2, 2, 3 (4 szt.) | 1, 2, 2, 3 (4 szt.) | 1, 2, 2, 3 (4 szt.) |
| 8 rzeczy | 1, 2, 2 (3 szt.) | 1, 2, 3 (3 szt.) | 1, 2 (2 szt.) |
| 7 rzeczy (Letnie skarby) | 2, 2 (2 szt.) | 1, 2, 3 | 1, 2 |

Dziecko uczy się jednej reguły: „w każdym zestawie są rzeczy za niebieskie, złote i różowe, a najtańsze kosztują jedną gwiazdkę”. Najdroższa rzecz za niebieskie kosztuje 3 nb, czyli mniej niż jedna złota (5 nb): **drabinka jest spójna z kursem 5=1** (każda cena w nb jest tańsza od najtańszej rzeczy za złotą liczonej w nb: 1 zł = 5 nb). Złotą można zapłacić za każdą rzecz za niebieskie, a reszta wraca w niebieskich (zob. §4).
Zestaw 8-rzeczowy to zestaw 12-rzeczowy bez czterech ostatnich pozycji (nb 3, zł 2, ró 2, ró 3). Przy rozszerzaniu 8 → 12 dokładamy właśnie je **na końcu**, więc żadna istniejąca rzecz nie zmienia ceny.

## 2. Co trzeba przecenić (tylko obniżki: 46 rzeczy)
Reguła wyboru: zestaw 12 „typu B” (9 zestawów): pozycje 7 i 8 (złote 2 i 3) → niebieskie 2 i 3. Zestaw 12 „typu A” (11 zestawów, po dwie różowe 1 ró): pozycje 9 i 10 (1 ró i 2 ró) → niebieskie 2 i 3. Zestaw 8: pozycja 5 (2 zł) → 2 nb. Wszystko inne zostaje bez zmian.

| Zestaw | Rzecz | Dziś | Po zmianie |
|---|---|---|---|
| Domowe zwierzątka (domowe) | Krówka | 2 zł | **2 nb** |
| Domowe zwierzątka (domowe) | Owieczka | 3 zł | **3 nb** |
| Rybki (rybki) | Przegrzebek | 2 zł | **2 nb** |
| Słodycze (slodycze) | Galaretka | 2 zł | **2 nb** |
| Słodycze (slodycze) | Precel | 3 zł | **3 nb** |
| Owoce (owoce) | Truskawka | 1 ró | **2 nb** |
| Owoce (owoce) | Wiśnie | 2 ró | **3 nb** |
| Safari (safari) | Gepard | 1 ró | **2 nb** |
| Safari (safari) | Lampart | 2 ró | **3 nb** |
| Ptaki (ptaki) | Flaming | 1 ró | **2 nb** |
| Ptaki (ptaki) | Paw | 2 ró | **3 nb** |
| Zabawki (zabawki) | Miś | 1 ró | **2 nb** |
| Zabawki (zabawki) | Pociąg | 2 ró | **3 nb** |
| Warzywa (warzywa) | Bakłażan | 1 ró | **2 nb** |
| Warzywa (warzywa) | Rzodkiewka | 2 ró | **3 nb** |
| Kosmos (kosmos) | Astronauta | 1 ró | **2 nb** |
| Kosmos (kosmos) | Ziemia | 2 ró | **3 nb** |
| Zimowe pupile (zimapupile) | Miś polarny | 1 ró | **2 nb** |
| Zimowe pupile (zimapupile) | Husky | 2 ró | **3 nb** |
| Leśne zwierzątka (las) | Wiewiórka | 1 ró | **2 nb** |
| Leśne zwierzątka (las) | Borsuk | 2 ró | **3 nb** |
| Instrumenty (instrumenty) | Bęben | 1 ró | **2 nb** |
| Instrumenty (instrumenty) | Ksylofon | 2 ró | **3 nb** |
| Dalekie kraje (daleko) | Tukan | 2 zł | **2 nb** |
| Woda i lód (woda) | Żółwik | 1 ró | **2 nb** |
| Woda i lód (woda) | Krab | 2 ró | **3 nb** |
| Małe stworki (stworki) | Konik polny | 1 ró | **2 nb** |
| Małe stworki (stworki) | Pająk | 2 ró | **3 nb** |
| Zimowe skarby (skarby) | Dzwonki | 2 zł | **2 nb** |
| Zimowe skarby (skarby) | Lampki | 3 zł | **3 nb** |
| Boisko (boisko) | Bramka | 2 zł | **2 nb** |
| Boisko (boisko) | Megafon | 3 zł | **3 nb** |
| Na mieście (fastfood) | Kanapka | 2 zł | **2 nb** |
| Smakołyki (wypieki) | Pierożki | 2 zł | **2 nb** |
| Plaża (plazaset) | Parasol | 2 zł | **2 nb** |
| Letnie skarby (letnie) | Krab | 2 zł | **2 nb** |
| Zima (zimanowe) | Foczka | 2 zł | **2 nb** |
| Zima (zimanowe) | Miś polarny | 3 zł | **3 nb** |
| W powietrzu (wpowietrzu) | Helikopter | 2 zł | **2 nb** |
| W powietrzu (wpowietrzu) | Tęcza | 3 zł | **3 nb** |
| W ogrodzie (wogrodzie) | Słonecznik | 2 zł | **2 nb** |
| W ogrodzie (wogrodzie) | Sekator | 3 zł | **3 nb** |
| Domowe gospodarstwo (gospodarstwo) | Kogut | 2 zł | **2 nb** |
| Domowe gospodarstwo (gospodarstwo) | Kura | 3 zł | **3 nb** |
| Domowe pupile (pupile) | Złota rybka | 2 zł | **2 nb** |
| Domowe pupile (pupile) | Żółwik | 3 zł | **3 nb** |

Skutek (po zmianach): niebieskie 97 rzeczy (34%), złote 98 (34%), różowe 92 (32%). Dziś: 51 / 122 / 114.

### Zestawy odbiegające od wzorca (dziś)
- **Typ B, 9 zestawów** (Domowe zwierzątka, Słodycze, Zimowe skarby, Boisko, Zima, W powietrzu, W ogrodzie, Domowe gospodarstwo, Domowe pupile): za dużo złotych (6 zamiast 4), za mało niebieskich (2 zamiast 4). Po 2 obniżki zł → nb.
- **Typ A, 11 zestawów** (Owoce, Safari, Ptaki, Zabawki, Warzywa, Kosmos, Zimowe pupile, Leśne, Instrumenty, Woda i lód, Małe stworki): za dużo różowych (6 zamiast 4). Po 2 obniżki ró → nb (duże: 1 ró = 10 zł spada do 2 nb, 2 ró do 3 nb).
- **Zestawy 8-rzeczowe** (Rybki, Dalekie kraje, Na mieście, Smakołyki, Plaża) i **Letnie skarby (7)**: po 1 obniżce zł → nb.

Warzywa i Leśne mają zamrożone ceny `FROZEN` (Cebula, Ziemniak, Dzik, Lis). Zmiany ich nie dotykają (zmieniamy pozycje 9 i 10 w tych zestawach, czyli Bakłażan/Rzodkiewka i Wiewiórka/Borsuk).

## 3. Zestawy 8-rzeczowe a 12-rzeczowe
- 8: 3 nb / 3 zł / 2 ró (3+3+2). 12: 4/4/4. Różnica to cztery ostatnie rzeczy (nb 3, zł 2, ró 2, ró 3), więc **zasada z SKLEP.md (nowe na końcu, istniejące nie drożeją) zostaje spełniona**.
- W kodzie tabela `PRICE[n]` jest po pozycji. Po zmianach trzeba ją zastąpić jedną tabelą wzorca z wyjątkami per rzecz (`FROZEN` po id), bo „typ A” i „typ B” różnią się dziś właśnie ułożeniem pozycji 6–11.
- Zestaw 8 nie ma różowej za 3, więc najdroższe różowe pojawia się dopiero po rozszerzeniu do 12.

## 4. Wymiana przy kursie 5 = 1 (zastępuje wersję 1 zł = 3 nb)
Jeden kurs, mówiony zawsze tak samo: **5 niebieskich = 1 złota**, w obie strony (5 nb zamieniają się w złotą same, złota „pęka” na 5 nb przy zakupie).
- **Dopłata w locie, bez straty.** Wymiana działa tylko przy zakupie rzeczy za niebieskie, gdy brakuje niebieskich, a jest ≥1 złota. Złota pęka na 5 niebieskich: tyle, ile brakuje, idzie od razu na cenę, **reszta wraca do portfela**. Przykład: rzecz za 3 nb, dziecko ma 1 nb → złota pęka na 5, 2 idą na cenę, 1+3 = 4 zostają w portfelu. Portfel nigdy nie przekracza 4 nb, bo przy braku (`blue < cena`) zawsze `blue + 5 − cena ≤ 4`. Limit i kurs przestają się gryźć, nie ma straty i nie ma „rozmienienia na zapas”.
- Wszędzie pada ta sama liczba **5** (portfel „x/5”, zakup, wymiana, lektor).
- Wymiany „na zapas” (bez zakupu) nie ma, więc nie trzeba pokazywać drugiego kursu.
- Rzeczy za złote/różowe: bez zmian (płaci się złotymi/różowymi).
- Raty (`D.part`): brakuje = cena − wpłacone − niebieskie; reszta liczona tak samo.

## 5. Ryzyka
- **Duże obniżki ró → nb w typie A** (22 rzeczy): dzieci, które już oszczędzały na te rzeczy, dostaną je taniej (to nie szkodzi), ale kupione wcześniej drożej nie dostają zwrotu. Można zignorować albo dać rodzicowi „zwrot różnicy”.
- **Dopłata w locie**: sprawdzić brzegi (0–4 nb w portfelu, raty, cena 1/2/3 nb); nigdy nie może wyjść >4 nb ani strata gwiazdek. Test regresji do napisania.
- **Różowych jest nadal 92 rzeczy** (≈1/3 katalogu), każda za 10–30 zł. Przy 4–6 zł/rundę to 2–6 rund na jedną. Jeśli to za dużo, opcja: drabinka ró 1, 1, 2, 2 (tylko obniżki). Decyzja Arka.
- **Szacunek zarobku** (4–6 nb + 4–6 zł na rundę) trzeba zmierzyć na telefonie (pierwszy zakup po 1–2 rundach, pierwsza wymiana po 3–4).
- **Tryb „Tańszy sklep”** (`cfg.cheap`) połowi ceny w nb i zł, a różowe zamienia na 1 ró. Działa niezależnie, ale po zmianach wzorca ceny „tańsze” będą 1–2 nb.
- **Zmiana nie jest dla stałych zestawów**: wdrożenie to ok. 46 pozycji w jednej tabeli, test regresji: ceny starych rzeczy nigdy nie rosną.
- Kurs w grze jest teraz jeden: 5 nb = 1 zł w obie strony. Zdania „1 złota = 3 niebieskie” (`sk_wymiana`, `V_WYMIANA`, `CLAUDE.md`, `STATUS.md` v1.54) trzeba wycofać.
- Gracze z już zarobionymi nb nie tracą nic; zmienia się tylko to, co dostają przy wymianie (więcej niż dziś: 5 zamiast 3, reszta zostaje).

## 6. Proponowany kolejny krok
Po akceptacji (kolejność: najpierw wymiana 5=1 wg `wymiana-projekt.md`, potem ceny): jedna zmiana w `liczenie.js` (tabela wzorca + lista 46 obniżek), podbicie wersji, test, aktualizacja `STATUS.md`, `SKLEP.md`, `ceny/tabela-cen`.
