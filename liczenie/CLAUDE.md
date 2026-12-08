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

## Do zrobienia — zasłanianie i gwiazdki
**Zmieniaj tylko pliki w `liczenie/`.** Nie ruszaj gry z pieskiem: żadnych zmian w `js/`, `css/`, głównym `index.html`, głównym `CLAUDE.md` ani `docs/REGULY.md`, bez podbijania wersji Łatki. Kafelek w Łatce ładuje tę samą grę, więc zachowaj komunikaty `wl-close` i `wl-win` (po rundzie) bez zmian.

### 1. Stopniowe zasłanianie (dla działań do 10)
Etapy, osobno dla każdego działania:
1. Wszystko widać, dziecko wpisuje 3 liczby.
2. Wszystko widać, wpisuje tylko wynik.
3. Jedna grupa pod chmurką, drugą widać; wpisuje wynik. W odejmowaniu chmurka zakrywa te, które zostały, a to, co zniknęło, widać.
4. Po paru sekundach chowa się wszystko; wpisuje wynik.

Awans po 3 dobrych z rzędu, cofnięcie po 2 słabszych z ostatnich 3. Zasłanianie nie czeka na najwyższy zakres liczb. „Czego brakuje” zostaje z jedną niewiadomą w prezencie.

### 2. Gwiazdki za zadanie (pierwsza pasująca reguła)
- Gra liczyła razem z dzieckiem albo podpowiedziała cyfrę: ⭐
- Liczby do 5 albo ±1 (np. 2+2, 7+1): ⭐
- Trudne (odejmowanie z 6–10 co najmniej 4, np. 9−6; „czego brakuje” do 10; działanie z etapu 4; zakres powyżej 10): ⭐⭐⭐
- Pozostałe do 10 (np. 4+3, 8−2): ⭐⭐

Gwiazdek nigdy nie zabieramy.

### 3. Różowa gwiazda
- Pasek z 10 miejscami; małe gwiazdki wlatują do niego po zadaniu.
- 10 gwiazdek = duża różowa gwiazda; nadwyżka przechodzi na następny pasek. Postęp paska zostaje między rundami.
- Różowe gwiazdy zbierają się na ekranie startowym.
- Puchary na później: na razie nie pokazuj ich ani nie przyznawaj, zapisanych nie kasuj.
- Zapis w `localStorage["wesole-liczenie-v1"]` bez kasowania dotychczasowych postępów. Reset u rodzica zeruje też gwiazdki.

### Poza tym zadaniem
- Kopiowanie plików z `../assets/` do `liczenie/assets/` — tylko propozycja, czeka na decyzję autora.

## Na później — hasło „CZAS NA MALUCHY”
**Nie koduj niczego z tej sekcji, dopóki autor nie napisze: „CZAS NA MALUCHY”.** Po haśle:
1. Najpierw pokaż krótki plan i 3 makiety, potem koduj po akceptacji.
2. Wybór wieku gracza na starcie (obrazkami, bez czytania). Starsze dziecko gra jak dotąd.
3. Etapy dla najmłodszych: „Policz” (1–5), „Gdzie jest trójka?”, „Daj 4 cukierki” (przekładanie palcem), „Gdzie jest więcej?”.
4. W tych etapach 3 duże kafelki z odpowiedziami zamiast klawiatury i „OK”.
5. Łatka jako przewodnik: pokazuje zadanie i cieszy się z dobrej odpowiedzi.
