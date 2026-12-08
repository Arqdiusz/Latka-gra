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
4. Commit i push na gałąź `ccr-a613e612-91k7bh`. Do `main` (publikacja) tylko na prośbę autora.
5. Krótka odpowiedź ze zrzutami.

## Status (v1.6)
- Pliki: `index.html`, `liczenie.css`, `liczenie.js`.
- Działa: dodawanie, odejmowanie, „czego brakuje”, liczenie stukaniem z głosem, dobór poziomu (zakres liczb), stopniowe zasłanianie, gwiazdki i różowe gwiazdy, panel rodzica.
- **Stopniowe zasłanianie** (v1.6, działania do 10, osobno + i −; `D.add.st`/`D.sub.st` 0–3, historia `sh`; `t.stage` w `pickTask`, -1 gdy powyżej 10 lub „czego brakuje”): 1 — wpisuje 3 liczby; 2 — tylko wynik (a i b od razu w działaniu); 3 — chmurka nad jedną grupą (`.cloud.part`, `partRect()`; dodawanie: losowa taca `coverKey`; odejmowanie: te, które zostały, są na górze tacy, a znikające w osobnym rzędzie na dole — `fillTray(…, split)`); 4 — „Popatrz i zapamiętaj!” przez 3 s, potem chmurka nad wszystkim. Awans po 3 dobrych z rzędu, cofnięcie po 2 słabszych z ostatnich 3. Poziom LV[4] to teraz „od 7 do 10” (bez „w głowie”); „do 20, w głowie” (LV[7]) działa jak dawniej. Po 2 pomyłkach chmurka znika i gra liczy razem.
- **Gwiazdki** (`starsFor`): pomoc (liczenie razem/podpowiedź) ⭐; do 5 albo ±1 ⭐; trudne (odejmowanie z 6–10 co najmniej 4, „czego brakuje”, etap 4, powyżej 10) ⭐⭐⭐; reszta ⭐⭐. Lecą z działania do paska z 10 miejscami w nagłówku (`giveStars`, `VIS` = to, co widać); pełny pasek → duża różowa gwiazda leci do licznika (`pinkBurst`), nadwyżka zostaje. Zapis: `D.stars`, `D.bar`, `D.pink`. Kropki pod paskiem = postęp rundy. Różowa gwiazda = sprite gwiazdki z filtrem (`.spr.pink`).
- Ekran startowy: półka z różowymi gwiazdami (do 12, potem „× N”) i mały pasek postępu (`drawShelf`). Ekran wygranej: duża gwiazda (różowa, jeśli wpadła w tej rundzie) i gwiazdki z rundy.
- Puchary ukryte: nie są przyznawane ani pokazywane, `D.cups` zostaje w zapisie (reset też go nie kasuje). Reset zeruje poziomy, etapy, postępy i gwiazdki.
- Na prośbę autora gra jest też kafelkiem w menu Gry Łatki: Łatka otwiera `liczenie/?embed=1` w ramce (`.wlFull`, `wlTryStart` w `js/games-menu.js`). Tryb osadzony (`EMBED`): ✕ na ekranie startowym → `postMessage("wl-close")`, koniec rundy → `postMessage("wl-win")` (nagroda dla pieska). Bez `?embed=1` gra działa jak dotąd.
- Osobny link: artefakt claude.ai https://claude.ai/artifact/87wNtrEtRfMCydvnjKTS3G (slug `39a7f1ce-470a-454d-b797-a3e9e4afce37`; kopia paczki z grafikami w `assets/`, ścieżki `../assets/` → `assets/`, bez `viewport-fit`, z `claude:search`), stan v1.6 — przy zmianach w grze opublikować go ponownie (`publish_files` ze slug). Upublicznia go autor przyciskiem „Share” na claude.ai.
- Pełny ekran: `goFull()` przy „Gramy” i „Jeszcze raz” (nie w ramce Łatki — tam włącza go kafelek), wyłączany w panelu rodzica (`cfg.full`).
- Lektor: liczby 0–20 zawsze słownie (`NUM_PL`, `spoken()` w `say()`); zaklęcia przy znikaniu (`MAGIC`); przed wynikiem czyta działanie (`hintSpeech()`), po wyniku całe działanie i liczbę gwiazdek; koniec rundy po zakończeniu mowy i lotu gwiazdek. Własna kolejka mowy (`speakNow`, jedna wypowiedź naraz, czas zapasowy, `resume()`), bo kolejka Chrome potrafi się zaciąć; „▶ Test głosu” w panelu rodzica.
- Grafiki, czcionka i ikona są jeszcze brane z `../assets/`.

## Do zrobienia
### Marginesy na telefonie (v1.7) — najpierw to
**Zmieniaj tylko pliki w `liczenie/`.** Problem: na telefonie u góry jest kamera / wcięcie / pasek stanu, a na dole pasek gestów, więc przyciski przy krawędziach (dom, pasek gwiazdek, klawiatura, OK, kłódka, półka z gwiazdami, przyciski wygranej) są zasłonięte albo stuknięcie odpala gest systemu. Także boczne krawędzie (gest „wstecz” na Androidzie).
1. **Bezpieczny obszar:** gra rysuje treść tylko wewnątrz ramki z marginesami: góra `max(env(safe-area-inset-top), 28px)`, dół `max(env(safe-area-inset-bottom), 24px)`, boki `max(env(safe-area-inset-left/right), 10px)`. Odczytaj `env()` w JS z ukrytego elementu z takimi paddingami (`getComputedStyle`) i użyj w `fit()`: skala `SC` liczona z obszaru po odjęciu marginesów, `#app` przesunięty o górny margines (`top`), wysokość `#app` = dostępna wysokość / `SC`. Logiczny ekran dalej 384 × min. 640.
2. **Marginesy nie mogą być puste:** tło świata (`body.w-*`, gradient ekranu startowego, tło wygranej, `.play::before`) ma wychodzić pod pasy marginesów i po bokach (jak `--bleed` w Łatce), żeby nie było białych/czarnych pasów. Klikalne rzeczy tylko w środku.
3. **Tryb osadzony (`?embed=1`):** ramka `.wlFull` w Łatce sięga do krawędzi ekranu, a w ramce `env()` daje 0 — więc w `EMBED` zawsze stosuj co najmniej te minimalne marginesy (ew. większe, np. góra 36, dół 28; dobierz na zrzutach). Łatki nie zmieniaj.
4. **Artefakt (osobny link):** tam nie ma `viewport-fit=cover` (aplikacja Claude rysuje pod swoim paskiem), minimalne marginesy też zostają.
5. Pełny ekran (`goFull`) i obrót: po zmianie (`fullscreenchange`, `resize`, `orientationchange`, `visualViewport` resize) wywołaj `fit()` ponownie; marginesy z `env()` mogą się wtedy zmienić.
6. **Do testów:** parametr `?safe=GÓRA,DÓŁ` (np. `?safe=47,34`) udaje wcięcie, bo Playwright nie symuluje `env()`. Zrzuty: start, gra (dodawanie dwie tace, odejmowanie, chmurka), „Nowość”, wygrana, panel rodzica — na 360×640, 390×844 (`?safe=47,34`), 412×915 (`?safe=32,24`) i w ramce z `?embed=1`. Sprawdź, że nic nie jest ucięte, klawiatura i OK są nad dolnym marginesem, dom i pasek gwiazdek pod górnym, a na 360×640 scena dalej się mieści (w razie potrzeby zmniejsz odstępy, nie przyciski).
7. Podbij wersję do v1.7 (`<title>`, `?v=8`), zaktualizuj Status, commit i push na `ccr-a613e612-91k7bh`, opublikuj ponownie artefakt (patrz Status: osobny link) i pokaż zrzuty.

### Potem
- Poczekać na uwagi autora po testach z córką: tempo awansu etapów, czas „Popatrz i zapamiętaj” (3 s), wygląd paska gwiazdek i różowej gwiazdy, czy wrócić do pucharów (np. za różowe gwiazdy).
- Kopiowanie plików z `../assets/` do `liczenie/assets/` — tylko propozycja, czeka na decyzję autora.

## Na później — hasło „CZAS NA MALUCHY”
**Nie koduj niczego z tej sekcji, dopóki autor nie napisze: „CZAS NA MALUCHY”.** Po haśle:
1. Najpierw pokaż krótki plan i 3 makiety, potem koduj po akceptacji.
2. Wybór wieku gracza na starcie (obrazkami, bez czytania). Starsze dziecko gra jak dotąd.
3. Etapy dla najmłodszych: „Policz” (1–5), „Gdzie jest trójka?”, „Daj 4 cukierki” (przekładanie palcem), „Gdzie jest więcej?”.
4. W tych etapach 3 duże kafelki z odpowiedziami zamiast klawiatury i „OK”.
5. Łatka jako przewodnik: pokazuje zadanie i cieszy się z dobrej odpowiedzi.
