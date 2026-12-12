# SKLEP W GRZE „WESOŁE LICZENIE” — plan dla Claude Code

**Stan na v1.51: nowy sklep (17 zestawów, prezenty, raty) działa — patrz sekcje „WDROŻONE” i „Raty” na dole oraz `STATUS.md`; poniższy opis Etapów 0–2 jest historyczny.** Dawny stan: 1 zrobiony (v1.16: portfel = licznik, zakupy za niebieskie/złote/różowe, klawiatury), Etap 2 zrobiony: wszystkie 6 biomów (Na wodzie, Powietrze, Boisko w v1.26) + karty biomów (3 tła na biom, tło planszy wg biomu kupionej rzeczy). Lista przedmiotów w v1.26 trochę inna niż niżej (Na wodzie: bóbr zamiast ryby skaczącej; Boisko: skakanka, piłka do kosza, medal zamiast rękawic, bramki, kosza).** Domyślne odpowiedzi na stronie: układ C (kafle), styl B (pucołowate), ceny 2/4/6 + „Tańszy sklep” w panelu, migracja portfela tak, niebieskie nie do wydawania, „Ukryj sklep” i „Wyzeruj zakupy” w panelu. Po każdym etapie zaktualizuj tę linijkę i „Status” w `liczenie/CLAUDE.md`.
Uruchomienie: autor pisze hasło **„SKLEP”** (albo „SKLEP, etap N”). Wtedy wykonaj bieżący etap z tego pliku i zatrzymaj się do decyzji autora.

## Cel
Gwiazdki mają na co iść. Dziecko (3–6 lat) wydaje je w małym sklepie na:
- **przedmioty z 6 biomów**: Pod wodą, Na wodzie, Las, Plaża, Powietrze, Boisko,
- **kolory klawiatury** (cyfry 0–9, „OK”, „⌫”).

Kupione rzeczy trafiają do „Mojej kolekcji” (scena biomu). Sklep ma być też ćwiczeniem liczenia, nie tylko nagrodą.

## Zasady (obowiązują cały czas)
- Z `liczenie/CLAUDE.md`: bez kar, duże przyciski, polecenia czytane na głos, bez klawiatury systemowej, wąskie i wysokie ekrany, bez PWA/offline, 3 propozycje przed pracą graficzną.
- Pracuj tylko w `liczenie/`. Nie ruszaj gry z pieskiem ani `../assets/`.
- Dziecko nie umie czytać: ceny to **rząd gwiazdek**, nie cyfra. Wszystko też czytane przez lektora.
- Nic nie da się „stracić” ani kupić źle: zakup jest na stałe, ale nic nie znika z gry. Brak gwiazdek to nie błąd, tylko „brakuje ci jeszcze 2”.
- Zakup przez duży przycisk „Kupuję” w okienku (ochrona przed przypadkowym dotknięciem). Rodzic może w panelu ukryć sklep.
- Sklep działa też w trybie `?embed=1` (ramka w grze Łatki).
- Grafiki rysuj sam (SVG albo skrypt generujący WebP), nowe pliki w `liczenie/assets/sklep/`.
- Każda zmiana w samej grze: test Playwright (także wąski ekran), podbicie wersji w `<title>` i `?v=`, commit, push na gałąź i na `main`, sprawdzenie publikacji. (Strony w `propozycje/` nie podbijają wersji.)

## Ekonomia (propozycja do dopracowania w Etapie 0)
**Portfel** to osobny zapis od liczników postępu: `D.wallet = {g, p}`.
- Każda zdobyta złota gwiazdka (także z zamiany 5 niebieskich) dodaje +1 do `wallet.g`. Każda różowa dodaje +1 do `wallet.p`.
- Wydawanie zmniejsza tylko portfel. **Nie rusza** żetonów `N/5`, `N/10`, `D.bar`, `D.blue`, `D.stars`, `D.pink`, więc zakupy nie cofają awansu ani zamiany na różową.
- Niebieskie gwiazdki nie są do wydawania, tylko zamieniają się na złote (tak jak dotąd).
- Migracja zapisu: przy pierwszym uruchomieniu `wallet.g = D.stars`, `wallet.p = D.pink` (dziecko dostaje to, co już zdobyło). Wersja zapisu w znaczniku, jak `D.stv`.
- Ceny: mały przedmiot 2 złote, średni 4, duży 6, **rzadki 1 różowa**. Kolor klawiatury 3–5 złotych, specjalny 1 różowa.
- Cel: jeden biom (8 przedmiotów) odblokowuje się w ok. 5–7 rund. Sprawdź to na realnych danych (ile złotych daje średnio runda, `starsFor`) i pokaż tabelę w Etapie 0.
- Tryb testowy tylko do Playwrighta: `?portfel=50,5` ustawia portfel bez zmiany zapisu postępów.

## Płacenie to liczenie
- Dotknięcie przedmiotu: powiększony obrazek, lektor „Kosztuje cztery gwiazdki”, cena jako 4 złote gwiazdki w rzędzie.
- „Kupuję”: gwiazdki lecą z licznika po jednej, lektor liczy „raz, dwa, trzy, cztery”, potem efekt „czary-mary” i przedmiot trafia do kolekcji.
- Gdy brakuje: cena pokazana jako rząd, w którym część gwiazdek jest pełna, a reszta to puste obrysy. Lektor: „Brakuje ci jeszcze dwóch”. To odejmowanie na obrazku, bez ocen i bez dźwięku porażki.
- Przedmioty „za drogie” są lekko przygaszone, ale dotykalne (dziecko zawsze coś zobaczy).

## Biomy i przedmioty (propozycja: 8 na biom, 2 małe, 3 średnie, 2 duże, 1 rzadki)
- **Pod wodą:** rybka, rozgwiazda, muszelka, krab, konik morski, żółw, ośmiornica, delfin (rzadki).
- **Na wodzie:** kaczka, żabka na liściu, lilia wodna, łódka, żaglówka, łabędź, statek, ryba skacząca (rzadka).
- **Las:** jagody, grzyb, szyszka, jeż (jest już w `../assets/sprites`), wiewiórka, sowa, lis, sarna (rzadka).
- **Plaża:** muszla, wiaderko, lody, piłka plażowa, parasol, krab na piasku, latawiec, żółw na piasku (rzadki).
- **Powietrze:** chmurka, motylek (jest w `../assets/sprites/motyle-new.webp`), biedronka, ptaszek, balon, latawiec, samolot, tęcza (rzadka).
- **Boisko:** piłka, gwizdek, rękawice, bramka, kosz, hulajnoga, rower, puchar (rzadki).

Możesz zmieniać listy, jeśli coś słabo wychodzi graficznie. Bez postaci i znaków towarowych z bajek i sportu.

## Kolory klawiatury
Motywy zmieniają klawisze `.key` (tło, ramka, kolor cyfr; dziś kolory cyfr są w `liczenie.css` przez `:nth-child`) przez zmienne CSS na kontenerze `.pad`. „OK” i „⌫” zawsze czytelne (kontrast, zielony „OK” zostaje rozpoznawalny).
Propozycja: **Tęczowa** (obecna, za darmo), Morska, Leśna, Piaskowa, Niebo, Trawa boiska, Cukierkowa (różowo-miętowa), Złota (1 różowa). Wybór aktywnego motywu w sklepie (zakładka „Klawiatura”), zapis w `D.kb`.

## Gdzie jest sklep
Duża ikona (torba/koszyk) na ekranie startowym, z wyraźnym miejscem względem kłódki rodzica (lewy górny róg), ✕ (prawy górny) i licznika gwiazdek (dół). Po wejściu: góra to portfel (złote i różowe), środek to 6 dużych kafli biomów + kafel „Klawiatura”, wejście w biom pokazuje półkę z 8 przedmiotami. Wyjście zawsze jednym dotknięciem, bez skutków.

---

## ETAP 0 — same propozycje (bez zmian w grze)
Zrób stronę `liczenie/propozycje/sklep.html` (samodzielna, bez ładowania gry), działającą na telefonie, wypchniętą na `main`. Link do podglądu: `https://arqdiusz.github.io/Latka-gra/liczenie/propozycje/sklep.html`. Na stronie, w osobnych sekcjach:
1. **Ekran sklepu: 3 makiety** (różny układ: np. A — półki jak w sklepie, B — wyspy biomów na mapie, C — kolorowe kafle). Każda z wejściem z ekranu startowego, listą biomów, półką jednego biomu i okienkiem zakupu (z rzędem gwiazdek, także wariant „brakuje”).
2. **Styl grafik: 3 próbki** na tym samym biomie (Pod wodą, wszystkie 8 przedmiotów w każdym stylu): A — pixel art jak Łatka (zasady „Styl rysowania” z głównego `CLAUDE.md`), B — pucołowate błyszczące SVG jak gwiazdki z v1.10, C — „naklejki” z grubym białym obrysem. Do każdego krótko: plusy i minusy dla dzieci 3–6 lat.
3. **Kolory klawiatury:** żywy podgląd klawiatury (6×2) we wszystkich motywach z listy powyżej, z możliwością przełączania.
4. **Ekonomia:** tabela cen, szacunek rund do kupienia biomu (z realnych danych z gry), propozycja migracji portfela.
5. **Pytania do autora** (maks. 5, krótkie, z domyślną odpowiedzią), m.in.: czy dziecko dostaje od razu wszystko, co już zdobyło; czy niebieskie mają być do wydawania; czy sklep ma być też w panelu rodzica do wyłączenia.

Po zakończeniu: krótka odpowiedź z linkiem i listą decyzji do podjęcia. **Zatrzymaj się.**

## ETAP 1 — portfel, sklep, jeden biom, klawiatury (po akceptacji)
Portfel i migracja zapisu, ekran sklepu w wybranym układzie, biom **Pod wodą** w wybranym stylu, wszystkie kolory klawiatury, zakup z liczeniem gwiazdek, lektor, panel rodzica (ukryj sklep, reset zakupów), testy, publikacja.

## ETAP 2 — kolejne biomy, po jednym
Dla każdego z pozostałych 5 biomów: najpierw arkusz 8 przedmiotów do akceptacji (jedna strona w `propozycje/`), po akceptacji wdrożenie i publikacja. Kolejność: Las, Plaża, Na wodzie, Powietrze, Boisko (autor może zmienić).

## ETAP 3 — „Moja kolekcja”
Scena każdego biomu, na której stoją kupione przedmioty (dziecko dotyka i przedmioty „ożywają” krótką animacją). Najpierw 3 makiety sceny.

## ETAP 4 — opcjonalnie, do decyzji autora
- Mini-zadanie: „Ile rybek ma twoje akwarium?” (liczenie kolekcji, nagroda: gwiazdka).
- Dalsze rzeczy do wydawania: tła świata, ramki, dźwięki klawiszy.
- Puchary za pełny biom (pasuje do wcześniejszego pomysłu na puchary).

## NOWE OBRAZKI — plan cen i odkrywania (v2 wg koncepcji autora, 2026-12-12; wdrożyć po zatwierdzeniu obrazków przez autora)
- **Zestawy zostają** (jak biomy): każdy zestaw obrazków (domowe, safari, rybki, ptaki, owoce, słodycze, kosmos…) = osobny kafelek i własna strona. Nie jedna wielka lista.
- **Odkrywanie (wybór autora: wersja B):** w zestawie od razu 4 rzeczy do kupienia, reszta to prezenty (znaki zapytania). Gdy z widocznych zostaje 1 niekupiona (np. 3 z 4 kupione), odkrywają się 2 kolejne. Na starcie sklepu (kafelki zestawów) widać po 1 rzeczy z każdego zestawu.
- **Ceny 1–3 gwiazdki, rosną w kolejności odkrywania** (zestaw 8): 1 nieb., 2 nieb., 1 zł., 2 zł. | 2 zł., 3 zł. | 1 róż., 2 róż. Zestawy 10–12: dodatkowo 2 zł., 3 zł. przed różowymi, ewentualnie 3. różowa.
- **Zarobek** (symulacja na kodzie v1.39, 5 zadań): ok. 7,5 złotej na rundę (młodsze 8 nieb. + 6 zł., starsze 3 nieb. + 7 zł.).
- **Przykład:** pierwsze 4 rzeczy zestawu ≈ 3,6 złotej (pół rundy), następne 2 = 5 złotych (ok. 1 rundy), 2 różowe = 30 złotych (ok. 4 rund). Cały zestaw ≈ 39 złotych ≈ 5 rund. Pierwsze czwórki we wszystkich 15 zestawach ≈ 54 złote ≈ 7 rund (pierwsze 2–3 dni), potem różowe hamują. 15 zestawów ≈ 590 złotych ≈ 80 rund ≈ 4 tygodnie przy 3 rundach dziennie (ok. 7 tygodni przy 4 dniach w tygodniu).
- **Stare 64 rzeczy (decyzja autora): na razie chowamy** — przy wdrożeniu nowych obrazków znikają ze sklepu, kod, grafiki i zapis zakupów zostają (bez usuwania).
- Raty (plan: niepotrzebne; Arek zmienił zdanie, zrobione w v1.51). Rodzic: „Tańsze” jest, można dodać „Droższe” (różowe 1–3).
- Tła: zestawy pasujące do starych biomów biorą ich karty (rybki → Pod wodą, ptaki → Powietrze, domowe → Wieś, zimowe → Zima, las → Las); Safari, Kosmos, Słodycze, Instrumenty, Owoce/warzywa — nowe karty.
- Klawiatury zostają; 6 kolejnych zaakceptowanych przez autora: `propozycje/klawiatury-2.html` (Kwiatkowa, Arbuzowa, Miodowa, Lodowa, Muzyczna, Dinozaurowa).


## WDROŻONE w v1.40 (2026-12-12)
Plan wersji B działa w grze: 17 zestawów, 4 rzeczy od razu, prezenty „?”, ceny rosnące 1–3, stare 64 rzeczy schowane, 6 nowych klawiatur. Dodatkowo: nowe zestawy odblokowuje zagadka (po 6 kupionych rzeczach z zestawu, 1 zestaw dziennie). Start: Domowe, Rybki, Słodycze, Owoce. Szczegóły: `STATUS.md`.

## Raty (v1.51)
Gdy dziecko nie ma dość gwiazdek, „Odkładam!” przenosi to, co ma, na kartę rzeczy (odejmowane od portfela, zapis `D.part[id]`). Na karcie i w okienku: pełna gwiazdka = odłożona, pusty kontur = brakuje. „Kupuję!” dopłaca resztę. Lektor mówi „Brakuje ci jeszcze …” (istniejące klipy). Rodzic: „Oddaj gwiazdki i wyzeruj zakupy” zwraca też raty.

## ZASADA CEN (v1.70, prośba autora): ceny nie rosną z każdym odkryciem
- Rzecz, którą dziecko już zobaczyło, **zachowuje swoją cenę**, także gdy jej zestaw dostaje nowe ikony.
- Nowe ikony dokładamy **na końcu** zestawu, w wyższych cenach (2 różowe, 3 różowe).
- Nie zmieniaj ceny istniejącej rzeczy przez przesunięcie indeksu. Tabela `PRICE[n]` jest po pozycji, więc zestaw rozszerzany z 8 do 12 dostaje inne ceny na pozycjach 6–7. Dlatego ceny zamrożone są w `FROZEN` (`liczenie.js`) dla: Cebula, Ziemniak (Warzywa), Dzik, Lis (Leśne zwierzątka). Nowe rozszerzenie: dopisz tu każdą rzecz, której cena ma zostać.
