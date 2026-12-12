# STATUS — „Wesołe liczenie” (żywy dokument)

Ostatnia aktualizacja: **2026-12-12**, wersja gry **v1.51** (`liczenie/index.html`).
Szczegóły techniczne: `CLAUDE.md` (Status, Do zrobienia, styl grafik), plan sklepu: `SKLEP.md`.
Podgląd: https://arqdiusz.github.io/Latka-gra/liczenie/

## Wersja i data
- Gra: **v1.50** (v1.47–49: systemowe „Cofnij” cofa grę o kartę (kupno → strona zestawu → lista → start sklepu → ekran główny, gra/koniec rundy → ekran główny), a na ekranie głównym pyta „Zamknąć grę?” Nie/Tak (w Łatce „Tak” = `wl-close`); pełny ekran wraca przy każdym stuknięciu, gdy się z niego wyszło) (v1.46: pełny ekran włącza się przy pierwszym stuknięciu w cokolwiek, nie tylko „Gramy”; w Łatce bez zmian — włącza go kafelek; iPhone Safari nie ma pełnego ekranu dla stron, gra działa normalnie) (v1.45: różowy przycisk sklepu obok „Dalej” na ekranie końca rundy) (v1.44: lista zestawów w sklepie ma strony po 9 kafelków z dużymi strzałkami i numerami zamiast przewijania) (v1.43: lektor w sklepie mówi o prezentach — 4 nowe klipy `sk_prez_*` w `lektor/teksty.txt`, do czasu nagrań czyta telefon) (v1.42: kupienie odkrywa prezenty — na stronie zestawu prezenty trzęsą się i otwierają, nowe rzeczy wyskakują z gwiazdkami i trafiają na listę) (v1.41: wszystkie 17 zestawów od razu widać, pierwsza rzecz każdego jest darmowa, stare biomy nie wracają na plansze; zagadka uśpiona, `?zestawy=zagadka` ją włącza) (nowy sklep: 17 zestawów ikon, odkrywanie rzeczy, zagadka, 14 klawiatur), stan z 2026-12-12.
- Osobna gra w katalogu `liczenie/`, dla dzieci 3–6 lat; działa też jako kafelek w menu Gry Łatki (`liczenie/?embed=1` w ramce).
- Artefakt claude.ai (osobny link) jest w stanie v1.23 i wymaga ponownej publikacji.

## Co jest w grze
- **Zadania:** dodawanie, odejmowanie, „czego brakuje”; poziom dobiera gra (zakres do 10 lub 20), bez powtórek w rundzie, runda 5 zadań.
- **Liczenie palcem** na głos, stopniowe zasłanianie owoców (chmurka), pomoc po pomyłkach, bez kar.
- **Gwiazdki:** niebieskie (5 = złota), złote (10 = różowa), różowe; w rundzie rosną (v1.38: początek niebieskie, środek mieszane, koniec złote); +2 złote za rundę; licznik-żetony w grze.
- **Lektor:** nagrane głosy (zestaw „pani”, 80 nagrań z ElevenLabs, sklejane w zdania), awaryjnie głos telefonu; tempo, „Test głosu”, wybór po dobrym wyniku. Brak nagrań „pana”.
- **Sklep (stary, 6 biomów + klawiatury)** — patrz sekcja „Sklep”.
- **Kupione rzeczy pojawiają się na planszach** (v1.22), a tło planszy to karta biomu rzeczy (3 tła na biom).
- **Panel rodzica** (kłódka): działania, poziom, zakres, głos, tempo, tło wokół gry, sklep (pokaż/ukryj, ceny „Tańsze”, zwrot zakupów), postępy, reset.
- **Ramka** z marginesami na kamerę i gesty, pełny ekran, tryb osadzony w Łatce (nagroda `wl-win`).
- Puchary są ukryte (zapis zostaje).

## Zestawy obrazków
Pixel art na siatce 29 w stylu delfina (gruby kontur, duże oczy 4×5, rumieńce). Arkusze podglądu: `propozycje/zwierzaki.html?g=<grupa>` i osobne strony. **Od v1.40 wszystkie zestawy z tabeli są w grze** (17 zestawów, 146 ikon; arkusze `assets/sklep/z_<id>.png` z `propozycje/eksport-zestawy.js`). Zestawy: Domowe, Rybki, Słodycze, Owoce, Safari, Ptaki, Zabawki, Warzywa, Kosmos, Zimowe pupile, Leśne, Instrumenty, Dalekie kraje, Woda i lód, Małe stworki, Zimowe skarby, Z ogrodu.

| Zestaw | Uwagi | Stan |
|---|---|---|
| Owoce (8), warzywa (8), kolejne 8 (truskawka, wiśnie, arbuz, ananas, borówki, burak, dynia, grzyb) | `?g=n_owoce`, `w8`, `w16`; ręcznie rysowane | zaakceptowane, nie w grze |
| Słodycze (12) | `slodycze.html` | zaakceptowane, nie w grze |
| Rybki (8) | `?g=ryby` | zaakceptowane, nie w grze |
| Zimowe pupile (8) | `?g=zima` | zaakceptowane, nie w grze |
| Zimowe skarby (12) | `zimowe-skarby.html` | zaakceptowane, nie w grze |
| Kosmos (8) | `?g=kosmos` | zaakceptowane, nie w grze |
| Zabawki (8) | `?g=zabawki` | zaakceptowane, nie w grze |
| Zwierzaki domowe (10, w tym 3 pieski) | `?g=dom` | w przeglądzie, nie w grze |
| Safari, Las, Dalekie kraje, Woda i lód, Małe stworki | `?g=safari\|las\|daleko\|woda\|stworki` | arkusze v1, nie w grze |
| Ptaki (8) | `?g=ptaki` | czeka na ocenę, nie w grze |
| Instrumenty (8, bez perkusji) | `instrumenty.html` | czeka na ocenę, nie w grze |
| Klawiatury (6 kolejnych: Kwiatkowa, Arbuzowa, Miodowa, Lodowa, Muzyczna, Dinozaurowa) | `klawiatury-2.html` | zaakceptowane, nie w grze |

**Stare zestawy (64 rzeczy w 8 biomach)** — wdrożone w sklepie: Pod wodą (przerysowane v1.39), Las, Plaża, Na wodzie, Powietrze, Boisko, Zima, Wieś. Zostaną schowane ze sklepu przy wdrożeniu nowych zestawów (kod, grafiki i zapisy zakupów zostają, nic się nie kasuje).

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
- **Plan nowego sklepu (wersja B, `SKLEP.md`):** zestaw = kafelek; od razu 4 rzeczy do kupienia, reszta to prezenty; gdy z widocznych zostaje 1 niekupiona, odkrywają się 2 kolejne; start sklepu pokazuje po 1 rzeczy z zestawu. Ceny zestawu 8: 1 nieb., 2 nieb., 1 zł., 2 zł. | 2 zł., 3 zł. | 1 róż., 2 róż. Zarobek ok. 7,5 złotej na rundę, zestaw ≈ 5 rund, 15 zestawów ≈ 4–7 tygodni. Raty (v1.51) zrobione.

## Do zrobienia / plan
- Zaakceptować Ptaki i Instrumenty, dokończyć Domowe i pozostałe zestawy zwierząt.
- Uwagi Arka po testach v1.40 (zagadka, tempo odkrywania, ceny, sylwetki); dźwięki klawiszy Muzycznej; nowe karty tła dla Instrumentów i Owoców (dziś karty Boisko/Wieś); Ptaki i Instrumenty jeszcze formalnie nieocenione.
- Nowe biomy ze starego planu: Dinozaury (Kosmos, Safari, Zabawki są już w arkuszach nowego stylu).
- Przerysować pozostałe stare biomy w stylu delfina (arkusze przed/po `propozycje/przed-po.html?b=<biom>`).
- Uwagi Arka do: v1.38/v1.39 (próg „środka rundy”, konik), ramki, lektora; nagrania „pana” w `lektor/pan/`.
- Decyzje: nagroda za różowe gwiazdy, powrót pucharów, „Moja kolekcja” (Etap 3), kopiowanie `../assets/` do `liczenie/assets/`.
- Hasło **„CZAS NA MALUCHY”**: etapy dla najmłodszych (Policz 1–5, Gdzie jest trójka, Daj 4 cukierki, Gdzie więcej; kafelki zamiast klawiatury). Nie kodować bez hasła. Hasło „SKLEP” — kolejny etap sklepu.
- Opublikować ponownie artefakt claude.ai.

## Jak aktualizować
Po każdej większej zmianie (nowa wersja gry, zaakceptowany lub wdrożony zestaw obrazków, zmiana cen czy zasad sklepu, nowa decyzja Arka) zaktualizuj ten plik: datę i wersję na górze, tabelę zestawów (stan „w grze”), sekcję Sklep i listę „Do zrobienia”. Szczegóły techniczne nadal idą do `CLAUDE.md`.

## Klipy lektora do nagrania (v1.43, ElevenLabs, zestaw „pani”, pliki `lektor/pani/<nazwa>.mp3`)
- `sk_prez_kup` — Kup te rzeczy, a prezenty się otworzą!
- `sk_prez_jedna` — Kup jeszcze jedną rzecz, a prezenty się otworzą!
- `sk_prez_otw` — Hura, prezenty się otworzyły!
- `sk_prez_pozn` — Ten prezent otworzy się później!
