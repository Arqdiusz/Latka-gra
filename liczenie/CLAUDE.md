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

## Status (v1.5)
- Pliki: `index.html`, `liczenie.css`, `liczenie.js`.
- Działa: dodawanie, odejmowanie, „czego brakuje”, liczenie stukaniem z głosem, dobór poziomu, naklejki i puchary, panel rodzica.
- Na prośbę autora gra jest też kafelkiem w menu Gry Łatki: Łatka otwiera `liczenie/?embed=1` w ramce (`.wlFull`, `wlTryStart` w `js/games-menu.js`). Tryb osadzony (`EMBED`): ✕ na ekranie startowym → `postMessage("wl-close")`, puchar → `postMessage("wl-win")` (nagroda dla pieska). Bez `?embed=1` gra działa jak dotąd.
- Osobny link: artefakt claude.ai https://claude.ai/artifact/87wNtrEtRfMCydvnjKTS3G (slug `39a7f1ce-470a-454d-b797-a3e9e4afce37`; kopia paczki z grafikami w `assets/`, ścieżki `../assets/` → `assets/`, bez `viewport-fit`, z `claude:search`), stan v1.5 — przy zmianach w grze opublikować go ponownie (`publish_files` ze slug). Upublicznia go autor przyciskiem „Share” na claude.ai.
- Pełny ekran: `goFull()` przy „Gramy” i „Jeszcze raz” (nie w ramce Łatki — tam włącza go kafelek), wyłączany w panelu rodzica (`cfg.full`).
- Lektor: liczby 0–20 zawsze słownie (`NUM_PL`, `spoken()` w `say()`); zaklęcia przy znikaniu (`MAGIC`); przed wynikiem czyta działanie (`hintSpeech()`), po wyniku całe działanie; puchar po zakończeniu mowy (`sayDone()`). Własna kolejka mowy (`speakNow`, jedna wypowiedź naraz, czas zapasowy, `resume()`), bo kolejka Chrome potrafi się zaciąć; „▶ Test głosu” w panelu rodzica.
- Grafiki, czcionka i ikona są jeszcze brane z `../assets/`.

## Do zrobienia
- Skopiować używane pliki z `../assets/` do `liczenie/assets/` (propozycja, do potwierdzenia z autorem).

## Na później — hasło „CZAS NA MALUCHY”
**Nie koduj niczego z tej sekcji, dopóki autor nie napisze: „CZAS NA MALUCHY”.** Po haśle:
1. Najpierw pokaż krótki plan i 3 makiety, potem koduj po akceptacji.
2. Wybór wieku gracza na starcie (obrazkami, bez czytania). Starsze dziecko gra jak dotąd.
3. Etapy dla najmłodszych: „Policz” (1–5), „Gdzie jest trójka?”, „Daj 4 cukierki” (przekładanie palcem), „Gdzie jest więcej?”.
4. W tych etapach 3 duże kafelki z odpowiedziami zamiast klawiatury i „OK”.
5. Łatka jako przewodnik: pokazuje zadanie i cieszy się z dobrej odpowiedzi.
