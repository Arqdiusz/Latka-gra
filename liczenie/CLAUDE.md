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

## Status (v1.9)
- Pliki: `index.html`, `liczenie.css`, `liczenie.js`.
- Działa: dodawanie, odejmowanie, „czego brakuje”, liczenie stukaniem z głosem, dobór poziomu (zakres liczb), stopniowe zasłanianie, trzy rodzaje gwiazdek, panel rodzica.
- **„Czego brakuje” (v1.9):** w trybie „Gra dobiera” odblokowuje się po 5 rozwiązanych zadaniach (`D.tasks >= 5`, okienko „Nowość” przy pierwszym takim zadaniu); potem co najmniej jedno w rundzie (ostatnie zadanie, jeśli wcześniej nie było — `G.hadMiss`). „?” przy pierwszej albo drugiej liczbie; z odejmowaniem tylko, gdy odejmowanie jest w grze. Tryby „Tylko +/−” bez zmian.
- **Stopniowe zasłanianie** (v1.8, działania do 10, osobno + i −; `D.add.st`/`D.sub.st` 0–1, historia `sh`; `t.stage` w `pickTask`, -1 gdy powyżej 10 lub „czego brakuje”). Dziecko **zawsze wpisuje kolejno a, b, c** (gra nie uzupełnia pól). Etap 1 — wszystko widać; etap 2 — po wpisaniu a i b „Popatrz i zapamiętaj!” przez 3 s, potem chmurka nad wszystkim, wpisuje wynik. Awans po 3 dobrych z rzędu, cofnięcie po 2 słabszych z ostatnich 3. Migracja z v1.6–1.7 (4 etapy): dawny 4 → 2, dawne 1–3 → 1 (znacznik `D.stv = 2`). Poziom LV[4] to „od 7 do 10” (bez „w głowie”); „do 20, w głowie” (LV[7]) działa jak dawniej. Po 2 pomyłkach chmurka znika i gra liczy razem. (Kod chmurki nad jedną grupą — `partRect`, `coverPart` — został, ale nie jest używany.)
- **Gwiazdki (v1.9)** (`starsFor` → `{b, g}`, pierwsza pasująca reguła): pomoc gry → 1 niebieska; do 5 albo ±1 → 2 niebieskie; trudne (odejmowanie z 6–10 co najmniej 4, „czego brakuje”, etap 2 zasłaniania, powyżej 10) → 2 złote; reszta → 1 złota. 5 niebieskich = złota (`blueToGold`), 10 złotych = różowa (`pinkBurst`), zamiana sama z animacją. W nagłówku dwa paski: złoty (10) i pod nim niebieski (5), licznik różowych po prawej, kropki rundy pod domkiem (`giveStars`, `VIS`). Zapis: `D.blue` (0–4), `D.blues` (wszystkie niebieskie), `D.bar` (złote 0–9), `D.stars` (wszystkie złote), `D.pink`. Kolory: sprite złotej gwiazdki z filtrem (`.spr.blue`, `.spr.pink`).
- Ekran startowy: działanie zmienia się co 3,6 s, „?” w różnych miejscach, po chwili zamienia się w odpowiedź (`demoTick`); licznik gwiazdek: niebieskie `N/5`, złote `N/10`, różowe wszystkie (`drawCounter`). Koniec rundy: duża gwiazda, podsumowanie (różowe, złote — razem z zamianą — i niebieskie z tej rundy, `G.cnt`) i duży przycisk „Dalej” (następna runda), bez domku; `wl-win` jak dotąd.
- Puchary ukryte: nie są przyznawane ani pokazywane, `D.cups` zostaje w zapisie (reset też go nie kasuje). Reset zeruje poziomy, etapy, postępy i gwiazdki.
- Na prośbę autora gra jest też kafelkiem w menu Gry Łatki: Łatka otwiera `liczenie/?embed=1` w ramce (`.wlFull`, `wlTryStart` w `js/games-menu.js`). Tryb osadzony (`EMBED`): ✕ na ekranie startowym → `postMessage("wl-close")`, koniec rundy → `postMessage("wl-win")` (nagroda dla pieska). Bez `?embed=1` gra działa jak dotąd.
- Osobny link: artefakt claude.ai https://claude.ai/artifact/87wNtrEtRfMCydvnjKTS3G (slug `39a7f1ce-470a-454d-b797-a3e9e4afce37`; kopia paczki z grafikami w `assets/`, ścieżki `../assets/` → `assets/`, bez `viewport-fit`, z `claude:search`), stan v1.9 — przy zmianach w grze opublikować go ponownie (`publish_files` ze slug). Upublicznia go autor przyciskiem „Share” na claude.ai.
- Pełny ekran: `goFull()` przy „Gramy” i „Dalej” na końcu rundy (nie w ramce Łatki — tam włącza go kafelek), wyłączany w panelu rodzica (`cfg.full`).
- Lektor: liczby 0–20 zawsze słownie (`NUM_PL`, `spoken()` w `say()`); zaklęcia przy znikaniu (`MAGIC`); przed wynikiem czyta działanie (`hintSpeech()`), po wyniku całe działanie i liczbę gwiazdek; koniec rundy po zakończeniu mowy i lotu gwiazdek. Własna kolejka mowy (`speakNow`, jedna wypowiedź naraz, czas zapasowy, `resume()`), bo kolejka Chrome potrafi się zaciąć; „▶ Test głosu” w panelu rodzica.
- **Ramka (v1.7):** gra w zaokrąglonym okienku z marginesami na kamerę i gesty: góra max(wcięcie, 7% wysokości), dół max(wcięcie, 5%), boki max(wcięcie, 3% szerokości) — `insets()`/`fit()`; wcięcie z `env(safe-area-inset-*)` przez ukryty `probe`, do testów `?safe=GÓRA,DÓŁ`. Tło wokół (`cfg.frame`, `applyFrame()`, klasa `f-*` na `<html>`, panel rodzica „Tło wokół gry”, albo `?ramka=swiat|system|czarne|biale`, zapamiętywane): domyślnie ciemniejszy kolor świata (`body.w-*`), „system” = biały/czarny wg motywu telefonu. `theme-color` dopasowany do tła.
- Grafiki, czcionka i ikona są jeszcze brane z `../assets/`.

## Do zrobienia
### Zadanie: duży, stały licznik gwiazdek w grze
**Najpierw 3 propozycje, kodowanie dopiero po wyborze autora** (makiety nie idą na `main`). Zmieniaj tylko `liczenie/`.
- Wymyśl 3 wyraźnie różne wyglądy licznika, w stylistyce pasującej do gry (kolory, czcionka, kremowe panele).
- Gwiazdki mogą być bardziej **3D, ładnie cieniowane**, z połyskiem — efektowne, tak żeby cieszyły oko. Niebieska, złota i różowa muszą się od razu odróżniać.
- Każdą propozycję pokaż na ekranie telefonu, w miejscu między poleceniem a tacami, z kilkoma klatkami animacji lotu gwiazdki.
- Autorowi nie spodobały się słoiki ani jedna wielka napełniająca się gwiazda — nie proponuj ich.

Punkty poniżej to wymagania dla każdej propozycji.

1. **Usuń z góry belki** z 10 złotymi i 5 niebieskimi miejscami — są nieczytelne. W nagłówku zostaje dom i kropki rundy.
2. **Licznik jak na ekranie startowym, tylko większy:** ikona każdej gwiazdki i liczba (niebieskie `3/5`, złote `7/10`, różowe wszystkie). Stoi **stale na środku, między poleceniem a tacami** — duży, ładny, dobrze widoczny. Nie może zasłaniać poleceń, tac ani klawiatury, także na niskich ekranach.
3. **Animacja po każdym działaniu:** zdobyte gwiazdki pojawiają się duże, po kolei, i lecą na swoje miejsce w liczniku; licznik podskakuje i liczba rośnie dopiero, gdy gwiazdka doleci. Ma być ładnie (błysk, dźwięk), ale krótko — ok. 2 s.
4. **Zamiana** (5 niebieskich → złota, 10 złotych → różowa) widoczna w tym samym miejscu: gwiazdka zamienia się i przelatuje do wyższej.

Nagroda za różowe gwiazdy — do ustalenia później, nic nie dodawaj.

- Poczekać na uwagi autora o ramce (wielkość marginesów, wybór tła; domyślne tło to kolor świata).
- Poczekać na uwagi autora po testach z córką: tempo awansu do etapu z chmurką, czas „Popatrz i zapamiętaj” (3 s), wygląd pasków gwiazdek (złoty i niebieski) i ekranu końca rundy, czy wrócić do pucharów (np. za różowe gwiazdy).
- Kopiowanie plików z `../assets/` do `liczenie/assets/` — tylko propozycja, czeka na decyzję autora.

## Na później — hasło „CZAS NA MALUCHY”
**Nie koduj niczego z tej sekcji, dopóki autor nie napisze: „CZAS NA MALUCHY”.** Po haśle:
1. Najpierw pokaż krótki plan i 3 makiety, potem koduj po akceptacji.
2. Wybór wieku gracza na starcie (obrazkami, bez czytania). Starsze dziecko gra jak dotąd.
3. Etapy dla najmłodszych: „Policz” (1–5), „Gdzie jest trójka?”, „Daj 4 cukierki” (przekładanie palcem), „Gdzie jest więcej?”.
4. W tych etapach 3 duże kafelki z odpowiedziami zamiast klawiatury i „OK”.
5. Łatka jako przewodnik: pokazuje zadanie i cieszy się z dobrej odpowiedzi.
