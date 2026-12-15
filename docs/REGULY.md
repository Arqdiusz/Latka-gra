# Łatka — reguły gry (wersja wyjściowa, do strojenia)

> **Uwaga o ścieżkach:** starsze paragrafy opisują układ sprzed v0.8.248 (`animacje/`, `tla/`, `ikony/`, `fonts/`, `animacje-ustawienia/`, `narzedzia/`). Dzisiejsze odpowiedniki — tabela w §63.

Wszystkie liczby są w kodzie w jednym miejscu (`js/game.js`): `BUBBLE_RULES`,
`NEEDS_DECAY`, `ACTION_EFFECTS`, `SAD_THRESHOLD`, `SAD_ALLOWS`. Zmieniamy je tam.

## 1. Dymki nad głową pieska

Zasada: **potrzeb w dymkach nie pokazujemy** — dziecko samo pilnuje statusów (paski u góry). Dymki to zabawa i informacja.

| # | Kiedy | Co pokazuje | Jak często |
|---|-------|-------------|------------|
| 1 | Smutny piesek (potrzeba ≤ 10%) | ikona najniższej potrzeby; **ikonka pulsuje**, po odmowie mocniej | cały czas, aż potrzeba wzrośnie |
| 2 | Leży kupka | kupka | co 20 s |
| 3 | Piesek sam biegnie do innego pokoju | ikona pokoju, cały czas w drodze | ciągle w czasie biegu |
| 4 | „Chęci” | piłka, motylek, kret, serduszko, bańki (kąpiel), uśmiechnięty piesek, kostka; motylek / kret częściej, gdy są na ekranie | co 22–38 s |

- Priorytet: smutek > kupka > chęć. Jeden dymek naraz.
- **Żadnych tekstów na dole ekranu** — wszystko mówią dymki. Odmowa z powodu kupki (czynność w zabrudzonym pokoju, gry, motylek): w dymku pulsuje kupka (bez „NIE”).
- Smutny piesek nie goni motylka (chyba że brakuje mu zabawy): smutna animacja + pulsująca potrzeba w dymku.
- Aport: po wejściu w zabawę i po dłuższym czekaniu dymek z pulsującą piłką („rzuć mi!”).
- Ikonka jest centrowana w „brzuszku” dymku (bez ogonka), liczonym z grafiki, a nie na środku pola grafiki.
- Serce / gwiazdka (głaskanie, sprzątanie) to reakcje na dotyk, nie podlegają tym regułom.

### Smutny piesek (≤ 10%)
- Stoi w miejscu i losowo zmienia smutne animacje (a02: „26. Smutek — siad i westchnienie”, „27. Smutek — głowa w dół”, „28. Smutek — obrażony tyłem”), po 2 cykle każda.
- Nie biega sam po domu i nie robi kupki.
- Zgadza się tylko na to, czego mu brak: jedzenie / woda / sen; przy nudzie aport i gry; przy brudzie kąpiel i szczotkowanie. Na resztę (inne czynności, gry, głaskanie, dotknięcie, strzałki) reaguje smutkiem — w 60% odwraca się tyłem (obrażony), w 20% wzdycha, w 20% spuszcza głowę — a ikonka w dymku mocniej pulsuje. **Bez komunikatów tekstowych** (dzieci jeszcze nie czytają).
- **Nie przechodzi do innych pokoi** (strzałki i przesunięcie palcem → smutna odmowa, strzałki przygaszone). Ruszy się dopiero po wybraniu w menu czynności, która zaspokaja jego potrzebę — wtedy sam idzie do właściwego pokoju.
- Ikona tej potrzeby na górze (czerwone kółko) pulsuje.
- Powyżej 10% nic nie jest blokowane (usunięte dawne blokady gier przy wodzie/śnie < 15% z tekstem na dole). **„NIE” (kręcenie głową, a02 #20) tylko przy pełnej potrzebie (≥ 95%)**: jedzenie, woda, sen, kąpiel/szczotkowanie — od razu, bez chodzenia do pokoju. Nie dotyczy zabawy: gry, aport i motylki działają zawsze.

### Samodzielne wycieczki pieska
- W drodze piesek ma dymek z celem: ikona pokoju.
- Gdy na ekranie jest kret, jeżyk lub motylek do złapania, piesek nie rusza w drogę (sprawdza ponownie co 3 s), a w czasie biegu nowe zwierzęta się nie pojawiają.
- Piesek nie biega już sam „po potrzebę” (dawny próg 33% usunięty).

## 2. Potrzeby — spadek w czasie (punktów na minutę)

jedzenie 0,65 · woda 1,0 · zabawa 0,8 · sen 0,55 · czystość 0,35.
Podczas snu wszystko spada o połowę, a sen rośnie o 12 pkt/min.
Przy 10% i niżej piesek jest smutny (patrz pkt 1).

## 2a. Kupka (z logiki, ale dość często — to część zabawy)

- **Najedzony** (jedzenie ≥ 85%): robi kupkę, gdy stoi spokojnie; jedzenie spada o 10–15.
- **Zwykłe trawienie:** co 2–4 min, o ile jedzenie ≥ 25%; jedzenie spada o 5–8.
- Po każdej kupce przerwa minimum 45 s.
- **Żart:** po posprzątaniu w 10% przypadków piesek po 5–10 s robi kolejną (jedzenie −3).
- Kupka leży na pierwszym planie, tuż pod linią podłogi pieska, za ogonem; kret jest przed nią.
- Stałe `POOP_*` w `js/game.js`.

## 3. Wpływ aktywności na statusy

| Aktywność | jedz. | woda | zabawa | sen | czyst. |
|-----------|:----:|:----:|:------:|:---:|:------:|
| Jedzenie | +28 | −3 | | | |
| Woda | | +35 | | | |
| Zabawa (po zakończeniu rzutów) | | −5 | +24 | −4 | −3 |
| Pojedynczy rzut piłki | | −2 | +5 | −1 | |
| Legowisko / kość (den) | −2 | −2 | +16 | | |
| Mycie (bańki) | | | | | +38 |
| Szczotkowanie | | | +5 | | +12 |
| Kretowisko / Krety na łące (minigry) | −4 | −5 | +26 | | −8 |
| Jeżyk i owoce (minigra) | | −3 | +24 | | −2 |
| Złapany motylek | | −1 | +6 | | |
| Sprzątanie kupki | | | | | +6 |
| Sprzątanie piachu po krecie | | | | | +2 |
| Sen | | | | +12/min | |

(Wartości w `ACTION_EFFECTS`.) Wszystkie statusy są ograniczone do 0–100.

## 4. Do rozważenia później
- głaskanie: +zabawa (teraz nic nie zmienia),
- jeżyk: osobna minigra (za jakieś 10 godzin),
- czy brudna łapka po kopcu / kupce ma wpływ na nastrój (serce),
- rzadsze dymki dla „śpiącej" pory dnia.

## 4a. Aport (rzucanie piłki)
- Piłkę trzeba **złapać palcem** (przy łapach pieska), pociągnąć i puścić. Piesek przynosi ją zawsze do punktu startowego.
- **Cały lot to jeden ciągły tor** (grawitacja, odbicia, toczenie po trawie) — w sąsiednim pokoju piłka leci dokładnie z tą samą prędkością co przy wylocie, nic nie jest podmieniane.
- Gra decyduje tylko o parametrach rzutu:
  - **kąt** — z palca, przycięty do maks. kąta progu; jeśli trzeba, zmieniony o kilka stopni (najpierw ±4°, potem dalej), żeby piłka pierwszy raz dotknęła ziemi dopiero w sąsiednim pokoju,
  - **tempo** — z siły (`BALL_TIERS`): mocniejszy rzut odgrywany jest w „szybszym świecie” (grawitacja × s², prędkość × s) — ten sam kształt toru, lot s razy krótszy,
  - **miejsce zatrzymania** w sąsiednim pokoju — z siły (± trochę losowości); prędkość wyrzutu dobiera bisekcja.

| Prędkość palca | Tempo s | Maks. kąt | Gdzie stanie w sąsiednim pokoju |
|---|---|---|---|
| < 330 px/s | lekki rzut — toczy się kawałek w tym pokoju | — | — |
| 330–750 | 1,0 | 60° | ok. 30% pokoju od wejścia |
| 750–1300 | 1,2 | 70° | ok. 42% |
| 1300–2000 | 1,42 | 78° | ok. 54% |
| > 2000 | 1,68 | 80° | ok. 64% |

- Piłka **zawsze ląduje w sąsiednim pokoju**: wylatuje z kadru w powietrzu, w sąsiednim pokoju ląduje (zawsze z widocznym odbiciem), toczy się chwilę i staje. Nigdy dalej, nigdy nie odbija się od ściany, nie staje przy granicy pokoju (margines 14%). Szczyt łuku najwyżej 640 px.
- Strefa wylotu (8 stref: lewo/prawo × nisko/środek/wysoko, góra-lewo/prawo) wynika z kąta, siły i miejsca puszczenia.
- Rzut w stronę, gdzie nie ma pokoju (koniec świata): piłka toczy się kawałek w tym samym pokoju.
- Test: 300 losowych rzutów (różne miejsca puszczenia, kąty, siły) — 0 błędów.
- Stałe `BALL_*` w `js/minigame-fetch.js`.

## 5. Gry
- Dostęp: pozycja „Gry” w menu kołowym albo puchar w górnym pasku sceny → ekran z kafelkami gier.
- Łąka to zwykła plansza świata (kret, jeżyk, motylki jak w ogrodzie i na podwórku).
- **Pamięć motylków**: wzór 3 s (motylki od lewej do prawej) → po łące latają motylki w 5 kolorach (poziom 1: po 2 sztuki, 2–3: po 3), klikamy kolory z wzoru po kolei. 3 poziomy: ⭐ = 3, ⭐⭐ = 4, ⭐⭐⭐ = 5 motylków. 3 serduszka na pomyłki. Wygrana = puchar + konfetti, nagroda jak w grze z jeżykiem (`ACTION_EFFECTS.memory`). Ukończone poziomy oznaczone pucharem na kafelku (localStorage).
- **Znajdź pary** (memory): ⭐ 4×3 (6 par), ⭐⭐ 5×4 (10 par), ⭐⭐⭐ 6×5 (15 par). Bez kar i bez czasu; niepasujące karty same się zakrywają (albo od razu przy następnym dotknięciu). Pula 37 obrazków (ikony gry, owoce/słodycze, motylki, jeżyk); kolejna gra unika par z poprzedniej. Nagroda `ACTION_EFFECTS.pairs`.

## 7. Dźwięki

- `js/audio.js` — dźwięki syntezowane w locie (Web Audio), bez plików; `sfx("nazwa")`. Ciche, miękkie (8-bit), kompresor na wyjściu.
- Kontekst audio odblokowuje pierwszy dotyk. Przycisk 🔊/🔇 (obok pełnego ekranu i na ekranie ładowania) wycisza; stan w `localStorage` (`soundMuted`).
- Dźwięki: tap (każdy przycisk), dymek/potrzeba, złapanie (motylek, owoc, bańka), kret, minus, karty (flip/para/pudło), kroki pamięci, wygrana/przegrana, piłka (rzut, odbicia), jeżyk, smutek, sprzątanie.
- Nowa gra = wołaj `sfx(...)` w miejscach trafień, kar i ekranu wygranej.

## 8. Pamięć motylków — rundy i ochrona przed "przelotem" kliknięć

- Jedna gra na wybranym poziomie = 3 rundy (`MEMO_ROUNDS`), każda z nowym wzorem i od nowa 3 szansami. Między rundami ~1,3 s „Brawo! Runda N z 3”. Puchar/konfetti dopiero po 3. rundzie; przegrana (0 szans) kończy całą grę.
- Kafelki poziomów (Pamięć motylków, Znajdź pary) ignorują kliknięcia przez 700 ms po otwarciu ekranu — dotyk z poprzedniego ekranu nie wybiera poziomu.

## 9. Wspólny wygląd przycisków mini-gier

- Kolor = znaczenie: **zielony** (`btnGreen`) — „Zaczynamy!”, „Zagraj ponownie”, „Jeszcze raz”; **niebieski** (`btnBlue`) — „Wybierz poziom”; **czerwony** (`btnRed`) — „Powrót”, „Wróć do pieska”, a w grze okrągły ✕ (prawy górny róg; w aporcie na dole).
- Wszystkie karty startowe: ikona, tytuł, opis, zielony start, czerwony powrót. Karty końcowe: puchar + konfetti, kolejność zielony → niebieski (jeśli są poziomy) → czerwony.
- Kretowisko ma czerwony ✕ zamiast strzałki; aport ma ekran startowy („Aport!”) i końcowy (puchar) jak pozostałe gry.
- Nowa gra = dodaj klasy `btnGreen/btnBlue/btnRed` do przycisków; reszta (rozmiar, ikony, cień) dzieje się w CSS na końcu `style.css`.

## 10. Czcionki

- Baloo 2 (tytuły, przyciski, liczniki, tekst na canvasie) + Quicksand (opisy, dymki), z Google Fonts (`<link>` w `index.html`, `display=swap`). Bez sieci działa czcionka systemowa.
- Zmienne `--font-head` / `--font-body` w `css/style.css`; canvas: `'Baloo 2', Nunito, system-ui, sans-serif`.

## 11. Pamięć motylków — czas i rekordy

- Licznik czasu (pastylka obok ✕) liczy tylko fazę „klikaj” (bez pokazywania wzoru i pauz), suma 3 rund. Zapis w `localStorage` (`memoTimes`): rekord i ostatni wynik osobno dla każdego poziomu.
- Karta wygranej: „Twój czas”, „Rekord · Poprzednio”. Naklejka „NOWY REKORD!” tylko gdy poprzedni rekord istniał i został pobity (pierwsze ukończenie poziomu ustawia rekord bez naklejki).
- Karta przegranej: „Jeszcze raz” (zielony), „Wybierz poziom” (niebieski), „Powrót” (czerwony).

## 12. Ochrona przed „przelotem” kliknięć

- `js/popup-guard.js`: przez 700 ms od pokazania karty (start, wygrana, przegrana, wybór poziomu/gry) klik w jej przyciskach jest ignorowany. Powód: dotyk, który otworzył kartę (np. ostatni motylek), kończył się kliknięciem w przycisk pod palcem i od razu startował nową grę.
- Działa dla wszystkich kart z klasami `.molePopup`, `.moleWinPopup`, `.memoLevels`, `.pairsLevels`, `.gamesFull`. Nowa karta w tych klasach jest chroniona automatycznie.

## 13. Znajdź pary — czas i próby

- Pasek pod tytułem: **Czas** (od pierwszego odkrycia karty do ostatniej pary), **Próby** (jedno odkrycie dwóch kart = 1 próba; idealnie tyle prób, ile par), **Pary** (znalezione / wszystkie).
- Dwa osobne rekordy na poziom: najkrótszy czas i najmniej prób, plus ostatni wynik (`localStorage`: `pairsRecords`).
- Karta wygranej: wynik, „Rekord”, „Poprzednio”. Naklejka: „REKORD CZASU!”, „REKORD PRÓB!” albo „NOWE REKORDY!” — tylko gdy poprzedni rekord istniał i został pobity.
- Wybór poziomu: tabelka Rekord/Ostatnio × Czas/Próby.

## 14. Tempo biegu między pokojami

- Bieg do wybranego pokoju (menu, autonomiczny): 320–340 px/s do sąsiedniego pokoju, a przy dwóch i więcej pokojach zawsze jedna prędkość 520 px/s. Strzałki i przesunięcie palcem też szybsze. Nogi pieska dopasowują się same (krok liczony z przebytej drogi).

## 15. Stłuczone naczynie (Aport)
- Rzut w PRAWO od 2. stopnia mocy (`BALL_TIERS[1..3]`, od v0.8.259) ma 30% (2. stopień) lub 60% (3. i 4.) szans, że piłka poleci o 1 pokój dalej (40% z tego: próba o 2; gdy nie ma toru → 1 pokój). Jedno naczynie naraz. (Do v0.8.258: tylko 3.–4. stopień i 20%.)
- Naczynie rozbija się w LEWEJ połowie pokoju lądowania (x 0,12–0,38), piłka dotacza się ZA nim (x ≥ 0,62). Brzęk `sfx("glass")` w chwili pierwszego kontaktu z ziemią, przed przybiegnięciem pieska. Skorupy: losowe z 4 (`animacje/naczynia.png`, 4×40 px), rysowane 109 px, podstawą 26 px poniżej linii pieska/piłki.
- Skorupy leżą od chwili, gdy pokój wchodzi w kadr; piłka pokazuje się dopiero, gdy toczy się za nimi (nie widać uderzenia w naczynie). Gdy piesek wbiega do tego pokoju: staje na x 0,46, siada tyłem (a02 „28. Smutek — obrażony tyłem”), w dymku pulsują skorupy (`say("dish")`), etap `dish-sad`. Dopiero po NAPRAWIE naczynia (§73: dotyk skorup lub ukryty `.dishAccess` → puzzle, wygrana → `dishFixed`) albo po porażce i automatycznym sprzątaniu (§76: ✕ w puzzlach → karta „Nie udało się” → `dishCleared`) cieszy się merdaniem ogona (a01 #22 „Radość z powrotem”, 2 cykle, dymek ⭐ 3,2 s) i od razu biegnie do piłki, podnosi ją i wraca (`dishResume`).
- `dishMess = {room, x, idx, shown}` zapisuje się w `save()` (tylko gdy `shown`). Naprawa naczynia: `ACTION_EFFECTS.dishFix` = zabawa +4, czystość +3 (do v0.8.258: czystość +2).
- `window.dishForce = N` wymusza próbę przerzutu o N pokoi (testy).

## 16. Tempo statusów (v0.8.161)
- Spadek na minutę (`NEEDS_DECAY`): jedzenie 1,1 · woda 1,3 · zabawa 1,2 · sen 0,8 · czystość 0,9 (było 0,65 / 1 / 0,8 / 0,55 / 0,35). Przy pełnych 100% piesek dojdzie do ≤ 10% w ok. 1,5–2 h zabawy.
- Karmienie ustawia jedzenie na 100%.
- Brudzenie przy zabawie (czystość za rundę/rzut): kret −14, jeżyk −7, zabawa −8, pary/pamięć −4, rzut piłką −3, motylek −2.

## 17. Brudne łapki (v0.8.162)
- `pawDirt` 0–100 (zapis w `save()`). Rośnie ~0,4/s w ogrodzie, na podwórku i na łące; po Kretowisku +30, po Jeżyku +15. Brudne łapki lekko obniżają czystość (−0,4/min od 35).
- Brud widać na łapkach pieska w każdej klatce (a01 i a02). Łapy: cienkie części sylwetki (sylwetka minus jej „otwarcie”) bez głowy z jasnymi końcówkami + małe jasne plamy (fikołek, leżenie na grzbiecie); grudka siedzi na pikselu łapy najdalszym od środka ciała w danej kolumnie. Poprzednio (tylko a01, najniższe piksele): `pawDirtDraw` rysuje grudki z każdej klatki (najniższe piksele sierści w kolumnach), bez osobnego arkusza. Szablon grudek jest wspólny dla wszystkich klatek (te same x, głębokość, kształt), więc gdy piesek stoi w miejscu, brud stoi w miejscu; rusza się tylko razem z uniesioną łapą. Mniej brudu = mniej grudek, znikają grupami.
- W domu (salon, kuchnia, łazienka) piesek z `pawDirt ≥ 45` gubi grudkę ziemi na podłodze co ok. 320 px PRZEBYTEJ drogi (maks. 4, `lumps`), każda −8 brudu; w staniu w miejscu nic nie zostawia. Dotknięcie grudki sprząta ją (+1,5 czystości).
- Czyszczenie: pozycja „Łapki” (szmatka) w menu kołowym → piesek idzie do łazienki i staje w miejscu (`paws-clean`). Przy czystych łapkach (< 3) piesek kręci głową „NIE” + szmatka w dymku. Brud jest podzielony na pasy wzdłuż łap (`pawLvl`, 14 px komórki arkusza); przeciągnięcie palca zciera pasy pod szmatką (0,0016 na px w zasięgu ±12 px, pojedynczy skok max 25 px), „plink” za każdy wytarty pas. Szmatka płynnie dogania palec; zanim dziecko dotknie, lekko kołysze się przy łapach. Czerwony ✕ przerywa (zostaje niewytarty brud).
- Gdy zniknie ostatnia grudka na bieżącej klatce: fanfary + konfetti + karta „Brawo! Czysty piesek!”, czystość +25, zabawa +6.
- W dymku „chęci” w domu pojawia się szmatka, gdy łapki są brudne.

### 17a. Brud na łapkach — siatka punktów (v0.8.166)
- Pozycje łap bierzemy z ręcznie narysowanych siatek `animacje/latka-animacje-0N-lapki-nos-ogon.png` (magenta = łapy, zielony = nos, niebieski = czubek ogona).
- `python3 narzedzia/szkielet.py` → `animacje-ustawienia/szkielet.json` (72 klatki × arkusz; nos i ogon zapisane na przyszłość).
- Animacje statyczne (łapy się nie ruszają) mają punkty przyklejone do 1. klatki (tolerancja 5 px), więc brud stoi w miejscu; w fikołku i przy uniesionej łapie jedzie za punktem.
- Klatka bez punktów łap = brak brudu. Po zmianie siatki uruchom skrypt ponownie.

## 18. Mini gra „Liczymy kostki” (v0.8.172)
- Plik `js/minigame-bones.js`, kafelek w menu Gry. Dodawanie lub odejmowanie w zakresie 10, cztery poziomy: do 5 / do 10 / trudny (do 10; gdy obie liczby wpisane, kostki znikają i wynik trzeba policzyć w głowie, bez timera; po dobrym wyniku wracają) / sprawdzian (do 10, bez kostek, w działaniu losowo brakuje jednej liczby: „? + 3 = 9”, „8 − ? = 5”). 5 działań = wygrana, nagroda `ACTION_EFFECTS.bones`.
- Przebieg: kostki spadają na dwa dywaniki → dziecko wpisuje liczbę na każdym (klawiatura) → pojawia się działanie (np. 5 + 2 = ?), → wpisuje wynik. Liczby wpisuje się prosto w pole: w „?” nad dywanikiem i w kratkę wyniku (działanie zostaje u góry dolnego panelu, klawiatura wysuwa się pod nim; bez osobnego okienka). Pomyłka = pole trzęsie się na czerwono. Po dobrym wyniku: fanfary (`sfx("win")`), sam fikołek w miejscu (a01 „05. Turlanie A”). Runda: piesek kopie (1×) i wykopuje kostkę, dopiero wtedy kostki spadają na dywaniki; stoi z kostką w pysku („05” 2×) i ją odkłada („06”) — albo wcześniej, gdy dziecko dotknie pierwszego „?”. „?” klikalne po spadnięciu ostatniej kostki. Nowa runda: piesek wraca na środek i kopie.
- Gra ma własne okno z łąką z mini gier (`tla/001-gry.png`); piesek jest rysowany na `.bonesCanvas` małym odtwarzaczem w `minigame-bones.js` (presety z JSON, przesunięcia klatek jak w silniku), pies z gry czeka pod nakładką. Animacje: kopanie → wykopanie → „05. Stoi z kostką, przechyla głowę” → „06. Odkłada kostkę” → a01 „17. Spokojne stanie” (arkusz `latka-animacje-03.png`, presety w `animacje-ustawienia/latka-animacje-03.json`), wpisywanie = a01 „04. Rozglądanie się”, dobra liczba = a01 „08. Uszy / mrugnięcie”, pomyłka = a02 „20. NIE — próba z powrotem”, dobry wynik = a01 „01. Skok” + „Radość z powrotem”, a potem znów wykopuje kostkę. Kostka nigdy nie pojawia się/znika z pyska nagle: jeśli piesek ją trzyma, przed reakcją najpierw ją odkłada. Wpisywane pole („?” dywanika lub kratka wyniku) jest większe i mruga.

## 19. Wspólna belka mini gier (v0.8.175)
- Klasa `.gBar` (css na końcu `style.css`): kremowy pasek 64 px u góry, tytuł po lewej (`.gBarTtl`), dodatki po prawej (np. czas), czerwony ✕ w rogu. Używają jej: Gry, wybór poziomu, Znajdź pary, Pamięć motylków, Kretowisko, Krety na łące, Jeżyk i owoce, Liczymy kostki. Bańki zostają bez belki (decyzja użytkownika).
- Panele rysowane na canvasie zaczynają się od y = 78 (pod belką).

## 20. Kret z kostką — zdarzenie w pokojach ogrodowych (v0.8.177)
- Plik `js/event-bone-mole.js`. Łąka, Ogród, Podwórko. Losowany na równi z innymi zwierzakami (`wlPick`: kret, kret z kostką, jeżyk, motylki), z tym samym tempem co zwykły kret; nigdy razem z innym zwierzakiem ani przy leżącym piachu po krecie (zwierzaki nie nachodzą na siebie).
- Start: piesek najpierw spokojnie odchodzi w stronę bliższej ściany (do 28% szerokości — cały widoczny, jak w zwykłym chodzeniu), a kret wychyla się po drugiej stronie środka (62% szerokości od ściany pieska), na torze pieska; chowa się i zostaje pulsujący kopiec (nieklikany znika po 2 min albo po wyjściu z pokoju). Jeśli piesek nie dojdzie pod ścianę w 8 s, kret i tak wychodzi.
- Dotyk kopca: piesek podchodzi od swojej strony, przodem do kopca, tak by ziemia z animacji kopania wypadła na kopcu; kopie (a03 „01”), wykopuje kostkę („02”), obraca się (kopiec zostaje za nim) i stoi z kostką na środku ekranu („05”), po ok. 0,6 s (do v0.8.262: 1,9 s; kopanie „01” trwa 1 obrót animacji — do v0.8.262 były 2 — §77) pojawia się karta „Piesek znalazł kostkę!” ze zmieniającymi się działaniami z pulsującym „?” (np. 2 + 1 = ?; 4 działania co 2,2 s) → „Liczymy!” otwiera „Liczymy kostki”, „Nie teraz” → odkłada kostkę („06”). Kopanie brudzi łapki (+5).
- DEV: przycisk „Kret z kostką”.

## 21. Brud i czystość (v0.8.178)
- Łapki brudzą się na zewnątrz ~0,15/s (ok. 11 min do bardzo brudnych). Gry: Kretowisko +15, Jeżyk +8, Liczymy kostki +8, kret z kostką +5.
- Czystość spada szybciej przy brudnych łapkach: tempo × (1 + brud/100), czyli do 2×.
- Udana kąpiel (bańki) = czystość 100 i czyste łapki (ścierka nie jest jedynym sposobem).

## 22. Zdarzenia a wycieczki pieska (v0.8.180)
- Gdy w pokoju jest zdarzenie (motylek do złapania, kret, jeżyk, kopiec z kostką — także czekający kopiec), piesek sam nigdzie nie wybiega (`worldBusy`).
- Motylka i kopiec z kostką da się kliknąć także w trakcie samodzielnej wycieczki pieska — kliknięcie ją przerywa (`eventTapOk`/`stopAutoTrip`).
- Czekający kopiec z kostką ma tę samą pulsującą, okrągłą ramkę co motylek.
- Po kostce zwykły kret nie wychodzi w tym pokoju przez 60–90 s.
- Bieg między pokojami: zawsze 300 px/s (v0.8.181; wcześniej 520/400 przez kilka pokoi).
- Arkusz a03 dostaje „meta” (ramka, głowa) liczone z pikseli przy starcie (dymki nad pieskiem, głaskanie).

## 23. Piesek kopie kostkę i odstęp między zdarzeniami z kostką (v0.8.192)
- Plik `js/event-bone-dig.js`. Rzadkie zdarzenie w Łące/Ogrodzie/Podwórku, losowane na równi z innymi zwierzakami (`wlPick` ma teraz 5 pozycji). Piesek sam kopie (a03 „01”), wykopuje kostkę (a03 „02”), stoi z nią (a03 „05”) do 18 s. W tym czasie wokół kostki pulsuje okrągła ramka.
- Dotyk kostki albo pieska otwiera tę samą kartę co przy kreciku z kostką („Piesek znalazł kostkę!”, przyciski „Liczymy!” i „Nie teraz”); piesek w tym czasie dalej stoi z kostką. Bez dotyku piesek po 18 s odkłada kostkę (a03 „06”) i wraca do swoich spraw.
- Na karcie (obu: kret i kopanie) stoi piesek z kostką (a03 „05”, klatki wyrównane stopami, bez drgania) zamiast ikony kostki (v0.8.193).
- Startuje tylko, gdy piesek stoi między 25% a 75% szerokości, nie jest smutny ani brudny, nie ma kupki ani piachu kreta; łapki +5 brudu.
- Wspólny odstęp `boneGapUntil` (`boneGapSet()` w `event-bone-mole.js`): kret z kostką, kopanie pieska i zakończona gra w kostki wyznaczają kilka minut bez następnego zdarzenia z kostką (po starcie ~2,5–3,5 min, po końcu ~3–5 min).
- Kret z kostką też jest rzadszy: pierwszy 60–150 s po wejściu do pokoju, kolejny po 4–6 min.
- Kopanie jest „zajętą sceną” (`worldBusy`, `wildlifeBusy`): nikt inny się nie pojawia, piesek nie rusza na wycieczkę.
- DEV: przycisk „Piesek kopie”.
- Dymek z kostką (v0.8.194): ok. 2 s po pokazaniu piesek biegnie do najbliższego pokoju ogrodowego (z innego pokoju lub w tym samym, na środek) i tam kopie (`boneWishStart`/`boneWishUpdate`). Kostka trafia do puli dymków tylko wtedy, gdy kopanie jest możliwe (po wspólnym odstępie, bez smutku). Chęć wygasa po 45 s.
- Po posprzątaniu kupy, piachu kreta, naczyń i po czystych łapkach w dymku jest serduszko (wcześniej gwiazdka).

## 24. Iskierki po sprzątaniu (v0.8.195)
- Grafika `animacje/star-check.png` (arkusz 2×2 po 64 px). `sparkleBurst(cx, cy, pts)` w `game.js`: w miejscu sprzątnięcia zapalają się po kolei 5 gwiazdek (~1,1 s), unoszą się i gasną; rysowane nad pieskiem (`sparklesDraw`).
- Wywołują je: `cleanPoop`, `cleanMoleDirt`, `dishFixed` po puzzlach (§73; dawniej `cleanDish`, duży wariant) i `cleanLump` (mały). Przy czystych łapkach (`pawsEnd(true)`) każda łapa dostaje małe iskierki po kolei (punkty łap ze szkieletu: `pawScreenPoints`).
- Uwaga: `clamp` w tej grze wymaga 3 argumentów (`clamp(v, min, max)`), bez domyślnych.
- Czyszczenie łapek (v0.8.196): każda łapka, która zrobi się czysta, dostaje iskierki od razu (pierwsza, druga, …) i „plink”. Blobs brudu mają numer łapy (`paw`), `pawsDone` pilnuje, które już świeciły.
- Karta „Brawo!” po łapkach pojawia się po ~0,9 s (żeby było widać ostatnie iskierki), z fanfarami i konfetti. Zamiast pucharu jest wesoły piesek („Radość z powrotem” a01, klatki wyrównane stopami), a przy jego łapkach mrugają iskierki (`pawsWinDogStart`).

## 25. Motylek do złapania — nowy przebieg (v0.8.197)
- Start: piesek spokojnie odchodzi pod bliższą ścianę (28% szerokości, jak przy krecie z kostką) i odwraca się do środka. Dopiero wtedy z przeciwnej strony nadlatuje motylek (przelot 9 s). Do tego czasu motylek czeka niewidoczny (`pending`), a scena jest zajęta. Jeśli piesek nie dojdzie pod ścianę w 8 s, motylek i tak leci.
- Okno klikania: pulsująca ramka tylko wtedy, gdy pościg jest wykonalny (`butterflyPlan`): motylek musi być jeszcze przed pieskiem (≥ 40 px), a złapanie musi wypaść w ciągu 2,5 s. W praktyce ok. 2,5 s.
- Po kliknięciu motylek zawraca i ucieka tam, skąd przyleciał (0,075 px/ms, spłoszony zygzak, „frrr”), a piesek biegnie za nim i łapie go w skoku (a02 „15”), potem motylek siada na nosie (a02 „18”) i odlatuje dalej w stronę ucieczki.
- Niekliknięty motylek przelatuje nad pieskiem i znika za ekranem.
- Poprawki (v0.8.198): piesek pod ścianą stoi jak zwykle, przodem do ściany (nie odwraca się do motylka), i w czasie przelotu nie spaceruje sam (`autonomous` wstrzymane). Po kliknięciu obraca się i biegnie za motylkiem (300 px/s). Ramka pojawia się wcześniej (~1 s): gdy motylek jest jeszcze daleko, ucieka wolniej (0,075 → 0,055 → 0,035 → 0,02 px/ms), żeby piesek zdążył; okno klikania ok. 3,4 s.

## 26. Brud na łapkach — okruchy zamiast siatki (v0.8.199)
- `pawDirtMake()`: każda łapa ma własny, stały wzorzec 34 okruchów (ziarno losowania zależne od numeru łapy). Okruchy leżą bez siatki, mają 2–4 px, czasem są podłużne i mają doklejony drobny okruszek innego koloru. Gęściej leżą przy samej łapie, rzadziej dalej, a ok. 25% „wspina się” w górę nóżki.
- Kolejność pojawiania się: od środka łapy na zewnątrz z dużą domieszką losowości, więc brud rozchodzi się nierówno, plamami. Progi (`thr`) są nadal rozłożone równo, więc każda łapa brudzi się w tym samym tempie.
- Okruch, który wypada poza pieska, jest przysuwany do łapy, a gdy i to nie trafia w psa, pomijany.

## 27. Brud na sierści i kamera na łapki (v0.8.200)
- Brud na sierści (`furLevel`, `furPixels`, `furOverlay` w `game.js`) liczy się z samej klatki, bez dodatkowych grafik. Zaschnięte błoto narasta od dolnych krawędzi (brzuszek, łapki od spodu, też spód ucha i podbródek) w górę, z plamistym brzegiem (szum na siatce 3 px) i jaśniejszymi okruchami. Obrys zostaje czysty.
- Zależy od czystości: przy 65 brudu nie ma, przy 15 i mniej jest najmocniejszy. 8 poziomów, każdy jako gotowa nakładka (cache). Kąpiel w bańkach (czystość 100) zmywa wszystko.
- (v0.8.209) Tymczasowe przyspieszenie czystości usunięte — tempo wg sekcji 29.
- Czyszczenie łapek: kamera lekko się zbliża (`pawsZoom`, ×1,25 od v0.8.203, wcześniej ×2,1; płynnie 0,6 s), kadr na całego pieska (łapki + głowa). Przybliżana jest cała scena (`.sceneZoom` = tło + canvas), więc dotyk szmatki trafia jak wcześniej (`pointerXY` liczy z przybliżonego prostokąta canvasu). Kamera wraca po zakończeniu lub po ✕.
- Szmatka (v0.8.201): arkusz `animacje/szmatka.png` (4×4 po 64 px, białe tło zdjęte do obrysu, iskierki i kreski ruchu zostały). Spokojnie, mało klatek (v0.8.202): 9 — czeka; 9↔10 — trze (dopóki palec przeciera łapki, 230 ms na klatkę); 14→15 — krótkie wyżymanie raz, gdy któraś łapka zrobi się czysta. Z arkusza usunięte też jasne resztki tła przy rogach obrysu (iskierki i kreski ruchu zostały). Rozmiar 48 px sceny (scena jest przybliżona ×1,25).
- Czyszczenie łapek na grzbiecie (v0.8.203): piesek leży na plecach z łapkami do góry („11. Na grzbiecie”, a01). Spokojnie klatka 39, co jakiś czas wierci się (40) (`PAWS_LIE`, `pawsLie`). Gdy łapka zrobi się czysta — krótkie, gęste wiercenie 39↔40 (130 ms, 0,52 s; klatka 45 odrzucona w v0.8.204), po ostatniej wstaje do „Radość z powrotem” i karty „Brawo!”. Szmatka (v0.8.204) czeka nieruchomo na podłodze pod pieskiem z pulsującą białą ramką (jak przy piłce), po dotknięciu idzie za palcem; rozmiar 72 px sceny. Strefa szmatki sięga wyżej (do GROUND−140).
- Szmatka i czas czyszczenia (v0.8.205): szmatka to jedna klatka (9) bez przeskakiwania klatek. Przy tarciu delikatnie kołysze się ±7° (płynnie narasta i gaśnie), a gdy łapka zrobi się czysta, lekko „podskakuje” (+8% przez 0,3 s). Rozmiar 90 px sceny. Czyszczenie trwa zawsze tyle samo, niezależnie od brudu: tempo ścierania `pawsRate = PAWS_WIPE_RATE × pawDirt/100`, każdy pas schodzi po ~800 px drogi szmatki (ok. 1,5× dłużej niż wcześniej).

## 28. „Czysty piesek” — merdanie i kilka mignięć (v0.8.206)
- Koniec czyszczenia łapek i koniec kąpieli: zamiast „Radość z powrotem” (podskoki) piesek spokojnie stoi i merda ogonem (`WAG` = a01 63/27, 240 ms na klatkę).
- Wokół całego pieska mignie po kolei 10 iskierek (`TWINKLE_PTS`, `twinkleDraw`): każda raz, przez ~2 s, potem nic już nie mruga. W scenie (`bodyTwinkleT`), na karcie „Brawo!” po łapkach i na karcie po kąpieli. Na karcie po łapkach nie ma już ciągle mrugających iskierek przy łapach.
- Kąpiel (`bubbleWinShow` w `minigame-bubbles.js`): otrząśnięcie raz → mignięcia → stanie z merdaniem (zamiast pętli rozglądanie ↔ siad).
- Iskierki przy każdej czyszczonej łapce w trakcie czyszczenia zostały (krótkie, jednorazowe).
- Poprawki (v0.8.207): na karcie piesek jest wyrównany do ramki pierwszej klatki (wcześniej ramka zmieniała się z ogonem i piesek skakał 1–2 px na boki); merdanie wolniej (300 ms). Przy szorowaniu co ~0,2 s pojawia się przy szmatce jedna mała iskierka. Gdy łapka zrobi się czysta: duży błysk (miękkie białe światło 0,35 s + 5 dużych gwiazdek, `sparkleBurst(..., flash = true)`).
- Panel DEV (v0.8.208): wiersze „Brud łapek” (`pawDirt` 0–100) i „Brud sierści” (0–100, przeliczane na czystość: 0% przy czystości ≥ 65, 100% przy 15), ±20 jak inne potrzeby (`devGet`/`devSet`).

## 29. Sesja 15 minut, potrzeby i blokada rodzica (v0.8.209)
- Plik `js/session.js`. Sesja = 15 min gry, liczone tylko gdy gra jest otwarta i widoczna (`sessionTick` z `updateNeeds`). Stan w localStorage `latka-sesja-v1` (`played`, `locked`).
- Spadek potrzeb na minutę (`NEEDS_DECAY`): jedzenie 4,5, woda 6, zabawa 5, energia (sen) 6,3, czystość 3. Energia spada równo od 100 do ~5% w 15 min; przy ≤10% (czerwone) piesek jest smutny (siedzi tyłem) i chce spać. Pozostałe potrzeby: w trakcie sesji trzeba pieska nakarmić, napoić, pobawić się i umyć.
- Drzemka w trakcie sesji (`NAP_MS` 25 s, `NAP_GAIN` +4%): piesek sam się budzi — ziewa i przeciąga się (a02 „08”), potem wraca do swoich spraw. Energii przybywa tylko symbolicznie, a czas sesji i tak płynie.
- Koniec sesji: po 15 min albo gdy energia spadnie do 3%. Trwająca zabawa (mini-gra, aport) może się dokończyć, najdłużej 2 min. Piesek zasypia, pokazuje się ekran „Piesek śpi” (śpiący piesek w legowisku, a02 „07”).
- Odblokowuje tylko rodzic: działanie z mnożenia 6–9 × 6–9 (zła odpowiedź = drgnięcie i nowe działanie). Blokada zostaje po odświeżeniu strony.
- Nowa sesja po odblokowaniu: energia 100%, jedzenie/woda/zabawa 75%, czystość 80%, czyste łapki, licznik od zera. Tak samo przy pierwszym uruchomieniu.
- DEV: „Sesja (min)” ±5, przyciski „Blokada rodzica” i „Nowa sesja”.

## 30. Częstsze zdarzenia i sensowne dymki (v0.8.210)
- Zdarzenia w ogrodzie wracają szybciej: motylek po 8–20 s (było 12,5–30), jeżyk 8–18 s (było 12–27), kret 6–15 s (było 7,5–22,5). Kret z kostką i kopanie: pierwsze 30–90 s / 45–110 s po wejściu do pokoju, kolejne po 2–3 min; wspólny odstęp z kostkami 1,5–2,5 min (po starcie 1,5–2 min).
- Dymki z chęciami mają sens: gdy któraś potrzeba spada poniżej 40% (żółta), w 60% dymków piesek pokazuje tę najniższą (jedzenie, woda, piłka, sen, kąpiel). Kąpiel (bańki) pojawia się tylko przy czystości < 50%, piłka tylko przy zabawie < 75%.
- Przy samej ścianie (głowa < 84 px od krawędzi) dymek się nie pojawia — czeka, aż piesek odejdzie (przy krawędzi dymek przygasa).

## 31. Szczekanie (v0.8.211)
- Klatki: arkusz 03, klatki 25–30 (z grafik użytkownika: przeniesione na ich siatkę pikseli 10,24 px, ok. 44×41, i przeskalowane ×2,73 do wielkości stojącego pieska; ustawione jak a01 63 — lewy brzeg x=4, stopy y=116). Tułów i nogi zawsze z jednej klatki (F4), z pozostałych tylko głowa — nic nie drga. 25 = zamknięty pysk, 26 = „hau”, 27 = wesołe (pysk otwarty), 28 = uśmiech z zamkniętymi oczami, 29 = mrugnięcie, 30 = mały pysk (grzeczne). Punkty łap w `szkielet.json` (a03, klatki 25–30) — brud na łapkach działa.
- Animacje (a03): „07. Szczeknięcie »Hau!«” (25,25,26,25,25; 150 ms), „08. Wesołe hau” (130 ms), „09. Grzeczne hau — prośba” (140 ms). Podwójne „hau, hau” = dwa razy „07” pod rząd.
- Dźwięki (`audio.js`, synteza): `bark` (zwykłe), `barkHappy` (wyżej, krócej), `barkSoft` (ciche). Grają na klatce, w której pysk się otwiera (`barkParts`).
- Kiedy: dymek „szczekanie” → „hau, hau”; dymek z potrzebą (< 40%) → grzeczne hau (prośba); dotknięcie pieska → w 35% wesołe hau zamiast zwykłej reakcji; samo z siebie ok. 5% samodzielnych zachowań → „hau” lub „hau, hau”. Nie szczeka śpiący, smutny ani schowany (`bark()`).
- Ekran blokady (v0.8.212, wybrany wariant 2): dla dziecka same obrazki, bez tekstu — śpiący piesek w legowisku z małym dymkiem (ikona snu), pod nim w pionie: zegar z zielonym plusem („więcej czasu”) → strzałka w dół → pulsujący obrazek rodziców (bez tła, tylko poświata). Ikony z arkusza ikon: thought, sleep, clock, plus, parents, lock. Mnożenie dla rodzica jest schowane pod kłódką w prawym dolnym rogu (okienko „Dla rodzica”: informacja o 15 minutach, działanie, „Odblokuj”, „Zamknij”).
- Zasada pracy: przed każdym wdrożeniem trzy propozycje do wyboru.

## 32. Nowe menu „Liczymy kostki” (v0.8.213)
- Wygląd jak karta kreta „Piesek znalazł kostkę!”: jasna karta na przyciemnionej grze, u góry piesek z kostką (a03, to samo co na karcie kreta), tytuł „Piesek znalazł kostkę!”. Bez okrągłych przycisków i bez ✕ — wyjście to czerwony „‹ Wróć”.
- Dwa duże kolorowe działania z zapisem, bez kostek: niebieskie „3+2=?” (Dodawanie) i pomarańczowe „5−2=?” (Odejmowanie), kratka „?” przerywana; wybrane ma żółtą obwódkę i ✓, niewybrane jest wyblakłe.
- Poziom: rozwijana belka (nazwa + kropki + duża niebieska strzałka). Dotknięcie rozwija listę czterech poziomów pod belką (bez podpisów), wybór zwija ją z powrotem.
- Pod belką: „Dodajemy i odejmujemy kostki. Policzymy razem?”, potem zielony „▶ Liczymy!” i czerwony „‹ Wróć”. Wszystko blisko siebie (karta ma wysokość zawartości, wyśrodkowana).
- Ochrona przed „przelotem” kliknięć (700 ms) działa jak dotąd.
- v0.8.214: karta wyboru nie ma paska przewijania (`overflow: visible` — wspólna reguła `.moleCard` dawała `overflow-y: auto`); lista poziomów jest niższa (wiersze 38 px), więc w całości mieści się w karcie.

## 33. Liczenie kostek — klawiatura od początku i przełączanie dywaników (v0.8.215)
- Klawiatura jest widoczna od początku rundy (przyciemniona i nieaktywna, gdy żadne pole nie jest wybrane — np. gdy piesek jeszcze kopie). Znika dopiero po poprawnym wyniku, żeby zrobić miejsce na „Dalej”, i wraca z następną rundą.
- Gdy kostki spadną, sam jest wybrany lewy dywanik: jego „?” jest większe i mruga, drugie stoi spokojnie. Dotknięcie drugiego dywanika w dowolnej chwili przełącza pisanie na niego; to, co było wpisane (jeszcze niezatwierdzone), wraca do „?”.
- Po zatwierdzeniu liczby sam wybiera drugi dywanik; po obu liczbach pokazuje działanie i od razu wybiera kratkę wyniku (można ją też dotknąć ponownie).
- Piesek się rozgląda tylko, gdy jakieś pole jest wybrane (nie przez całą rundę).

## 34. Poziomy liczenia kostek wg zakresu sumy (v0.8.216)
- Łatwy: sumy 2–6, Średni: 4–8, Trudny: 6–10 (zawsze z kostkami), Sprawdzian: 6–10 bez kostek, brakuje jednej liczby. Chowanie kostek (stary „Trudny”) wypadło.
- Dodawanie: losuje się sumę z zakresu, potem pierwszy składnik (1…suma−1). Odejmowanie: liczba, od której odejmujemy, jest z zakresu poziomu, odjemnik od 1 do tej liczby −1.
- Ta sama para nie wypada dwa razy z rzędu. Sprawdzone 400 losowań na poziom i działanie — wszystko w zakresie.

## 35. Wpisana liczba zostaje po przełączeniu dywanika (v0.8.217)
- Liczba wpisana w „?” zostaje na swoim dywaniku, gdy dziecko przełączy się na drugi (bez zielonego OK). Po powrocie można ją poprawić (⌫) albo zatwierdzić. OK nadal sprawdza tylko aktualnie wybrane pole.
- v0.8.218: jedno zielone OK sprawdza wszystkie dywaniki naraz. Dobre zostają zielone, złe mrugają na czerwono i wracają do „?” (wybrane jest wtedy pierwsze złe). Jeśli obie liczby są dobre — od razu pokazuje się działanie. Wynik działania nadal zatwierdza się własnym OK.

## 36. Nowy wybór poziomu: Pamięć motylków i Znajdź pary (v0.8.219)
- Ekran wyboru poziomu to jasna karta na przyciemnionej grze (jak okienko kreta i menu kostek). W lewym górnym rogu pastylka z ikoną i nazwą gry: „Pamięć motylków” (ikona motylka) i „Znajdź pary” (ikona kart/pamięci).
- U góry karty pas trawy z pościgiem: piesek biegnie (a01 „02. Bieg”, klatki 3,4,9,10) i goni motylka (losowy kolor, klatki z `CFG.motyle`). Rysuje to `js/level-pick.js` (jedna pętla, sama się zatrzymuje, gdy ekran jest zamknięty).
- Poziomy to duże, wyśrodkowane przyciski: gwiazdki, nazwa, rekord i ostatni wynik (w Parach dwa wiersze: rekord i ostatnio — czas · próby); puchar za ukończony poziom w rogu. Na dole czerwony „‹ Wróć” (zamiast kółka ✕).
- Ochrona przed „przelotem” kliknięcia (700 ms) bez zmian.
- v0.8.220: wybór poziomu ma w tle ogród z mini gier (`tla/001-gry.png`), u góry belkę gry (ikona + nazwa, bez ✕ — wychodzi się „Wróć”), a pod nią jasną kartę. Zamiast pasa trawy z pościgiem piesek robi animację w miejscu na jasnym tle: w Pamięci motylków siedzi i obserwuje fruwającego motylka (a02 „17. Motyl — obserwowanie na siedząco”), w Znajdź pary patrzy w górę, jakby się zastanawiał (a01 „16. Patrzenie w górę / łapa”). W Znajdź pary na przyciskach tylko liczba par (6 / 10 / 15 par), bez „4 × 3”.

## 37. Liczymy kostki — gra sama dobiera poziom (v0.8.221)
- Koniec z wyborem poziomu i działania. Ekran startowy to karta „Piesek znalazł kostkę!” (piesek, „Liczymy!”, „Wróć”, mała kłódka dla rodzica). Z karty kreta „Liczymy!” startuje od razu grę.
- `js/bones-adapt.js`: trzy umiejętności z osobnymi poziomami — dodawanie (5 poziomów: sumy 2–4, 2–6, 4–8, 6–10, 6–10 z chowaniem kostek), odejmowanie (te same zakresy), „czego brakuje” (3 poziomy: 2–6, 4–8, 6–10). Zadania lecą wymieszane w jednej grze.
- Start: same dodawania. Odejmowanie odblokowuje się, gdy dodawanie ≥ poziom 3 (sumy 4–8); „czego brakuje” gdy dodawanie ≥ 4 i odejmowanie ≥ 2. Odejmowanie i „brakuje” są zawsze o stopień niżej niż dodawanie (do końca drabinki dodawania).
- Poziom rośnie po 4 dobrych zadaniach z rzędu, spada po 2 złych w ostatnich 3. „Dobre” = najwyżej 1 pomyłka i odpowiedź w 25 s. ~20% zadań to wyzwanie o stopień wyżej (nieudane nie karze), ~25% to powtórka pomyłek, które wracają, dopóki nie pójdą dobrze. Ta sama para nie wypada dwa razy z rzędu.
- Rozróżnianie działania: dodawanie niebieskie (tytuł, znak „+”, linia pod belką), odejmowanie pomarańczowe; przy zmianie działania napis „Teraz odejmujemy!” / „Teraz dodajemy!”, przy pierwszym razie „Nowość: odejmowanie!” / „Nowość: czego brakuje?”.
- Stan w localStorage (`latka-liczenie-v1`).
- Ekran dla rodzica (`js/bones-parent.js`): kłódka na ekranie startowym → mnożenie → poziomy umiejętności (kropki, zakres, % bez pomyłek, średni czas), pomyłki do powtórki oraz tabela „Czy dziecko chce liczyć?” (7 dni i razem): gra zaproponowana (kret z kostką), rozpoczęta, dokończona, „Nie teraz”, „Wróć” na ekranie startowym, ✕ w trakcie gry. Przycisk „Zacznij liczenie od nowa” (dwa dotknięcia) zeruje poziomy, statystyka odmów zostaje.

## 38. Liczymy kostki — okienko „Nowość” dla dzieci, które nie czytają (v0.8.222)
- Gdy gra odblokuje nowe działanie, pierwsze zadanie z nim poprzedza okienko na pół ekranu: dymek pieska z trzema przykładami po kolei (zmiana co ~2,3 s, kropki pod spodem), pod pieskiem plakietka z nazwą i znakiem — „Odejmowanie ( − )” (pomarańczowa) albo „Czego brakuje ( ? )” (fioletowa) — i duży zielony przycisk OK. Dźwięk „good” przy pokazaniu.
- Odejmowanie: `5 − 2 = 3` (wynik na zielono). „Czego brakuje”: `3 + [?] = 5` z pustym polem w ramce.
- Okienko pokazuje się tylko raz na umiejętność: po OK zapisuje się `adapt.seen.sub/miss` (localStorage). „Zacznij liczenie od nowa” w widoku rodzica zeruje też to, więc okienko wróci przy ponownym odblokowaniu.
- Po OK startuje normalne zadanie. Zamiast banera „Nowość: odejmowanie!” jest teraz to okienko; baner „Teraz odejmujemy!/Teraz dodajemy!” przy zmianie działania został.
- `.bonesNews` jest w ochronie przed „przelotem” kliknięcia (700 ms); ✕/zakończenie gry zamyka okienko i zatrzymuje animacje.

## 39. Czyste łapki — pasek postępu (v0.8.223)
- Podczas czyszczenia łapek szmatką u góry sceny jest kremowa plakietka jak przy kąpieli: ikonka łapki + zielony pasek (bez tekstu). Plakietka chowa na czas czyszczenia serduszko samopoczucia.
- Pasek idzie za prawdziwym postępem: 1 − (grudki jeszcze widoczne ÷ grudki na starcie), nigdy się nie cofa; po ostatniej grudce 100% i fanfary. Przerwanie ✕ chowa pasek, zostaje tyle brudu, ile nie wytarto (bez zmian).
- Ikona `icons.paw`; stan: `pawsTotal`, `pawsProg`, `pawsBadgeSet()`, widoczność w `updatePawsUi()`.

## 40. Liczymy kostki — karta startowa z opisem gry zamiast pieska (v0.8.224)
- Karta „Liczymy kostki!” ma dwa kafelki jak Pamięć motylków: (1) dwa talerze z kostkami i znak „+” między nimi — „Policz kostki na talerzach”; (2) przykład `2 + 1 = 3` z zielonym znaczkiem ✓ — „Wpisz wynik i dotknij OK”. Pod spodem: „Raz dodajemy, raz odejmujemy — gra sama dobiera.”, zielone „Liczymy!”, czerwone „Wróć”, kłódka rodzica w rogu.
- Pieska z tej karty usunięto (piesek został w okienku „Nowość” i na karcie kreta). Kostki z `icons.bone`.

## 41. Karty startowe gier — kafelki z obrazkami i większy „start” (v0.8.225)
- Wszystkie gry mają teraz na karcie startowej dwa kafelki z obrazkami (dobrze ✓ / źle ✗ albo dwa kroki):
  - Krety na łące i Znajdź 10 kretów: cały kret (✓ „stukaj”) / w połowie schowany (✗ „nie stukaj”) — klatki z arkusza kreta (preset „alert” i połowa „wychodzenia”).
  - Znajdź pary: dwie takie same karty (✓ „para zostaje”) / jabłko i kostka (✗ „karty się chowają”).
  - Aport: piłka ze strzałką „złap i pociągnij” / piłka w locie „puść — piesek biegnie”.
- Przyciski kart startowych: zielony „Zaczynamy!/Liczymy!” 50% większy (102 px wysokości, 29 px napis; na karcie liczenia 90 px), czerwony „Wróć do pieska/Wróć” o 25% mniejszy (45 px).

## 42. Pamięć motylków — poziomy z motylkami zamiast gwiazdek (v0.8.226)
- Na kafelkach poziomów zamiast gwiazdek są różnokolorowe motylki (tyle, ile ma poziom: 3, 4, 5; zielony, żółty, czerwony, fioletowy, niebieski) — większe niż gwiazdki (~58 px).
- v0.8.227: poprawna polszczyzna na poziomach: „3 motylki”, „4 motylki”, „5 motylków”.
- v0.8.228: puchar ukończonego poziomu stoi w linii z napisem („5 motylków 🏆”), nie w rogu — nie nachodzi na motylki ani wyniki. Sprawdzone z rekordami i pucharami na 440×880 i 360×640.

## 43. Ekrany końcowe — ogród zamiast przyciemnienia (v0.8.229)
- Wszystkie okna końcowe (`.moleWinPopup`: „Brawo!”, „Prawie się udało!” w każdej grze) mają pod sobą nieprzezroczyste tło ogrodu (`tla/001-gry.png`), które zasłania grę razem z jej paskiem i czerwonym ✕. Dzieci nie mają już czego naciskać w rogu — wychodzi się tylko dużymi przyciskami („Zagraj ponownie”, „Powrót”). Zmiana tylko w CSS (jedna reguła).

## 44. Ekran wczytywania i ekran startowy (v0.8.230)
- **Wczytywanie:** piesek biegnie po ogrodzie z gry; tło zapętlone z dwóch obrazów odbitych lustrzanie (`tla/petla-niebo.png`, `tla/petla-trawnik.png`) — niebo przesuwa się wolno, trawnik szybko (efekt głębi). Zielony pasek postępu pod spodem.
- **Logo** „Mój mały / JAMNICZEK” (czcionka Ranchers z Google Fonts, z awaryjną Baloo 2), wycentrowane, litery JAMNICZEK różnej wielkości, kolor #8a7358, biała poświata i cień, bez tła; kołysze się ±1° i lekko unosi. Szerokość „JAMNICZEK” sama dopasowuje się do ekranu.
- **Przejście (gra gotowa):** ogród zwalnia, piesek hamuje (bieg → chód), robi fikołka w łuku i ląduje na środku ekranu; pasek zamienia się w duży przycisk „Kontynuuj” (przy pierwszym uruchomieniu bez zapisu: „Graj”), po lądowaniu pojawia się mały czerwony „Zacznij od nowa” (tylko gdy jest zapis).
- **Ekran startowy** może trwać długo: piesek losowo (bez powtarzania tej samej zabawy z rzędu) łapie motylka, kopie kostkę, rozgląda się, ziewa, drapie się, otrząsa, siada; co jakiś czas znów rusza biegiem (ogród znów się przesuwa, ~3,5 s) i staje. Co 7–15 s przez ekran przelatuje motylek.
- **„Zacznij od nowa”** → ostrzeżenie „Cały postęp w grze zniknie i nie da się go przywrócić” z dużym zielonym „Nie, wracam” i małym czerwonym „Tak, zacznij od nowa”. Kasuje zapis gry, potrzeby, liczenie, poziomy pamięci i par (rekordy też) i odświeża stronę. Blokada czasu dla rodzica (`latka-sesja-v1`) i wyciszenie dźwięku zostają.
- **Pełny ekran:** „Kontynuuj/Graj” od razu włącza pełny ekran (ten sam gest); mały przełącznik w lewym górnym rogu (przekreślony = wyłączony, zapamiętany w `latka-fullscreen`) pozwala to wyłączyć. Dawny przycisk „Graj w oknie” zniknął.
- Zapis gry powstaje dopiero po naciśnięciu „Kontynuuj/Graj” (`window.gameStarted`) — samo otwarcie i zamknięcie ekranu startowego nie tworzy zapisu.

## 45. Czcionka osadzona i ruch pieska na ekranie wczytywania (v0.8.231)
- **Ranchers w grze:** plik `fonts/Ranchers-Regular.ttf` (+ licencja `fonts/OFL.txt`), `@font-face` na początku `css/style.css`, `<link rel="preload">` w `index.html`. Z Google Fonts zostały tylko Baloo 2 i Quicksand — logo nie zależy już od sieci.
- **Piesek na wczytywaniu/starcie rysowany jak w grze** (a nie surową klatką): łapy na linii gruntu klatki (113 z 128 px), skala 2,35×0,7 (bieg ×1,04), przesunięcia klatek z `config.json`. Koniec z podskakiwaniem (bobem) — rytm daje sama animacja.
- **Klatki biegu i marszu zależą od przebytej drogi** (36 px / 13 px na klatkę, jak w grze); trawnik przesuwa się z prędkością pieska względem ziemi (bieg 70 cqw/s, marsz 15,6 cqw/s), niebo 5× wolniej — łapy nie „ślizgają się”.
- **Przejście bez fikołka i skoku:** bieg → hamowanie → marsz (ogród dalej płynie) → ogród staje, a piesek idzie na środek z tą samą prędkością → staje → zabawy. Ponowny bieg na ekranie startowym: krok → marsz → bieg → marsz → stop.
- Motylek na nosie liczony tą samą geometrią co piesek.

## 46. Ekran startowy — animacje wzięte z gry (v0.8.232)
- Zestaw zabaw pieska na ekranie startowym (losowo, bez powtórki z rzędu): **stoi** (a01 „17. Spokojne stanie”), **merda ogonem** (WAG), **kopie kostkę** (a03: kopanie, wykopanie, zabawa), **przechodzi w inne miejsce** (krótko — marsz 60 px/s, dalej — bieg 300 px/s, z obrotem w stronę celu, jak `route()` w grze), **łapie motylka**. Usunięto zabawy spoza gry (siad, ziewanie, drapanie, otrząsanie).
- **Łapanie motylka** to ten sam scenariusz co event w grze, bez klikania: piesek idzie pod ścianę (28%/72% szerokości), odwraca się, z drugiej strony leci motylek (linia y=200, sinus ±13 px, 9 s przez ekran), zawraca i ucieka (0,075 px/ms, 700 ms, zygzak) dokładnie w punkt znacznika pierwszej klatki pogoni, piesek skacze (a02 „15. Motyl — skoki i pogoń”, przesuw o 0,1 szerokości), motylek „przyklejony” do zielonego znacznika klatek (a02 „18. Motyl — ląduje przy nosie”), potem odlatuje (1 s). Rozmiar motylka w evencie 96,5 px, trzepot 180 ms/2 (spłoszony /3).
- **Motylki-tło** jak w grze: wlot z lewej/prawej/góry po łuku, „pijane” dryfowanie w pasie nieba (marginesy 44 px, y 104–176), losowy wylot; rozmiar 96 px; jeden naraz, nowy co 5–12 s (w grze 12–30 s).
- Piesek rysowany odbiciem lustrzanym (jak `drawDog`) z geometrią znaczników liczoną dla obu kierunków.

## 47. Świat do krawędzi okna, szklane pastylki i łukowe menu (v0.8.233)
- **Tło pokoju na całe okno (384×768, grafiki 768×1536):** nowa warstwa `.world` (z-index −1, pod całym interfejsem) zawiera `.roomTrack` z grafikami `tla/pelne/00N.png`. Środek 1100 px (y 212–1312) to dawna scena (grafika 768×1024 powiększona do wysokości sceny, jak w `object-fit: cover`), góra 212 px i dół 224 px są dorysowane. Płótno z pieskiem, HUD i strzałki zostały w dawnej scenie (550 px) — **współrzędne gry się nie zmieniły**.
- **Dorysowywanie bez odbić lustrzanych:** ściana = płaski kolor + romby ze sprite'ów pokoju rozrzucone na nowo (min. odstęp), podłoga drewniana = bloki desek między łączeniami w innej kolejności i z przesunięciem poziomym, łazienka = kolejny rząd płytek z perspektywą (skala wokół środka), niebo = gradient + chmury z oryginału w nowych miejscach, trawa = blok przesunięty poziomo, dobrany wg najmniejszego szwu. Pliki zapisane jako PNG 256 kolorów (ok. 300 KB).
- **Kamera łapek (`pawsZoom`)** przybliża też `.world` (ten sam ruch w układzie całego okna: `ty' = ty + 106·(1−Z)`).
- **Statusy:** pasek `.status` przezroczysty; każda potrzeba na własnej szklanej pastylce (62 px, ikona 46 px). **Menu:** dok przezroczysty, pod menu szklany łuk (koło o średnicy 336 px, środek poza dołem ekranu) i trzy białe strzałki-łuki sugerujące obrót; przyciski mniejsze (85 px, ikona 66 px, rozstaw 0,22 szerokości), menu niżej (`translateY(46px)`).
- Dalej bez zmian: HUD sceny (pokój, serce, puchar, pełny ekran, dźwięk), strzałki pokoi, gry i okna.

## 48. Menu kołowe — prototyp obracającego się koła (v0.8.234)
- Ikony menu jadą **po okręgu** (promień 98 px, środek koła tuż pod dolną krawędzią ekranu: x = środek, y = 790 w oknie gry), jeden krok = 52° obrotu; przesunięcie palca = długość łuku (`spacing = R·krok`), więc ikona idzie dokładnie za palcem. Reszta logiki karuzeli (3 sloty, zanikanie, przyciąganie) bez zmian.
- **Strzałki** (7 łuków co 52°, więc zawsze któreś widać) i **zębatka** (pierścień 24 zębów tuż wewnątrz szklanego łuku) obracają się razem z kołem: `ArcCarousel.render()` ustawia na dock zmienną CSS `--wheel` (pozycja karuzeli), a CSS obraca `rotate(calc(var(--wheel) * -52deg))`.
- Szklany łuk: koło 292 px (promień 146). Ikony pozostają pionowo (bez przechylania), żeby były czytelne.

## §49 Prototyp koła menu (`kolo.html`)
- Osobna strona poza grą (nie rusza `index.html`): https://arqdiusz.github.io/Latka-gra/kolo.html – służy do strojenia koła przed przeniesieniem do gry.
- Koło: białe, przezroczyste szkło; małe, subtelne strzałki; mała zębatka w piaście (napęd, kręci się szybciej od koła); cały moduł (szkło, znaczniki, strzałki, zębatka, ikony) obraca się łapiąc koło w dowolnym miejscu.
- Panel ⚙ (suwaki: promień, kąty, rozmiary, przezroczystości) + „Pokaż ustawienia” (JSON do przeniesienia do gry).
- Ikony do prototypu: `proto/*.png` (64×64, wyciągnięte z gry).

## §50 Koło menu w grze (v0.8.235)
- Ustawienia z `kolo.html` przeniesione do gry: szkło R=133 (środek 192,774, biel .32), ikony R=85 / 77 px / krok 56°, małe strzałki (.4), zębatka R=35, 12 zębów, przełożenie 0.9, bez znaczników na obrzeżu.
- Cały moduł kręci się kątowo: koło łapie się w dowolnym miejscu szkła (`ArcCarousel.inWheel`, listener na `.dock`), kąt palca względem środka = kąt koła; wybieg z prędkością i dociągnięcie do ikony; stuknięcie w ikonę nadal uruchamia / obraca.
- `--wheel` kręci strzałki (−56°/poz.) i zębatkę (−50.4°/poz.).

## §51 Ekran wczytywania — bieg po środku i fikołek (v0.8.236)
- Piesek od początku biegnie na środku ekranu (dogX = 50). Gdy gra jest gotowa: fikołek („05. Turlanie A”, klatki 9,7,15,16,21,43,1,8 po 190 ms, jeden obrót), a przez cały obrót ogród zwalnia do zera (ease). Potem stoi i przechodzi w zabawy; przycisk „Kontynuuj/Graj” (i „Zacznij od nowa”) pojawia się po fikołku.
- Usunięte fazy hamowania i marszu na środek.

## §52 Świat w pasach nad i pod grą + serduszko wyżej (v0.8.237)
- Wysokie telefony (np. 19,5:9) miały szare pasy nad i pod grą (gra ma stałe 384×768 = 1:2). Tła pokoi są teraz 768×2136 (`tla/wysokie/00N.png`, zastępują `tla/pelne/`): po 150 px świata gry nad i pod układem (ściana z rombami / niebo z chmurami w górę, podłoga / trawa / kafelki w dół — przesunięcia, bez odbić). Wystarcza do proporcji ok. 2,78:1.
- `#game { overflow: clip visible }` — w poziomie przycinamy (sąsiednie pokoje), w pionie świat wychodzi w pasy. `.world` top/bottom −150 px, `transform-origin: 0 150px` (zoom łapek bez zmian).
- Ekran wczytywania: niebo i trawnik też sięgają w pasy (`.ldScene` top −150 px, `.ldLawn` bottom −150 px).
- Rząd z serduszkiem (wanna/pokój, pasek serduszka, puchar, pełny ekran) podniesiony o 18 px (top −9 px), wycisz 39 px, piłeczki aportu 34 px. `.scene` przycina przez `clip-path: inset(-24px 0 0 0)` zamiast `overflow: hidden`.

## §53 Łazienka — płytki po przekątnej (v0.8.238)
- Dorysowana podłoga łazienki (`tla/wysokie/006.png`) liczona prawdziwą perspektywą z oryginału: punkt zbiegu y = −365 (w px sceny 2×), szerokość płytki 0,1406·(y+365), rzędy v = A − 21930/(y+365) (rzędy coraz wyższe ku dołowi). Próbkowane są dwa ostatnie pełne rzędy oryginału naprzemiennie, więc plamki idą po przekątnej (jak na oryginale), a fugi są proste, bez schodków.
- Obrazki tła dostają `?b=N` (wersja grafik) — po przemalowaniu podbić, żeby telefon nie trzymał starej wersji.

## §54 Koło menu na samym dole ekranu, większe (v0.8.239)
- Środek koła = dolna krawędź prawdziwego ekranu (połowa koła widoczna). `resize()` liczy `--bleed` = pas świata widoczny pod układem 768 (0–150 px) i ustawia go na `#game`; dock rośnie w dół o `--bleed`, karuzela czyta go w `measure()` (wheelY = 104 + bleed).
- Szkło R = 184 px (8 px od krawędzi), ikony R = 120, 84 px (obrazek 66), krok 56°; strzałki tuż wewnątrz brzegu (R 172, łuk 22°), zębatka R = 40. Łapanie koła: promień 194 px.
- `#game` ma `overflow: visible` (clip psuł trafianie palcem poniżej 768); sąsiednie pokoje przycina `.world`.

## §55 Większe ikony na kole (v0.8.240)
- Ikony proporcjonalne do koła i wygodne dla 3-latków: przycisk 100 px (obrazek 78), promień ikon 122, krok 62° (boczne ikony 80 px po zmniejszeniu, ~25 px przerwy). Strzałki obracają się −62°/poz., zębatka −55,8°/poz.

## §56 Gry i okna do krawędzi ekranu (v0.8.241)
- Na wysokich telefonach gry sięgają pasów nad i pod układem 768 (`--bleed`), bez zmiany układu samych gier:
  - ekrany gier (Kretowisko, Krety na łące, Jeżyk, Motylki, Pary, Liczymy kostki, bańki): warstwa `::before` z tłem sięga w pasy — łąka `tla/wysokie/001-gry.png` (001-gry + 150 px nieba nad i trawy pod, chmury rozrzucone, trawa przesunięta), bańki: ten sam gradient wody;
  - belki gier `.gBar` przedłużone kolorem do górnej krawędzi (box-shadow), dolne panele liczenia kostek do dolnej;
  - przyciemnienia i okna (popupy, „Brawo!”, ostrzeżenia, blokada rodzica) — samo pudełko w pasy (treść na środku ekranu);
  - listy (Gry, poziomy) — pudełko w pasy + padding o tyle samo.

## §57 Koniec gry z poziomami → ekran wyboru poziomu (v0.8.242)
- Motylki i Pary: z okien wygranej/przegranej usunięty przycisk „Wybierz poziom”. Zostają „Zagraj ponownie”/„Jeszcze raz” i „Powrót”, a „Powrót” prowadzi do ekranu wyboru poziomu (nagroda za wygraną jak wcześniej). Do pieska wraca się z ekranu poziomów („Wróć”).

## §58 Przyciski końca gry ujednolicone + karta przegranej w Motylkach (v0.8.243; zastępuje §57)
- Wszędzie: „Zagraj ponownie” / „Jeszcze raz” → w grach z poziomami (Motylki, Pary) ekran wyboru poziomu, w pozostałych od razu nowa gra; „Powrót” → wyjście z gry do pieska. Bez osobnego „Wybierz poziom”.
- Motylki, przegrana: zamiast tańczących motylków jeden smutny (przechylony, przygaszony) motylek w kolorze tego, którego zabrakło, z czerwonym ✕ w miejscu zielonego ✓ z karty wygranej; tytuł czerwony „Ups! Nie udało się”, tekst „Motylek odleciał. Spróbuj jeszcze raz!”.

## §59 Ładowanie grafik: jedno pobranie, pamięć przeglądarki (v0.8.244)
- Usunięty cache-bust `?t=<czas>` z `loadImage()` — przeglądarka zachowuje grafiki między wizytami (wcześniej ~3,1 MB pobierane przy każdym wejściu). Zamiast tego adres grafiki ma wersję grafik: `window.ART_V` (inline w `index.html`, przed `loader.js`), dopisywana jako `?a=N`. **Zmieniasz/przemalowujesz plik graficzny → podbij `ART_V` o 1** (zmiana samego kodu nie wymusza ponownego pobrania grafik).
- Ekran wczytywania i gra używają TYCH SAMYCH obiektów `<img>` (`window.artImgs`, adres z `artUrl()`): arkusze `a01`, `a02-X`, `a03` i motyle są pobierane raz (wcześniej dwa razy, 1,8 MB). Loader ładuje teraz `motyle-new.png` (jak gra) zamiast identycznej kopii `motyle-001-animacje.png`.
- Tła pokoi: z góry ładowane są właściwe `tla/wysokie/00N.png` — pokój startowy i sąsiednie (czekamy na nie), pozostałe po starcie w tle (2,5 s po „Graj”). Stare `tla/00N.png` (768×1024) zostają w repozytorium jako źródła/archiwum, ale nie są już pobierane. `roomSVG()` używa tego samego adresu (`roomSrc()` + `artUrl()`), więc nie ma drugiego pobrania.
- `a03`, `naczynia`, `star-check`, `szmatka` dołączone do wspólnej, równoległej partii wczytywania (wcześniej ładowały się po kolei na końcu).

## §60 Czcionki osadzone, bez Google Fonts (v0.8.245)
- Baloo 2 i Quicksand są teraz u nas: `fonts/Baloo2-VF.woff` (45 KB) i `fonts/Quicksand-VF.woff` (35 KB) — czcionki zmienne (waga płynnie: Baloo 400–800, Quicksand 300–700) przycięte do łaciny z polskimi znakami i znaków używanych w grze (cudzysłowy „ ”, „–”, „…”, strzałki itp.). Pełne źródła: `fonts/zrodla/*.ttf`, licencje OFL: `fonts/OFL-Baloo2.txt`, `fonts/OFL-Quicksand.txt`.
- `@font-face` na początku `css/style.css`, preload trzech czcionek w `index.html`; usunięte `preconnect` i arkusz Google Fonts (zero zewnętrznych żądań: gra działa offline, nic nie blokuje pierwszego wyświetlenia, adres IP dziecka nie trafia do Google).
- Canvas rysuje wagę 900 → przy czcionce zmiennej Baloo 2 to 800 (tak samo jak wcześniej, gdy Google serwował do 800).
- Nowy znak spoza zestawu (np. inny alfabet) → przyciąć ponownie ze źródeł w `fonts/zrodla/` (fonttools `pyftsubset`).

## §61 Grafiki w WebP (v0.8.246)
- Wszystkie grafiki używane w grze są teraz **bezstratnym WebP** (`.webp` obok oryginalnego `.png`, piksele identyczne — sprawdzone porównaniem każdego pliku): arkusze animacji pieska (`latka-animacje-01/02-X/03`), zwierzęta (`kret`, `hedgehog`, `hedgehog-game`, `motyle-new`), piłki, bańki, `star-check`, `wrong-check`, `naczynia`, `szmatka`, atlas ikon `ikony/latka-ikony`, `inne/kupka`, tła pokoi `tla/wysokie/001–006`, łąka gier `tla/001-gry` i `tla/wysokie/001-gry`, pętla ekranu startowego `tla/petla-niebo`, `tla/petla-trawnik`, `tla/001`. Razem 5,7 MB → 4,1 MB (−28 %), arkusze i tła ok. −25…40 %.
- Ścieżki w `data/config.json`, `js/game.js`, `js/loader.js`, `js/minigame-hedge.js` i `css/style.css` wskazują na `.webp`. **Pliki PNG zostają w repozytorium jako archiwum/źródła** (nic nie skasowano); gra ich już nie pobiera. `roomSrc()` zamienia `tla/00N.png` z konfiguracji na `tla/wysokie/00N.webp`.
- WebP działa na wszystkich aktualnych telefonach (iOS 14+, Android/Chrome); gra i tak wymaga iOS 16+ (jednostki `cqw`).
- **Nowa/przemalowana grafika:** zrób PNG jak dotąd, potem przekonwertuj bezstratnie (Pillow, bez nowych bibliotek):
  `Image.open("x.png").save("x.webp", lossless=True, quality=100, method=6, exact=True)` (`exact=True` zachowuje kolor w przezroczystych pikselach), wpisz ścieżkę `.webp` w kodzie/konfiguracji i podbij `ART_V` (§59), jeśli podmieniasz plik o tej samej nazwie.

## §62 Sprzątanie martwego kodu (v0.8.247)
Usunięte tylko to, co sprawdzone jako nieużywane (grep po `js/`, `index.html`, `css/`, także dynamiczne wywołania i komentarze):
- `game.js`: `previewSwipe`, `settleSwipe` (podgląd przeciągania pokoi był wyłączony; gest „swipe” → `stepRoom()` **działa dalej**), wszystkie warunki `phase === "swipe-preview"` (faza nigdy nie była ustawiana), stałe `NEED_GENITIVE`, `BUTTERFLY_SPEED`.
- `minigame-fetch.js`: `ballExitIndex`, `worldOf`, `BALL_ZONES` (opis stref w komentarzu zastąpiony prawdziwym opisem toru). `minigame-memory.js`: `memoShuffle`.
- CSS: `.ballCard`, `.loadTitle`, `.pairsTileStats*`, `.bonesMenuDog`.
- `data/config.json` (−495 linii): `config.a01/a02` (nadpisywane na starcie plikami z `animacje-ustawienia/`), `config.version/activeTab/reference`, nieużywane pola `config.ui` (`name, preview, needs, statusSize, menuSize, bubbleIcon, menuGroup, topH, bottomH, heartMode`), `assets.butterflies`, `cleanup`. Zostają `config.ui` (`cols, rows, map, bubbleType, bubbleSize, bubbleSymbolSize`), `assets`, `meta` (ramki a01/a02), `bubbleCenters`.
- Panel DEV (5 stuknięć w serduszko) **zostaje** — decyzja właściciela.
- Nie ruszone celowo: zdublowane selektory w CSS (49 selektorów w kilku miejscach) — kolejność reguł jest częścią kaskady, scalanie bez pełnego przeglądu wizualnego grozi zmianą wyglądu.

## §63 Nowy układ katalogów, archiwum, README (v0.8.248)
Przeniesione przez `git mv` (historia plików zachowana), nic nie skasowane. Gra pobiera tylko `assets/` i `data/`.

| Było | Jest |
|---|---|
| `animacje/*.webp` (arkusze, zwierzęta, piłki, bańki, `star-check`, `wrong-check`, `naczynia`, `naczynia-cale`, `szmatka`) | `assets/sprites/` (te same nazwy) |
| `inne/kupka.webp` | `assets/sprites/kupka.webp` |
| `ikony/latka-ikony.webp` | `assets/ui/latka-ikony.webp` |
| `tla/wysokie/00N.webp` | `assets/backgrounds/rooms/00N.webp` (ścieżki w `data/config.json → assets.rooms`, `roomSrc()` bierze je wprost) |
| `tla/001-gry.webp`, `tla/wysokie/001-gry.webp`, `tla/001.webp` | `assets/backgrounds/games/meadow-games.webp`, `meadow-games-tall.webp`, `meadow-room.webp` |
| `tla/petla-niebo.webp`, `tla/petla-trawnik-sciezka.webp` (od v0.8.252) | `assets/backgrounds/start-sky.webp`, `start-lawn-sciezka.webp` |
| `fonts/*` (czcionki, OFL) | `assets/fonts/` (pełne źródła TTF: `source/fonts/`) |
| `animacje-ustawienia/*.json` | `data/animations/` |
| PNG z `animacje/`, `ikony/`, `inne/`, `tla/` | `source/` (te same podkatalogi i nazwy) |
| `narzedzia/*` | `tools/` |
| `REGULY.md`, `AUDYT.md` | `docs/` |
- `archive/` (nieużywane, zostaje jako archiwum): `workflows/` (stare `latka-menu.yml`, `latka-update-once.yml` — poza `.github/workflows/` nie mogą się uruchomić; GitHub Pages publikuje z gałęzi bez nich), `kolo/` (prototyp koła `kolo.html` + `proto/`), `settings/` (nieużywane `Latka-ustawienia.json`, `latka-animacje.json`), `animacje/` (stare `motyl-1/2`, `motyle-001*.png`).
- Nowe narzędzie `tools/png-to-webp.py` (mapowanie `source/` → `assets/`, bezstratnie, z kontrolą pikseli; `--all` = wszystko). Edytor animacji przyjmuje też pliki `.webp`. `szkielet.py` i `tlo-gry.py` czytają/zapisują w `source/`.
- Nowa grafika → patrz §61 i `README.md` (PNG do `source/`, `png-to-webp.py`, wpis w `MAP`, ewentualnie podbicie `ART_V`).

## §64 Podział `game.js` na pliki tematyczne (v0.8.249)
- Dawny `js/game.js` (4190 linii) rozcięty na 13 plików `js/game-*.js` **dokładnie w kolejności kodu** (złączenie fragmentów = oryginał, sprawdzone). Pliki nie są modułami: dzielą jeden zasięg globalny, tak jak dotąd, a w `index.html` ładują się jeden po drugim w tym samym miejscu, w którym był `game.js` (**kolejność tagów `<script>` jest istotna**). Każdy plik zaczyna się od `"use strict";`.
- Sprawdzenie parserem (acorn): żaden kod wykonywany przy wczytaniu nie woła funkcji z późniejszego pliku (jedyny ślad — `resize()` → `stopPetting()` — jest za warunkiem `gesture`, który przy starcie jest pusty).
- Zawartość:

| Plik | Zawartość |
|---|---|
| `game-state.js` | stan gry, stałe, obiekty DOM, ustawienia startowe |
| `game-needs.js` | smutny piesek, dymki życzeń/myślenia, potrzeby (spadek, efekty akcji, zapis), grudki w domu, zapis gry, odmowy |
| `game-rooms.js` | `resize`, animacja (`setAnim`…), pokoje (`roomSVG`, `buildRooms`, `setRoom`), pasek statusu, menu |
| `game-engine.js` | bramki (`casual`, `locks`), kolejka animacji (`startQueue`…), aktywności, podróże (`arrowTravel`, `route`), `action`, `react` |
| `game-dog.js` | szczekanie, głaskanie, `drawDog`, brud na sierści i łapkach |
| `game-paws.js` | czyszczenie łapek szmatką w łazience |
| `game-input.js` | trafianie w obiekty, kupka, obsługa dotyku (`pointer*`) |
| `game-autonomy.js` | samodzielne zachowania (pula `IDLE_POOL`) i wycieczki, harmonogram zdarzeń w tle, motylek do złapania |
| `game-wildlife.js` | motylki w tle, kret i kopce, naczynia (rysowanie, `dishFixed`), jeżyk i owoce |
| `minigame-puzzle.js`, `minigame-puzzle-easy.js` | puzzle: wspólna część (obrazki, rekordy, wybór poziomu, karty) + przesuwanka (TRUDNE); łatwe klasyczne puzzle z wypustkami (§77) |
| `minigame-feed.js` | karmienie „Miska pieska”: mini gra (zamówienie, worki, miarka, miska) i jedzenie z miski w kuchni w warstwach (§81, §82) |
| `minigame-water.js` | picie „Woda dla pieska”: mini gra (karafka, belka z wodą i uciekającym polem, suwak) i picie z miski w kuchni — dwie wersje animacji (§88) |
| `game-bubbles.js` | rysowanie dymków i ikon, iskierki |
| `game-draw.js` | mignięcia „czystego pieska”, `draw()`, `loopFrame()` |
| `game-boot.js` | wczytywanie grafik, `boot()`, nasłuchiwacze globalne, haczyk testowy `window.gameTest` |
| `game-dev.js` | panel deweloperski (5 stuknięć w serduszko → przycisk DEV) |
- Stary plik zostaje w `archive/game-monolit-v0.8.248.js`. W starszych paragrafach „`js/game.js`” = jeden z plików `game-*.js` (szukaj funkcji po nazwie: `grep -n "function nazwa" js/game-*.js`).
- **Nowy kod** dopisuj do pliku o pasującej tematyce; nowy plik `game-*.js` dodaj w `index.html` w odpowiednim miejscu kolejności (przed `session.js`), ze `"use strict";` na początku. Kod wykonywany przy wczytaniu (np. `$(".x").onclick = …`) może wołać tylko funkcje z tego samego lub wcześniejszych plików.

## §65 Ikona gry na ekranie głównym (v0.8.250)
- Ikona: **główka jamnika z serduszkiem na niebie** (wariant B wybrany przez właściciela spośród trzech). Podpis pod ikoną: **„Jamniczek”** (`short_name` w manifeście i `apple-mobile-web-app-title`; pełna nazwa „Mój mały jamniczek”). Nazwa wewnętrzna gry („Łatka”, tytuł karty, repozytorium) bez zmian — decyzja właściciela.
- To nie aplikacja ze sklepu ani zakładka: zwykły skrót na ekranie głównym, który otwiera tę samą stronę we własnym oknie (bez paska przeglądarki). Gra nadal ładuje się z internetu (grafiki z pamięci przeglądarki), **bez service workera i bez trybu offline** — decyzja: przy ciągłych zmianach groziłoby to graniem w starą wersję.
- Pliki: `manifest.webmanifest` (`display: standalone`, `orientation: portrait`, kolor `#6bc3f7`), `assets/icons/` (`icon-192`, `icon-512`, `icon-maskable-512` — mniejszy pies, żeby Android mógł przyciąć do koła, `apple-touch-icon` 180 px, `favicon-32`) i znaczniki w `<head>` `index.html`. Ikony składa `python3 tools/make-icons.py` z grafik gry (klatka 20 pieska, serce z atlasu ikon, niebo ze startu) — zmiana wyglądu = edycja skryptu i ponowne uruchomienie.
- Dodawanie na telefonie: iPhone/iPad — Safari → Udostępnij → „Dodaj do ekranu początkowego”; Android — Chrome → menu ⋮ → „Zainstaluj aplikację” / „Dodaj do ekranu głównego”. Robi się to raz na urządzenie.
- iPhone: `apple-mobile-web-app-status-bar-style: default` (treść zaczyna się pod paskiem statusu). `black-translucent` NIE — pasek zegara/notch zasłoniłby górne paski gry (brak obsługi `safe-area-inset-*`). Jeśli biały/czarny pasek u góry przeszkadza — to jedyne miejsce do dopracowania.

## §66 Płynne wczytywanie i kolor paska systemowego (v0.8.251)
- **Przyczyna zacinania na ekranie startowym:** pod koniec wczytywania gra tnie arkusze animacji na ok. 290 klatek. Robiła to w jednym ciągu: dekodowała duże WebP-y na głównym wątku, a z każdej klatki osobno czytała piksele (`getImageData` ×~290). Na wolniejszym telefonie to ok. 1 s bez ani jednej klatki animacji — pieseczek na ekranie startowym „zamierał”. (Pomiar: procesor spowolniony 4× — najdłuższy ciągły blok pracy ~1035 ms → ~190 ms, najgorsza klatka ~1083 ms → ~115 ms.)
- **Poprawka (`js/game-boot.js`, `js/loader.js`):**
  - grafiki dekodowane przed użyciem (`Image.decode()`) — dekodowanie poza głównym wątkiem; `loadImageNow` czeka na `decoded()`;
  - arkusz czytany **raz** (`sheetPixels` + `framePixels`: jeden pas `getImageData` na rząd klatek zamiast wywołania na każdą klatkę);
  - co 6 klatek oddajemy sterowanie przeglądarce (`yieldUI()` = `setTimeout 0`), a także przed większymi krokami (ikony dymków, `toDataURL`), żeby animacja na ekranie startowym mogła się narysować;
  - `loader.js` dekoduje swoje klatki z wyprzedzeniem (`im.dec`), `cell()` nie rysuje, dopóki obraz nie jest zdekodowany.
- **Piksele bez zmian** — sprawdzone testem: wszystkie klatki a01/a02/a03 (razem ~290) bajt w bajt takie same jak przed zmianą, markery motylka (a02) te same. Zostaje niewielki, nieusuwalny koszt pierwszego parsowania skryptów (~0,1–0,4 s na wolnym telefonie).
- **Niebieski pasek na dole** (ekran z ikony, Android): to obszar poza stroną (pasek gestów), który system maluje kolorem z manifestu. Zmieniono `theme_color` i `background_color` w `manifest.webmanifest` oraz `<meta name="theme-color">` z nieba `#6bc3f7` na kolor trawy `#a5d35e` (najczęstszy kolor trawnika), bo na dole ekranu jest trawa. **Skrót trzeba usunąć i dodać ponownie** — Android czyta manifest w chwili dodawania.
- Gdyby pasek mimo to zostawał: ostatnia deska ratunku to `"display": "fullscreen"` (ryzyko: wcięcie kamery/pasek gestów mogą zasłonić dół ekranu).

## §67 Nowy trawnik na ekranie startowym — ścieżka (v0.8.252)
- Poprzedni trawnik (jednolity, rzadkie blade kępki na kratce, odbity lustrzanie, pół-rozmiarowe piksele, poziome szwy na łączeniu z niebem i przy powtórzeniu w pionie) zastąpiony kaflem **C – piaszczysta ścieżka** wybranym przez właściciela spośród trzech propozycji (A – kwiecista łąka, B – trawnik w pasy, C – ścieżka). Piesek biegnie i siedzi na ścieżce, wokół trawa z plamami, kępkami (3 rozmiary — większe bliżej dołu), koniczynkami i gromadkami kwiatków.
- **Zasady kafla:** „grube piksele” 192×152 powiększone ×8 → 1536×1216 (ten sam rozmiar piksela co niebo `petla-niebo`); zapętla się **tylko poziomo** (`repeat-x`, torus w osi X — brak lustrzanych kopii), wysokość `158,33cqw` starcza na najwyższy ekran z `--bleed`, więc brak szwu w pionie; rzędy 0–2 mają kolor ostatniego rzędu nieba (`#98ca50`) i 4 stopnie rozjaśniania do trawy (bez twardej linii na horyzoncie). Kolor tła pod kaflem i `theme-color` = `#a5d35e` (baza trawnika), więc pasek systemowy pod grą zlewa się z trawą.
- **Pliki:** generator `tools/make-lawn.py` (warianty A/B/C; stałe ziarna → powtarzalny wynik; `python3 tools/make-lawn.py C`) → `source/tla/petla-trawnik-sciezka.png` → `python3 tools/png-to-webp.py` → `assets/backgrounds/start-lawn-sciezka.webp` (5 KB zamiast 129 KB). Nowa nazwa pliku (nie nadpisanie) — przeglądarka nie pokaże starej wersji z pamięci podręcznej. Poprzedni trawnik zostaje w `archive/tla/` (`petla-trawnik-v0.8.250.png`, `start-lawn-v0.8.250.webp`).
- Zmiana wyglądu: edytuj `make()` w `tools/make-lawn.py` (np. `top`/`bot` = położenie i szerokość ścieżki, liczby kwiatków w `cluster(...)`), uruchom dwa polecenia wyżej, podbij `?v=` w `index.html`.
- Sprawdzone: 410×838, 360×640, 390×1000 (wysoki), 768×1024, 900×520; złączenie kafla poziomo bez szwu; bez błędów i 404.

## §68 Piesek rzadziej biega po pokojach, większa pula zachowań na planszy (v0.8.253)
- **Rzadsze samodzielne biegi do innych pokoi** (`js/game-autonomy.js` — stałe `TRIP_*`, `js/game-state.js` — pierwsza wycieczka): dawniej co 15–30 s, teraz **pierwsza po ok. 50 s od startu, potem co 60–120 s** po zakończeniu każdego biegu (też takiego, który zrobiło dziecko strzałką lub akcją). Dodatkowo `autoTrip()` nie rusza przez **20 s po dotknięciu ekranu** (`lastInput`, `TRIP_QUIET_MS`) — piesek nie ucieka sprzed palca dziecka. To samo dla biegu „chcę kopać” (kostka w dymku, `event-bone-dig.js`): do INNEGO pokoju pobiegnie dopiero po takiej chwili ciszy, inaczej dymek wygasa i piesek zostaje. (Pomiar symulacją 12 min gry: ok. 1 samodzielny bieg na 90–100 s zamiast ok. 1 na 25 s.)
- **Pula samodzielnych zachowań** (`IDLE_POOL` + `pickIdle()` w `js/game-autonomy.js`) zamiast „spacer / pauza / rozejrzenie / stanie”: spacer, spokojne stanie, siad spokojnie, rozglądanie się, uszy/mrugnięcie, **siada i odpoczywa**, **węszy** (czasem robi potem krok), **patrzy w górę / macha łapą**, **drapie się**, **turla się na grzbiecie**, **ziewa i przeciąga się**, **cieszy się (podskok)**, **podskakuje**, szczeka „hau”. To ISTNIEJĄCE animacje z arkuszy a01/a02 — nie ma nowych grafik.
- **Częstość bez zmian — rośnie tylko różnorodność:** ta sama czynność nie pada dwa razy z rzędu, a trzy ostatnie losowane są 3× rzadziej (`idleHistory`); każda czynność trwa min. ok. 2 s (krótkie powtarzane lub spowolnione — ziewanie 2,2 s zamiast 1,1 s), więc nic nie „migocze” co sekundę. Lekkie wagi `wt`: ziewa częściej, gdy energia < 50 % (rzadziej > 85 %); węszy 2,5× częściej na dworze (łąka/ogród/podwórko); drapie się częściej, gdy czystość < 60 %; cieszy się częściej przy zabawie > 70 %; nie turla się w kuchni i łazience.
- **Celowo poza pulą:** otrząsanie (kropelki wody — tylko po kąpieli), klatki toalety (47/48 w „Węszeniu/toalecie” — węszenie ma własny ciąg klatek 20, 41, 42), smutek, „NIE”, piłka i motyl (osobne zdarzenia), „Marsz i skok” (chodzi w miejscu).
- Dodanie/usunięcie zachowania: jedna linijka w `IDLE_POOL` (id, waga `w`, opcjonalnie `wt`, `parts` lub `run`). Zmiana rzadkości biegów: `TRIP_GAP_MS`, `TRIP_GAP_SPREAD_MS`, `TRIP_QUIET_MS`, `nextTrip` w `game-state.js`.
- Testy: symulacja 6–12 min gry (`loopFrame` z syntetycznymi klatkami) — brak powtórzeń pod rząd, wszystkie czynności używane, odstępy między biegami zgodne z założeniem, brak błędów; zrzuty wszystkich nowych animacji w grze; `regress.js`, `gm2.js`, `webp-test.js` bez błędów i 404.

## §69 Cofnięcie zajawki pokoju — wracamy do dawnego przechodzenia (v0.8.255)
- Właściciel po wypróbowaniu zdecydował, że zajawka sąsiedniego pokoju przy przeciąganiu (v0.8.254, wariant A) mu się nie podoba. **Przeciąganie palcem działa znów tak jak do v0.8.253:** scena stoi w miejscu, a po przesunięciu o ≥ 45 px w poziomie (i bardziej poziomo niż pionowo) piesek biegnie do krawędzi i wskakuje do sąsiedniego pokoju (`stepRoom()`, animacja strzałek); krótsze muśnięcie nic nie robi.
- Zrobione przez `git revert` zmiany v0.8.254 (kod, `index.html`, REGULY); wersja podbita do v0.8.255 / `?v=275`, żeby przeglądarki nie trzymały starych plików. Pozostałe zmiany (trawnik ekranu startowego v0.8.252, rzadsze biegi i pula zachowań v0.8.253) zostają.
- **Nie wracać do tego bez prośby.** Próby (zajawka 15 % / 30 % z ikonką pokoju / samo tło) i pełne „pokój jedzie za palcem” (v0.8.170, cofnięte) — kod zajawki jest w historii gita: `git show bacd7ee`.

## §70 Zdarzenia (kret, kostka, motylek) pojawiają się wcześniej i częściej (v0.8.256)
- **Powód:** po v0.8.253 (rzadsze biegi) piesek dłużej stał w pokoju startowym, gdzie nic się nie dzieje (kret, kostka i motylek występują tylko w pokojach ogrodowych: łąka, ogród, podwórko), a w ogrodzie zdarzenia też potrafiły kazać długo czekać.
- **Czasy skrócone** (wszystko w ms od wejścia do pokoju lub od końca poprzedniego zdarzenia):
  - piesek kopie kostkę (`BONE_DIG`): pierwsze 45–110 s → **20–50 s**, następne 120–180 s → **70–110 s**;
  - kret z kostką (`BONE_MOLE`): pierwszy 30–90 s → **15–40 s**, następny 120–180 s → **70–110 s**;
  - wspólny odstęp „kostkowy” `boneGapSet`: 90–150 s → **55–90 s** (po starcie zdarzenia 90–120 s → 50–80 s);
  - kret-zapowiedź po wejściu do pokoju: 5–17,5 s → **4–12 s**, po sprzątnięciu kopca 6–15 s → **5–10 s**;
  - motylek do złapania: po wejściu do pokoju 4–12,5 s → **3–8 s**, po zdarzeniu 8–20 s → **6–14 s**, po przerwaniu 22,5 s → **12 s**, pierwszy po starcie 28 s → **15 s**.
- **Samodzielne wycieczki:** pierwsza po **35 s** (było 50 s), a wybór pokoju faworyzuje pokoje ogrodowe (ogród 6, podwórko 3, łąka 2, reszta 1 — dotąd 5/2/1/1), bo tam dzieją się zdarzenia; z pokoju startowego trafia do ogrodowego w ok. 85 % przypadków.
- **Zdarzenia dalej wykluczają się nawzajem** (jedno na scenie, `wildlifeBusy`), kopiec kreta czeka 2 min na dotyk, a kostkowe zdarzenia czekają, aż ktoś posprząta kopiec po krecie — to się nie zmieniło, więc w praktyce „częściej” znaczy „krótsze przerwy”, nie „kilka naraz”.
- Pomiar symulacją 10 min w ogrodzie (14 przebiegów, bez dotyku — kopce czekają pełne 2 min): pierwsze zdarzenie z kostką średnio po 62 s zamiast 80 s; po dotykach dziecka przerwy są krótsze, bo zdarzenia kończą się szybciej. Jeśli nadal za rzadko: najpierw zmniejszać `next` w `BONE_DIG`/`BONE_MOLE` oraz `boneGapSet` (jedna liczba każdy).

## §71 Jeszcze częstsze zdarzenia: kret, kostka i motylek wygrywają scenę (v0.8.257)
- **Pomiar przed zmianą** (symulacja 10 min w ogrodzie, dziecko sprząta kopiec po 8 s i kupkę po 12 s, bez dotykania kopca z kostką): scena była zajęta prawie cały czas. Dekoracyjne motylki-tło (ok. 6 wlotów na 10 min, każdy ok. 20 s) i jeżyk (ok. 6 na 10 min) zabierały miejsce zdarzeniom, a kret zawsze wygrywał remis z kostką, bo `moleTeaserUpdate()` leży w pętli przed `boneMoleUpdate()`/`boneDigUpdate()`.
- **Sprawiedliwe pierwszeństwo** (`wildlifeBusy`, `wlRoll`, `wlDue`, `WL_WEIGHTS` w `js/game-autonomy.js`): przy zwolnieniu sceny **oraz** gdy nikt nie miał pierwszeństwa, a ktoś właśnie „dojrzał” (np. po sprzątnięciu kopca), losowany jest zwierzak spośród tych, którym już minął czas. Wagi: kret 3, kret z kostką 3, kopanie kostki 3, motylek do złapania 5, jeżyk 1, motylki-tło 1. Okno pierwszeństwa 3 s (było 5 s); jeśli wylosowany nie wystartuje (np. piesek poza zakresem kopania), przy następnym losowaniu jest pomijany. Dawniej losowany był zwierzak, który i tak nie był gotowy, i blokował scenę na próżno. Motylek do złapania i motylki-tło to teraz osobne wpisy (dawniej jedna „grupa”).
- **Motylki-tło ustępują** (`ambientUpdate` w `js/game-wildlife.js`): nie startują, gdy czeka kret/kostka/motylek do złapania (`wlWantedDue()`), a już lecące po min. 2,5 s zwykłego lotu spokojnie odlatują (jak zwykły wylot). Lot trwa krócej (4–8 s zamiast 5–11 s), a przerwa po odlocie wydłużona (20–38 s zamiast 12,5–30 s; po spłoszeniu 10–18 s zamiast 7,5–15 s).
- **Jeżyk rzadziej:** przerwa po odejściu 18–32 s (było 8–18 s).
- **Czasy skrócone** (v0.8.256 → v0.8.257): kopanie kostki `first` 20–50 s → **10–30 s**, `next` 70–110 s → **40–65 s**; kret z kostką `first` 15–40 s → **8–25 s**, `next` 70–110 s → **40–65 s**; wspólny odstęp `boneGapSet` (domyślny i po starcie zdarzenia) → **30–50 s** (było 55–90 s i 50–80 s; dotyczy też przerwy po grze w kostki); spokój od zwykłego kreta po kostce 60–90 s → **30–45 s**; przerwa motylka po zdarzeniu 6–14 s → **4–9 s**.
- **Zdarzenia nadal wykluczają się nawzajem** (jedno na scenie) — świadomie, wiele naraz przytłacza. Zdarzenia z kostką wymagają też czystej planszy (brak kupki — `dirty()` — i brak kopca po krecie), więc w grze częstość zależy też od sprzątania.
- **Pomiar po zmianie** (te same warunki, 10 przebiegów po 10 min w ogrodzie; w nawiasie stan z v0.8.256): kopanie/kret z kostką 5,4 (3,9), kret-zapowiedź 7,9 (4,6), motylek do złapania 9,2 (9,1), motylki-tło 3,8 (6,5), jeżyk 4,6 (5,7); pierwsza kostka po 34 s (42–63 s). Razem trzy „ważne” zdarzenia: ok. 22 na 10 min zamiast ok. 18 (+28 %). Pomiar jest bez dotyku kopca z kostką (czeka pełne 2 min) — w grze zdarzenia z kostką kończą się szybciej.
- Skrypty pomiarowe poza repo (`/tmp/claude-0/snd/events-sim2.js`, `events-stat.py`). Dalsze skracanie: `next` w `BONE_DIG`/`BONE_MOLE`, `boneGapSet`, wagi w `WL_WEIGHTS`. Pokój startowy (salon) nadal bez zdarzeń — to osobna decyzja.

## §72 Zdarzenia żyją w czasie rzeczywistym, zmiana pokoju ich nie zeruje (v0.8.258)
- **Powód:** każda zmiana pokoju (`setRoom`) losowała od nowa zegary kreta, motylka i jeżyka, kopanie kostki i kret z kostką losowały zegar przy wejściu do pokoju, a gotowy kopiec kreta z kostką znikał, gdy piesek wyszedł z pokoju. Zdarzenia „resetowały się” przy przechodzeniu.
- **Zegary są globalne** (`js/game-rooms.js` → `setRoom`): `nextMoleSpawn`, `nextButterfly`, `nextHedgehogSpawn`, `nextBoneDig`, `nextBoneMole` NIE są już nadpisywane. Wejście do pokoju tylko podnosi je do `max(zegar, teraz + 2–4,5 s)` (chwila na rozejrzenie się). Dojrzałe zdarzenie wychodzi więc ok. 2–4,5 s po wejściu, a jeszcze niedojrzałe czeka, ile mu zostało. Losowanie „pierwszego” zdarzenia (`first`) dotyczy już tylko startu gry (`boneDigRoom`/`boneMoleRoom === null`). Motylki-tło (dekoracja) startują nie wcześniej niż 1–7 s po tej zwłoce, żeby nie wyprzedzały zdarzeń.
- **Kret z kostką żyje w swoim pokoju** (`js/event-bone-mole.js`): całe zdarzenie (wychodzenie, rozglądanie, kopiec) biegnie dalej w czasie rzeczywistym, także gdy piesek jest w innym pokoju; kopiec znika po 120 s od pojawienia (także przy nieobecności) lub po kliknięciu. Wyjątek: stan „dig” (piesek kopie) kończy zdarzenie, gdyby piesek zniknął z pokoju. Kopiec jest rysowany i klikalny tylko w swoim pokoju. Kopiec z innego pokoju **nie zajmuje sceny** tutaj (`wildlifeBusy`, `worldBusy` w `js/game-autonomy.js` liczą `boneMole` tylko, gdy `boneMole.room === room`). Dopóki jest kopiec, nie startuje też kopanie kostki ani drugi kret z kostką (jedno „kostkowe” zdarzenie naraz).
- **Kret-zapowiedź:** jeśli piesek wyjdzie z pokoju, gdy kret wystaje, kret chowa się „w czasie rzeczywistym” i **zostawia piach** w tym pokoju (jak po kliknięciu lub po upływie czasu) — dawniej znikał bez śladu. Tylko pokoje ogrodowe, nie przy grze w kreta (`phase` zaczyna się od `mole`). Piach blokuje kolejnych kretów i kostki w tym pokoju do sprzątnięcia (tak jak zawsze).
- **Czego nie zmieniono:** motylek do złapania i jeżyk to krótkie wizyty — przy wyjściu z pokoju znikają (jak dotąd). Kopanie pieska nie pozwala wyjść z pokoju (faza nie jest „casual”).
- **Testy:** `rooms-rt.js` (zegary bez zmian po `setRoom`, zwłoka 2–4,5 s, kret wychodzi sam, kopiec zostaje po wyjściu i po powrocie jest klikalny, znika po 120 s także przy nieobecności, wyjście w trakcie wychodzenia kreta, piach po kreciku-zapowiedzi), `rooms-step.js` (prawdziwe przejście strzałką), symulacja 10 min z przeskokiem pokoju co 20 s (przed: kość 4,8 / kret 13,5 / motylek 13,7; po: kość 6,4 / kret 13,0 / motylek 11,8), `regress.js`, `gm2.js` — bez błędów i 404.

## §73 Naprawa naczynia to puzzle 3×3; X aportu nie chowa się pod kołem; więcej rzutów i stłuczeń (v0.8.259)
- **Przycisk X zabawy w piłkę** (od v0.8.262 w belce „Aport!” — §76; wtedy była to kolumna `.fetchControls`): stał na dole, na środku — dokładnie pod środkiem łuku z menu (`.dock`), więc znikał. Teraz kolumna w **lewym górnym rogu**, na wysokości licznika piłek (`left:14px; top:34px`; gdy widać `.pawsBadge` — czyszczenie łapek — `top:92px`, bo ten pasek zajmuje całą szerokość). Zielony reset jest pod X. Sprawdzone na ekranach 410×838, 360×800 (nic nie zasłania przycisków).
- **Więcej rzutów poza pokój:** `BALL_LIGHT_SPEED` 330 → 280, progi stopni mocy `BALL_TIERS.from` 330/750/1300/2000 → **280/650/1050/1700** px/s. **Więcej stłuczeń:** patrz §15 (od 2. stopnia, 30% / 60%). Pomiar 200 rzutów na stopień (`ballLaunch` w pętli): stopień 2. ok. 29%, 3. i 4. ok. 61–63%, wylot z pokoju ≥ 280 px/s w 100%.
- **Puzzle „Naprawiamy naczynie!”** (`js/minigame-puzzle.js`, nakładka `.puzzleFull` w `index.html`, CSS na końcu `style.css`): plansza **3×3, 8 płytek + dziurka**, obrazek = całe naczynie (od v0.8.263 to wariant TRUDNY, a naprawa naczynia domyślnie używa łatwych puzzli — §77). (W v0.8.259 były to moje 4 rysunki 48×48 px z `naczynia-cale.webp`; od v0.8.260 grafiki autora gry z listy `data/puzzle.json` — §74; moje pliki leżą w `archive/naczynia-cale-v0.8.259/`.)
- **Mieszanie:** losowy spacer dziurki od układu docelowego (min. 36 kroków, aż ≥ 6 płytek jest na złych miejscach i nie jest ułożone) — zawsze rozwiązywalne (test 2000 mieszań: parzystość inwersji, 0 błędów). Optymalne rozwiązania ok. 15–25 ruchów.
- **Sterowanie:** dotknięcie płytki obok dziurki przesuwa ją; płytki w jednej linii z dziurką przesuwają się razem (**to jeden ruch**). Płytka spoza linii dziurki tylko drga (bez dźwięku i bez liczenia). Płytka na swoim miejscu ma zieloną ramkę. Płytki ustawiane procentami `left/top` + przejście CSS 0,17 s (plansza skaluje się sama).
- **Czas i ruchy:** pigułki `Czas` i `Ruchy` (klasy `.pairsHud/.pairsPill` jak w „Znajdź pary”). **Czas liczy się od pierwszego ruchu** (jak w parach — od pierwszej karty) do ułożenia ostatniej płytki; ruch = jedno dotknięcie, które coś przesunęło. U góry belka `.gBar` z tytułem i czerwonym ✕; pod HUD-em ramka „Wzór” (podgląd gotowego obrazka), niżej plansza.
- **Wygrana:** czas staje, szczeliny między płytkami zamykają się (0,45 s), dochodzi brakujący róg, po 0,48 s całość zastępuje jeden obrazek (bez szwów), po 1,1 s karta `#puzzleWinPopup` (klasa `.moleWinPopup` jak w innych grach: obrazek naczynia z zielonym ✓, konfetti, `sfx("win")`, wynik „4,2 s · 18 ruchów”, „Rekord…”, „Poprzednio…”, naklejka REKORD CZASU / RUCHÓW / NOWE REKORDY). Jeden zielony przycisk „Dalej” (naprawy nie powtarza się z karty). Rekord w `localStorage` `puzzleRecords` (od v0.8.261: osobno dla każdego obrazka — §75; do v0.8.260 jeden płaski), dopisany do `RESET_KEYS` w `js/loader.js` (wyczyści go „reset gry”).
- **Wejście:** dotyk skorup (`game-input.js`) i ukryty `.dishAccess` wołają `dishRepairStart()` (dawniej `cleanDish()` kasował naczynie od razu). Dostępne zawsze, także przy smutnym piesku (to naprawa, nie zabawa — `sadBlocks` nie dotyczy).
- **Dwa tryby:** (1) piesek stoi zwykle (`casual()`): `startQueue` z pozą a01 #16, `phase="puzzle-game"` (zablokowane zdarzenia w tle: kret, jeżyk — `phase.startsWith("puzzle")` w `game-wildlife.js`), po wygranej poza a01 #13 i po „Dalej” `idle(16)` + `dishFixed(false)`; (2) piesek czeka smutny po aporcie (`stage==="dish-sad"`, `puzzleGame.waiting`): jego kolejka **nie jest ruszana** — nakładka tylko go zasłania; ✕ chowa nakładkę (od v0.8.262: karta „Nie udało się” i automatyczne sprzątanie, a piesek wraca do piłki — §76; do v0.8.261 naczynie zostawało rozbite, a piesek siedział smutny), po „Dalej” `dishFixed(true)` + `dishResume()` (radość, bieg po piłkę, powrót).
- **✕ w trybie zwykłym** (do v0.8.261; od v0.8.262 patrz §76): `puzzleLeave()` → naczynie zostaje rozbite, `idle(16)` + zwłoka 4–6,5 s dla zdarzeń w tle (jak po parach). `idle()` w razie czego sam sprząta puzzle (`puzzleStop()`), tak samo jak nakładkę par.
- **`dishFixed(waiting)`** (`game-wildlife.js`): iskierki w miejscu skorup, `dishMess=null`, `sfx("good")`, ❤ w dymku, `ACTION_EFFECTS.dishFix` (zabawa +4, czystość +3), `save()`.
- **Testy** (Playwright, poza repo): mieszanie ×2000; zwykły tryb — dotyk skorup prawdziwym kliknięciem, drgnięcie płytki spoza linii (0 ruchów, czas stoi), 3 ruchy (HUD: czas biegnie), rozwiązanie BFS (18 ruchów = licznik), karta i rekord w `localStorage`, „Dalej” → naczynie znika, ✕ zostawia naczynie; tryb aportu — prawdziwy rzut (`dishForce=1`), `dish-sad`, wejście, ✕ (piesek dalej smutny, aport trwa), ponowne wejście i rozwiązanie prawdziwymi kliknięciami w płytki, „Dalej” → `dish-joy` → piłka wraca (`ball-ready`); ekrany 360×800, 390×700 (niski), 430×932 (wysoki, `--bleed`); brak błędów w konsoli.

## §74 Obrazki puzzli od autora gry + łatwe dodawanie nowych (v0.8.260)
- **Grafiki:** arkusz 2×2 od autora (doniczka z kiełkiem, kubek z kakao, szklanka z sokiem, dzbanek) rozcięty po różowych liniach na 4 kwadraty ~504×504 px. Pasują do skorup z `naczynia.webp` w tej samej kolejności: 0 doniczka, 1 kubek, 2 szklanka, 3 dzbanek. Zastąpiły moje rysunki 48×48 (przeniesione do `archive/naczynia-cale-v0.8.259/`, bez kasowania; z `tools/png-to-webp.py` i `game-boot.js` zniknął wpis `naczynia-cale`).
- **Lista obrazków `data/puzzle.json`** (`{ "pictures": [ { "id", "file", "shards" } ] }`): `file` to plik w `assets/puzzle/`, `shards` — numer skorup (40×40 px w `assets/sprites/naczynia.webp`), które leżą na podłodze przy tym obrazku; bez `shards` skorupy są losowe. Jedna lista, nic nie jest zaszyte w kodzie. Wczytuje ją `js/minigame-puzzle.js` zaraz po starcie strony (`fetch`, `cache:"no-cache"`).
- **Losowanie** (`puzzlePick`): przy stłuczeniu naczynia w `ballLaunch` losuje się obrazek (inny niż ostatni, gdy jest z czego wybierać), jego `id` trafia do `dishMess.pic` (zapisuje się w `save()`), a `shards` → `dishMess.idx` (wygląd skorup i dymka). Ilość rodzajów skorup liczy gra sama z szerokości `naczynia.webp` (`puzzleShardCount`, 40 px na sztukę) — nowe rodzaje dopisuje się z prawej strony arkusza. Obrazek pobiera się od razu po losowaniu (`puzzleLoad`), więc przy dotknięciu skorup jest gotowy.
- **Stary zapis / nieznany `pic`:** `puzzleFor` bierze losowy obrazek z pasującym `shards`, a gdy takiego nie ma — dowolny.
- **Zabezpieczenia:** brak `data/puzzle.json` (albo pusta lista) lub obrazek się nie wczytał (404) → `puzzleSkip()`: naczynie naprawia się jednym dotknięciem jak do v0.8.258 (`dishFixed`, a przy smutnym piesku też `dishResume`), nic się nie zawiesza ani nie zostaje wiecznie rozbite.
- **Dodawanie obrazków — jedno polecenie** (`tools/puzzle-dodaj.py`, opis w nagłówku skryptu i w README):
  - `python3 tools/puzzle-dodaj.py arkusz.png --nazwy doniczka,kubek,szklanka,dzbanek --skorupy 0,1,2,3` — arkusz z **różowymi (magenta) liniami** tnie sam (dowolna liczba kolumn/wierszy, odcina 4 px przy linii), pojedynczy obrazek bierze w całości;
  - każdy kawałek kadruje do kwadratu (środek), skaluje do max 512 px, zapisuje oryginał do `source/puzzle/<nazwa>.png`, WebP (jakość 92, ok. 10 KB — to wyjątek od zasady „bezstratne WebP”, bo obrazki od autora mają szum jak po skalowaniu; ten sam plik bezstratnie miałby ok. 175 KB) do `assets/puzzle/<nazwa>.webp` i dopisuje wpis do `data/puzzle.json`;
  - `--nazwa kotek --skorupy 1` dla jednego obrazka; bez `--nazwy` powstają `obrazek-1`, `obrazek-2`…; nazwa tylko `[a-z0-9-]` (sprawdzana z góry, nic się nie zapisze przy błędzie); ta sama nazwa zastępuje wpis (zachowuje `shards`, gdy nie podano nowych) — wtedy podbij `window.ART_V` (§59); `--odswiez` robi WebP od nowa ze wszystkich `source/puzzle/*.png`.
  - Obrazek zacznie wypadać od następnego stłuczenia naczynia; wystarczy wypchnąć pliki (nie trzeba ruszać kodu ani numerów `?v=`).
- **Wygląd:** obrazki nie są już niskorozdzielczym pixelartem 48×48, więc płytki, podgląd „Wzór” i karta wygranej używają gładkiego skalowania (usunięte `image-rendering: pixelated` z klas `.puzzle*`; karta: `object-fit: cover`).
- **Testy:** zwykły tryb i tryb aportu (smutny piesek) jak w §73 na nowych obrazkach; lista 4 pozycji, losowanie 40× bez powtórzeń pod rząd, skorupy 0–3 pasują; nieznany `pic` → obrazek pasujący do skorup; brak listy i 404 obrazka → naprawa jednym dotknięciem; narzędzie na kopii repozytorium: pojedynczy obrazek (prostokątny), zła nazwa, arkusz 2×1, zastąpienie z zachowaniem `shards`, `--odswiez`; w kopii gry 3 nowe wpisy wylosowały się i otworzyły puzzle bez zmian w kodzie.

## §75 „Puzzle” jako osobna gra na liście gier (v0.8.261)
- **Kafelek „Puzzle”** w `GAMES_LIST` (`js/games-menu.js`) — 7. gra (6 → 7; ostatni, nieparzysty kafelek „Liczymy kostki” stoi na środku: istniejąca reguła `.gamesTile:last-child:nth-child(odd)`). Miniatura (`puzzleMenuIcon` w `minigame-puzzle.js`; od v0.8.263 3×3 kawałki z wypustkami, jednego brakuje; wcześniej 3×3 płytki z dziurką): z pierwszego obrazka z `data/puzzle.json`; zanim obrazek się wczyta — kolorowe płytki. Rysowanie wszystkich miniatur wydzielone do `gamesDrawAll()`, żeby kafelek odświeżył się po wczytaniu obrazka.
- **Przebieg** (jak „Znajdź pary”): kafelek → `puzzleTryStart()` (`sadBlocks("games")` → smutny piesek odmawia, `gameEntryOk()`) → **tutorial** `#puzzlePopup` („Dotknij płytkę obok pustego miejsca…”, „Zaczynamy!” / „Wróć do pieska”) → (od v0.8.263 najpierw **wybór poziomu**, §77) → **wybór obrazka** `.puzzleLevels.lvPick` (ta sama karta co poziomy w grach z poziomami: belka z ikoną i „Puzzle”, piesek, „Wybierz obrazek”, siatka 2 kolumny, „Wróć”) → **plansza** `puzzleBegin(pic, "game")` → karta wygranej. Fazy: `puzzle-intro` (tutorial i wybór), `puzzle-game`, `puzzle-end` (wszystkie blokują zdarzenia w tle: `phase.startsWith("puzzle")`).
- **Wybór obrazka** pokazuje **wszystkie obrazki z `data/puzzle.json`** — nowy obrazek dodany `tools/puzzle-dodaj.py` (§74) sam pojawia się w grze, nic poza listą nie trzeba ruszać. Kafelek = miniatura + „Rekord: 5,6 s · 28 ruchów” albo „Jeszcze bez wyniku”, pucharek na ułożonych. 4 obrazki mieszczą się bez przewijania; więcej → siatka przewija się (`max-height: 412px`). Piesek w karcie mniejszy (92 px), żeby zmieściły się dwa rzędy miniatur.
- **Karta wygranej** ta sama `#puzzleWinPopup`, ale w trybie gry: „Obrazek jest gotowy!” + **„Zagraj ponownie”** (→ wybór obrazka) i **„Powrót”** (czerwony); w trybie naprawy naczynia nadal jeden „Dalej”. Przyciski przełącza `puzzleWinShow()` wg `puzzleGame.mode` (`"dish"` | `"game"`). Nagroda `ACTION_EFFECTS.puzzle` = zabawa +20, woda −2, czystość −3 (jak pary; przyznawana przy „Powrót” i „Zagraj ponownie”, nie przy ✕ w trakcie gry). ✕ w trakcie: piesek idle + zwłoka 4–6,5 s dla zdarzeń (`puzzleGrace()`).
- **Rekordy osobno dla każdego obrazka:** `puzzleRecords` w `localStorage` = `{ [id]: { bestT, lastT, bestN, lastN } }`; oba tryby (naprawa naczynia i gra z listy) zapisują do tego samego wpisu danego obrazka. Stary płaski zapis (`{bestT:…}` z v0.8.259–260) jest ignorowany. Tytuł nakładki: „Puzzle!” w grze, „Naprawiamy naczynie!” przy naprawie.
- **`idle()`** zawsze woła `puzzleStop()` (nie tylko przy trwającej grze): chowa nakładkę, kartę wygranej, wybór obrazka i tutorial, więc żaden ekran puzzli nie zostaje po powrocie pieska do `idle`.
- Drobiazgi: `.puzzleTile` wyłączone ze wspólnego dźwięku „tup” przy dotknięciu przycisku (`audio.js`; zostaje tylko „flip” ruchu), `.puzzleLevels` w ochronie przed „przelotem” kliknięć (`popup-guard.js`), piesek w karcie `LV_DOG.puzzle` (a01 #15 jak w parach).
- **Testy** (Playwright, poza repo): 7 kafelków w menu, kafelek → tutorial → wybór 4 miniatur → „Wróć” → pies; ponowne wejście → kubek → rozwiązanie prawdziwymi kliknięciami (BFS) → karta z „Zagraj ponownie”/„Powrót” bez „Dalej”; rekord tylko dla kubka; „Zagraj ponownie” → wybór; ✕ w grze → idle; „Powrót” → idle i zabawa +20; ekrany wyboru 410×838, 360×800, 390×700, 430×932; powtórzone testy naprawy naczynia (zwykły tryb i aport), listy i zabezpieczeń (§73–74) oraz pary/aport — bez błędów w konsoli.

## §76 Pulsujący okrąg na naczyniu, ekran „Nie udało się” z samym sprzątaniem, belka „Aport!” (v0.8.262)
- **Pulsujący okrąg na skorupach** (`dishDraw()` w `js/game-wildlife.js`): biały okrąg z poświatą i ciemnym, półprzezroczystym obrysem (widać go też na jasnej podłodze) pulsuje w tym samym rytmie co ramka wokół piłki do rzutu (`0,5 + 0,5·sin(clock/220)`, promień `0,44·109 px + 4…12 px`, krycie 0,55…1). Środek leży na widocznych skorupach (sprite 40×40 ma przezroczyste pole u góry, więc środek jest na 65 % wysokości kwadratu), a nie na środku całego kwadratu. Rysowany zawsze, gdy skorupy są narysowane (dotyk → puzzle).
- **Ucieczka z puzzli naczynia** (`puzzleLeave()` w `js/minigame-puzzle.js`; ✕ albo 30-min limit): w trybie `"dish"` pokazuje się karta `#puzzleFailPopup` (`.moleWinPopup` jak „Ups! Nie udało się” w Motylkach: rozbite naczynie — ta sama klatka skorup, co leży na podłodze — z czerwonym ✕, tytuł „Ups! Nie udało się”, „Nic nie szkodzi — posprzątamy skorupy.”, zielony „Dalej”, `sfx("lose")`). Po „Dalej” **albo samo po 5,5 s** (`PUZZLE_FAIL_MS`) działa `puzzleFailDone()`: karta znika, `dishCleared()` (`game-wildlife.js`) sprząta skorupy (iskierki + `sfx("good")`, `dishMess=null`, `save()`) **bez nagrody** (bez ❤, bez `ACTION_EFFECTS.dishFix`), a potem:
  - piesek czekał smutny po aporcie (`stage==="dish-sad"` i jest `dishChase`) → `dishResume()` (radość, bieg po piłkę, powrót — zabawa z piłką trwa dalej);
  - w innym wypadku → `puzzleGrace()` + `idle(16)`.
  Samodzielna gra „Puzzle” z listy gier zachowuje się jak dotąd (✕ → piesek idle, bez karty porażki). `puzzleStop()` (wołany też z `idle()`) kasuje licznik i chowa kartę, ale **nie** sprząta skorup. ✕ po ułożeniu (`g.over`, przed kartą wygranej) jest ignorowany — wygrana nie przepada.
- **Belka „Aport!”** (`.fetchBar.gBar` w `index.html`, pierwsze dziecko `#game` po `.world`): ta sama kremowa belka co w innych grach (tytuł po lewej, czerwony ✕ `.fetchEnd` w rogu, `box-shadow` pod `--bleed` na wysokich telefonach). Widoczna przez całą zabawę z piłką (`updateFetchUi()` w `js/minigame-fetch.js`); **✕ pojawia się dopiero po krótkim wstępie** (`ball-intro`) — jak dotąd; belka chowa się na czas puzzli naczynia (`puzzleGame`), bo te mają własną (z-index 20 > nakładka puzzli 15). Na czas belki rząd kółek potrzeb (`.status`) jest schowany (`.fetchBar:not([hidden]) ~ .status {visibility:hidden}`) — kółka sięgały pod belkę i wystawały zza niej. Kolumna `.fetchControls` zawiera teraz tylko zielony reset rzutów i `.pawsEnd` (czyszczenie łapek ma nadal swój okrągły czerwony ✕ pod paskiem postępu). `.gBar[hidden] {display:none}` dodane do CSS (`.gBar` ma `display:flex`).
- **Testy** (Playwright, poza repo): belka widoczna z tytułem i ✕, `.status` schowany; rzut z `dishForce=1` → `dish-sad` → dotyk skorup → puzzle (belka aportu schowana) → ✕ → karta porażki, naczynie jeszcze leży, piesek smutny; „Dalej” → naczynie znika, `dish-joy`, potrzeby bez skoku, aport trwa i belka wraca; drugi przebieg: karta przechodzi sama po 5,5 s; zwykły tryb (`.dishAccess`) → ✕ → karta → „Dalej” → piesek idle, brak nagrody; `puzzleLeave()` po ułożeniu → karta wygranej, nie porażki; ✕ w belce kończy aport (belka znika, kółka wracają); ekrany 410×838, 360×800, 390×700; regresja (`test-regress`, puzzle ×3, manifest, menu gier) bez błędów w konsoli.

## §77 Puzzle w dwóch wariantach: ŁATWE (klasyczne, 4 / 9 / 16 kawałków) i TRUDNE; krótsze kopanie kostki po krecie (v0.8.263)
- **Kostka od kreta** (`BONE_MOLE` w `js/event-bone-mole.js`): kopanie trwa **1 obrót** animacji „01” zamiast 2 (`digCycles: 1` → 1,7 s zamiast 3,3 s), a karta „Piesek znalazł kostkę!” pokazuje się 0,6 s po wyciągnięciu kostki (`cardAfter: 600`, było 1900). Od startu kopania do karty ok. **3,4 s zamiast 6,3 s** (zmierzone w Playwright: dotyk kopca → karta 3,75 s razem z podbiegnięciem).
- **Dwa warianty puzzli**, jeden stan `puzzleGame` z polem `kind`: **`"jig"` = ŁATWE** (nowy plik `js/minigame-puzzle-easy.js`), **`"slide"` = TRUDNE** (dotychczasowa przesuwanka 3×3 z dziurką, bez zmian — §73). `puzzleBegin(pic, mode, kind, n)`; wspólne: lista obrazków, zegar, karta wygranej `#puzzleWinPopup`, rekordy, wybór obrazka.
- **Wybór w grze z listy:** tutorial → **wybór poziomu** (`puzzleShowLevels`, cztery kafelki w `.puzzlePickGrid.levels`: ★ 4 kawałki · ★★ 9 kawałków · ★★★ 16 kawałków — wszystkie „Łatwe” — oraz ★★★★ Przesuwanka — „Trudne”; miniatura kafelka to plansza z kształtami kawałków, `pzLevelIcon`; pod nazwą „Łatwe · 2/4” = ile obrazków ułożone na tym poziomie, pucharek, gdy wszystkie) → **wybór obrazka** (`puzzleShowPicker`, tytuł „Wybierz obrazek · 9 kawałków”, na miniaturze rekord na tym poziomie) → plansza. „Wróć” z obrazków wraca do poziomów, z poziomów do pieska; „Zagraj ponownie” na karcie wygranej → wybór poziomu. Tekst tutorialu opisuje oba warianty.
- **Rekordy** osobno dla każdego poziomu: klucz w `puzzleRecords` to `id` obrazka dla przesuwanki (jak dotąd) i **`id@n`** dla łatwych (`kubek@3`, `kubek@2`, `kubek@4`); łatwe zapisują tylko czas (`bestT`, `lastT`), bez ruchów. Karta wygranej łatwych: „9,0 s · 9 kawałków”, „Rekord: 9,0 s”, naklejka REKORD CZASU; pigułka „Ruchy” jest wtedy schowana.
- **Naprawa stłuczonego naczynia = łatwe 9 kawałków** (stała `PUZZLE_DISH = { kind: "jig", n: 3 }`; `{ kind: "slide", n: 3 }` przywraca przesuwankę). Ścieżki aportu i zwykła (ukryty `.dishAccess`) działają jak w §73/§76: tryb czekającego smutnego pieska, karta „Nie udało się” po ✕, sprzątanie, `dishResume()`.
- **Kształt kawałków** (`pzSigns`, `pzEdge`, `pzPath`): jak na wzorze od autora gry — na każdej wewnętrznej krawędzi szyjka z okrągłą główką (promień 0,13 boku komórki, wypustka 0,33), wypustki i wcięcia na przemian (szachownica: `(r+c)` parzyste/nieparzyste), sąsiedzi mają krawędzie przeciwnych znaków, krawędzie obrazka proste. Kawałek to canvas (`pzMakePiece`): obrazek przycięty ścieżką, jasny wewnętrzny brzeg + ciemna cienka kreska; margines `PZ_M = 0,38` komórki na wypustki; rozdzielczość = min(2× rozmiar planszy / N, szerokość obrazka / N). Przykładowe kształty: `pzLevelIcon` (kafelki poziomów), `puzzleMenuIcon` (kafelek gry).
- **Plansza** (`.pzEasy` w `.puzzleFull`): ta sama `.puzzleBoard/.puzzleGrid` co przesuwanka; wewnątrz (od v0.8.264 — §78) tylko warstwa `.pzWhole` (do v0.8.263 był jeszcze blady obrazek z zarysami kawałków `.pzGhost`, usunięty), która po ułożeniu „zrasta” całość (0,5 s). Ułożone kawałki leżą na planszy w % jej rozmiaru, więc skalują się razem z nią. Tytuł gry bez zmian, pod belką tytułową tylko pigułka z czasem; czas startuje przy pierwszym chwyceniu kawałka.
- **Belka u dołu** (`.pzBelt`): w v0.8.263 przewijana poziomo (komplet = rząd obrazka); od v0.8.264 komplety są losowe, a od v0.8.265 belka się nie przewija i ma przycisk „Dobierz kawałki” — §78, §79.
- **Ruchy** (`pzBeltDown/pzMove/pzUp`, nasłuch na `window`, współrzędne przeliczane skalą `#game` — `pzK()`): pociągnięcie o ≥ 10 px (od v0.8.265 w dowolną stronę, bo belka się nie przewija; do v0.8.264 w górę, a w bok przewijało belkę) chwyta kawałek. Chwycony kawałek (kopia w warstwie `.pzDrag`, wielkość jak na planszy, uniesiony o 0,55 komórki nad palec, żeby go nie zasłaniał; oryginał na belce blaknie) leci pod palcem; **w promieniu 0,62 komórki od właściwego miejsca** świeci się na zielono (`.near`) i po puszczeniu **wskakuje na miejsce** (`sfx("good")`, kafelek na belce zwija się, reszta się przesuwa); puszczony gdzie indziej **wraca na belkę** (`sfx("miss")`, bez kary, czas płynie dalej). Przerwanie (`pointercancel`, `idle()` w trakcie przeciągania) sprząta warstwę i nasłuchy (`pzStop()` z `puzzleStop()`).
- **Testy** (Playwright, poza repo, prawdziwa mysz): ścieżka kafelek → tutorial → 4 poziomy → obrazki → „Wróć” → poziomy → gra; 3 kawałki na belce, brak licznika ruchów; chybienie wraca na belkę (czas wystartował); przesunięcie w bok przewija belkę, nie chwyta; trzy komplety po 3 (losowe miksy, razem wszystkie 9 kawałków raz; następny wjeżdża), 9 kawałków na planszy, karta „9,0 s · 9 kawałków”, rekord `kubek@3`, „Zagraj ponownie” → poziomy, rekord widać tylko na poziomie 9; naprawa naczynia łatwymi (zwykła i po aporcie: smutny piesek → dotyk skorup → ułożenie → „Dalej” → radość → piłka wraca), ✕ → karta porażki → sprzątanie, `idle()` w trakcie przeciągania; przesuwanka (stare testy przełączone na `PUZZLE_DISH.kind = "slide"`); ekrany 410×838, 360×800; brak błędów w konsoli; regresja (`test-regress`, manifest, `test-fail`, menu gier, aport).

## §78 Puzzle łatwe: komplety to losowy miks, pusta plansza, przycisk „Podgląd” (v0.8.264)
- **Komplety na belce = losowy miks z całego obrazka** (`pzBegin`: `g.order = pzShuffle(0…N²−1)`, `pzLoadSet` bierze kolejne N kawałków z tej kolejności, więc każdy komplet to N przypadkowych kawałków z różnych miejsc obrazka, a nie rząd). Trzy komplety razem obejmują wszystkie kawałki dokładnie raz; przy 9 kawałkach to 3×3 losowych, przy 16 — 4×4, przy 4 — 2×2. Kolejność jest nowa przy każdej grze.
- **Plansza bez obrazka i bez zarysu kształtów kawałków** (usunięte `.pzGhost` i `pzDrawGhost`; beżowe tło `.pzGrid` w ramce). Miejsce kawałka trzeba znaleźć samemu: po wzorze z podglądu i po kształtach wypustek już ułożonych sąsiadów. (W v0.8.265 wróciła prosta, równa siatka linii — §79; ostatnia chwilowo była całkiem pusta.) Zostaje zielona poświata chwyconego kawałka (`.near`), gdy jest w promieniu 0,62 komórki od swojego miejsca, i przyciąganie po puszczeniu.
- **Przycisk „Podgląd”** (`.pzPeek`, w `index.html` w `.puzzleFull`, widoczny tylko w `.puzzleFull.easy`): miniatura oryginalnego obrazka (56×56 px, ramka, pomarańczowa lupka `.pzLens` w rogu) po prawej stronie pigułki z czasem, pod belką tytułową. Dotyk (`pzBegin` ustawia `backgroundImage` = grafika puzzla) otwiera nakładkę `.pzPreview` z dużym oryginałem (`img.pzPreviewImg`, ok. 380 px przy 410 px szerokości) i napisem „Dotknij, żeby wrócić”; dotknięcie gdziekolwiek zamyka. Nakładka zasłania planszę i belkę (dim tła), zaczyna się 64 px od góry, żeby ✕ i czas zostały widoczne; `sfx("flip")` przy otwarciu i zamknięciu. Czas płynie w trakcie podglądu (bez kary); przy otwartym podglądzie `pzBeltDown` nie chwyta kawałków; `pzStop()` chowa podgląd (✕, wygrana, `idle()`).
- **Testy** (Playwright, poza repo): komplety z `test-easy.js` — trzy komplety razem obejmują 0…8 dokładnie raz i nie są trzema rzędami; plansza ma tylko niewidoczną `.pzWhole` (brak canvasa, brak `pzDrawGhost`); przycisk ≥ 44 px, nie nachodzi na czas ani planszę, w ekranie; lupa otwiera duży oryginał (załadowany, > 250 px), dotyk w nakładkę albo obrazek zamyka, stan gry nietknięty; ekrany 360×640, 360×800, 410×838, 412×915, 768×1024 (przycisk obok czasu, bez nakładania); regresja: `test-dish-jig`, `test-regress`, manifest, `test-fail`, przesuwanka (`test-puzzle`, `test-puzzle-wait`), `test-game`, kret z kością.

## §79 Puzzle łatwe: równa siatka na planszy, belka bez przewijania, belka „Dobierz kawałki” (v0.8.265)
- **Równa siatka** (`pzDrawLines`, `canvas.pzLines` w `.pzGrid`): N−1 pionowych i N−1 poziomych prostych linii (brąz `rgba(110,75,35,.5)`, grubość ok. 0,8 % boku), czyli 2×2, 3×3 albo 4×4 pól — tyle, ile kawałków. Bez obrazka i bez kształtów wypustek (§78): dziecko widzi, ile jest miejsc, a które pasuje do kawałka, musi sprawdzić po wzorze z „Podglądu”.
- **Pula i ręka** (`g.pile`, `g.hand`, `pzSetBelt`): `g.pile` = wszystkie nieułożone kawałki, których nie ma na belce, w losowej kolejności; `g.hand` = kawałki na belce (kolejność jak w DOM). Rozmiar ręki `pzHand(N)`: **3** przy 9 i 16 kawałkach, **2** przy 4. Zawsze `ręka + pula + ułożone = N²` (bez duplikatów) — sprawdza to test. Belka **nie przewija się**: kafelki mają szerokość liczoną z szerokości belki (`--pzs`), a kawałek jest rysowany trochę większy od kafelka (`--pzt`, ≤ 120 px), bo wypustki mogą zachodzić na margines sąsiada; chwyta się **slot** (`.pzSlot`), a płótno kawałka ma `pointer-events: none`. Pociągnięcie o ≥ 10 px w dowolną stronę chwyta kawałek.
- **Belka „Dobierz kawałki”** (`.pzDeal` w `.pzTray`, pod szufladą, na jej szerokość, 54 px wysokości, pomarańczowa z białą obwódką, ikona „mix” = dwie skrzyżowane strzałki `.pzMix`, nie kostka). `pzDealTap()`: gdy na belce są **wolne miejsca**, dostają nowe losowe kawałki z puli (stare zostają; nowe wyskakują animacją `pzPop`); gdy belka jest **pełna**, dostaje całkiem **nową rękę** (nowe kawałki z puli wjeżdżają z prawej, stare wracają na koniec puli, a gdy w puli jest mniej niż trzy, ręka jest dopełniana starymi, żeby była pełna). Przycisk jest **wyłączony** (szary), gdy pula jest pusta (wszystkie pozostałe kawałki już leżą na belce) i po ułożeniu całości; **pulsuje** (`.ready`), gdy na belce są wolne miejsca, a w puli coś jest. Nic nie robi przy otwartym „Podglądzie” ani w trakcie przeciągania; nie startuje czasu i nie kosztuje nic. `sfx("flip")`.
- **Automatyczne dobieranie zostaje:** po ułożeniu ostatniego kawałka z belki po 0,65 s wjeżdżają następne z puli (chyba że gracz zdążył sam nacisnąć „Dobierz” — wtedy automat nic nie robi, więc nie ma dubla).
- **Układ pionowy** (`.pzEasy`, logiczny rozmiar gry 384×768): plansza 360 px, odstęp 22, szuflada 140 px, odstęp 10, belka 54 px — razem ok. 586 z dostępnych 634 px, mieści się też na ekranie 360×640.
- **Poprawka błędu:** pierwsze chwycenie kawałka zaznaczało puste miejsce na stronie, a następne ciągnięcie zaczynało natywne przeciąganie zaznaczenia i przeglądarka wysyłała `pointercancel` (kawałek nie dawał się chwycić drugi raz, widoczne przy myszy). `.pzEasy { user-select: none }` i `dragstart` anulowane na belce.
- **Testy** (Playwright, poza repo): `test-easy.js` (siatka: linie 3×3 na granicach pól, środki pustych pól, brak `pzGhost`; belka bez przewijania; komplety bez wymian obejmują wszystkie kawałki raz) i nowy `test-easy-deal.js` na ekranach 410×838 i 360×640: belka „Dobierz” pod szufladą na jej szerokość, ikona „mix”, brak kostki; wymiana pełnej belki (3 nowe, stare w puli, czas nie rusza), doładowanie po ułożeniu jednego (2 stare zostają), brak reakcji przy podglądzie i w trakcie przeciągania, ręczne „Dobierz” tuż po opróżnieniu belki (jedna ręka, bez dubla), dokończenie gry z losowymi wymianami z niezmiennikiem puli w każdym kroku, wyłączenie przy pustej puli, `.ready`, karta wygranej; ręka 2 przy 4 kawałkach i 3 przy 16, wszystko bez przewijania; brak błędów JS. Regresja bez zmian: `test-dish-jig`, `test-regress`, manifest, `test-fail`, przesuwanka, `test-game`.

## §80 Ekran blokady rodzica: księżycowa noc, klepsydra, klawiatura numeryczna z gry (v0.8.266)
- **Nowy wygląd** (zastępuje wariant z §29/v0.8.212: dymek, zegar z plusem, strzałka, rodzice, kłódka): minimalistyczna **księżycowa noc** (wybrany wariant C z pięciu makiet). Niebo (gradient granat → niebieski), pikselowy **księżyc** (`.plMoon`, prawy górny róg, poświata), 6 **gwiazdek** mrugających (`.plStar`, 3,2 s), **podłoga** pod linią horyzontu (`.plFloor`, `--hz: 62%` wysokości ekranu: jasna linia horyzontu 3 px, ciemniejszy pas z trzema liniami desek w rosnących odstępach), **legowisko stoi na podłodze** (spód ok. 30 px pod horyzontem, miękki cień `.plShadow`), śpiący piesek — te same klatki a02 31/32 co wcześniej, ale 300×188 px (powiększenie 1,25). Nie ma żadnego tekstu ani rodziców dla dziecka.
- **Animowane „Zzz”** (`.plZ.z1–z3`, pikselowe litery Z, rozmiary 16/24/34 px): co 1,2 s startuje kolejna ponad legowiskiem przy głowie psa, unosi się o ok. 84 px w prawo-górę, rośnie i gaśnie (cykl 3,6 s). `prefers-reduced-motion`: bez animacji, trzy statyczne Z.
- **Klepsydra** (`.plLockBtn` > `svg.plHg`, pikselowa 12×16, złota ramka i piasek, szkło półprzezroczyste) w okrągłej plakietce w prawym dolnym rogu zastępuje kłódkę: dotknięcie otwiera okno rodzica (mnożenie 6–9 × 6–9, §29). Dymek/zegar/plus/strzałka/rodzice usunięte z HTML i z `sessionShowLock()`.
- **Klawiatura numeryczna z „Liczymy kostki”** (`parentPadAttach` w `js/session.js`, te same klawisze `.bonesKey`: 1–9, ⌫, 0, OK) zamiast systemowej, która zmieniała układ gry: pole wyniku jest tylko do odczytu (`readonly`, `inputmode="none"`, bez fokusu), klawisz OK wysyła formularz (przyciski „Odblokuj” i „Pokaż postępy” usunięte). Dotyczy blokady (`.plForm`) **i** ekranu rodzica w grze z kostkami (`.bpGate` w `js/bones-parent.js`). Do 3 cyfr; działa też fizyczna klawiatura (cyfry, Backspace, Enter). Budowana przy otwarciu okna.
- **Warstwy:** `.plKid` ma własny kontekst (`z-index: 0`), `.plParent` `z-index: 2`, żeby legowisko nie zasłaniało okna rodzica.
- **Testy** (Playwright, poza repo): ekran blokady (księżyc, gwiazdy, 3×Zzz, klepsydra, brak starych elementów, legowisko pod horyzontem, animacja Zzz); okno rodzica z klawiaturą (12 klawiszy, brak fokusu i przycisku „Odblokuj”, karta mieści się w ekranie); zła odpowiedź czyści pole i blokada zostaje; ⌫ i cyfry; dobra odpowiedź odblokowuje; ekran rodzica w kostkach z tą samą klawiaturą pokazuje postępy; brak błędów JS; regresja (`test-regress`, `test-game`, `test-fail`, `test-dish-jig`, `test-puzzle`).

## §81 Prototyp „Miska pieska” — karmienie miarką z zamówieniem (strona testowa, poza grą)
- **Adres:** `proto/miska/` (https://arqdiusz.github.io/Latka-gra/proto/miska/). Gra główna go nie używa ani do niego nie linkuje; to tylko test mechaniki przed wpięciem do gry (wybrany miks wariantów B „Miarka” i C „Zamówienie pieska” z makiet).
- **Przebieg:** dymek „Piesek chce:” (np. 2 × Chrupki, 1 × Kolorowe; w sumie 3 miarki) → worek z półki staje otwarty na podłodze z miarką → przeciągnięcie miarki do worka nabiera karmę → puszczenie nad miską sypie ją do środka. Zła karma (niezamówiona albo już jej dość): dymek drga, piesek kręci nosem, karma wraca do worka. Komplet → „Brawo!” → miska jedzie w kuchni pod pysk pieska, piesek je, na koniec cieszy się; karta „Smacznego!” („Jeszcze raz”, „Pokaż jedzenie jeszcze raz”).
- **Karma w misce (od poprawki z 5.12, 20:25) = poziom + malowana powierzchnia**, a nie kopiec z kolumn (kolumny dawały wąską piramidę na środku i puste dno po bokach — widok z boku, a miska jest narysowana lekko z góry). Objętość `V` (100 = równo z brzegiem, 142 = z kopczykiem): powierzchnia to elipsa, która przy napełnianiu podnosi się od dna (głębokość 3,4 wiersza; przy dnie elipsa o 20 % węższa), więc widać coraz mniej tylnej ścianki; ponad brzegiem rośnie kopczyk do 3,6 px z czarnym konturem. Każdy wpadający kawałek dodaje 1 i maluje 3 piksele powierzchni swoim kolorem w promieniu 3 px od miejsca upadku (miejsce ± 2,5 px, lekko ściągane do środka) — dlatego na wierzchu widać ostatnio dosypaną karmę wymieszaną z wcześniejszą. Piksele odsłaniane przy podnoszeniu poziomu biorą kolor karmy dosypanej ostatnio w pobliżu. Miarka = 142 / liczba miarek, więc ostatnia robi kopczyk.
- **Miska mniejsza** (23 × ok. 16 px z konturem, ok. 45–50 % długości pieska — jak miska w obecnej animacji gry), otwór elipsa 15,6 × 4,4 px, mniejsza łapka z przodu. W mini grze skala 8.
- **Jedzenie (poprawione po porównaniu z animacją w grze):** miska stoi **przed przednimi łapami i bliżej widza** — środek 35 px od tułowia (pod pyskiem w klatkach 2/6), brzeg 3,5 wiersza nad linią łap, spód ok. 4 px poniżej łap, własny cień. Warstwy: tył miski z wnętrzem → piesek → karma (zakrywa koniec pyska, pysk „w karmie”) → przednia ścianka. Pętla `2-6-2-6`, co drugą pętlę `2-6-2-6-7-3` (unosi łeb i żuje z podniesioną głową — z pyska spadają 2 okruszki na podłogę przed miską). Gryz na klatce 6: objętość spada o `V / gryzy`, przy pysku 3–4 kolumny dostają dołek (do 1,4 wiersza, wygasa ok. 0,9 s — karma się osypuje), a część pikseli przy pysku dostaje kolor wg składu tego, co zostało (wychodzi „spód”). Koniec: `7-3-1-5-4-8`.
- **Kawałki karmy (5.12, 20:50):** karma w misce i w miarce to osobne kawałki (stemple) układane bez nakładania, z 1 px szpary (`GAP #4e2c15`) wokół każdego — dzięki temu widać kształt. **Kosteczki** = kości 5×3 px (75 %) albo 3×5 (gałki na końcach, jasny środek, cień na dole), **chrupki** = kwadraciki 2×2 i 3×2 w 4 odcieniach brązu, **kolorowe** = kwadraciki 2×2 i kuleczki 3×3 (plusik) w 5 kolorach. Powierzchnia jest dopełniana wierszami od góry (gęste ułożenie); nowy kawałek ląduje na wierzchu i spycha te, na które spadł. Spadające kawałki mają ten sam kształt (skala 5, ciemny obrys), 1 kawałek = 2 jednostki objętości, rozrzut ± 110 px/s.
- **Warstwy pieska przy jedzeniu (5.12, 20:50):** miska jest osobnym obiektem, więc piesek jest dzielony na 2 warstwy: **głowa** = kolumny od `HEAD_X` w prawo (klatka 2: 33, 6: 30, 7: 34 — granice odczytane z mapy pikseli: na lewo jest dalsza przednia łapa), reszta = **tułów i łapy**. Kolejność: tułów i łapy → tył miski (z wnętrzem) → głowa → karma → przód miski. Łapy są zawsze za miską, głowa zawsze nad jej tyłem, koniec pyska w karmie, podbródek za przednią ścianką. Klatki z podniesioną głową (1, 3, 4, 5, 8) są całe za miską.
- **Niższy kopczyk i pysk w misce (5.12, 21:00):** kopczyk nad brzegiem ma maks. 2,2 px (było 3,6) i płaską czapę (profil `(1 − |u|^2,6)^0,6`), więc pełna miska nie jest szpiczasta. Głowa w klatkach jedzenia jest dzielona jeszcze raz: **żuchwa** (z językiem) idzie POD karmę, a **nos i górna szczęka** NAD karmę — przy pełnej misce widać, jak piesek wkłada pysk. Granice z mapy pikseli (`JAW`): klatka 2 — x ≤ 35 od wiersza 30 albo od wiersza 33; klatka 6 (otwarty pysk) — x ≤ 36 od wiersza 29 albo od 34; klatka 7 — od wiersza 30. Kolejność warstw: tułów i łapy → tył miski → żuchwa → karma → nos i górna szczęka → przód miski. Puste szpary, w które nie mieści się cały kawałek, w ok. 55 % dostają okruch 1 px (miska nie wygląda na pustą).
- **Poprawki 5.12, 21:10:** w mini grze nie ma już pieska przy zamówieniu — sam dymek „Piesek chce:” na całą szerokość (reakcje: dymek podskakuje przy dobrej karmie, drga przy złej). **Bez czarnych konturów karmy:** spadające kawałki i okruchy mają ten sam rozmiar pikseli co miska i są przyklejone do jej siatki pikseli (bez cienkich obwódek), kopczyk nie ma obwódki — nad brzegiem jego kształt robią same kawałki (brzegowe szpary są przezroczyste). Spadające kawałki rysowane są przed przednią ścianką, więc wpadając do miski chowają się za nią. **Bałagan:** przy nabieraniu z worka 5 okruchów spada na podłogę, przy sypaniu 12 % kawałków (35 % przy brzegu, +12 % przy kopczyku) odbija się okruchem na podłogę (objętość i tak trafia do miski); przy jedzeniu na gryz 0–3 okruchy (średnio 1,5) i 3 przy żuciu z podniesioną głową, szerzej wokół miski, zostają do końca. **Bez cieni** pod pieskiem, miską i workiem. Podłoga mini gry podniesiona (`GROUND` 584), żeby okruchy przed miską nie chowały się pod półką.
- **Poprawki 5.12, 21:30 — sylwetka pieska i koniec jedzenia:** dalsza przednia łapa (ta „w tyle”) w źródłowych klatkach była krótsza i wisiała 2–3 px nad ziemią (w klatkach 2 i 6 prawie jej nie było) — dorysowana do ziemi z łapką: w klatkach 1, 3, 4, 5, 7, 8 łapka przesunięta w dół, a luka wypełniona trzonem łapy (`extend`), w 2 i 6 dorysowany odcinek spod szczęki do ziemi. Oryginały w `proto/miska/img/zrodlo/`, skrypt `popraw-klatki.py` (tam też), piksele dorysowanej łapy w `img/legmask.json` — w scenie jedzenia zawsze należą do warstwy „tułów i łapy” (za miską). **Nowa klatka 9** = klatka 4 (stoi wyprostowany, łeb w górze) z lekko otwartym pyskiem (żuchwa o 1 px niżej, ciemne wnętrze i język). **Po jedzeniu** zamiast szeroko otwartego pyska (klatka 8): `7` (unosi łeb) → `4-9-4-9-4-9-4-9-4` (stoi i dojada, pysk otwiera się i zamyka, 210 ms) — przy każdym otwarciu z pyska wypada 1–2 okruchy karmy, która była w misce. **Okruchy zawsze widoczne:** okruch, który spadłby za miskę (albo w mini grze za worek), ląduje przed nią; okruchy odbijają się od brzegów ekranu zamiast za nie wylatywać.
- **Poprawki 5.12, 21:45:** po jedzeniu z pyska wypada już tylko symbolicznie — 1 mały okruszek co drugie otwarcie pyska (razem 2). Przy nabieraniu nic nie „wyskakuje” z worka: pełna miarka po wyjęciu z worka gubi 3 kawałki, które widać, jak spadają z jej brzegu na podłogę (rysowane na wierzchu, przed workiem); okruchy odbite od miski też na wierzchu. **Dalsza tylna łapa** dorysowana do linii bliższej tylnej łapy (2 px dłuższa) z palcami (co drugi piksel ciemniejszy) we wszystkich klatkach; usunięte białe piksele-śmieci na tej łapie w klatkach 2 i 6.
- **⚙ panel testowy** (zapis w `localStorage.miskaProto`): liczba miarek 2–4, maks. rodzajów karmy 1–3, czas klatki jedzenia, liczba gryzów na miskę, czas sypania; przyciski „Jedzenie: kosteczki / chrupki / kolorowe / miks 3” od razu napełniają miskę i pokazują jedzenie.
- Test: Playwright — zła karma nic nie dosypuje, 3 miarki napełniają miskę z kopczykiem (V ≈ 141/142), przejście do jedzenia, miska zjedzona do zera, brak błędów JS.

## §82 Karmienie „Miska pieska” w grze (v0.8.267)
- **Przebieg:** „Nakarm” (menu, dymek z potrzebą, smutny piesek) → piesek biegnie do kuchni jak dotąd (`route("kitchen", "food")`) → `activity("food")` (najedzony nadal odmawia „NIE”, kupka w pokoju nadal blokuje) → **`feedOpen()`**: nakładka `.feedFull` na cały ekran z belką „Miska pieska” i ✕ (jak inne mini gry), w tle piesek stoi w kuchni (długi segment kolejki, faza `feed`). Mini gra jak w prototypie (§81): zamówienie w dymku (3 miarki, 1–2 rodzaje karmy), półka z workami, miarka, sypanie warstwami, niski kopczyk, bałagan na podłodze. Dźwięki: wybór worka `tap`, nabranie `flip`, zła karma `miss`, sypanie `good` + nowy `pour` (seria cichych stuknięć), pełna miska `pair`.
- **✕** → nakładka znika, `idle(16)`, piesek dalej głodny (bez kary), krótka przerwa dla zwierzątek. `idle()` z zewnątrz zamyka otwartą mini grę (`feedStop`).
- **Pełna miska** → „Brawo! Miska pełna”, po 1 s nakładka znika, w kuchni piesek (zawsze patrzy w prawo) stoi, **miska wjeżdża** z prawej pod pysk (0,9 s), oblizuje się (1), je (`2-6-2-6`, co drugą pętlę `…7-3`; gryz na 6 z nowym dźwiękiem `crunch`, okruchy na podłogę), potem stoi i dojada (`7, 4-9-4-9…`, symbolicznie 2 okruszki) → **nagroda** (serduszko, `ACTION_EFFECTS.food`: jedzenie 100 %, woda −3) → zwykłe animacje. Po jedzeniu pusta miska po 1,2 s odjeżdża w prawo, okruchy leżą ok. 15 s (tylko w kuchni).
- **Bez przeskoku między animacjami:** nowe klatki rysowane w skali zwykłego stania (a01, klatka 63, `BASE·0,7`): **2,65 px arkusza na piksel klatki** (zmierzone na długości i wysokości pieska), lewy brzeg tułowia w tym samym miejscu co w klatce 63 (kolumna 14 komórki 128 px), spód łap na wierszu 115 komórki (2 px pod `ground` 113). Bez dawnego powiększenia ×1,1 dla animacji jedzenia. Sprawdzone zrzutami: stanie z gry → nowa klatka 4 → … → stanie z gry — ta sama wielkość, ogon i łapy w tym samym miejscu.
- **Brud:** warstwy pieska (tułów i łapy / żuchwa / nos i górna szczęka) są powiększone ×3 do `cells.feedBody/feedJaw/feedHead`, więc działa zwykły brud na sierści (`furOverlay`) i grudki na łapkach (`pawDirtDraw`) — punkty łap liczone z klatki (spody nóg w 5 najniższych wierszach, `skeleton.feedBody`).
- **Pliki:** `js/minigame-feed.js` (mini gra + jedzenie, jeden zasięg IIFE; na zewnątrz `feedOpen`, `feedStop`, `feedSceneDraw`, `feedAfterDraw`, `__feed` do testów), grafiki `assets/sprites/feed/` (dog1–9.png, worki, `legmask.json`), źródłowe klatki autora i skrypt poprawek łap `source/feed/` (`python3 source/feed/popraw-klatki.py`). Zmiany w grze: `activity()` (food → `feedOpen`), `idle()` (→ `feedStop`), `draw()` (piesek przy jedzeniu i miska po jedzeniu), `audio.js` (`pour`, `crunch`). Dawna animacja jedzenia z wrysowaną miską (a01 „06. Jedzenie”) nie jest już używana przy karmieniu. Prototyp `proto/miska/` zostaje do testów.
- **Testy** (Playwright, poza repo, `test-feed.js`, `test-feed-trans.js`): „Nakarm” z kuchni → mini gra, zła karma nic nie dosypuje, 3 miarki = pełna miska (141/142), nakładka znika, piesek je w kuchni patrząc w prawo, nagroda i jedzenie 100 %, powrót do zwykłych animacji; ✕ → bez karmienia; najedzony nie otwiera mini gry; brudny piesek je (brud na sierści i łapkach widoczny); zrzuty przejść stanie → jedzenie → stanie; regresja bez zmian (`test-regress`, `test-game`, `test-fail`, `test-dish-jig`, przesuwanka, łatwe puzzle, manifest, blokada rodzica); brak błędów JS.

## §83 Krótsze jedzenie, pysk na zawiasie, niższe posłanie na ekranie blokady (v0.8.268)
- **Jedzenie o połowę krótsze:** od wjazdu miski do serduszka 6,7 s zamiast 14,2 s (zmierzone w Playwright): 8 gryzów zamiast 16, klatka jedzenia 240 ms zamiast 280, wjazd miski 0,7 s zamiast 0,9, oblizanie 0,35 s zamiast 0,5, dojadanie na stojąco `7, 4-9-4-9-4` (było 4 otwarcia pyska, teraz 2; 200 ms, ostatnia klatka 0,5 s) — symbolicznie 1 okruszek z pyska.
- **Pysk przy dojadaniu (klatka 9) jak na zawiasie:** żuchwa opada przy kąciku 0 px, w kolumnach 33–34 o 1 px, z przodu (35–38) o 2 px; w szczelinie ciemne wnętrze, z przodu język, przód pyska z konturem. Linia szyi pod brodą i kącik pyska stoją w miejscu (wcześniej cała żuchwa opadała równo o 1 px i przesuwała się linia łączenia szczęki z szyją). Skrypt: `source/feed/popraw-klatki.py`.
- **Ekran blokady:** posłanie ze śpiącym pieskiem niżej — jego odległość od dołu ekranu jest o połowę mniejsza (`.plBed { bottom: calc(19% − 20px) }`, było `top: hz − 148 px`, czyli spód ok. 38 % − 40 px od dołu). „Zzz” jadą razem z posłaniem. Linia horyzontu, księżyc i gwiazdy bez zmian.

## §84 Karmienie: miska pojawia się i znika czarami, serduszka zamiast karty (v0.8.269)
- **Czary-mary na początku:** zamiast wjazdu z prawej — w miejscu miski pod pyskiem duży błysk gwiazdek (`sparkleBurst(…, SPARKLE_BIG, 0, true)`, te same gwiazdki co przy sprzątaniu) i nowy dźwięk `magic` (szybki dzwoneczek w górę); miska pojawia się po 0,18 s, w szczycie błysku. Piesek patrzy (klatka 4), po 0,7 s oblizuje się i je.
- **Czary-mary na końcu:** po dojadaniu na stojąco błysk gwiazdek nad miską i małe gwiazdki (`SPARKLE_PAW`) nad maks. 5 okruchami, dźwięk `magic`; po 0,2 s miska i wszystkie okruchy znikają, po 0,65 s koniec. Okruchy nie zostają już na podłodze, miska nie odjeżdża.
- **Bez karty z serduszkiem:** karmienie nie używa już `rewardParts()` (popup z sercem) — jedzenie 100 % (`ACTION_EFFECTS.food`) jest ustawiane od razu po zniknięciu miski. Zamiast karty **6 serduszek leci w górę nad głową** (punkt głowy z `headPosition()`), bez dymku: każde inne — wielkość 20–32 px, przezroczystość 0,4–1, start co ok. 0,14 s, czas 1,5–2,1 s, wznoszenie 80–130 px, lekkie kołysanie; ikonka serca z arkusza ikon gry. Przez 4 s po jedzeniu nie pojawia się żaden dymek z myślą/życzeniem (`nextBubble`, `nextWishBubble`).
- Czas od pojawienia się miski do serduszek: 7,3 s. Testy: `test-feed.js` (miska pojawia się w fazie czarów, brak karty `.popup`, jedzenie 100 %, ✕, najedzony, brak błędów) + regresja.

## §85 Prototyp „Woda dla pieska” — mini gra picia (`proto/woda/`)
- **Pomysł:** miska (ta sama co przy karmieniu), obok szklana karafka z wodą. Na dole pozioma **belka**: wypełnia się wodą od lewej razem z miską (postęp). Po belce **szaleje znacznik** (kropla / łapka / gwiazdka) — po całej szerokości, w prawo i w lewo, ze zmienną prędkością, hamowaniem przed celem, nagłymi zwrotami i krótkimi przystankami. Mechanika z GTA 6 (szlifierka: trzymanie tempa za ruchomym wskaźnikiem), przeniesiona na poziomą belkę.
- **Sterowanie:** palec na belce (dotyk w dolnej części ekranu), liczy się tylko poziom. Palec w marginesie wokół znacznika = trafienie: pole wokół znacznika robi się zielone, kółko palca zielone (czerwone przy pudle). Przy trafieniu karafka unosi się łukiem i obraca (do ok. 110°), aż dzióbek jest nad środkiem miski; leje dopiero przy dużym przechyle (woda sięga dzióbka). Zgubiony znacznik → karafka wraca na podłogę, **bez kary** (miska się nie opróżnia).
- **Woda:** w karafce zawsze pozioma (liczona w świecie przy każdym przechyle), ubywa jej razem z napełnianiem; strumień z dzióbka do lustra wody, zmarszczki w misce, rozbryzg — krople poza miską zostają na podłodze jako mała kałuża (bałagan, znika po 9 s). Lustro wody w misce podnosi się od przedniego brzegu do pełnej elipsy.
- **Koniec:** „Brawo! Miska pełna” + karta z czasem i % czasu na znaczniku, „Jeszcze raz”.
- **Do wyboru (⚙, zapamiętywane):** tempo znacznika Spokojny (70–150 px/s, zwrot 0,35/s, przystanek 25 %) / Średni (110–240, 0,75/s, 15 %) / Szalony (170–380, 1,4/s, 8 %); margines Szeroki 48 / Średni 34 / Wąski 24 px (półszerokość, przy belce 356 px); znacznik Kropla / Łapka / Gwiazdka; czas lania do pełna 7 / 10 / 14 s.
- **Testy** (Playwright, poza repo, `test-woda.js`): palec daleko od znacznika przez 2 s → miska 0 %; palec goniący znacznik → pełna miska po ok. 10,4 s (ustawienie 10 s), znacznik obiega prawie całą belkę (92–331 z 42–342); zrzuty wariantów; brak błędów JS. Testowy hak `window.__woda`.

## §86 Prototyp picia: niebieska miska, kropelka sterowana rączką, ciemne pole (`proto/woda/`)
- **Miska niebieska** z białą kropelką z przodu (wnętrze granatowe, brzeg jasnoniebieski, ścianka w trzech odcieniach niebieskiego).
- **Odwrócona mechanika** (palec nie zasłania belki): po belce ucieka **ciemniejsze pole** (przerywany brzeg; zielone, gdy trafione), a **kropelka na belce należy do gracza** i jedzie za rączką na dole. Kropelka w polu → karafka leje. Zgubione pole → karafka wraca, bez kary. Na starcie pole stoi przy brzegu belki, z dala od kropelki (środek).
- **Trzy propozycje sterowania (⚙ „Sterowanie”):**
  - **A · Suwak** — osobny tor pod belką z drewnianą rączką (strzałka w górę do kropelki); palec na dole, kropelka dokładnie nad rączką (1:1).
  - **B · Wagonik** — rączka wisi na trzonku pod kropelką (kropelka i rączka to jedna rzecz), bez osobnego toru; 1:1.
  - **C · Przeciąganie** — pole „◀ przesuwaj palcem ▶”: palec w dowolnym miejscu pola, kropelka przesuwa się o tyle, o ile palec (×1,4), można podnieść palec i dotknąć znowu.
- Pozostałe ustawienia: tempo pola Spokojny / Średni / Szalony (jak §85), ciemne pole Szerokie 104 / Średnie 76 / Wąskie 56 px, lanie do pełna 7 / 10 / 14 s. Ustawienia zapamiętywane pod nowym kluczem (`wodaProto2`), domyślnie A · Suwak.
- **Testy** (`test-woda.js`, każdy układ): kropelka trzymana z dala od pola 2 s → 0 %; kropelka prowadzona za polem → pełna miska po ok. 10,5 s; brak błędów JS.

## §87 Prototyp picia: wybrany suwak A, belka u góry ekranu (`proto/woda/`)
- Zostaje tylko sterowanie **A · Suwak** (układy B · Wagonik i C · Przeciąganie usunięte z kodu, opis w §86).
- **Belka z wodą, kropelką i uciekającym ciemnym polem jest u góry ekranu** (pod paskiem tytułu, y 76–130), podpowiedź pod nią; **suwak z rączką zostaje na dole** (tor y 690). Rączka 1:1: kropelka na górnej belce jest zawsze dokładnie nad palcem. Dotyk działa tylko w dolnej części ekranu (okolice suwaka), więc palec nigdy nie zasłania belki ani miski.
- Test `test-woda.js`: z dala od pola 2 s → 0 %; prowadzenie za polem → pełna miska po ok. 10,5 s; brak błędów JS.

## §88 Picie „Woda dla pieska” w grze (v0.8.270)
- **Przebieg:** „Napój” → piesek biegnie do kuchni (`route("kitchen", "water")`) → `activity("water")` (napojony nadal odmawia „NIE”, kupka nadal blokuje) → **`waterOpen()`**: nakładka `.waterFull` z belką „Woda dla pieska” i ✕ — mechanika z prototypu (§85–§87): niebieska miska z kropelką, szklana karafka, **u góry belka** z wodą (postęp) i uciekającym ciemnym polem, **na dole suwak** z rączką; kropelka 1:1 nad rączką, w polu → karafka unosi się, przechyla i leje (dźwięk `water`), poza polem wraca (bez kary). Ustawienia stałe: tempo „średnie”, pole 76 px, 10 s lania do pełna. Pełna miska → „Brawo! Miska pełna” (`pair`), po 1,1 s nakładka znika.
- **✕** → nakładka znika, `idle(16)`, piesek dalej spragniony. `idle()` z zewnątrz zamyka mini grę (`waterStop`).
- **Picie w kuchni — dwie wersje do wyboru** (DEV: przycisk „Picie: klatki z jedzenia / z gry”, `localStorage.latkaDrink`; domyślnie z jedzenia):
  - **z jedzenia** (`waterSceneDraw`): ten sam piesek w warstwach co przy jedzeniu (`feedDog` z `minigame-feed.js`: geometria i warstwy tułów / żuchwa / nos), niebieska miska w miejscu miski na karmę. Czary-mary jak przy jedzeniu (błysk `SPARKLE_BIG`, `magic`, miska po 0,18 s), potem **chłeptanie**: głowa w misce (klatka 2) ↔ otwarty pysk (6) z **wysuniętym różowym języczkiem rysowanym nad wodą**; 8 chłepnięć (230 ms, dźwięk `lap`), przy każdym zmarszczka pod języczkiem i woda ubywa (do 20 %), czasem kropelka chlapnie na podłogę. Potem stoi i oblizuje się (`7, 4-9-4-9-4`, z pyska kapie kropelka) → błysk gwiazdek nad miską i kałużkami, miska i kałużki znikają.
  - **z gry**: dawne klatki „03. Picie” z arkusza a01 (miska wrysowana): błysk gwiazdek przy misce (piksel 100, 100 komórki) → siedzi i chłepcze `5-6` (12 klatek, 240 ms) → stoi `11-12` → błysk, miska znika → `58` (krople) → stanie.
- **Koniec:** woda `ACTION_EFFECTS.water` (+35, bez zmian), bez karty z serduszkiem — serduszka nad głową jak po jedzeniu; 4 s bez dymków.
- **Serduszka po jedzeniu i piciu:** teraz **2–4** (było 6): jedno duże (34–42 px), reszta mniejsze (16–30 px), przezroczystość 0,55–1, start co ok. 0,18 s (`heartsUp`, wspólne w `minigame-feed.js`).
- **Pliki:** `js/minigame-water.js` (na zewnątrz `waterOpen`, `waterStop`, `waterSceneDraw`, `__water` do testów), nakładka w `index.html`, style `.waterFull` (wspólne z `.feedFull`) i `.wtHint`, `audio.js` (`water`, `lap`), `game-engine.js` (`activity` water → `waterOpen`, `idle` → `waterStop`), `game-draw.js` (`waterSceneDraw`), `minigame-feed.js` (`feedDog`, `heartsUp`).
- **Testy** (`test-water.js`): „Napój” z kuchni → mini gra; kropelka poza polem nic nie nalewa; prowadzenie za polem → pełna miska po ok. 10,5 s; nakładka znika, piesek pije patrząc w prawo, czary-mary, chłeptanie z języczkiem, znikanie miski, woda +35; wersja „z gry” do końca; ✕ bez picia; napojony nie otwiera; brak błędów JS. Regresja: `test-feed`, `test-regress`, `test-game`, `test-fail`.

## §89 Nagroda bez karty: serduszka i buźki; spokojniejsze picie (v0.8.271)
- **Bez karty „piesek + serduszko”** (`.popup` z `rewardParts()`): po czynnościach, które jej używały (np. legowisko, szczotkowanie, inne z `activity()`), piesek **stoi** (a01 „17. Spokojne stanie”, 1,8 s), potrzeby zmieniają się jak dotąd (`ACTION_EFFECTS`), a nad głową lecą w górę ikonki — tak samo jak po jedzeniu i piciu (`heartsUp`). Przez 4 s bez dymków. Karta `.popup` zostaje w HTML, ale nie jest już pokazywana.
- **Ikonki nagrody:** 2–4, **większe** (jedna 50–60 px, reszta 30–46 px), **na zmianę serduszko i uśmiechnięta buźka** (zaczyna losowo jedno lub drugie). Buźki nie ma w arkuszu ikon — narysowana w kodzie (16×16 px, żółta z cieniem i odblaskiem, czarny kontur, oczka, uśmiech, różowe policzki). Przezroczystość 0,6–1, start co ok. 0,2 s, czas 1,6–2,2 s. Ikonki znikają, gdy zmieni się pokój (wcześniej działały tylko w kuchni).
- **Picie (wersja „z jedzenia”):** głowa w misce **stoi w miejscu** (tylko klatka 2 — bez przełączania na otwarty pysk 6, które „ścinało” pyszczek i górną szczękę). Chłeptanie = **sam języczek wysuwa się spod pyszczka i chowa** (różowy, ciemniejszy środek, kontur; rysowany nad wodą), 8 razy (ok. 0,2 s widać, 0,2 s nie). Przy każdym wysunięciu **kropelki pryskają w lewo i w prawo** (1–2 na stronę; te nad miską wpadają do wody, reszta zostaje chwilę na podłodze), zmarszczka pod języczkiem, woda ubywa, dźwięk `lap`. **Po piciu** piesek podnosi łeb i stoi (`7, 4, 4, 4, 4`), a **z pyszczka spada kilka kropelek** (5). Czary-mary na początku i końcu bez zmian.
- Testy: `test-water.js` (czeka na języczek zamiast klatki 6), `test-drink2.js` (zrzuty: języczek schowany / wysunięty, kropelki, po piciu, ikonki nad głową; nagroda po legowisku bez karty `.popup`), regresja `test-feed`, `test-regress`, `test-game`, `test-fail`; brak błędów JS.

## §90 Picie: dawna animacja z miską z mini gry (v0.8.272)
- **Domyślnie** piesek pije jak w **dawnej animacji** „03. Picie” (a01): błysk gwiazdek → siedzi i chłepcze `5-6` (12 klatek, 240 ms) → stoi `11-12` (4 klatki) → błysk, miska znika → `58` (otrząsa krople) → stanie. **Podmieniona jest tylko miska:** z klatek 5, 6, 11, 12 usunięto wrysowaną miskę i baked-in kropelki (`source/drink/oczysc-klatki.py` → `assets/sprites/drink/a01-N.png`: piksele niebieskie, szare resztki kropel, kontur miski bez sąsiedztwa sierści, potem zostaje tylko największe skupisko = piesek). Po wczytaniu gry te klatki zastępują komórki arkusza `cells.a01` (brud na sierści liczy się od nowa).
- W miejsce dawnej miski rysowana jest **mała niebieska miska z mini gry** (`BOWL_S`: ta sama budowa i kolory co `BOWL`, z kropelką z przodu, zwężana ku dołowi, 19×14 px rysunku w wielkości piksela pieska — 2,65 px arkusza), środek w kolumnie 99,5 komórki, spód w wierszu 111 (brzeg tuż pod języczkiem). Kolejność: piesek → tył miski → woda → to, co w dawnej klatce było nad miską (pyszczek, języczek; piesek przycięty do wierszy < 84) → przednia ścianka.
- **Woda w misce ubywa** przy każdym chłepnięciu (klatka 6: dźwięk `lap`, zmarszczka pod języczkiem, kropelki pryskają w lewo i w prawo — nad miską wpadają do wody, obok zostają chwilę na podłodze); stojąc (12) z pyszczka kapią kropelki. Na końcu błysk gwiazdek nad miską i kałużkami — znikają.
- Wersja „z klatek jedzenia” (§88–§89, teraz z łbem nad miską — klatka 7, języczek spod brody) zostaje do porównania pod DEV „Picie: …” (`localStorage.latkaDrink = "feed"`).
- Testy: `test-water.js` (domyślna wersja: miska czarami, woda ubywa, +35; wersja z jedzenia do końca; ✕; napojony; brak błędów), `test-drink3.js` (zrzuty), regresja `test-feed`, `test-regress`, `test-game`, `test-fail`.

## §91 Picie: ta sama miska co w mini grze; przyspieszenie za równe prowadzenie (v0.8.273)
- **Miska przy piciu = miska z mini gry:** zamiast osobnej małej miski (`BOWL_S` z §90, inny kształt) rysowana jest **ta sama** `BOWL` (23×21 px, kształt, kolory, kropelka, woda) — tylko mniejsza: 1,95 px arkusza na piksel miski (zajmuje miejsce dawnej miski, ok. 45 × 27 px komórki), środek w kolumnie 99,5, spód w wierszu 108 komórki, żeby języczek (do wiersza 85) sięgał wody. Pyszczek i języczek (wiersze < 85) nad tylnym brzegiem.
- **Nagroda w trakcie mini gry — przyspieszenie:** im dłużej kropelka jest w ciemnym polu bez przerwy, tym szybciej nalewa się woda: po 1,4 s **×1,5** („Super! Szybciej ×1,5”), po 2,8 s **×2** („Ekstra! ×2”), po 4,2 s **×2,5** („Mistrz! ×2,5”). Wejście na wyższy poziom: dźwięk `good`, gwiazdki wokół kropelki, napis w podpowiedzi, przy kropelce żółty znaczek „×1,5 / ×2 / ×2,5”, grubszy strumień z karafki. **Krótkie zgubienie pola (do 0,6 s) nie kasuje przyspieszenia** — znaczek wtedy miga, a po powrocie tempo zostaje; dłuższe zgubienie → zwykłe tempo (bez innej kary). Bez przyspieszenia 10 s lania do pełna, przy idealnym prowadzeniu ok. 6 s.
- Testy: `test-water.js` (idealne prowadzenie → poziom 3, pełna miska po ok. 6 s), `test-combo.js` (3,3 s w polu → ×2; 0,3 s poza polem → ×2 zostaje; 1,2 s poza → ×1), `test-drink3.js` (zrzuty miski przy piciu), regresja `test-feed`, `test-regress`, `test-game`, `test-fail`; brak błędów JS.

## §92 Ładniejsze gwiazdki przyspieszenia; picie z lustra wody; pyszczek po piciu (v0.8.274)
- **Gwiazdki przy przyspieszeniu (mini gra picia):** zamiast plusików wylatujących z jednego punktu (nakładały się) — **pikselowe gwiazdki** (4 ramiona, biały środek), **równo rozłożone dookoła kropelki** (6–8, co druga mniejsza), startują już poza kropelką i rozlatują się na 46–60 px, mrugają i gasną (0,65 s). Znaczek „×…” rysowany nad gwiazdkami.
- **Picie z lustra wody, nie z dna:** woda w misce ubywa tylko trochę (do 80 %, było do 25 %), więc lustro wody zostaje pod języczkiem; miska tak, że koniuszek języczka dotyka wody przy tylnym brzegu (spód miski w wierszu 107,5 komórki).
- **Po piciu pyszczek:** stojąc piesek oblizuje się (`11-12-11`), potem **otwiera i zamyka pyszczek** (`65-63-65-63`, 240 ms) — przy każdym otwarciu z pyska lecą na boki 3–4 kropelki; dalej jak dotąd (błysk, miska znika, `58`, stanie).
- Testy: `test-water.js`, `test-combo.js`, `test-drink3.js` (zrzuty: języczek przy lustrze wody, otwarty pyszczek z kropelkami), regresja; brak błędów JS.

## §93 Porządki: usunięta martwa karta nagrody (v0.8.275)
- Od §89 karta „piesek + serduszko” (`.popup` z canvasem i `.reward`) nie była już nigdy pokazywana. Usunięte: znaczniki w `index.html`, `rewardCtx` (`game-state.js`), rysowanie pieska na karcie (`game-draw.js`), chowanie karty w `DEV.at` (`game-boot.js`) i style `.popup`, `.card`, `.reward` (`style.css`). Działanie gry bez zmian (testy regresji, karmienie, picie).

## §94 Prototypy nowego menu aktywności na dole (proto/menu, bez zmiany wersji)
- Zamiast kolistego menu: **prosty pasek od krawędzi do krawędzi**, szklane tło jak reszta (`rgba(255,255,255,.32)`, biała krawędź), **5 widocznych ikon**, środkowa większa = wybrana, pozostałe w **pętli bez końca** (wjeżdżają zza krawędzi).
- Sterowanie: przesunięcie palcem (z rozpędem), stuknięcie bocznej ikony przesuwa ją na środek, stuknięcie środkowej uruchamia czynność (w prototypie napis).
- Warianty (przełącznik A–D u góry, też `#A`…`#D` w adresie): **A** szkło, jedna linia; **B** środek wyżej, nad paskiem, z białą obwódką; **C** kafelki z kremową ramką; **D** stałe kremowe okienko pośrodku, ikony przez nie przepływają.
- Gra bez zmian — wdrożenie po wyborze wariantu.

## §95 Nowe menu aktywności na dole: prosty pasek, wariant D (v0.8.276)
- **Koło menu zastąpione prostym paskiem** (wybrany wariant D z `proto/menu`, §94): szklany pasek 148 px na samym dole ekranu (pod układem 768 także na wysokich telefonach — `bottom: -bleed`), od krawędzi do krawędzi, tło `rgba(255,255,255,.32)` z białą krawędzią u góry.
- **5 widocznych ikon** w pętli bez końca (dalsze wjeżdżają zza krawędzi). Średnice 100 / 70 / 58 px, środki 0 / ±96 / ±162 px od środka ekranu, 74 px nad dolną krawędzią. **Wszystkie ikony mają kremową ramkę** (`#fff8ea`, 4 px, obwódka `#d9c9a8`). Na środku stałe **kremowe okienko** (124 px), przez które przesuwają się ikony i rosną, gdy do niego wjeżdżają.
- Sterowanie: przesunięcie palcem (z rozpędem, do 2–3 pozycji), stuknięcie bocznej → jedzie na środek, stuknięcie środkowej → czynność. Klawiatura: strzałki, Home/End.
- Kod: `js/strip-carousel.js` (`StripCarousel`, to samo API co dawne `ArcCarousel`: `select`, `drag`, `measure`, `render`, zdarzenia `arc:change`/`arc:activate`). Dawne `js/arc-carousel.js` → `archive/js/`. Z `.dock` usunięte koło, strzałki i zębatka (`--wheel`). Blokada `.locked .menu` bez zmian.
- Testy: zrzuty na 390×844, 390×700, 360×640, 768×1024; przesunięcie, stuknięcie boczne, stuknięcie środkowej (piesek idzie do łazienki); brak błędów JS.

## §96 Menu na dole wyżej o 36 px, ikony na środku paska (v0.8.277)
- Szklany pasek ma teraz **184 px** (148 + `--menu-lift: 36px` w `.dock`), nadal od dolnej krawędzi ekranu.
- Ikony i kremowe okienko są **wyśrodkowane w pionie** w pasku (środek 92 px nad dołem ekranu, było 74 px).
- Wysokość zmienia się jedną liczbą `--menu-lift` w `css/style.css` (`.dock`); `StripCarousel.measure()` liczy środek z wysokości `.menu`.
- Podgląd wysokości +24 / +48 / +72 px oglądany przed wyborem. Testy: 390×844, 390×700, 360×640, 768×1024, przesunięcie i stuknięcia; brak błędów JS.

## §97 Menu na dole: ikony wyżej, cieńsze ramki, okienko nie dotyka sąsiadów (v0.8.278)
- **Ikony wyżej:** środek ikon 126 px nad dołem ekranu (było 92, środek paska), stała `ICON_Y` w `js/strip-carousel.js`. Powód: komunikat przeglądarki o wyjściu z pełnego ekranu (Android, ok. 70 px od dołu) zasłaniał ikony. Pasek bez zmian (184 px, `--menu-lift: 36px`).
- **Kremowe ramki o połowę cieńsze:** ikony `border 2px #fff8ea` + obwódka `1px #d9c9a8` (było 4 + 2), okienko `2px` + `1,5px` (było 4 + 3).
- **Okienko mniejsze:** 112 px z ramką (było 124 + ramka), `box-sizing: border-box`; między okienkiem a sąsiednimi ikonami jest ok. 4 px odstępu.
- Testy: zrzut z dorobionym komunikatem jak u autora (ikony nad nim), 390×844, 390×700, 360×640, 768×1024, przesunięcie i stuknięcia; brak błędów JS.

## §98 Menu na dole: ikony z powrotem na środku paska (v0.8.279)
- Podniesienie ikon do 126 px nad dół (§97) wyglądało źle — **ikony znów wyśrodkowane w pionie** w pasku (92 px nad dołem ekranu, jak w §96). Stała `ICON_Y` usunięta.
- **Zostają** z §97: cienkie kremowe ramki (2 px + obwódka 1 px), okienko 112 px, które nie dotyka sąsiednich ikon.
- Komunikat przeglądarki o wyjściu z pełnego ekranu może chwilę zasłaniać dół ikon — świadomie zaakceptowane.

## §99 Menu na dole uniesione: szklany pas nad dołem ekranu (v0.8.280)
- Według zrzutu autora (pomarańczowe linie): **szklany pas 128 px, uniesiony 46 px nad dolną krawędź ekranu** (`--menu-gap: 46px`, `--menu-band: 128px` w `.dock`). Pas ma białą krawędź u góry i u dołu, od krawędzi do krawędzi; pod nim widać podłogę pokoju (miejsce na komunikat przeglądarki o pełnym ekranie).
- Ikony i kremowe okienko wyśrodkowane w pasie (środek 110 px nad dołem ekranu). Ramki i okienko jak w §97–98. `--menu-lift` usunięte.
- Testy: 390×844, 390×700, 360×640, 768×1024, zrzut z dorobionym komunikatem pełnego ekranu, przesunięcie i stuknięcia; brak błędów JS.

## §100 Osobna gra „Wesołe liczenie” (liczenie/, v1.0; gra z pieskiem bez zmian)
- **Osobno uruchamiana**: `liczenie/index.html` (adres https://arqdiusz.github.io/Latka-gra/liczenie/), pliki `liczenie/liczenie.js`, `liczenie/liczenie.css`. Bez pieska i kości; grafiki z repo: owoce i słodycze (`assets/sprites/hedgehog-game.webp`), motylki (`motyle-new.webp`), ikony (`latka-ikony.webp`), czcionka Baloo 2. Własny zapis `localStorage["wesole-liczenie-v1"]` (niezależny od Łatki). Wersja gry w `<title>Wesołe liczenie v1.N</title>` i `?v=N`.
- **Dobór zadań jak w „Liczymy kostki” (§37)**: dodawanie, odejmowanie, „czego brakuje”, każde z własnym poziomem (drabinka: do 4, do 6, 4–8, do 10, do 10 w głowie, do 15, do 20, do 20 w głowie). Awans po 4 dobrych z rzędu, spadek po 2 złych w ostatnich 3; ~20% wyzwań, ~25% powtórek pomyłek. Odejmowanie i „czego brakuje” odblokowują się same (okienko „Nowość” z animowanym przykładem).
- **Przebieg zadania**: dodawanie = dwie tace (obok siebie do 6, jedna nad drugą przy większych liczbach) → wpisz ile po lewej/na górze, ile po prawej/na dole, ile razem. Odejmowanie = jedna taca → ile wszystkich → część znika („hokus-pokus”, motylki odlatują), zostają przerywane duszki → ile zniknęło → ile zostało. „Czego brakuje” = niewiadoma schowana w prezencie. Poziom „w głowie”: przed wynikiem chmurka zasłania tace.
- **Uczymy się razem (bez kar)**: stuknięcie przedmiotu dodaje numerek i liczy na głos; 1. pomyłka „Prawie!”, 2. pomyłka → prezent/chmurka znika i gra liczy razem z dzieckiem, od 3. pomyłki cyfra podpowiedzi w kratce. Głośnik przy podpowiedzi czyta polecenie (synteza mowy pl-PL).
- **Atrakcyjność**: każde zadanie w innym świecie (sad: jabłka i gruszki w koszykach; cukiernia: lizaki i cukierki w słoikach; lodziarnia: lody i ciasto na talerzach; piknik: arbuz i winogrona na kocyku; łąka: trzepoczące motylki). Za wynik konfetti, gwiazdki dookoła, naklejka leci na pasek postępu; po rundzie ekran z pucharem i naklejkami. Licznik pucharów na ekranie startowym.
- **Klawiatura** własna: 2 rzędy po 6 (1–5 ⌫ / 6–0 OK), kolorowe cyfry; działa też fizyczna. Informacja u góry, sterowanie na dole. Ekran 384 × min. 640 px, skalowany do szerokości/wysokości.
- **Rodzic**: mała kłódka na ekranie startowym → mnożenie (6–9 × 6–9) → ustawienia: działania (gra dobiera / tylko + / tylko − / + i − / +, − i ?), poziom (gra dobiera albo stały 1–8), zakres doboru (10 / 20), zadań w rundzie (3/5/8/10), czytanie na głos, dźwięki; postępy (poziomy, % bez pomyłek, czas), pomyłki do powtórki, ostatnie 7 dni, rundy; „Zacznij naukę od nowa” (dwa dotknięcia, ustawienia zostają).
- Testy (Playwright, poza repo): pełna runda 5 zadań z pomyłkami, tryby + − ?, chmurka, liczby do 20, panel rodzica; ekrany 390×844, 360×640, 412×915; brak błędów JS.

## §101 Wesołe liczenie także w Łatce: kafelek w menu Gry (v0.8.281; Wesołe liczenie v1.1)
- Nowy kafelek **„Wesołe liczenie”** (ostatni w `GAMES_LIST`, `js/games-menu.js`; miniatura: jabłko, lizak i niebieski znak „+”). Wejście jak do innych gier: smutny piesek odmawia (`sadBlocks("games")`), `gameEntryOk()`, pies z gry czeka (`phase = "wl-game"`, `locks()`).
- Gra otwiera się w nakładce `.wlFull` (z-index 40, z pasami `--bleed`, pod blokadą rodzica 60) jako ramka `iframe` z `liczenie/?embed=1`. Ramka powstaje przy wejściu i jest usuwana przy wyjściu (milknie dźwięk i mowa). Gra zostaje osobną stroną — kod Łatki tylko ją otwiera.
- Tryb osadzony w `liczenie.js` (`EMBED`): na ekranie startowym czerwony **✕** w prawym górnym rogu → `postMessage("wl-close")` → `wlClose()` → `idle(16)`. Po zdobyciu pucharu `postMessage("wl-win")` → nagroda jak w Liczymy kostki (`ACTION_EFFECTS.bones`, zapis). Postępy liczenia nadal we własnym `localStorage["wesole-liczenie-v1"]` (wspólne dla wejścia z Łatki i z osobnego adresu na tym samym urządzeniu).
- Osobny link (artefakt claude.ai, kopia paczki z `liczenie/` i grafikami) działa jak dotąd, bez ✕.
- Testy: menu Gry → kafelek → nakładka, runda 3 zadań, puchar (zabawa pieska 75 → 95), Koniec → ✕ → nakładka i ramka znikają, piesek znów w `idle`; ekrany 390×844 i 360×640; brak błędów JS.

## §102 Wesołe liczenie v1.2 w Łatce (v0.8.282)
- Ramka gry otwiera `liczenie/?embed=1&v=3` (nowa wersja gry: lektor czyta samotną „1” zawsze jako „jeden”, zamiast „jedna”, „raz” albo „pierwszy”; 10, 11, 21 bez zmian). Poza adresem ramki kod Łatki bez zmian.

## §103 Pełny ekran przy Wesołym liczeniu (v0.8.283; Wesołe liczenie v1.3)
- **Łatka:** stuknięcie kafelka „Wesołe liczenie” włącza pełny ekran (`requestFullscreen` / `webkitRequestFullscreen` w `wlTryStart`, prosto z dotyku; odmowa po cichu). Wyjście z gry nie wyłącza pełnego ekranu (jak przycisk ⛶). Ramka: `liczenie/?embed=1&v=4`.
- **Osobna gra:** `goFull()` przy „Gramy” i „Jeszcze raz” (przeglądarki pozwalają tylko po dotknięciu, nie przy otwarciu strony), z próbą blokady pionu. W ramce Łatki nic nie robi. Panel rodzica: „Pełny ekran po »Gramy«: Tak/Nie” (`cfg.full`, domyślnie Tak). iPhone (Safari) nie daje stronom pełnego ekranu — tam pomaga „Dodaj do ekranu początkowego”.
- Testy: osobno po „Gramy” `fullscreenElement` jest ustawiony, przy `full: false` nie; w Łatce po kafelku pełny ekran i nakładka; brak błędów JS.

## §104 Wesołe liczenie v1.4: lektor (v0.8.284)
- **Liczby zawsze słownie:** `spoken()` w `say()` zamienia każdą liczbę 0–20 na słowo („jeden, dwa, trzy, cztery, pięć, sześć, siedem, osiem, dziewięć, dziesięć…”, tablica `NUM_PL`) — syntezatory czytały czasem „jedna”, „raz”, „pierwszy”. Zastępuje zamianę samej „1” z §102.
- **Zaklęcia przy znikaniu** (odejmowanie), losowo bez powtórki z rzędu: Hokus-pokus, Czary-mary, Hocki-klocki, Abrakadabra, Simsalabim, Fiku-miku, Bęc-myk (`MAGIC`, `magicWord()`); przy motylkach z dopiskiem „Motylki odlatują!”.
- **Działanie przed pytaniem o wynik:** lektor mówi „7 odjąć 5. Ile zostało?” / „2 dodać 3. Ile jest razem?” (przy chmurce: „Schowały się! … Policz w głowie.”), napis na ekranie bez zmian (`hintSpeech()`, też przycisk głośnika). Po dobrym wyniku działanie czytane jeszcze raz w całości („… równa się 2. Brawo!”). Po dobrej liczbie kolejne polecenie czeka w kolejce lektora, nie ucina liczby.
- **Koniec rundy:** ekran z pucharem dopiero, gdy lektor skończy działanie i pochwałę (`sayDone()`, najdłużej 8 s); „Brawo! Wszystko policzone!” nie przerywa poprzedniej wypowiedzi.
- Ramka w Łatce: `liczenie/?embed=1&v=5`. Osobny link zaktualizowany.
- Testy: zapis wypowiedzi z udawanym lektorem (2 s na wypowiedź) — liczby słownie, zaklęcia, działanie przed pytaniem i po wyniku, puchar po zakończeniu mowy; brak błędów JS.

## §105 Wesołe liczenie v1.5: lektor odporny na wady przeglądarek (v0.8.285)
- Po v1.4 lektor przestał czytać u autora. Strona wysyłała polecenia poprawnie; prawdopodobna przyczyna to kolejka mowy przeglądarki (v1.4 zaczęła dokładać wypowiedzi bez `cancel()` — w Chrome na Androidzie kolejka potrafi się zaciąć i lektor milknie na stałe) oraz znane wady: `speak()` tuż po `cancel()` bywa gubione, mowa bywa wstrzymana (np. po pełnym ekranie).
- **Własna kolejka** (`speakNow`, `say`, `sq`): przeglądarka dostaje zawsze tylko jedną wypowiedź; następna startuje po `onend`/`onerror`, a gdy przeglądarka nie zgłosi końca — po czasie zapasowym (1,5 s + 90 ms na znak) z `cancel()`. Przerwanie: `cancel()` i nowa wypowiedź po 80 ms; gdy nic nie mówi, zdanie startuje od razu (iPhone wymaga pierwszego zdania w dotyku). Przed `speak()` zawsze `resume()`. `sayDone()` patrzy na własną kolejkę.
- **Panel rodzica → „▶ Test głosu”:** czyta „Jeden, dwa, trzy. Czary-mary! Liczymy razem.” i pokazuje liczbę głosów (polskich), wybrany głos, czy czytanie jest włączone oraz wynik: „czyta ✓ / przeczytane ✓ / błąd: … ✗ / brak odpowiedzi lektora ✗”.
- Ramka w Łatce: `liczenie/?embed=1&v=6`. Osobny link zaktualizowany.
- Testy: udawany lektor ze zdarzeniami (cała runda, kolejność wypowiedzi), „zacięty” lektor bez `onend` (gra nie milknie na stałe), Test głosu; brak błędów JS.

## §106 Wesołe liczenie v1.105: odświeżenie ramki po audycie
- W `js/games-menu.js` podbita wersja ramki na `liczenie/?embed=1&v=105` (zawiera poprawki teł sklepu SVG z v1.102, `postMessage` z konkretnym `PARENT_ORIGIN` z v1.103 oraz czyszczenie martwego kodu JS i CSS z v1.104–v1.105).
- W głównym `index.html` podbity `?v=` przy `js/games-menu.js` z `305` na `306`.
