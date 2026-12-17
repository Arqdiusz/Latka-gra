# CLAUDE.md — gra „Wesołe liczenie” (`liczenie/`)

**Najpierw przeczytaj `liczenie/MAPA-KODU.md` (gdzie co w kodzie). Nowy w projekcie? Potem `liczenie/START.md` (skrót: co to, reguły, hasła, sklep, lektor, otwarte sprawy).**

## O grze
Gra dla dzieci w wieku **3–6 lat**: uczy **liczb i podstaw liczenia**. Po polsku, w przeglądarce, bez bibliotek i bez budowania. Odpowiadaj po polsku, zwięźle.

## Niezależność od gry z pieskiem
- Gra jest **osobna**, ale oparta na zawartości Łatki (grafiki, styl, czcionki).
- Pracuj tylko w `liczenie/`. Nie zmieniaj kodu, grafik ani dokumentów gry z pieskiem.
- Z głównego `CLAUDE.md` bierz styl rysowania i zasadę „Nie usuwaj plików z GitHuba”.
- Nie dotyczą tej gry: podbijanie wersji Łatki, wpisy w `docs/REGULY.md`, „Status” w głównym `CLAUDE.md`.

## Zasady
- Bez kar. Wyjście w każdej chwili bez skutków. Za dobrą grę jest nagroda.
- Dziecko może nie umieć czytać: polecenia czytane na głos i zrozumiałe z obrazka.
- Duże przyciski. Sterowanie na dole, informacja u góry.
- Bez klawiatury systemowej.
- Przed pracą graficzną zrób **3 propozycje** (makiety), chyba że polecenie jest precyzyjne.
- Pilnuj wąskich i wysokich ekranów.
- Bez PWA i bez trybu offline.

- **Pomocnicy AI (Perplexity, ChatGPT FREE):** instrukcje i zadania dla nich zawsze zapisuj w plikach `.md` w repo (`AGENTS.md`, `PERPLEXITY.md`, `CHATGPT.md`, status TODO, pole `### WYNIK`), nie przez czat. Przed większą zmianą (ceny, UX, mechaniki) rozważ zadanie dla pomocników. Arek ma tylko wkleić agentowi gotowy blok z linkiem (w bloku kodu).

## Praca
1. Zmiana i test (Playwright, `python3 -m http.server 8793` w katalogu repo, adres `/liczenie/`).
2. Podbij wersję w `<title>` i `?v=` w `liczenie/index.html`.
3. Zaktualizuj „Status” i „Do zrobienia” w tym pliku.
4. Commit i push na gałąź `ccr-a613e612-91k7bh`, a potem od razu na `main` (autor testuje pod https://arqdiusz.github.io/Latka-gra/liczenie/). Sprawdź, czy publikacja się udała.
5. Krótka odpowiedź ze zrzutami.

## Status (skrót; aktualna wersja v1.111: `STATUS.md`)
- v1.111: klapki wycofane z katalogu sklepu i plansz; domyślną i darmową ikoną „Letnich skarbów” są okulary. Zapisane wcześniej zakupy nie są kasowane.
- Aktualna wersja: **v1.111** (szczegóły zmian: `liczenie/STATUS.md` i `liczenie/AUDYT.md`).
- Pełna historia opisów od v1.0 do v1.54 została przeniesiona do `liczenie/archive/CLAUDE-historia-do-v1.54.md` (oszczędność kontekstu).
- Najważniejsze stałe mechanizmy: dodawanie/odejmowanie/"czego brakuje", stopniowe zasłanianie (chmurka), 3 rodzaje gwiazdek (5 nieb. = 1 zł., 10 zł. = 1 róż.), sklep z prezentami i ratami, dopłata w locie: złota pęka na 5 niebieskich (kurs 5 nb = 1 zł. wszędzie), lektor tylko głos urządzenia (`CLIPS_ENABLED = false`), tryb osadzony w Łatce (`?embed=1`, `postMessage` z `PARENT_ORIGIN`), panel rodzica.


## Do zrobienia
- **Zestaw ikon-zwierząt (2026-12-11, prośba autora):** główki zwierząt w stylu jego wzorów (arkusze ~55 główek) i delfina: siatka 29, `propozycje/zwierzaki-rys.js` (`ZW.lay` = warstwa z czarną linią na styku części), arkusz `propozycje/zwierzaki.html?g=dom`. Autor: rysować równolegle, **nic w grze nie zmieniać**, do gry dopiero po zebraniu puli. Grupy po 8: Safari (arkusz v1, `?g=safari`, oczy 4×5 jak bajkowe pieski), Domowe (arkusz v3, wszystkie z dużymi oczami 4×5 — wybór autora: „Duże” dla całego zestawu; 10 zwierząt, w tym 3 pieski A/B/C — autor chce wszystkie), Las, Dalekie kraje, Woda i lód, Małe stworki, Warzywa i owoce wg wzorów autora (autor: „masz dokładny kształt, przerysuj jak należy” → `propozycje/wzory-pix.js` generowany z jego obrazków przez `propozycje/narzedzia/gen.py`: maska, paleta, głosowanie w kratkach, kontur źródła zdjęty; wersje v20; `?g=warzywa|owoce|egzotyczne|owoce3`; ręczne poprawki w `WZFIX`) (arkusze v1: `?g=las|daleko|woda|stworki`; jeżyk: autor wybrał B przodem (`z_jez5` = `z_jez7`)). **Nowe wzory owoców i warzyw (2026-12-11):** autor dał 9 lepszych arkuszy (50 rysunków), zastępują stare w_/o_. Generator `narzedzia/gen2.py` (+`build2.sh`, `cmp2.py` wzór nad wynikiem) → `propozycje/wzory2-pix.js` (`WZPIX2`, id `n_*`, ręczne poprawki `WZFIX2`); linie w środku rysunku = ciemny odcień koloru (nie czerń), `CLOSE` domyka dziurawy kontur (pasternak). Grupy: `?g=n_owoce|n_jagody|n_egzot|n_ziemia|n_zielone|n_letnie`. Czeka na kółka autora.
- **Słodycze (2026-12-12, prośba autora, 12 sztuk, najwyżej więcej stron):** z jego 4 arkuszy wybrane: lody w rożku, lody na patyku, arbuzowy lód, puchar lodów, pierniczek, ciastko, cukierek, czekolada, lizak, makaroniki, galaretka, precel. Siatka 29, rysunki ≤ 27 px (kontur musi się zmieścić). Generator `narzedzia/hr/slodycze.py` (+ `slodycze-js.py`) → `propozycje/slodycze-rys.js`, arkusz z wzorem nad wynikiem `propozycje/slodycze.html` (wzory: `slodycze-wzory.png`). Nic w grze. Najsłabsze wg mnie: precel, ciastko, cukierek — czeka na kółka autora.
- v1.39: czekać na uwagi autora do nowego Pod wodą (konik?). Może tak samo przerysować inne biomy na siatce 29.
- v1.38: czekać na uwagi autora (próg „środka rundy”, czy gwiazdki za ostatnie zadanie nie za hojne, wygląd „Powrót”).
- Lektor: czekać na uwagi autora (tempo, sklejenia zdań); nagrania pana (`lektor/pan/`, `CLIP_SETS`). Nowe zdanie w grze = nowy wiersz w `lektor/teksty.txt` i nowe nagranie, inaczej czyta je telefon.
- Nowe biomy po kolei (arkusz → uwagi → tła → wdrożenie): Kosmos, Safari, Zabawki, Dinozaury; potem 6 nowych klawiatur (opisy i ceny w `propozycje/nowe-biomy.html`).
- Sklep v1.25: czekać na uwagi autora (wielkość przedmiotów, efekty klawiszy, czy Morska/Leśna też mają mieć efekt). Kolejne biomy dodają się same jako nowe strony.
- Sklep v1.26: czekać na uwagi autora do nowych biomów, poprawionych rysunków i 18 kart tła (najsłabsze: bóbr, samolot).
- Sklep: czekać na uwagi autora do v1.13 (miejsce przycisku, ceny, przebieg zakupu); potem motywy klawiatury i kolejne biomy (każdy: rysunki w `pixel-rys.js`, `SHEETS` w `eksport-sklep.js`, wpisy w `SHOP`). „Moja kolekcja” — Etap 3.
- **Nowe obrazki w sklepie (2026-12-12):** plan cen, tempa i odsłaniania stron na końcu `SKLEP.md` — czeka na akceptację autora (on jeszcze przegląda obrazki). Stary sklep zostaje do tego czasu. 6 kolejnych klawiatur: `propozycje/klawiatury-2.html` — autor: „Klawiatury okej”.
- Czeka na decyzję autora: kupowanie „na raty” (dziecko zostawia część gwiazdek na przedmiocie, dopłaca po kolejnych rundach; karta z częściowo pełnymi ramkami).
- Nagroda za różowe gwiazdy — do ustalenia z autorem (nic nie dodawać bez decyzji).
- Poczekać na uwagi autora o ramce (wielkość marginesów, wybór tła; domyślne tło to kolor świata).
- Poczekać na uwagi autora po testach z córką: tempo awansu do etapu z chmurką, chmurka od razu po drugiej liczbie, wygląd licznika-żetonów, tempo animacji gwiazdek i ekran końca rundy, czy wrócić do pucharów (np. za różowe gwiazdy).
- Kopiowanie plików z `../assets/` do `liczenie/assets/` — tylko propozycja, czeka na decyzję autora.

## Mój styl grafik (uczę się — aktualizuj po każdej uwadze autora)
Autor chce, żebym rozwijał własny „graficzny dryg”: zapamiętuj tu zasady i wnioski z jego uwag, a przed każdą pracą graficzną przeczytaj tę sekcję.
- **Arkusze:** `propozycje/przedmioty.js` (wspólne szkice wektorowe, viewBox 0–100) → `svg-arkusz.html` (płaskie kolory + czarny kontur sylwetki filtrem `feMorphology`; zapis `svg-arkusz.svg` i `.png` 2048×1536, komórka 256 px, bez podpisów) oraz `pixel-arkusz.html` (moja automatyczna próba pixel artu, siatka 21×21). Po zmianie szkicu wygeneruj oba (Playwright: zapis `window.SVG_OUT` i zrzut `#sheet > svg`; `READY` + `toDataURL` dla pikseli).
- **Szkice SVG:** płaskie kolory, 1–3 odcienie na przedmiot, grube proste kształty, oczy jako czarne kropki (białko tylko przy dużych oczach), brak cienkich szczegółów (< 5 jednostek znika w pikselach). Rozpoznawalność > szczegół: rysuj rzecz od strony, z której dziecko ją zna (rękawica od dłoni z palcami, łopatka pionowo z uchwytem, zamek z blankami i bramą).
- **Pixel art jak owoce z gry:** piksel rysunku = 3 px arkusza 64 px (siatka ~21×21), czarny kontur 1 px, jaśniejsza lewa góra, biały błysk 1 px, ciemniejszy pas z prawej i na dole, wnętrze płaskie. Motylki z gry są drobniejsze (~1–2 px).
- **Rysowanie pixel artu ręcznie (od tej sesji, tak rysuj):** `propozycje/pixel.js` (płótno 21×21: `map()` z mapy znaków — 21 znaków albo 11 z lustrem, wielka litera = piksel cieniowany, mała = płaski; `finish()` środkuje, cieniuje i dodaje kontur), rysunki w `propozycje/pixel-rys.js` (`RYS`, każda wersja osobno: `id`, `v`), podgląd `pixel-lab.html?v=krab6,konik3` (×8 obok jabłka z gry i w wielkości gry na białym i na tle tacy; `?v=ost` = najnowsze). Nie zmniejszaj automatycznie wektorów — to wyglądało gorzej.
- **Zasady, które wyszły z prób:**
  1. Rysunek maks. 19×19 (kontur potrzebuje 1 px marginesu, inaczej się ucina).
  2. Części grube min. 2 px; 1-pikselowe kreski toną w konturze (dobre tylko na krótkie końcówki).
  3. Przerwa między częściami ≥ 3 px, żeby zostało tło; przerwa 1 px = czarna linia podziału (dobre np. między mackami).
  4. Oko na kolorowym ciele: czarne 2×2 z 1 białym pikselem błysku (lewa góra). Białe oko ze źrenicą tylko na słupkach (krab). Białe na białym tle wygląda jak dziura.
  5. Cień: jaśniejsza krawędź lewa/górna, ciemniejsza prawa/dolna (+ drugi pas z prawej), 1 biały błysk z jaśniejszym sąsiadem — jak jabłko.
  6. Kolory zawsze pełne `#rrggbb` (skrót `#000` popsuł cienie na czarno — był błąd).
  7. Rozpoznawalność z cech: konik = cienki ryjek, sylwetka S, ogon-haczyk (czubek na głowie robi z niego kaczkę); krab = dwa szczypce u góry z wcięciem, oczy na słupkach, nóżki 2 px; delfin = poza w skoku (łuk), okrągłe czoło + krótki dziób stopniem niżej, uśmiech, ogon w poziomie; z boku na prosto z płetwą i widełkami ogona = rekin. Biały błysk blisko głowy udaje drugie oko — dawaj go na plecy/tułów. Oko nie przy samym konturze (czerń się zlewa).
  8. Zawsze sprawdź w wielkości z gry (64 px) i na kolorowym tle.
- **Stan pixel artu „Pod wodą”:** rybka v1 (9/10), rozgwiazda v1 (8), muszelka v1 (7), krab v9 (wybór autora: oczy na słupkach, szczypce V; v11 bez słupków odrzucony), konik v3 (8) / v5 (7), żółw v3 (łebek już nie ucięty), ośmiornica v1 (8), delfin v10 (v1.16: przepisany z pixel artu od autora — smukły, w „C”, rumieńce, języczek; v7 był „gruby”). Zrzut: `propozycje/pixel-podwoda.png`.
- **Uwagi autora (dziennik):**
  - v0 (arkusz pikselowy): „całkiem do rzeczy”, ale nie do rozpoznania: rękawice, łopatka, zamek z piasku → przerysowane (rękawice: para dłoni z 4 palcami i kciukiem, mankiet; łopatka: uchwyt, trzonek, szufelka; zamek: 3 wieże z blankami, brama, okienka, flaga). Moje słabe: krab, żółw, konik, jagody, wiewiórka, kosz, bramka, ryba skacząca.
  - Autor woli sam przerabiać na pixel art z moich SVG; ode mnie: czytelne, płaskie szkice na czystym arkuszu (białe tło, kwadratowe komórki, rysunek na środku).
  - Krab: „z wycięciem, ale popraw” → v8; żółw: „łebek przycięty” (sięgał 21. piksela, kontur się uciął) → v3. Wniosek: zawsze sprawdzaj, czy nic nie dotyka krawędzi kratki (x 0 i 20).
  - Styl (gruby kontur, cień z prawej, biały błysk) — „wygląda całkiem nieźle”.
  - Krab v8: „szczypce jak serduszko, zrób szczypcowate; oczy bardziej widoczne” → v9 (V) / v10 (C) / v11. Wnioski: dwa zaokrąglone palce równej wysokości = serduszko; szczypce to szpiczaste końce (1 px), rozchylone w V, niesymetryczne. Oczy nie mogą być na tej samej wysokości co szczypce (robi się czarno-biała kratka) — lepiej czarne 2×2 z błyskiem na ciele. Przy lustrze (`map` z 11 znakami) popraw błysk prawego oka, żeby był też z lewej (`shine`).
  - Krab: autor wybrał v9 („oczy na słupkach i szczypce — okej”) i kazał wdrożyć cały biom → v1.13.
  - „Popraw tego delfinka” (v1 jak rekin) → v2–v7; wybrałem v7 (skok), wdrożony w v1.15 (`podwoda.png?v=2`).
  - Delfin v7: „gruby”, autor dał wzór (kontur delfina w „C”, potem gotowy pixel art 25×29) → v10 = jego piksele w moich kolorach. Wniosek: smukłe ciało, duże oko z błyskiem, rumieniec i języczek robią „słodkie” zwierzę; kawaii (oczy + rumieńce) przeniosłem na Las.
  - **Stan „Las” (v1.19):** jagody v2, grzybek v1, szyszka v3, jeżyk v3, wiewiórka v5, sowa v3, lisek v5, sarenka v3 (przodem, „odchudzone”). Przy kulkach obok siebie: wycięcie `ell(..., null)` o 1 px większe = czarna linia między nimi.
  - Las v1: „przyjrzyj się sam, jak już zwierzęta z jednego kąta, to inne tak samo” → **Las v2 (v1.18)**: wszystkie zwierzęta przodem, siedzą, duża głowa (chibi), oczy czarne 2×2 z błyskiem, rumieniec pod okiem, nosek na środku, rysowane lustrem (11 znaków). Wiewiórka przodem = małe uszka z pędzelkami + wielki ogon „S” za plecami wyżej niż głowa (bez ogona wyglądała jak miś); lisek bez ogona (ogon przy policzku mylił się z buzią), białe policzki i pierś, ciemne wnętrza uszu; żołądź w łapkach czytał się jak broda — usunięty. Jagody: koronka w środku kulki (na brzegu ginie w konturze); szyszka: gałązka z igłami z boku. **Zasada: w jednym biomie zwierzęta z tego samego kąta i w tej samej skali (wspólny szablon twarzy).**
  - „Odchudź te zwierzęta” → v1.19: głowy 13–15 px zamiast 19, tułowie 7–9 px, całość 15–17 px szerokości. Wniosek: nie wypełniaj całej kratki 19 px — zwierzę na pełną szerokość wygląda na grube; zostaw powietrze po bokach.
  - „Nie musisz wypełniać całej kratki, ma być ładnie” → **Plaża v1.20**: przedmioty bez zwierząt, z powietrzem po bokach: piłka v3 (4 równe wygięte pasy), łopatka v3 (**ukośnie** — pionowa z krótkim trzonkiem wyglądała jak buteleczka), wiaderko v2 (pałąk szary, grubszy — brązowy 1 px ginął), lody v2 (wafel w kratkę), parasol v1, zamek v2 (oddzielone wieże), koło v1, skrzynia v1. Wniosek: narzędzia rysuj ukośnie, 1-pikselowe uchwyty w kolorze konturu znikają.
  - v1.26 („popraw swoje, niektóre wyglądają dziwnie”): przedmioty maks. ~15–16 px (z konturem ≤ 18) — rysunki na całą kratkę 21 px wyglądały ciasno. Konik: ryjek w dół po skosie + guzki grzbietu zamiast płetwy (płetwa z boku udawała dziób kaczki). Piłka plażowa: segmenty zbiegające się do bieguna u góry (pionowe pasy = flaga). Hulajnoga: kierownica z przodu, deska nisko (odwrotnie = kosiarka). Białe zwierzę (łabędź, chmurka): oczy czarne bez białego błysku.
  - Potem: „docelowo Ty masz rysować pixel art — ucz się, sam się sprawdzaj, pokazuj wyniki, pytaj”. SVG kraba, żółwia i konika przerysowane (krab: szczypce z wcięciem, oczy na słupkach; żółw: kopuła z płytkami, łebek na szyi; konik: sylwetka S, ryjek, ogon zawinięty).

## Sklep — hasło „SKLEP”
**Nie koduj sklepu, dopóki autor nie napisze: „SKLEP”** (albo „SKLEP, etap N”). Wtedy przeczytaj `liczenie/SKLEP.md` (plan, ekonomia, biomy, klawiatury, etapy 0–4), wykonaj bieżący etap (podany na górze pliku) i **zatrzymaj się do decyzji autora**. Etap 0 to tylko strona z propozycjami `liczenie/propozycje/sklep.html` (podgląd: https://arqdiusz.github.io/Latka-gra/liczenie/propozycje/sklep.html), bez zmian w grze. Po każdym etapie zaktualizuj bieżący etap w `SKLEP.md` i „Status” tutaj.

## Na później — hasło „CZAS NA MALUCHY”
**Nie koduj niczego z tej sekcji, dopóki autor nie napisze: „CZAS NA MALUCHY”.** Po haśle:
1. Najpierw pokaż krótki plan i 3 makiety, potem koduj po akceptacji.
2. Wybór wieku gracza na starcie (obrazkami, bez czytania). Starsze dziecko gra jak dotąd.
3. Etapy dla najmłodszych: „Policz” (1–5), „Gdzie jest trójka?”, „Daj 4 cukierki” (przekładanie palcem), „Gdzie jest więcej?”.
4. W tych etapach 3 duże kafelki z odpowiedziami zamiast klawiatury i „OK”.
5. Łatka jako przewodnik: pokazuje zadanie i cieszy się z dobrej odpowiedzi.

## Zasada cen (v1.70, prośba autora)
- Rzecz, którą dziecko już zobaczyło, nie drożeje, gdy zestaw dostaje nowe ikony. Nowe dokładamy na końcu, w wyższych cenach.
- Ceny po pozycji (`PRICE[n]`) przy rozszerzeniu zestawu zmieniają ceny pozycji 6–7. Dlatego: `FROZEN` w `liczenie.js` trzyma ceny zamrożone. Szczegóły: `SKLEP.md`, ZASADA CEN.

## Reguła: pomocnicy AI
Przy większych decyzjach (ceny, UX, mechaniki) zlecaj research/korektę pomocnikom (Perplexity, ChatGPT) przez pliki MD: `AGENTS.md`, `PERPLEXITY.md`, `CHATGPT.md`; instrukcje dla Arka zawsze w blokach kodu.
