# STATUS — „Wesołe liczenie” (żywy dokument)

Ostatnia aktualizacja: **2026-12-22**, wersja gry **v1.119** (`liczenie/index.html`).
**Nowi: najpierw `START.md`.** Szczegóły techniczne: `CLAUDE.md` (Status, Do zrobienia, styl grafik), plan sklepu: `SKLEP.md`.
Podgląd: https://arqdiusz.github.io/Latka-gra/liczenie/

## Wersja i data
- v1.118 (2026-12-22): w sklepie zawsze jest widoczna niekupiona rzecz za różową gwiazdkę (gdy żadnej nie ma, ostatnia widoczna niekupiona staje się różową za 1). Gdy do odkrycia zostaje <= 15 rzeczy (`PINK_LOW`), różowe kosztują 2 (`pinkInfo`, `cost`). Kupione nie drożeją. `WL.cost` dostępne w testach.
- v1.119 (2026-12-22): naprawa zawieszania gry na przejściu do nowego działania. Ekran „Nowość” (odejmowanie / „czego brakuje”) używał starego formatu ikon (`thing({f:"apple"})`) i rzucał wyjątek, więc `nextTask` się przerywał (zostawała stara karta), a `D.seen` nie zapisywał nowości, więc po nowej grze błąd wracał. Teraz ikony z `shopById("n_jablko"/"n_gruszka")`, a `nextTask` łapie błąd ekranu Nowość i idzie dalej. `showNews` wystawione w `window.WL`.
- v1.117 (2026-12-17): druga ikona w dodawaniu (`mixOwn`) zawsze z kupionych (wariant A wg Arka); gdy nie ma innej kupionej, obie to ta sama rzecz. Światy domyślne (`WORLDS`) bez zmian, dla gracza bez zakupów.
- v1.116 (2026-12-17): 46 rzeczy z różowych do złotych (nowa cena 5 zł), rozkład nb 97 / zł 144 / ró 46; `ceny/tabela-cen-v1.116.md`.
- v1.112 (2026-12-17): teksty lektora wg oceny ChatGPT (`CHATGPT.md`, ZA TRUDNE): „równa się” → „To jest”, „Wpisz” → „Wybierz”, „Ile jest po lewej/prawej?” → „Ile jest tutaj?”, „Policz w głowie” → „Policz samodzielnie”, „Hocki-klocki” → „Ciach-mach”, „Doskonale/Wspaniale” → „Świetnie”, zdania o schowanych i odejmowaniu skrócone. Zmienione w `lektor/teksty.txt` i w `liczenie.js`. „odjąć” zostaje (ChatGPT: objaśnić obrazem, czeka na decyzję). Wersja `?v=112`.
- v1.111: klapki z zestawu „Letnie skarby” nie pojawiają się w sklepie ani na planszach; domyślną i darmową ikoną zestawu są teraz okulary (arkusz zachowuje oryginalne indeksy i ceny pozostałych rzeczy).
- v1.110: druga ikona w zadaniu jest losowana z widocznych przedmiotów różnych zestawów; pomijamy klawiatury i świeże zakupy, które jeszcze nie pojawiły się na planszy.
- v1.109: kupiony przedmiot w dodawaniu jest pierwszą ikoną i wyznacza biom; druga ikona jest niekupionym przedmiotem z tego samego zestawu, gdy taki jest dostępny. Plansza pokazuje najwyżej jedną posiadaną rzecz.
- v1.108: podczas dodawania ikona kupionej rzeczy trafia na prawą stronę, a lewa ikona z pary nadal wyznacza biom tła. Nowy zakup jest dzięki temu od razu widoczny w zadaniu.
- audyt etap 7 (2026-12-15): test statyczny (pomocnik: 18/18 sprawdzonych zasobów istnieje, poprawne `?v=105`) i dymny w przeglądarce (start, sklep, Safari, wejście do rundy, `?embed=1`: brak błędów JS i 404). Nie sprawdzano jeszcze pełnej 5-zadaniowej rundy, panelu rodzica ani wąskich ekranów na telefonie.
- audyt etap 6 (2026-12-15, za zgodą Arka): `js/games-menu.js` ładuje `liczenie/?embed=1&v=105`, główny `index.html` ma `games-menu.js?v=306`, dopisany `§106` w `docs/REGULY.md`. Dodany żywy plik `liczenie/INFO.md` z mapą kodu i stanem prac.
- audyt etap 5 (2026-12-15): `CLAUDE.md` skrócone (~44 KB → 16 KB), historia do v1.54 przeniesiona do `liczenie/archive/CLAUDE-historia-do-v1.54.md`.
- audyt etap 4 (2026-12-15): przeniesione do archiwum nieużywane `z_ogrod.png` (`liczenie/archive/sklep/`) oraz duplikaty `safari2.png` i `safari3.png` (`archive/liczenie-karty/`). Nagrania `lektor/pani/` zostają.
- v1.105 (2026-12-15, audyt etap 3): usunięte nieużywane klasy CSS (`trophies`, `prog`, `winStickers`, `endBtn`, `sbar`, `pinkBox`, `pinkShelf`, `miniBar`, `homeCol`, `bbar`, `shopTtl`, `shopTabs`, `shopTab`).
- v1.104 (2026-12-15, audyt etap 2): usunięty martwy kod JS (`flyTo`, `emptyStar` z `liczenie.js`).
- v1.103 (2026-12-15, audyt etap 1): `parent.postMessage` w `liczenie.js` (3 miejsca: `wl-win` i `wl-close`) używa `PARENT_ORIGIN` (konkretny `location.origin`, z fallbackiem `"*"` tylko dla `file://`).
- v1.102 (2026-12-14, audyt, patrz `AUDYT.md`): naprawa teł strony zestawu w sklepie: reguły `.shop[data-bio=…]` dla podwoda, las, plaża, nawodzie, powietrze, boisko, zima, wieś, kosmos i słodycze wskazywały na nieistniejące `…1.png` (został płaski kolor), teraz na `…1.svg?v=2`. Iframe w `js/games-menu.js` ma `&v=102` (było 53). Poprawione wersje w `START.md` i `CLAUDE.md`.
- v1.101 (2026-12-13): efekty klawiatur tematycznych. Morska (`kb-morska`) dostaje `fx: "bubble"` (bąbelki w górę, `.kfx.bubble` w CSS), Leśna (`kb-lesna`) dostaje `fx: "leaf"` (listki 🍃🌿). Podstawowa Tęczowa (`kb-tecza`, KBS[0]) nie ma efektu, bez zmian. Wersja w `<title>` i `?v=101`.
- v1.100 (2026-12-13): ekran startowy, tło nr 2 (wiatrak i czerwona stodoła) = **jedyne tło startowe w rastrze** (`assets/start/start2.jpg`, 540×960, JPEG ~85), bo Arek dostarczył poprawkę jako PNG (czarne pasy po bokach przycięte automatycznie po kolorze). Stary `start2.svg` w `liczenie/archive/start/`. Losowanie 1 z 3 teł i latające ikony bez zmian.
- v1.95 (2026-12-13): 3 karty tła Domowych pupili = SVG od Arka (`assets/karty/pupile1-3.svg`, `CARD_SVG.pupile`; 1 pokój z akwarium i klatką, 2 ogródek z budą, 3 pokój z drapakiem); stare PNG w `archive/liczenie-karty/`.
- v1.98 (2026-12-13): 3 karty tła zestawu **Woda i lód** = SVG od Arka (`assets/karty/woda1.svg` rzeka z trzciną i liliami, `woda2.svg` arktyka z krą i górami lodowymi, `woda3.svg` podwodna rafa z promieniami); zestaw ma własny klucz tła `woda` (wcześniej dzielił `nawodzie` z biomem Na wodzie), `CARD_SVG.woda`, reguła `.shop[data-bio="woda"]`. Stare `nawodzie1-3.png` zostają dla biomu Na wodzie. Bez podglądów, zgodnie z poleceniem.
- v1.97 (2026-12-13): 3 karty tła zestawu **Ptaki** = SVG od Arka (`assets/karty/ptaki1-3.svg`: 1 plaża tropikalna, 2 park z dziuplą i budką, 3 staw z wierzbą i kaczką; `CARD_SVG.ptaki`, biom ma własny klucz `ptaki`, więc W powietrzu nadal używa starych `powietrze1-3.png`; sklep: reguła `.shop[data-bio="ptaki"]`). Bez podglądów, zgodnie z poleceniem.
- v1.96 (2026-12-13): 3 karty tła Domowego gospodarstwa = SVG od Arka (`assets/karty/gospodarstwo1-3.svg`, `CARD_SVG`, tło sklepu w css na gospodarstwo1.svg); stare JPG w `archive/liczenie-karty/`.
- v1.94 (2026-12-13): 3 karty tła Safari = SVG od Arka (`assets/karty/safari1-3.svg`, `CARD_SVG`, cover); stare PNG Safari w `archive/liczenie-karty/`. Zasada: ikony PNG pixel art, tła i reszta SVG (ARKUSZE-IKON.md).
- v1.93 (2026-12-13): tło ekranu startowego = losowe 1 z 3 SVG od Arka (`assets/start/start1-3.svg`, viewBox 900x1600, `.startBg` cover, losowane w `randStartBg()` przy każdym wejściu na start; ikony latające bez zmian; stare niebo/pagórki wyłączone). Numeracja: commit „v1.90” na main miał treść v1.92, stąd skok do v1.93.
- v1.92 (2026-12-13): ekran startowy: bez motylków i owoców, tło jak w v1.91, lata 5 losowych ikon ze sklepu (4 niekupione + 1 kupiona; było 10 rzeczy). Sklep, ekran wyboru zestawu (`drawBios`): kafelek = tło biomu + mała ikona (40 px, półprzezroczysty krążek) niekupionej rzeczy, którą już można kupić (inaczej pierwszej widocznej niekupionej). Strony wewnątrz zestawu bez zmian.
- v1.91 (2026-12-13): Arek odrzucił zmiany v1.88 (nowy wygląd stron zestawów w sklepie) i v1.90 (losowy ekran startowy z ikonami); oba cofnięte, sklep i ekran startowy (motylki, latające owoce) jak w v1.87. Zestaw v1.89 Domowe gospodarstwo zostaje.
- v1.90 (2026-12-13): nowe 3 tła „Domowego gospodarstwa” od Arka (ogród z jabłonią, łąka z wiatą i wiatrakiem, stodoła z kurnikiem), całe kadry 1:2 skalowane do 192x384, JPEG q80 (po ~7 KB); cache-bust ?v=2.
- v1.89 (2026-12-13): nowy zestaw „Domowe gospodarstwo” (12 ikon dg_*: krowa, świnia, owca, koń, koza, osioł, kogut, kura, gęś, kurczaczek, pies pasterski, indyk; arkusz PNG 3x4 od Arka, skrypt `propozycje/narzedzia/gospodarstwo-arkusz-gladki.py` -> `assets/sklep/z_gospodarstwo.png`) + 3 tła JPEG q80 192x384 (`assets/karty/gospodarstwo1-3.jpg`; kod ładuje je przez `CARD_JPG`/`cardExt`). Ceny wg tabeli 12 (1–3 gwiazdki). „Domowe zwierzątka” (z_*) bez zmian.
- v1.87 (2026-12-13): podmienione 3 karty tła zestawu "Domowe pupile" na poprawione wersje autora (ogródek z budą, taras, pokój).
- v1.86 (2026-12-13): cofnięta zmiana nazwy — zestaw znów „Domowe zwierzątka” (Arek: było okej; „Domowe gospodarstwo” będzie osobnym zestawem później).
- v1.85 (2026-12-13): nowy zestaw **Domowe pupile** (12 ikon pixel art autora, PNG 3×4: piesek, kotek, króliczek, chomik, świnka morska, papużka, złota rybka, żółwik, fretka, jeżyk, myszka, kanarek; id `dp_*`, ceny wg `PRICE[12]`; `propozycje/narzedzia/pupile-arkusz-gladki.py` → `assets/sklep/z_pupile.png`) z **własnymi 3 kartami tła** (pokój, ogródek, taras; JPEG autora zmniejszone do 192×384 → `assets/karty/pupile1-3.png`, reguły `data-bio="pupile"` w CSS). Zestaw „Domowe zwierzątka” zmienił tylko nazwę wyświetlaną na **Domowe gospodarstwo** (id `domowe` i `z_*` bez zmian).
- v1.84 (2026-12-13): zestawy **Kosmos** i **Woda i lód** odświeżone arkuszami pixel art autora (PNG 3×4, czarne tło, 12 ikon każdy). Kosmos: rakieta…teleskop + nowe: astronauta, Ziemia, satelita, łazik; skrypt `kosmos-arkusz-gladki.py`, wynik `z_kosmos.png`. Woda i lód: pingwin…wieloryb + nowe: żółwik, krab, delfin, ośmiornica; skrypt `woda-arkusz.py`, wynik `z_woda.png`. Id dawnych 8 zostają, ceny zamrożone w FROZEN. Arkusze `?v=16`.
- v1.83 (2026-12-13): zestaw **Zimowe pupile** odświeżony arkuszem pixel art autora (PNG 3×4, 12 ikon: zajączek, miś, pingwin, jeż, lis, sowa, jeleń, łoś + nowe: miś polarny, husky, foczka, wiewiórka). Id dawnych 8 zostają, ceny zamrożone w FROZEN. Skrypt `propozycje/narzedzia/zimowe-kumple-arkusz.py`, wynik `assets/sklep/z_zimapupile.png`. Arkusze `?v=15`.
- v1.82 (2026-12-13): zestaw **Instrumenty** z 8 do 12 ikon (arkusz pixel art autora, PNG 3×4; `propozycje/narzedzia/instrumenty-arkusz-pixel.py` → `assets/sklep/z_instrumenty.png`, NEAREST). Stare 8 id (`i_gitara` … `i_elektryczna`) zostają, ceny zamrożone w `FROZEN`; nowe na końcu: Bęben (`i_beben`), Ksylofon (`i_ksylofon`), Marakasy (`i_marakasy`), Tamburyn (`i_tamburyn`). Arkusze `?v=15`.
- v1.81 (2026-12-13): zestaw **Ptaki** odświeżony arkuszem pixel art autora (PNG 3×4, 12 ikon: kaczuszka, kura, sowa, pingwin, łabędź, tukan, papuga ara, pelikan + nowe: flaming, paw, dzięcioł, rudzik). Id dawnych 8 zostają, ceny zamrożone w FROZEN. Skrypt `propozycje/narzedzia/ptaki-arkusz-pixel.py`, wynik `assets/sklep/z_ptaki.png`. Arkusze `?v=14`.
- v1.80 (2026-12-13): zestaw **Słodycze** odświeżony arkuszem pixel art autora (PNG 3x4, 12 ikon, te same id i kolejność: lizak, ciastko, cukierek, rożek, patyk, makaroniki, galaretka=budyń z wiśnią, precel, czekolada, piernik, arbuz, puchar). Ikony **mniejsze (50 z 64 px, ~87%)**, by nie wychodziły za obiekty w grze; skrypt `propozycje/narzedzia/slodycze-arkusz-gladki.py` (INNER=50), źródło `slodycze-ikony-autor.png`. Ceny i zakupy bez zmian. Arkusze `?v=13`.
- v1.79 (2026-12-13): zestaw **Zabawki** z 8 do 12 ikon (arkusz pixel art autora, PNG z przezroczystością 3x4; `propozycje/narzedzia/zabawki-arkusz-pixel.py` → `assets/sklep/z_zabawki.png`, NEAREST, źródło `zabawki-ikony-autor.png`). Stare 8 id (`t_klocki` … `t_wiatraczek`) zostają, ceny zamrożone w `FROZEN`; nowe na końcu: Miś (`t_misio`), Pociąg (`t_pociag`), Autko (`t_autko`), Bączek (`t_baczek`). Arkusze `?v=12`.
- v1.78 (2026-12-13): pełny arkusz Safari od autora (12 główek): wszystkie 8 starych ikon podmienione (lew, słoń, żyrafa, zebra, małpka, hipcio, tygrys, nosorożec), dołożone na końcu Gepard, Lampart, Flaming, Wielbłąd (id `z_gepard`, `z_lampart`, `z_flaming`, `z_wielblad`); stare 8 zamrożone w `FROZEN` na cenach z tabeli 8. `z_safari.png` 768×64 (skrypt `safari-arkusz-pixel.py`, flaming: wypełnione dziury po białych kropkach). Arkusze `?v=11`.
- v1.77 (2026-12-13): arkusz „zwierzęta safari” od autora (PNG, 12 główek, 3x4; `propozycje/narzedzia/safari-arkusz-pixel.py`, NEAREST). „Dalekie kraje”: wszystkie 8 ikon podmienione (panda, koala, papuga, kangur, tukan, leniwiec, lama=alpaka, krokodyl). Safari: podmienione lew, żyrafa, małpka, tygrys; słoń, zebra, hipcio i nosorożec zostają stare (brak odpowiedników w arkuszu). Id i ceny bez zmian. Arkusze `?v=10`.
- v1.76 (2026-12-13): nowy zestaw **W ogrodzie** (12 ikon pixel art autora, PNG z przezroczystością, 3x4; `propozycje/narzedzia/wogrodzie-arkusz-gladki.py` → `assets/sklep/z_wogrodzie.png`, źródło `wogrodzie-ikony-autor.png`). Nowe id `og_*` (konewka, wąż, łopatka i widły, kwiat w doniczce, taczka, kalosze, słonecznik, sekator, słomkowy kapelusz, torebka nasion, budka lęgowa, kosz warzyw), karta tła „wies”, ceny z tabeli 12. Stary „Z ogrodu” zostaje schowany (zakupy dzieci bez zmian). Arkusze sklepu `?v=10`.
- v1.75 (2026-12-12): zestaw „Zimowe skarby” odświeżony arkuszem pixel artu autora (12 ikon, 3x4, JPEG; `propozycje/narzedzia/skarby-arkusz-pixel.py`, NEAREST → `assets/sklep/z_skarby.png`, 768×64, 1:1). Liczba ikon bez zmian (12), kolejność i id te same; jedyna zmiana sensu: slot `z_wieniec` to teraz „Czapka Mikołaja” (stary wieniec nie miał odpowiednika). Ceny i zakupy bez zmian. Cache arkuszy sklepu `?v=9`.
- v1.74 (2026-12-12): zestaw „Z ogrodu” usunięty ze sklepu (na prośbę autora; plik `assets/sklep/z_ogrod.png` zostaje); Owoce: dokładniejsze czyszczenie białych pikseli (zamknięte pory przy liściach jabłka i winogron, obwódki).
- v1.73 (2026-12-12): zestaw „Owoce” z 8 do 12 ikon (arkusz pixel art autora z buźkami, `propozycje/narzedzia/owoce-arkusz-pixel.py` → `assets/sklep/z_owoce.png`, 768×64, 1:1; skrypt usuwa też zamknięte białe obszary). Stare id i ceny bez zmian (FROZEN), nowe na końcu: n_truskawka, n_wisienki, n_arbuzik, n_ananasek (inne id niż w „Z ogrodu”, bo tam są n_truskawki/n_wisnie/n_arbuz/n_ananas — owoce się powtarzają w dwóch zestawach). Stare rysunki 8 owoców zastąpione nowymi.
- v1.72 (2026-12-12): zestaw „Małe stworki” z 8 do 12 ikon (arkusz pixel art autora, 3x4, `propozycje/narzedzia/stworki-arkusz-pixel.py` → `assets/sklep/z_stworki.png`, 768×64, 1:1). Stare 8 zachowuje id i ceny (wpisane do `FROZEN`), nowe dołożone na końcu: Konik polny (pk 1), Pająk (pk 2), Świetlik (pk 2), Mrówka (pk 3). Sprawdzone 12 ikon na kolorowym tle (x4).
- v1.71 (2026-12-12): poprawka plaży (zgłoszenie autora): wiaderko i koło ratunkowe miały białe, zamknięte obszary (uchwyt wiaderka, płytka wokół koła i jego dziura). Usunięte skryptem `plaza-arkusz-pixel.py` (tak samo jak latawiec i balon w v1.69, ale tylko w tych miejscach), białe pasy pierścienia koła zostają. Sprawdzone wszystkie 16 ikon plaży na kolorowym tle.
- v1.70 (2026-12-12): **przywrócone dawne ceny** (prośba autora: rzeczy, które dziecko już widziało, nie drożeją). Po rozszerzeniu zestawów Warzywa (v1.68) i Leśne zwierzątka (v1.65) z 8 do 12 ikon pozycje 6–7 przeszły z tabeli 8 (różowe) na tabelę 12 (złote). Przywrócone: Cebula pk1, Ziemniak pk2 (Warzywa), Dzik pk1, Lis pk2 (Leśne). Mechanizm: `FROZEN` w `liczenie.js`. Sprawdzono, że pozostałe rzeczy wszystkich zestawów mają cenę jak przy pierwszym pokazaniu (skrypt porównujący historię `SETS`/`PRICE` z git). Zasada zapisana w `SKLEP.md` (ZASADA CEN) i `CLAUDE.md`. Wyjątek do opisania: zestawy Na mieście, Smakołyki (v1.61, podział z 16) i W powietrzu (v1.67) miały ceny zmienione przed dzisiejszym rozszerzeniem lub nigdy niewidziane przez dziecko, nie cofano ich.
- v1.69 (2026-12-12): poprawka arkusza W powietrzu: latawiec i balon mają wyczyszczoną białą przestrzeń między linkami (skrypt czyści całą jasną bielę tylko w tych dwóch ikonach). Sprawdzono wizualnie wszystkie arkusze wdrożone dziś: bez białych zamkniętych obszarów.
- v1.68 (2026-12-12): zestaw **Warzywa** odświeżony arkuszem pixel artu autora (12 ikon w siatce 3x4, JPEG): 8 dawnych id (`n_marchewka` … `n_ziemniak`) zostaje, dołożone 4 nowe: Bakłażan (`n_bakazan`), Rzodkiewka (`n_rzodkiewka`), Dynia (`w_dynia`, bo `n_dynia` jest w zestawie Z ogrodu), Groszek (`n_groszek`). Arkusz `assets/sklep/z_warzywa.png` robi `propozycje/narzedzia/warzywa-arkusz-pixel.py` (NEAREST). Źródło: `propozycje/narzedzia/warzywa-ikony-autor.jpg`. Ceny wg `PRICE[12]`: dawne rzeczy dostały ceny 12-elementowej tabeli (cebula g2, ziemniak g3). Wpis w `eksport-zestawy.js` wyłączony, żeby nie nadpisał arkusza.
- v1.67 (2026-12-12): zestaw **W powietrzu** (12 ikon od autora: chmurka, biedronka, motylek, ptaszek, balon, latawiec, helikopter, tęcza, słoneczko, księżyc, samolot, samolocik; arkusz `assets/sklep/z_wpowietrzu.png` robi `propozycje/narzedzia/powietrze-arkusz-pixel.py`, NEAREST). W nowym sklepie wcześniej nie było zestawu „W powietrzu” (stara biom „Powietrze” była schowana). Id dawnych 8 rzeczy zostają, więc zakupy dziecka zostają. Zmienione ceny: tęcza g3 (była pk2), samolot pk2 (był pk1). Nowe: helikopter g2, słoneczko pk1, księżyc pk2, samolocik pk3.
- v1.66 (2026-12-12): nowy zestaw „Zima” (12 ikon zimowych od autora, id `zn_*`, karta tła „zima”, strona 12 rzeczy). Zimowe skarby i pupile bez zmian.
- Gra: **v1.64** (stan na 2026-12-12). Osobna gra w `liczenie/`, dla dzieci 3–6 lat; działa też jako kafelek w menu Gry Łatki (`liczenie/?embed=1` w ramce).
- Artefakt claude.ai (osobny link) jest w stanie v1.23 i wymaga ponownej publikacji.
- **Historia od v1.39:**
  - v1.39 Pod wodą przerysowane w stylu delfina (siatka 29).
  - v1.40 nowy sklep wg planu B: 17 zestawów ikon (146 rzeczy), ceny 1–3, 14 klawiatur, karty Kosmos/Safari/Słodycze; stare 64 rzeczy schowane.
  - v1.41 wszystkie zestawy widać od razu, pierwsza rzecz każdego za darmo, stare biomy poza planszami; zagadka uśpiona (`?zestawy=zagadka`).
  - v1.42 prezenty „?”: po kupieniu trzęsą się i otwierają, rzecz wyskakuje z gwiazdkami.
  - v1.43 lektor w sklepie o prezentach (klipy `sk_prez_*`, na razie czyta telefon).
  - v1.44 lista zestawów w stronach po 9 kafelków (strzałki i numery).
  - v1.45 przycisk sklepu obok „Dalej” po rundzie.
  - v1.46 pełny ekran przy pierwszym stuknięciu.
  - v1.47–1.49 systemowe „Cofnij” cofa o kartę (kupno → strona zestawu → lista → start sklepu → ekran główny; gra/koniec rundy → ekran główny), na ekranie głównym pyta „Zamknąć grę?” Nie/Tak (w Łatce „Tak” = `wl-close`); numer wersji w `<title>`.
  - v1.50 pełny ekran wraca przy każdym stuknięciu po wyjściu z niego; sklep z ekranu głównego znów otwiera sklep.
  - v1.51 raty: „Odkładam!” zostawia gwiazdki na rzeczy (`D.part[id]`), „Kupuję!” dopłaca resztę (pełna gwiazdka = odłożona, pusty kontur = brakuje).
  - v1.52 animacja odkładania: gwiazdka leci z portfela na miejsce raty.
  - v1.53 cena jako gwiazdki w kolorze waluty: brakujące przygaszone, odłożone świecą.
  - v1.55 lektor tylko głos urządzenia (`CLIPS_ENABLED=false`), teksty w `lektor/teksty.txt`.
  - v1.57/v1.58 zestaw **Boisko** (12 ikon z arkusza autora) wszedł do sklepu i **został z niego wycofany na prośbę autora** (nie spodobał się). W repo zostają: rysunki `propozycje/boisko2-rys.js` (z arkusza) i `propozycje/boisko-rys.js` (moje własne), arkusz `assets/sklep/z_boisko.png` i skrypt `propozycje/narzedzia/boisko-z-arkusza.py` (PNG z arkusza → siatka 29: kadr, usunięcie tła, kwantyzacja, czarny kontur). Żeby wrócić: dopisać wiersz `["boisko", "Boisko", "boisko", […]]` do `SETS` w `liczenie.js` i do `eksport-zestawy.js`.
  - v1.59 **Boisko wraca** — tym razem z gładkich (wektorowych) ikon autora, nie z pixel artu: 12 ikon, arkusz `assets/sklep/z_boisko.png` robi `propozycje/narzedzia/boisko-arkusz-gladki.py` (wycięcie komórek, zalanie tła od brzegu, zdjęcie białej poświaty przy konturze w 3 przebiegach, skala LANCZOS do 58 px w komórce 64, kolejność komórek = kolejność cen). Źródło: `propozycje/narzedzia/boisko-ikony-autor.png`. `eksport-zestawy.js` tego zestawu **nie** generuje.
  - v1.60 nowy zestaw **Pyszności** (fast food): 16 gładkich ikon autora (napój, rogalik, frytki, pączek, precel, babeczka, hot dog, pizza, kanapka, udko, sushi, pierożki, burrito, hot dog w bułce, kebab, burger), arkusz `assets/sklep/z_fastfood.png` robi `propozycje/narzedzia/fastfood-arkusz-gladki.py` (ten sam sposób co Boisko: zalanie tła od brzegu, 3 przebiegi zdejmujące białą poświatę przy konturze, LANCZOS do 58 px w komórce 64). Źródło: `propozycje/narzedzia/fastfood-ikony-autor.png`. Dodana tabela cen `PRICE[16]`; kropki na kafelku zestawu w 8 kolumnach dla 16 rzeczy. `eksport-zestawy.js` tego zestawu **nie** generuje.
  - v1.61 zestaw Pyszności rozbity na prośbę autora na dwa po 8: **Na mieście** (napój, frytki, hot dog, pizza, kanapka, hot dog w bułce, kebab, burger) i **Smakołyki** (rogalik, precel, pączek, babeczka, pierożki, sushi, udko, burrito). Arkusze `z_fastfood.png` i `z_wypieki.png` robi ten sam skrypt z numerem zestawu w 3. argumencie. Ceny wg `PRICE[8]` (tabela `PRICE[16]` usunięta). Id rzeczy (`ff_*`) bez zmian, więc zakupy dziecka zostają.
  - v1.62 zestaw **Domowe zwierzątka** przerysowany z arkusza gładkich główek autora (16 główek 4×4, plik JPEG): kotek, piesek, króliczek, świnka, myszka, kurka, krówka, owieczka, szczeniaczek, piesek z kokardką — te same id, więc zakupy dziecka zostają — plus dwie nowe rzeczy **Konik** i **Kaczuszka** (`z_konik`, `z_kaczuszka`, ceny wg `PRICE[12]`). Arkusz `assets/sklep/z_domowe.png` robi `propozycje/narzedzia/domowe-arkusz-gladki.py` (siatka 4×4, zalanie tła od brzegu, 4 przebiegi zdejmujące jasne i szare smugi JPEG przy konturze, LANCZOS do 58 px w komórce 64). W arkuszu zostają niewykorzystane: koza, osiołek, kotka z kokardką, kogut. Ścieżki arkuszy mają `?v=2`.
  - v1.63 zestaw **Rybki** odświeżony arkuszem pixel artu autora (8 ikon w siatce 4×4, PNG z przezroczystym tłem): rybka, rybka klaun, zielona rybka, konik morski, przegrzebek, krewetka, rozgwiazda, orka — te same id (`r_*`), więc zakupy dziecka zostają. Arkusz `assets/sklep/z_rybki.png` robi `propozycje/narzedzia/rybki-arkusz-gladki.py` (kadr komórki, przycięcie do rysunku, skala NEAREST do 58 px w komórce 64 — bez wygładzania, żeby piksele zostały ostre). Źródło: `propozycje/narzedzia/rybki-ikony-autor.png`. Ścieżki arkuszy mają `?v=3`.
  - v1.64 plaża z arkusza pixel artu autora (16 ikon w siatce 4×4, JPEG): zestaw **Plaża** (piłka, łopatka, wiaderko, lody, parasol, zamek, koło, skrzynia; te same id) i nowy **Letnie skarby** (klapki, okulary, krem z filtrem, palma, krab, deska surfingowa, muszla, kokos z parasolką). Arkusze `assets/sklep/z_plazaset.png` i `z_letnie.png` robi `propozycje/narzedzia/plaza-arkusz-pixel.py <plik> <wyjście> <1|2>` (skala NEAREST, bez wygładzania). Źródło: `propozycje/narzedzia/plaza-ikony-autor.jpg`. Stary biom Plaża (schowany) zostaje w kodzie. Ścieżki arkuszy `?v=4`.
  - v1.65 zestaw **Leśne zwierzątka** odświeżony arkuszem pixel artu autora (12 główek w siatce 3×4, JPEG, na jednej stronie): 8 dawnych id (`z_jez`, `z_mis`, `z_szop`, `z_sowa`, `z_bobr`, `z_jelen`, `z_dzik`, `z_lis`) zostaje, dołożone 4 nowe: `z_wiewiorka`, `z_borsuk`, `z_wilk`, `z_pregowiec`. Ceny wg `PRICE[12]` (dawne 8 rzeczy dostało ceny 12-elementowej tabeli, kupione zostają). Arkusz `assets/sklep/z_las.png?v=5` robi `propozycje/narzedzia/las-arkusz-gladki.py` (siatka 3×4, NEAREST, LANCZOS do 58 px). Źródło: `propozycje/narzedzia/las-ikony-autor.jpg`. Wszystkie arkusze `z_*` w `SETS` mają `?v=5`.
  - v1.56 lektor: gdy brakuje niebieskich, wspomina o wymianie ze złotej; warianty tekstów losowane (`vary`, bez powtórki z rzędu): brakujące gwiazdki, zachęty, prezenty, start i koniec rundy, pochwały.

## Co jest w grze
- **Zadania:** dodawanie, odejmowanie, „czego brakuje”; poziom dobiera gra (zakres do 10 lub 20), bez powtórek w rundzie, runda 5 zadań.
- **Liczenie palcem** na głos, stopniowe zasłanianie owoców (chmurka), pomoc po pomyłkach, bez kar.
- **Gwiazdki:** niebieskie (5 = złota), złote (10 = różowa), różowe; w rundzie rosną (v1.38: początek niebieskie, środek mieszane, koniec złote); +2 złote za rundę; licznik-żetony w grze.
- **Lektor (od v1.55): tylko głos urządzenia (speechSynthesis).** Nagrane mp3 wyłączone stałą `CLIPS_ENABLED = false` w `liczenie.js` (pliki `lektor/pani/` i cały kod zostają; `true` przywraca nagrany lektor i przełącznik w panelu rodzica). Wszystkie teksty lektora do ewentualnego nagrania: `lektor/teksty.txt` (nazwa | tekst). Tempo i „Test głosu” działają jak dotąd.
- **Sklep:** 20 zestawów, prezenty, raty, 14 klawiatur — patrz sekcja „Sklep”.
- **Kupione rzeczy pojawiają się na planszach** (v1.22; od v1.41 tylko z nowych zestawów, rzeczy ze starych biomów już nie), a tło planszy to karta zestawu (pole `card`, 3 tła).
- **Panel rodzica** (kłódka): działania, poziom, zakres, głos, tempo, tło wokół gry, sklep (pokaż/ukryj, ceny „Tańsze”, zwrot zakupów), postępy, reset.
- **Ramka** z marginesami na kamerę i gesty, pełny ekran, tryb osadzony w Łatce (nagroda `wl-win`).
- Puchary są ukryte (zapis zostaje).

## Zestawy obrazków
Pixel art na siatce 29 w stylu delfina (gruby kontur, duże oczy 4×5, rumieńce). Arkusze podglądu: `propozycje/zwierzaki.html?g=<grupa>` i osobne strony. **Od v1.40 wszystkie zestawy z tabeli są w grze** (17 zestawów, 146 ikon; arkusze `assets/sklep/z_<id>.png` z `propozycje/eksport-zestawy.js`). Zestawy: Domowe, Rybki, Słodycze, Owoce, Safari, Ptaki, Zabawki, Warzywa, Kosmos, Zimowe pupile, Leśne, Instrumenty, Dalekie kraje, Woda i lód, Małe stworki, Zimowe skarby, Z ogrodu, Boisko, Na mieście i Smakołyki (gładkie ikony autora).

| Zestaw | Uwagi | Stan |
|---|---|---|
| Owoce (8), warzywa (8), kolejne 8 (truskawka, wiśnie, arbuz, ananas, borówki, burak, dynia, grzyb) | `?g=n_owoce`, `w8`, `w16`; ręcznie rysowane | w grze (v1.40) |
| Słodycze (12) | `slodycze.html` | w grze (v1.40) |
| Rybki (8) | `?g=ryby` | w grze (v1.40) |
| Zimowe pupile (8) | `?g=zima` | w grze (v1.40) |
| Zimowe skarby (12) | `zimowe-skarby.html` | w grze (v1.40) |
| Kosmos (8) | `?g=kosmos` | w grze (v1.40) |
| Zabawki (8) | `?g=zabawki` | w grze (v1.40) |
| Zwierzaki domowe (10, w tym 3 pieski) | `?g=dom` | w grze (v1.40) |
| Safari, Las, Dalekie kraje, Woda i lód, Małe stworki | `?g=safari\|las\|daleko\|woda\|stworki` | w grze (v1.40) |
| Ptaki (8) | `?g=ptaki` | w grze (v1.40) |
| Instrumenty (8, bez perkusji) | `instrumenty.html` | w grze (v1.40) |
| Klawiatury (6 kolejnych: Kwiatkowa, Arbuzowa, Miodowa, Lodowa, Muzyczna, Dinozaurowa) | `klawiatury-2.html` | w grze (v1.40) |

**Stare zestawy (64 rzeczy w 8 biomach)** — dawniej w sklepie (od v1.40 schowane): Pod wodą (przerysowane v1.39), Las, Plaża, Na wodzie, Powietrze, Boisko, Zima, Wieś. Kod, grafiki i zapisy zakupów zostają, nic się nie kasuje; pomysł kategorii „Różne” (patrz niżej).

## Sklep v1.40 (wdrożony wg planu B)
- Stare 64 rzeczy z 8 biomów **schowane** (`b.old`), zakupy i grafiki zostają, kupione wciąż pojawiają się na planszach.
- 17 zestawów-stron; od początku odblokowane 4 (Domowe, Rybki, Słodycze, Owoce). W zestawie 4 rzeczy widać od razu, reszta to prezenty „?”; gdy z widocznych zostaje 1 niekupiona, odkrywają się 2 kolejne.
- Ceny rosnące: 8 rzeczy = 1 nieb., 2 nieb., 1 zł., 2 zł. | 2 zł., 3 zł. | 1 róż., 2 róż.; 10 i 12 rzeczy dokładają 2 zł., 3 zł. (i różowe 2, 3).
- **Nowe zestawy odblokowuje zagadka:** po kupieniu 6 rzeczy z jakiegoś zestawu pojawia się prezent „?” na liście zestawów; dziecko wskazuje, jaka sylwetka to która rzecz (pomyłka nic nie kosztuje); najwyżej 1 nowy zestaw dziennie (`D.sets`, `D.setDay`). Test: `?zestawy=wszystkie` odblokowuje wszystko.
- Tła: nowe karty Kosmos, Safari, Słodycze (`assets/karty/`, `tla-rys.js`); reszta zestawów bierze karty starych biomów (pole `card`).
- Klawiatury: 14 (dołożone Kwiatkowa 2 nieb., Arbuzowa 3 nieb., Miodowa 1 zł., Lodowa 2 zł., Muzyczna 3 zł., Dinozaurowa 1 róż.), z efektami klawiszy. Muzyczna jeszcze bez różnych dźwięków klawiszy.

## Sklep (poprzedni stan, v1.39 — stare biomy ukryte)
- Start sklepu: dwa duże przyciski — „Zwierzątka i rzeczy” → kafelki biomów → strona biomu (tylko jego rzeczy, duży „Powrót”), oraz „Klawiatury” (strony po 4).
- **Biomy:** Pod wodą, Las, Plaża, Na wodzie, Powietrze, Boisko, Zima, Wieś (po 8 rzeczy).
- **Ceny 1–3 gwiazdki:** w biomie 2 rzeczy za niebieskie (1–2), 4 za złote (1/2/2/3), 2 za różowe (1–2). Rodzic: „Tańsze”.
- Klawiatury: Tęczowa (darmowa), Morska, Leśna, Piaskowa, Niebo, Boisko, Cukierkowa, Złota; część z efektami klawiszy. Pozostałe 6 czeka na wdrożenie.
- Portfel = licznik gwiazdek (niebieskie, złote 0–9, różowe); zakup to liczenie gwiazdek na głos.
- **Plan nowego sklepu (wersja B, `SKLEP.md`) — wdrożony w v1.40:** zestaw = kafelek; od razu 4 rzeczy do kupienia, reszta to prezenty; gdy z widocznych zostaje 1 niekupiona, odkrywają się 2 kolejne; start sklepu pokazuje po 1 rzeczy z zestawu. Ceny zestawu 8: 1 nieb., 2 nieb., 1 zł., 2 zł. | 2 zł., 3 zł. | 1 róż., 2 róż. Zarobek ok. 7,5 złotej na rundę, zestaw ≈ 5 rund, 15 zestawów ≈ 4–7 tygodni. Raty (v1.51) zrobione — wbrew dawnemu „raty niepotrzebne” w `SKLEP.md`.

## Do domknięcia / następne kroki

### Do domknięcia (sprawdzone w kodzie 2026-12-12)
- **Nagrania lektora (Arek, ElevenLabs):** 4 klipy `sk_prez_kup`, `sk_prez_jedna`, `sk_prez_otw`, `sk_prez_pozn` (lista na dole; teksty już są w `lektor/teksty.txt`, plików w `lektor/pani/` brak — czyta telefon). Brak też nagrań „pana” (`lektor/pan/`, dopisać `"pan"` w `CLIP_SETS`). Nowe zdanie w grze = nowy wiersz w `teksty.txt` i nowe nagranie.
- **Niesprawdzone na prawdziwym telefonie:** „Cofnij” (v1.47–49), pełny ekran (v1.46/1.50, iPhone Safari go nie ma), ekran końca rundy z przyciskiem sklepu (v1.45), raty (v1.51–1.53), prezenty z animacją (v1.42). Testy tylko w Playwright.
- **Ukryte stare 64 rzeczy** (8 biomów: kod `b.old`, grafiki i zakupy zostają): nie pojawiają się w sklepie ani na planszach. Decyzja Arka: zostawić ukryte czy zrobić kategorię „Różne”, żeby część wróciła (np. te, które mają kupione).
- **Brak dedykowanych teł:** Instrumenty i Owoce biorą karty Boisko/Wieś; nowe karty tylko dla Kosmos, Safari, Słodycze.
- **Klawiatura Muzyczna** (`kb-muzyka`, efekt `note`) nie gra różnych dźwięków klawiszy.
- **Zagadka uśpiona** (`UNLOCK_ALL`; włącza ją `?zestawy=zagadka`): kod zostaje, w grze wszystkie zestawy od razu. Zdecydować: skasować czy przywrócić.
- **Zasada „bez PWA / bez offline”** (z `CLAUDE.md`) obowiązuje: nie dodawać manifestu ani service workera.
- **Hasła:** „CZAS NA MALUCHY” (etapy dla najmłodszych: Policz 1–5, Gdzie jest trójka, Daj 4 cukierki, Gdzie więcej; kafelki zamiast klawiatury; wybór wieku na starcie) i „SKLEP” (kolejny etap sklepu, np. Etap 3 „Moja kolekcja”). Nie kodować bez hasła.
- **Niezatwierdzone propozycje:** Ptaki i Instrumenty (arkusze, formalnie nieocenione, choć już w grze), Zwierzaki domowe (dokończyć), dalsze biomy (Dinozaury; 6 dawnych klawiatur z `nowe-biomy.html`: Klockowa, Ciasteczkowa, Łaciata, Śnieżna, Bańkowa, Kosmiczna), przerysowanie starych biomów w stylu delfina (`propozycje/przed-po.html?b=<biom>`).
- **Decyzje Arka:** nagroda za różowe gwiazdy, powrót pucharów, „Moja kolekcja” (Etap 3), kopiowanie `../assets/` do `liczenie/assets/`, próg „środka rundy” (v1.38), ceny po testach, tempo odkrywania.
- **Artefakt claude.ai** jest w v1.23 — opublikować ponownie.
- **Porządki w dokumentacji:** `CLAUDE.md` ma długą sekcję „Status (v1.40)” z historią starego sklepu; przy okazji ją skrócić.

### Rekomendowane kolejne kroki
1. **Test na telefonie córki (Arek):** Cofnij, pełny ekran, koniec rundy, raty, prezenty. To najwięcej ryzyka przy najmniejszym koszcie; uwagi trafią do v1.52.
2. **Nagrać 4 klipy `sk_prez_*`** i wrzucić do `lektor/pani/`. Dziś w sklepie głos telefonu miesza się z nagranym, co słychać.
3. **Zdecydować o starych 64 rzeczach** (ukryte vs „Różne”) i o zagadce (skasować martwy kod czy wrócić). Dzieci, które kupiły stare rzeczy, mogą ich szukać.
4. **„CZAS NA MALUCHY”:** 3–5-latki są głównymi graczami, a gra wciąż wymaga klawiatury. Zacząć od 3 makiet i wyboru wieku.
5. **Domknąć oprawę:** karty tła dla Instrumentów i Owoców oraz dźwięki Muzycznej (mały, bezpieczny zakres), potem ewentualnie ponowna publikacja artefaktu.

## Jak aktualizować
Po każdej większej zmianie (nowa wersja gry, zaakceptowany lub wdrożony zestaw obrazków, zmiana cen czy zasad sklepu, nowa decyzja Arka) zaktualizuj ten plik: datę i wersję na górze, tabelę zestawów (stan „w grze”), sekcję Sklep i listę „Do zrobienia”. Szczegóły techniczne nadal idą do `CLAUDE.md`.

## Klipy lektora do nagrania (v1.43, ElevenLabs, zestaw „pani”, pliki `lektor/pani/<nazwa>.mp3`)
- `sk_prez_kup` — Kup te rzeczy, a prezenty się otworzą!
- `sk_prez_jedna` — Kup jeszcze jedną rzecz, a prezenty się otworzą!
- `sk_prez_otw` — Hura, prezenty się otworzyły!
- `sk_prez_pozn` — Ten prezent otworzy się później!

- **v1.54:** wymiana złotej gwiazdki na 3 niebieskie w okienku zakupu (patrz `liczenie/CLAUDE.md`, Status). (wycofane w v1.113)

## Brakujące tła SVG (propozycje, niepodpięte)
Bez SVG były biomy kart: podwoda, las, plaza, nawodzie, powietrze, boisko, zima, wies, kosmos, slodycze (dzielą je m.in. Rybki, Dalekie kraje, Małe stworki, Letnie skarby, Zabawki, Instrumenty, Zimowe skarby/pupile, Domowe, Owoce, Warzywa, W ogrodzie, Na mieście, Smakołyki). Narysowano 30 teł w `propozycje/tla-svg/` (generator `generuj.py`, podgląd `podglad.html`). **v1.99: wdrożone** (Arek: „wdrażaj od razu”) – wszystkie 10 biomów w `assets/karty/*.svg`, `CARD_SVG` rozszerzone, stare PNG w `archive/liczenie-karty/`. Boisko 2 = plac zabaw, boisko 3 = kosz na mączce, zima zróżnicowana (góry+wioska / noc+zorza+chatka / zachód+bałwanki).

- **v1.113:** jeden kurs 5 niebieskich = 1 złota w obie strony. Wymiana „dopłata w locie” w okienku zakupu (złota pęka na 5 nb, brakujące idą na cenę, reszta do portfela), pokaz przy pierwszym spotkaniu (`D.xchgSeen`), teksty `sk_wym_*` w `lektor/teksty.txt`. Usunięto `XCHG_B`/`xchgGet`. Ceny bez zmian.
- **v1.114:** na prośbę autora usunięto znaczek ★ = ★★★★★ z paska sklepu (zostaje przycisk wymiany w okienku zakupu).

- **v1.115:** jednolity schemat cen (`priceOf` w `liczenie.js`, `ceny/projekt-schematu-cen.md`): 46 obniżek (tylko w dół), niebieskie 51→97, złote 122→98, różowe 114→92. Zestaw 8: poz. 5 → 2 nb; zestaw 12 typ B: poz. 7–8 → 2/3 nb; typ A: poz. 9–10 → 2/3 nb. Tabela: `ceny/tabela-cen-v1.115.md`. Nowe rzeczy w rozszerzanych zestawach dokładać na końcu wg wzorca.
- **v1.116:** 46 rzeczy z różowych do złotych (`ceny/projekt-przesuniecia-rozowych.md`, `ceny/tabela-cen-v1.116.md`): w zestawach 12-rzeczowych dwie ostatnie to 3 zł i 5 zł (`PRICE[12]`), w 8-rzeczowych i Letnich ostatnia 5 zł (`PRICE[8]`). Nowa cena 5 zł. Rozkład nb 97 / zł 144 / ró 46 (było 97/98/92). Zero podwyżek (kontrola w nb-ekwiwalencie, 1 zł = 5 nb). Test: zakup za 5 zł, rata, dopłata, brak błędów JS.
