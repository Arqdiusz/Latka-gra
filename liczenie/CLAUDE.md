# CLAUDE.md — gra „Wesołe liczenie” (`liczenie/`)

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

## Praca
1. Zmiana i test (Playwright, `python3 -m http.server 8793` w katalogu repo, adres `/liczenie/`).
2. Podbij wersję w `<title>` i `?v=` w `liczenie/index.html`.
3. Zaktualizuj „Status” i „Do zrobienia” w tym pliku.
4. Commit i push na gałąź `ccr-a613e612-91k7bh`, a potem od razu na `main` (autor testuje pod https://arqdiusz.github.io/Latka-gra/liczenie/). Sprawdź, czy publikacja się udała.
5. Krótka odpowiedź ze zrzutami.

## Status (v1.15)
- Pliki: `index.html`, `liczenie.css`, `liczenie.js`.
- Działa: dodawanie, odejmowanie, „czego brakuje”, liczenie stukaniem z głosem, dobór poziomu (zakres liczb), stopniowe zasłanianie, trzy rodzaje gwiazdek, panel rodzica.
- **„Czego brakuje” (v1.9):** w trybie „Gra dobiera” odblokowuje się po 5 rozwiązanych zadaniach (`D.tasks >= 5`, okienko „Nowość” przy pierwszym takim zadaniu); potem co najmniej jedno w rundzie (ostatnie zadanie, jeśli wcześniej nie było — `G.hadMiss`). „?” przy pierwszej albo drugiej liczbie; z odejmowaniem tylko, gdy odejmowanie jest w grze. Tryby „Tylko +/−” bez zmian.
- **Stopniowe zasłanianie** (v1.8, działania do 10, osobno + i −; `D.add.st`/`D.sub.st` 0–1, historia `sh`; `t.stage` w `pickTask`, -1 gdy powyżej 10 lub „czego brakuje”). Dziecko **zawsze wpisuje kolejno a, b, c** (gra nie uzupełnia pól). Etap 1 — wszystko widać; etap 2 — chmurka wjeżdża nad wszystko od razu po wpisaniu drugiej liczby (bez czekania w `correct()`, wjazd 0,3 s, v1.12), polecenie o wyniku czytane, gdy owoce są już schowane; dziecko wpisuje wynik. Awans po 3 dobrych z rzędu, cofnięcie po 2 słabszych z ostatnich 3. Migracja z v1.6–1.7 (4 etapy): dawny 4 → 2, dawne 1–3 → 1 (znacznik `D.stv = 2`). Poziom LV[4] to „od 7 do 10” (bez „w głowie”); „do 20, w głowie” (LV[7]) działa jak dawniej. Po 2 pomyłkach chmurka znika i gra liczy razem. (Kod chmurki nad jedną grupą — `partRect`, `coverPart` — został, ale nie jest używany.)
- **Gwiazdki** (`starsFor` → `{b, g}`, pierwsza pasująca reguła): pomoc gry → 1 niebieska; do 5 albo ±1 → 2 niebieskie; trudne (odejmowanie z 6–10 co najmniej 4, „czego brakuje”, etap 2 zasłaniania, powyżej 10) → 2 złote; reszta → 1 złota. 3 niebieskie = złota (`BLUE_N`, v1.14; dawniej 5), 10 złotych = różowa; za skończoną rundę +2 złote (`ROUND_GOLD`, liczone w podsumowaniu). Zapis: `D.blue` (0–4), `D.blues` (wszystkie niebieskie), `D.bar` (złote 0–9), `D.stars` (wszystkie złote), `D.pink`.
- **Wygląd gwiazdek (v1.10, wybór autora: żetony z B + gwiazdki z A):** pucołowate, błyszczące gwiazdki SVG (`starSvg`, `mkStar(c, size)`, paleta `STAR_PAL`; `goldStar`/`blueStar`/`pinkStar`) — wszędzie: licznik, start, koniec rundy, loty. Miejsca na gwiazdkę w HTML to `<i class="cs" data-c="b|g|p">`, wypełniane w `startScreen()`.
- **Licznik w grze (v1.10):** trzy kolorowe żetony `.scount .chip[data-c]` stale między poleceniem a tacami (niebieskie `N/5`, złote `N/10`, różowe wszystkie; `drawCount`, `VIS = {b, g, p}` dogania zapis). Po zadaniu każda gwiazdka pojawia się duża nad działaniem z błyskiem i dźwiękiem, leci do żetonu, żeton podskakuje, liczba rośnie po doleceniu (`giveStars` → `starToChip`). Zamiana w tym samym miejscu: żeton świeci, lektor „Złota gwiazdka!” / „Różowa gwiazda!”, gwiazdka wyższego koloru przelatuje do sąsiedniego żetonu (`convert`; przy różowej konfetti). Ok. 0,9 s na gwiazdkę.
- **Nagłówek (v1.11):** domek, a obok to, co jest w rundzie (`drawOpName` wg `skills()`): „Dodawanie”, „Odejmowanie” albo „Dodawanie i odejmowanie” — bieżące działanie w kolorowej pigułce (niebieska / pomarańczowa), drugie przygaszone; zadanie „czego brakuje” ma fioletowe kółko „?” w pigułce. Pod spodem kółeczka zadań rundy (`.rinfo .rdots`, `drawProg`: puste, bieżące z żółtą obwódką, zrobione zielone).
- **Trudność u rodzica (v1.11, sekcja „Trudność” na górze panelu):** „Działania w rundzie” (`cfg.ops`: add / sub / both / auto; dawne „all” → „both”; „+ i −” dokłada „czego brakuje” po odblokowaniu), „Poziom startowy” (`cfg.start`, indeks `LV`, przyciski z przykładem `LV[i].ex`; `applyStart()` ustawia poziom wszystkich działań od razu i po resecie, dalej gra dobiera w górę i w dół; `autoMax` ≥ start), „Trzymaj ten poziom” (`cfg.hold`, zastępuje dawne `cfg.level`; migracja: stały poziom → start + hold), „Gra dobiera do” 10/20.
- **Bez powtórek (v1.11):** `G.used` — to samo działanie (klucz `+A,B` / `−A,B`) nie wraca w rundzie (`makeNums` losuje do 60 razy, przy za małym zakresie trudno); powtórki pomyłek (`D.err`) tylko spoza bieżącej rundy.
- Ekran startowy: licznik gwiazdek wyśrodkowany na dole, kłódka rodzica w lewym górnym rogu (✕ w Łatce jest w prawym). Działanie zmienia się co 3,6 s, „?” w różnych miejscach, po chwili zamienia się w odpowiedź (`demoTick`); licznik gwiazdek: niebieskie `N/5`, złote `N/10`, różowe wszystkie (`drawCounter`). Koniec rundy: duża gwiazda, podsumowanie (różowe, złote — razem z zamianą — i niebieskie z tej rundy, `G.cnt`) i duży przycisk „Dalej” (następna runda), bez domku; `wl-win` jak dotąd.
- Puchary ukryte: nie są przyznawane ani pokazywane, `D.cups` zostaje w zapisie (reset też go nie kasuje). Reset zeruje poziomy, etapy, postępy i gwiazdki.
- Na prośbę autora gra jest też kafelkiem w menu Gry Łatki: Łatka otwiera `liczenie/?embed=1` w ramce (`.wlFull`, `wlTryStart` w `js/games-menu.js`). Tryb osadzony (`EMBED`): ✕ na ekranie startowym → `postMessage("wl-close")`, koniec rundy → `postMessage("wl-win")` (nagroda dla pieska). Bez `?embed=1` gra działa jak dotąd.
- Osobny link: artefakt claude.ai https://claude.ai/artifact/87wNtrEtRfMCydvnjKTS3G (slug `39a7f1ce-470a-454d-b797-a3e9e4afce37`; kopia paczki z grafikami w `assets/`, ścieżki `../assets/` → `assets/`, bez `viewport-fit`, z `claude:search`), stan v1.15 — przy zmianach w grze opublikować go ponownie (`publish_files` ze slug). Upublicznia go autor przyciskiem „Share” na claude.ai.
- Pełny ekran: `goFull()` przy „Gramy” i „Dalej” na końcu rundy (nie w ramce Łatki — tam włącza go kafelek), wyłączany w panelu rodzica (`cfg.full`).
- Lektor: liczby 0–20 zawsze słownie (`NUM_PL`, `spoken()` w `say()`); zaklęcia przy znikaniu (`MAGIC`); przed wynikiem czyta działanie (`hintSpeech()`), po wyniku całe działanie i liczbę gwiazdek; koniec rundy po zakończeniu mowy i lotu gwiazdek. Własna kolejka mowy (`speakNow`, jedna wypowiedź naraz, czas zapasowy, `resume()`), bo kolejka Chrome potrafi się zaciąć; „▶ Test głosu” w panelu rodzica.
- **Ramka (v1.7):** gra w zaokrąglonym okienku z marginesami na kamerę i gesty: góra max(wcięcie, 7% wysokości), dół max(wcięcie, 5%), boki max(wcięcie, 3% szerokości) — `insets()`/`fit()`; wcięcie z `env(safe-area-inset-*)` przez ukryty `probe`, do testów `?safe=GÓRA,DÓŁ`. Tło wokół (`cfg.frame`, `applyFrame()`, klasa `f-*` na `<html>`, panel rodzica „Tło wokół gry”, albo `?ramka=swiat|system|czarne|biale`, zapamiętywane): domyślnie ciemniejszy kolor świata (`body.w-*`), „system” = biały/czarny wg motywu telefonu. `theme-color` dopasowany do tła.
- Grafiki, czcionka i ikona są jeszcze brane z `../assets/` (poza sklepem: `assets/sklep/`).
- **Sklep, Etap 1 (v1.13, biom „Pod wodą”):** różowy przycisk z torbą na starcie (pod „Gramy”) → ekran `.shop` (domek, tytuł, portfel złote/różowe, kafle 2×4 `.shopShelf`/`.shopCard`). Okienko zakupu `.buy`: puste gwiazdki-ramki + „Kupuję!”, przy braku — tyle pełnych, ile dziecko ma, i „Zbieram dalej!” („Brakuje ci jeszcze …”), kupione „Masz już!”. Zakup: gwiazdki lecą z portfela w ramki z liczeniem na głos, czary-mary, konfetti. Ceny 2/4/6, rzadki (delfin, różowa ramka) = 1 różowa; „Tańsze” = połowa w górę. Portfel `D.wallet {g,p}`, zakupy `D.own[id] = {g,p}`; migracja `D.wv` (portfel = dotychczasowe złote i różowe). `addGold` dolicza do portfela; wydawanie nie zmienia poziomów ani `D.bar`. Niebieskie nie do wydawania. Panel rodzica „Sklep”: Pokaż/Ukryj (`cfg.shop`), ceny (`cfg.cheap`), stan portfela, „Oddaj gwiazdki i wyzeruj zakupy” (dwa stuknięcia). Reset nauki zostawia zakupy. Grafiki: `propozycje/eksport-sklep.js` (node, własny zapis PNG) → `assets/sklep/podwoda.png` (8×64 px, piksel rysunku = 3 px). Test: `?portfel=G,P`, `WL.SHOP`, `WL.openShop()`. Motywy klawiatury — jeszcze nie.
- **Sklep v1.14 (uwagi autora):** przycisk sklepu to zaokrąglony różowy kwadrat 76 px z samą torbą (gwiazdki wychodziły poza pigułkę). **Portfel = licznik**: wydaje się złote z `D.bar` (0–9) i różowe z `D.pink`, `D.wallet` usunięty (`D.wv = 2`; dawniej portfel dostał wszystkie złote w historii — dziecko widziało 11 zamiast 1). Ceny: złote 1–5 (rybka 1, rozgwiazda 2, muszelka 3, krab 4, konik 5), potem różowe (żółw 1, ośmiornica 1, delfin 2; różowa ramka); „Tańsze”: złote połowa w górę, różowe 1. Lektor w sklepie milczy — mówi tylko przy braku gwiazdek („Brakuje ci jeszcze …”). Zwrot zakupów przelicza nadmiar złotych na różowe. Symulacja (złote na rundę z premią): 3–4 l. ok. 5, 4–5 l. ok. 5,6, 5 l. ok. 7,7, 6 l. ok. 10.
- **Sklep, Etap 0 (zrobiony):** `propozycje/sklep.html` — 3 układy (A półki, B wyspy, C kafle), 3 style „Pod wodą” (A pixel art z płaskiego SVG, B pucołowate SVG, C naklejki), 8 motywów klawiatury na żywo, ekonomia z symulacji na kodzie gry (złote na rundę: 3–4 l. ok. 2, 5 l. ok. 5, 6 l. ok. 8), 5 pytań. Gra bez zmian.
- **Sklep — pixel art (uczenie się stylu):** owoce w grze mają piksel rysunku = 3 px arkusza 64 px (siatka ok. 21×21), gruby czarny kontur, jaśniejsza lewa góra z białym błyskiem, ciemniejszy pas z prawej i na dole (motylki są drobniejsze, ok. 1–2 px). Generator: `propozycje/przedmioty.js` (wektorowe szkice 48 przedmiotów, 6 biomów × 8, rzadki na końcu) → `propozycje/pixel-arkusz.html` (siatka 21×21, głosowanie kolorów w blokach, kontur, cień, błysk) → `pixel-arkusz.png` (z podpisami) i `pixel-arkusz-czysty.png` (sama siatka). Zmiany względem `SKLEP.md`: Plaża bez powtórek z Pod wodą (łopatka, zamek z piasku, koło ratunkowe, skrzynia skarbów jako rzadka). Na ekranie ze stylami w `sklep.html` styl A jest jeszcze starą próbą — do podmiany, gdy autor wybierze pixel art.

## Do zrobienia
- Sklep: rysować pixel art ręcznie, biom po biomie (kolejność: Las, Plaża, Na wodzie, Powietrze, Boisko). Po każdym biomie pokazać autorowi zrzut i zapytać.
- Sklep: czekać na uwagi autora do v1.13 (miejsce przycisku, ceny, przebieg zakupu); potem motywy klawiatury i kolejne biomy (każdy: rysunki w `pixel-rys.js`, `SHEETS` w `eksport-sklep.js`, wpisy w `SHOP`). „Moja kolekcja” — Etap 3.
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
- **Stan pixel artu „Pod wodą”:** rybka v1 (9/10), rozgwiazda v1 (8), muszelka v1 (7), krab v9 (wybór autora: oczy na słupkach, szczypce V; v11 bez słupków odrzucony), konik v3 (8) / v5 (7), żółw v3 (łebek już nie ucięty), ośmiornica v1 (8), delfin v7 (v1.15: w skoku, łuk ciała, okrągłe czoło, dziób stopniem niżej z uśmiechem, płetwa ogonowa w poziomie; v1 wyglądał jak rekin). Zrzut: `propozycje/pixel-podwoda.png`.
- **Uwagi autora (dziennik):**
  - v0 (arkusz pikselowy): „całkiem do rzeczy”, ale nie do rozpoznania: rękawice, łopatka, zamek z piasku → przerysowane (rękawice: para dłoni z 4 palcami i kciukiem, mankiet; łopatka: uchwyt, trzonek, szufelka; zamek: 3 wieże z blankami, brama, okienka, flaga). Moje słabe: krab, żółw, konik, jagody, wiewiórka, kosz, bramka, ryba skacząca.
  - Autor woli sam przerabiać na pixel art z moich SVG; ode mnie: czytelne, płaskie szkice na czystym arkuszu (białe tło, kwadratowe komórki, rysunek na środku).
  - Krab: „z wycięciem, ale popraw” → v8; żółw: „łebek przycięty” (sięgał 21. piksela, kontur się uciął) → v3. Wniosek: zawsze sprawdzaj, czy nic nie dotyka krawędzi kratki (x 0 i 20).
  - Styl (gruby kontur, cień z prawej, biały błysk) — „wygląda całkiem nieźle”.
  - Krab v8: „szczypce jak serduszko, zrób szczypcowate; oczy bardziej widoczne” → v9 (V) / v10 (C) / v11. Wnioski: dwa zaokrąglone palce równej wysokości = serduszko; szczypce to szpiczaste końce (1 px), rozchylone w V, niesymetryczne. Oczy nie mogą być na tej samej wysokości co szczypce (robi się czarno-biała kratka) — lepiej czarne 2×2 z błyskiem na ciele. Przy lustrze (`map` z 11 znakami) popraw błysk prawego oka, żeby był też z lewej (`shine`).
  - Krab: autor wybrał v9 („oczy na słupkach i szczypce — okej”) i kazał wdrożyć cały biom → v1.13.
  - „Popraw tego delfinka” (v1 jak rekin) → v2–v7; wybrałem v7 (skok), wdrożony w v1.15 (`podwoda.png?v=2`).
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
