# START — przeczytaj to pierwsze („Wesołe liczenie”)

**Najpierw przeczytaj `MAPA-KODU.md`** (gdzie co jest w kodzie, „gdzie zmienić X”), potem resztę.

Punkt startowy dla nowych programistów i modeli. Stan na **2026-12-17, v1.117**. Ten plik jest skrótem; szczegóły są w plikach z sekcji „Gdzie czego szukać”. Po każdej większej zmianie zaktualizuj datę, wersję i listę „Otwarte”.

## 1. Co to jest
- **„Wesołe liczenie”**: gra dla dzieci **3–6 lat**, uczy liczb i podstaw liczenia (dodawanie, odejmowanie, „czego brakuje”, liczenie palcem na głos). Po polsku, w przeglądarce.
- Autor (Arek) robi ją dla córki. Dziecko może nie umieć czytać, więc polecenia czyta lektor, a zadanie jest jasne z obrazka.
- Za grę są **gwiazdki** (niebieskie → złote → różowe), które dziecko wydaje w **sklepie** na zwierzątka, rzeczy i kolory klawiatury.
- Gra działa **osobno** (https://arqdiusz.github.io/Latka-gra/liczenie/) i jako **kafelek w menu Gry w Łatce** (gra z pieskiem, repo `Latka-gra`): `js/games-menu.js` otwiera `liczenie/?embed=1` w ramce iframe. Wyjście i nagroda idą przez `postMessage`: `wl-close` (zamknij), `wl-win` (nagroda dla pieska). Łatka ładuje iframe ze swoim `?v=` (ma `&v=102`; podbij przy zmianie, która ma dotrzeć do Łatki, a także `?v=` skryptu `js/games-menu.js` w głównym `index.html` Łatki).

## 2. Jak to jest zbudowane
- **Bez bibliotek, bez budowania, bez frameworka.** Czysty HTML/CSS/JS, Canvas/DOM, pixel art.
- Pliki: `index.html` (wersja w `<title>` i `?v=N` przy `liczenie.css` i `liczenie.js`), `liczenie.js` (cała logika, ~3100 wierszy, jeden duży plik), `liczenie.css`.
- `assets/sklep/` (arkusze ikon `z_<id>.png`), `assets/karty/` (tła plansz). Część grafik jest współdzielona z Łatką w `../assets/`.
- `lektor/`: `teksty.txt` (wszystkie teksty lektora, wiersz = `nazwa | tekst`), `pani/` (stare nagrania mp3, nieużywane).
- `propozycje/`: strony-arkusze do oglądania i oceny rysunków (`zwierzaki.html?g=<grupa>`, `instrumenty.html`, `slodycze.html` itd.), pliki `*-rys.js` z rysunkami, `eksport-*.js` (eksport arkuszy do `assets/`), `narzedzia/` (generatory w Pythonie, `hr/`).
- **Zapis:** `localStorage["wesole-liczenie-v1"]` (obiekt `D`, ustawienia `cfg`). W konsoli i testach: `window.WL` (`G`, `D`, `cfg`, `startRound`, `openShop`, `SHOP`, …).
- Parametry URL: `?embed=1` (tryb Łatki), `?zestawy=wszystkie` (odblokuj wszystkie zestawy), `?zestawy=zagadka` (włącz uśpioną zagadkę).
- **Pilnuj wąskich i wysokich ekranów** i marginesów na kamerę i gesty (ramka wokół gry).

## 3. Stałe reguły (obowiązują zawsze)
1. **Język: polski**, odpowiedzi zwięzłe, ze zrzutami ekranu.
2. **Bez kar.** Wyjście ✕ w każdej chwili bez skutków, za dobrą grę jest nagroda.
3. **Bez PWA i bez trybu offline** (żadnego manifestu ani service workera).
4. **Bez klawiatury systemowej** (własna klawiatura w grze), duże przyciski, sterowanie na dole, informacja u góry.
5. **Pracuj tylko w `liczenie/`.** Nie zmieniaj kodu, grafik ani dokumentów Łatki (poza kafelkiem w `js/games-menu.js`, gdy trzeba). Nie dotyczą tej gry: wersja Łatki, `docs/REGULY.md`, „Status” w głównym `CLAUDE.md`.
6. **Nie usuwaj plików z GitHuba**, przenoś je do `archive/`. Stare rzeczy w grze są chowane (`b.old`), a nie kasowane.
7. **Przed pracą graficzną: 3 propozycje (makiety)**, chyba że polecenie jest precyzyjne. **Każdy nowy zestaw rysunków rób w osobnym wątku.**
8. **Przepływ pracy:** zmiana i test (Playwright, `python3 -m http.server 8793` w katalogu repo, adres `/liczenie/`) → podbij wersję w `<title>` i `?v=` w `index.html` → zaktualizuj `STATUS.md`, `INFO.md`, `START.md` i „Status” w `CLAUDE.md` → commit i push na gałąź roboczą, **potem od razu na `main`** (autor testuje na GitHub Pages) → sprawdź, czy publikacja się udała (`gh run list --limit 1`) → krótka odpowiedź ze zrzutami.
9. **Model:** nowe wątki działają na **Sonnet 5.5**; nie przełączaj na Opus bez pytania (autor pilnuje kredytów).
10. Nic w grze nie zmieniaj „przy okazji” rysowania: arkusze rysunków powstają osobno, do gry wchodzą po akceptacji autora.

## 4. Hasła autora (nie koduj bez hasła)
- **„SKLEP”**: wykonaj kolejny etap sklepu wg `SKLEP.md` (np. Etap 3 „Moja kolekcja”) i **zatrzymaj się do decyzji autora**. Bez hasła nie rozbudowuj sklepu.
- **„CZAS NA MALUCHY”**: etapy dla najmłodszych (3–5 lat): „Policz” 1–5, „Gdzie jest trójka?”, „Daj 4 cukierki” (przekładanie palcem), „Gdzie jest więcej?”; 3 duże kafelki z odpowiedziami zamiast klawiatury; wybór wieku na starcie obrazkami; Łatka jako przewodnik. Najpierw plan i 3 makiety, kod po akceptacji. Szczegóły: `CLAUDE.md`, sekcja „Na później”.

## 5. Sklep i gwiazdki
- **Gwiazdki:** niebieskie (5 = 1 złota), złote (10 = 1 różowa), różowe. W rundzie 5 zadań gwiazdki rosną (początek niebieskie, środek mieszane, koniec złote), runda daje też +2 złote. Portfel = licznik gwiazdek; płacenie to liczenie gwiazdek na głos.
- **v1.111:** klapki wycofane ze sklepu i plansz; domyślną i darmową ikoną „Letnich skarbów” są okulary. Stare zapisy zakupów zostają, ale gra nie pokazuje ani nie liczy klapków.
- **Sklep (od v1.40):** 17 zestawów (145 ikon pixel art, siatka 29; klapki wycofane w v1.111) + 14 klawiatur. Start sklepu: 2 duże przyciski (zestawy / klawiatury) → lista zestawów (strony po 9) → strona zestawu. W zestawie 4 rzeczy widać od razu, reszta to prezenty „?”; gdy z widocznych zostaje 1 niekupiona, odkrywają się 2 kolejne. Pierwsza rzecz zestawu jest za darmo.
- **Ceny 1–3 gwiazdki**, rosnące (zestaw 8: 1 nieb., 2 nieb., 1 zł., 2 zł. | 2 zł., 3 zł. | 1 róż., 2 róż.). Rodzic może włączyć „Tańsze”.
- **Raty (v1.51–1.53):** „Odkładam!” zostawia gwiazdki na rzeczy (`D.part[id]`), „Kupuję!” dopłaca resztę. Cena rysowana jako gwiazdki w kolorze waluty (odłożone świecą, brakujące przygaszone).
- **Wymiana (v1.113, zastąpiła v1.54):** jeden kurs **5 niebieskich = 1 złota** w obie strony. Gdy brakuje niebieskich, a jest złota, w okienku zakupu przycisk ★ ➜ ★★★★★ (`showXchg`, `exchange`): złota pęka, brakująca liczba idzie na cenę, reszta wraca do portfela (portfel ≤ 4 nb).
- Kupione rzeczy pojawiają się na planszach (v1.22); tło planszy to karta zestawu (pole `card`, 3 tła). Stare 64 rzeczy z 8 biomów są schowane, zakupy zostają.
- Zagadka odblokowująca zestawy jest uśpiona (`UNLOCK_ALL`).

## 6. Lektor
- **Teraz tylko głos urządzenia (`speechSynthesis`).** Nagrane mp3 są wyłączone stałą `CLIPS_ENABLED = false` w `liczenie.js` (przywrócenie: `true`). Arek zrezygnował na razie z nagrywanego lektora (głosy telefonu uważał za robotyczne, ale nagrania odłożył).
- Wszystkie teksty lektora: **`lektor/teksty.txt`** (`nazwa | tekst`), na wypadek późniejszego nagrania. Nowe zdanie w grze = nowy wiersz w tym pliku.
- Od v1.56 część tekstów ma warianty losowane (`vary`, bez powtórki z rzędu). Lektor czyta liczby słownie. W panelu rodzica: wybór głosu, tempo, „Test głosu”.

## 7. Gdzie czego szukać
| Plik | Co tam jest |
|---|---|
| `STATUS.md` | **Żywy dokument:** historia wersji od v1.39, lista zestawów, „Do domknięcia”, kolejne kroki. Aktualizuj po każdej zmianie. |
| `CLAUDE.md` | Zasady pracy, „Status” i „Do zrobienia” (długie, częściowo historyczne), **styl grafik autora** (sekcja „Mój styl grafik”), hasła. |
| `SKLEP.md` | Plan i ekonomia sklepu, etapy, raty. Początek jest historyczny, patrz sekcje „WDROŻONE” i „Raty”. |
| `../CLAUDE.md` | Zasady Łatki (styl rysowania, „Nie usuwaj plików”). |
| `lektor/teksty.txt` | Teksty lektora. |
| `ARKUSZE-IKON.md` | Jak podmieniać ikony sklepu z arkuszy Arka (skrypty, tło, ceny, wersje). |
| `propozycje/` | Arkusze i generatory rysunków. |

## 8. Otwarte / do zrobienia (skrót, pełna lista w `STATUS.md`)
- **Test na prawdziwym telefonie** (dotąd tylko Playwright): „Cofnij”, pełny ekran, koniec rundy z przyciskiem sklepu, raty, prezenty, wymiana złotej.
- Decyzja o **starych 64 rzeczach** (zostają ukryte czy kategoria „Różne”) i o uśpionej zagadce (skasować czy przywrócić).
- Hasło **„CZAS NA MALUCHY”** czeka na autora.
- Brak dedykowanych teł dla Instrumentów i Owoców; klawiatura Muzyczna bez różnych dźwięków klawiszy.
- Nagrania lektora (m.in. `sk_prez_*`) odłożone; artefakt claude.ai jest w starej wersji (v1.23).
- Decyzje autora: nagroda za różowe gwiazdy, powrót pucharów, „Moja kolekcja”, ceny po testach.

## 9. Wskazówki
- Zanim zaczniesz: `git pull` na `main`, przeczytaj ten plik, `STATUS.md`, potem tylko te części `CLAUDE.md` i `SKLEP.md`, których potrzebujesz.
- Przy rysowaniu: gdy generator nie trafia, rysuj ręcznie blokami tekstu piksel po pikselu (to daje najlepsze wyniki); styl wzorcowy to delfin (gruby kontur, oczy 4×5 z błyskiem, rumieńce, pochylone emotkowe ikony). Szczegóły w `CLAUDE.md`.
