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

## Status (v1.7)
- Pliki: `index.html`, `liczenie.css`, `liczenie.js`.
- Działa: dodawanie, odejmowanie, „czego brakuje”, liczenie stukaniem z głosem, dobór poziomu (zakres liczb), stopniowe zasłanianie, gwiazdki i różowe gwiazdy, panel rodzica.
- **Stopniowe zasłanianie** (v1.6, działania do 10, osobno + i −; `D.add.st`/`D.sub.st` 0–3, historia `sh`; `t.stage` w `pickTask`, -1 gdy powyżej 10 lub „czego brakuje”): 1 — wpisuje 3 liczby; 2 — tylko wynik (a i b od razu w działaniu); 3 — chmurka nad jedną grupą (`.cloud.part`, `partRect()`; dodawanie: losowa taca `coverKey`; odejmowanie: te, które zostały, są na górze tacy, a znikające w osobnym rzędzie na dole — `fillTray(…, split)`); 4 — „Popatrz i zapamiętaj!” przez 3 s, potem chmurka nad wszystkim. Awans po 3 dobrych z rzędu, cofnięcie po 2 słabszych z ostatnich 3. Poziom LV[4] to teraz „od 7 do 10” (bez „w głowie”); „do 20, w głowie” (LV[7]) działa jak dawniej. Po 2 pomyłkach chmurka znika i gra liczy razem.
- **Gwiazdki** (`starsFor`): pomoc (liczenie razem/podpowiedź) ⭐; do 5 albo ±1 ⭐; trudne (odejmowanie z 6–10 co najmniej 4, „czego brakuje”, etap 4, powyżej 10) ⭐⭐⭐; reszta ⭐⭐. Lecą z działania do paska z 10 miejscami w nagłówku (`giveStars`, `VIS` = to, co widać); pełny pasek → duża różowa gwiazda leci do licznika (`pinkBurst`), nadwyżka zostaje. Zapis: `D.stars`, `D.bar`, `D.pink`. Kropki pod paskiem = postęp rundy. Różowa gwiazda = sprite gwiazdki z filtrem (`.spr.pink`).
- Ekran startowy: półka z różowymi gwiazdami (do 12, potem „× N”) i mały pasek postępu (`drawShelf`). Ekran wygranej: duża gwiazda (różowa, jeśli wpadła w tej rundzie) i gwiazdki z rundy.
- Puchary ukryte: nie są przyznawane ani pokazywane, `D.cups` zostaje w zapisie (reset też go nie kasuje). Reset zeruje poziomy, etapy, postępy i gwiazdki.
- Na prośbę autora gra jest też kafelkiem w menu Gry Łatki: Łatka otwiera `liczenie/?embed=1` w ramce (`.wlFull`, `wlTryStart` w `js/games-menu.js`). Tryb osadzony (`EMBED`): ✕ na ekranie startowym → `postMessage("wl-close")`, koniec rundy → `postMessage("wl-win")` (nagroda dla pieska). Bez `?embed=1` gra działa jak dotąd.
- Osobny link: artefakt claude.ai https://claude.ai/artifact/87wNtrEtRfMCydvnjKTS3G (slug `39a7f1ce-470a-454d-b797-a3e9e4afce37`; kopia paczki z grafikami w `assets/`, ścieżki `../assets/` → `assets/`, bez `viewport-fit`, z `claude:search`), stan v1.7 — przy zmianach w grze opublikować go ponownie (`publish_files` ze slug). Upublicznia go autor przyciskiem „Share” na claude.ai.
- Pełny ekran: `goFull()` przy „Gramy” i „Jeszcze raz” (nie w ramce Łatki — tam włącza go kafelek), wyłączany w panelu rodzica (`cfg.full`).
- Lektor: liczby 0–20 zawsze słownie (`NUM_PL`, `spoken()` w `say()`); zaklęcia przy znikaniu (`MAGIC`); przed wynikiem czyta działanie (`hintSpeech()`), po wyniku całe działanie i liczbę gwiazdek; koniec rundy po zakończeniu mowy i lotu gwiazdek. Własna kolejka mowy (`speakNow`, jedna wypowiedź naraz, czas zapasowy, `resume()`), bo kolejka Chrome potrafi się zaciąć; „▶ Test głosu” w panelu rodzica.
- **Ramka (v1.7):** gra w zaokrąglonym okienku z marginesami na kamerę i gesty: góra max(wcięcie, 7% wysokości), dół max(wcięcie, 5%), boki max(wcięcie, 3% szerokości) — `insets()`/`fit()`; wcięcie z `env(safe-area-inset-*)` przez ukryty `probe`, do testów `?safe=GÓRA,DÓŁ`. Tło wokół (`cfg.frame`, `applyFrame()`, klasa `f-*` na `<html>`, panel rodzica „Tło wokół gry”, albo `?ramka=swiat|system|czarne|biale`, zapamiętywane): domyślnie ciemniejszy kolor świata (`body.w-*`), „system” = biały/czarny wg motywu telefonu. `theme-color` dopasowany do tła.
- Grafiki, czcionka i ikona są jeszcze brane z `../assets/`.

## Do zrobienia
- **Poprawka (pilne): dziecko zawsze wpisuje wszystkie liczby.** W dodawaniu i odejmowaniu gra nigdy sama nie uzupełnia pól `a` i `b` — na każdym etapie wpisuje się kolejno `a`, `b`, `c`. Usuń etap „tylko wynik” i etap „chmurka nad jedną grupą”; zostają 2 etapy: (1) wszystko widać, (2) „Popatrz i zapamiętaj”, potem chmurka nad wszystkim. Chmurka pojawia się dopiero po wpisaniu `a` i `b`, przed wynikiem. Awans i cofnięcie jak dotąd. Zapisane etapy przelicz: dawny 4 → nowy 2, dawne 1–3 → nowy 1. Reguła gwiazdek za „etap 4” dotyczy teraz etapu 2. „Czego brakuje” zostaje bez zmian (tam dwie liczby są podane celowo).
- Poczekać na uwagi autora o ramce (wielkość marginesów, wybór tła; domyślne tło to kolor świata).
- Poczekać na uwagi autora po testach z córką: tempo awansu etapów, czas „Popatrz i zapamiętaj” (3 s), wygląd paska gwiazdek i różowej gwiazdy, czy wrócić do pucharów (np. za różowe gwiazdy).
- Kopiowanie plików z `../assets/` do `liczenie/assets/` — tylko propozycja, czeka na decyzję autora.

## Na później — hasło „CZAS NA MALUCHY”
**Nie koduj niczego z tej sekcji, dopóki autor nie napisze: „CZAS NA MALUCHY”.** Po haśle:
1. Najpierw pokaż krótki plan i 3 makiety, potem koduj po akceptacji.
2. Wybór wieku gracza na starcie (obrazkami, bez czytania). Starsze dziecko gra jak dotąd.
3. Etapy dla najmłodszych: „Policz” (1–5), „Gdzie jest trójka?”, „Daj 4 cukierki” (przekładanie palcem), „Gdzie jest więcej?”.
4. W tych etapach 3 duże kafelki z odpowiedziami zamiast klawiatury i „OK”.
5. Łatka jako przewodnik: pokazuje zadanie i cieszy się z dobrej odpowiedzi.
