# CLAUDE.md — instrukcja dla kolejnych czatów

**Na koniec każdej sesji zaktualizuj sekcje „Status” i „Do zrobienia”.**

## O grze
„Mój mały jamniczek” (repo i tytuł strony: **Łatka**, nazwa na ekranie telefonu: **Jamniczek**): polska gra w stylu tamagotchi z pikselowym jamnikiem dla małej córki autora (PEGI 3). Działa w przeglądarce (Canvas 2D), bez bibliotek i bez budowania. Publikacja: `main` → GitHub Pages, https://arqdiusz.github.io/Latka-gra/. Logiczny ekran ma 384×768 px i jest skalowany do okna. Odpowiadaj po polsku, zwięźle.

## Struktura plików
- `index.html`: strona, wersja w `<title>Łatka v0.8.N</title>` i `?v=N` przy skryptach. `css/style.css`: style.
- `js/game-*.js`: rdzeń gry. Skrypty `defer` mają **jeden wspólny zasięg globalny**, a kolejność w `index.html` ma znaczenie.
  - Silnik kolejki animacji: `game-engine.js` (`startQueue`, segmenty `{sheet, anim|frames, time, onStart, update, onEnd}`, `activity`, `idle`, `rewardParts`).
  - Rysowanie: `game-draw.js`, piesek: `game-dog.js`.
- `js/minigame-*.js`: mini gry (osobne IIFE). `minigame-feed.js`: karmienie, `minigame-water.js`: picie.
- `assets/`: grafiki (WebP, a PNG 1:1 w `sprites/feed`, `sprites/drink`). `source/`: źródła PNG i skrypty poprawek klatek. `data/`: konfiguracja i animacje.
- `proto/`: prototypy mechanik (`miska`, `woda`, `menu`), zmiany w nich nie podbijają wersji. `archive/`: stare pliki.
- `liczenie/`: (pracując tu, zacznij od `liczenie/START.md`) **osobna gra „Wesołe liczenie”** (nauka + i −, własny `index.html`, `liczenie.js`, `liczenie.css`, wersja `v1.N` w `<title>` i `?v=N`; zmiany w niej nie podbijają wersji Łatki). Zapis `localStorage["wesole-liczenie-v1"]`, w testach `window.WL`.
- `docs/REGULY.md`: zasady i **dziennik zmian** (sekcje §N, ostatnia §105). `docs/AUDYT.md`: audyt.

## Zasady
- **Przepływ pracy:**
  1. Zmiana i test (Playwright, serwer `python3 -m http.server 8793` w katalogu repo).
  2. Podbij wersję w `<title>` i wszystkie `?v=` (sed).
  3. Dopisz nową sekcję §N do `docs/REGULY.md`.
  4. Commit z dopiskami `Co-Authored-By` / `Claude-Session`.
  5. `git push`.
  6. Sprawdź `gh run list --limit 1` (musi być success).
  7. Krótka odpowiedź po polsku ze zrzutami.
- Przed pracą graficzną zrób **3 propozycje** (makiety), chyba że polecenie jest precyzyjne.
- Pilnuj wąskich i wysokich ekranów (pasy `--bleed`).
- **Nie usuwaj plików z GitHuba.** Przenoś je do `archive/`.
- Bez PWA i bez trybu offline.
- Zostaw panel DEV (5 stuknięć w serduszko przy pasku).
- Dla dziecka: bez kar, ✕ wychodzi bez skutków, za dobrą grę jest nagroda.

## Status (v0.8.285)
**Działa:**
- Potrzeby, pokoje, autonomia, mini gry (krety, jeżyk, pamięć, pary, puzzle, kostki, bańki, aport, łapki), blokada rodzica.
- Karmienie: mini gra z miarką i workami, potem jedzenie w warstwach z czarami-marami.
- Picie: mini gra z karafką. Kropelka na górnej belce goni ciemne pole, na dole suwak, za równe prowadzenie przyspieszenie ×1,5–×2,5. Potem dawna animacja picia a01 z podmienioną miską.
- Nagroda po czynnościach: 2–4 serduszka i buźki nad głową, bez karty.
- Menu aktywności na dole: prosty szklany pasek, 5 ikon w pętli w kremowych ramkach, kremowe okienko pośrodku; szklany pas 128 px uniesiony 46 px nad dół ekranu (`--menu-band`, `--menu-gap` w `.dock`, §99), ikony wyśrodkowane w pasie, cienkie ramki 2 px, okienko 112 px nie dotyka sąsiadów (`js/strip-carousel.js`, §95–99; prototypy w `proto/menu`). Dawne koło w `archive/js/arc-carousel.js`.
- **Wesołe liczenie v1.5** (`liczenie/`, §100–105, własna kolejka lektora i „Test głosu” u rodzica, pełny ekran po „Gramy” i po kafelku w Łatce, lektor czyta liczby słownie i działanie przed wynikiem): osobna gra (też kafelek w menu Gry Łatki — nakładka z ramką, ✕ wraca do pieska, puchar = nagroda jak w kostkach; osobny link: artefakt claude.ai) z dodawaniem, odejmowaniem i „czego brakuje”, poziom dobiera gra (jak kostki), 5 światów (sad, cukiernia, lodziarnia, piknik, łąka z motylkami), liczenie palcem na głos, pomoc po pomyłkach, naklejki i puchar; panel rodzica za kłódką (działania, poziom, zakres do 20, długość rundy, głos, dźwięki, postępy, reset).

**Znane błędy i uwagi:**
- `test-regress` czasem raz nie przechodzi przy ✕ w puzzlach (losowo, po powtórce działa).
- Testy Playwright leżą poza repo, w `/home/claude/work` czatu, więc w nowym czacie trzeba je napisać od nowa.

## Do zrobienia
- Menu na dole: poczekać na uwagi autora po testach na telefonie (wielkości ikon). Położenie: `--menu-gap` / `--menu-band` w `.dock` (ikony zawsze na środku pasa).
- Zapytać, czy usunąć wersję picia „z klatek jedzenia” (przełącznik DEV „Picie: …”, `localStorage.latkaDrink`).
- Zapytać, czy picie ma napełniać wodę do 100% jak karmienie (teraz +35).
- Kiedyś przenieść `proto/miska` i `proto/woda` do `archive/`.
- Wesołe liczenie: poczekać na uwagi autora po testach z córką (czy głos czyta dobrze na jej telefonie, wielkość owoców, tempo). Zapytać, czy dodać nowe światy/rodzaje zadań (np. porównywanie, liczenie do 20 z dziesiątkami).

## Styl rysowania (nauczone z poprawek autora)
- **Siatka:** czysty pixel art, `imageSmoothingEnabled = false`, całe piksele.
  - Piksel rysunku pieska to 2,65 px arkusza (`KE = 2,65·BASE·0,7`).
  - Nowe rzeczy przy piesku rysuj w tej samej wielkości piksela albo jako **ten sam obiekt co w mini grze**, tylko pomniejszony. Ta sama miska wszędzie.
- **Kontur:** obiekty mają 1 px czarnego konturu (`addOutline`, `#000`), który się podobał. Drobna karma i okruchy mają być **bez czarnego konturu** (zamiast niego szczelina `#4e2c15` między kawałkami).
- **Paleta:**
  - Woda: `#68b6ef`, tył `#3f8bd0`, przód `#86c9f6`, połysk `#d8f0ff`, strumień `#7cc4f5`/`#d9f1ff`, krople `#9fd6ff`, kałuża `#7cc0f0`.
  - Niebieska miska: wnętrze `#16324d`/`#1f4467`, brzeg `#c4e6ff`/`#8cc8f4`, ścianka `#3b84d0`/`#2f6fb8`/`#25599a`, odblask `#9fd0f8`, kropelka `#d6efff`.
  - Czerwona miska: `#d8473d`/`#c23d35`/`#a7332d`, brzeg `#f9b0a4`/`#f2877a`.
  - Szkło: `rgba(222,244,255,.42)`, krawędź `rgba(178,222,244,.95)`.
  - Język: `#ef8fa0`/`#c8607a`.
  - UI: kremowe panele `#fff8ea`, ramki `#d9c9a8`, belka `#ead7ad`/`#c9ad78`, drewniana rączka `#fff4dc` z obrysem `#a8783c`, tekst brązowy `#6a4a2b`, zielony OK `#4caf50`, złoty znaczek `#ffcf3f`/`#c9861a`, gwiazdki `#ffd23f` z białym środkiem.
- **Lubi:**
  - Bałagan wokół miski (okruchy, kałużki), ale symboliczny na koniec.
  - Widać, skąd coś leci (kapanie z miarki, strumień z dzióbka).
  - Czary-mary z gwiazdkami, gdy miska się pojawia i znika (`sparkleBurst(…, SPARKLE_BIG)` + `sfx("magic")`).
  - Lecące w górę serduszka i buźki o różnej wielkości i przezroczystości.
  - Minimalizm (ekran blokady: księżyc, linia horyzontu pod posłaniem).
  - Dobre stare klatki autora, w których zmienia się tylko to, co trzeba (np. sama miska).
- **Unikać:**
  - Cieni pod pieskiem i miską.
  - Szpiczastych kopców (karma płasko).
  - Ucinania pyszczka.
  - Nosa w wodzie: pies pije **językiem z lustra wody**, a łeb jest nad miską.
  - Długich animacji (skracać).
  - Przeskoków skali i pozycji między animacjami.
  - Kart i okienek z nagrodą.
  - Gwiazdek z jednego punktu (nakładają się). Lepiej równo dookoła, 4 ramiona.
  - Palca zasłaniającego informację: sterowanie na dole, informacja u góry.
  - Klawiatury systemowej (zamiast niej własny kalkulator z mini gier).
- **Wzory w kodzie:**
  - `minigame-water.js`: `makeBowl`, `CARAFE`, `waterRender`, `drawSpark`, `drawBar`/`drawSlider`, `gameSceneDraw` (warstwy: piesek → tył miski → woda → pyszczek → przód).
  - `minigame-feed.js`: `BOWL`, `heapRender`/`packStamps` (karma bez konturów), `splitDog`/`eatLayer` (tułów / żuchwa / nos), `heartsUp` + `SMILE`, `drawScoop`.
  - `game-bubbles.js`: `sparkleBurst`.
  - `source/feed/popraw-klatki.py` (dorysowanie łap, żuchwa na zawiasie), `source/drink/oczysc-klatki.py` (usuwanie wrysowanej miski).
