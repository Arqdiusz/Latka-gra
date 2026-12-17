# Zadania dla Perplexity

Instrukcja: wykonaj zadanie o statusie TODO, a wynik wpisz bezpośrednio do tego pliku pod sekcją `### WYNIK` (edytuj plik przez GitHub web editor — przycisk ołówka, potem "Commit changes"). Zmień status na DONE.

**Pozwolenie:** Arek (właściciel repo) wyraźnie zezwala agentowi na zapisanie wyniku od razu w tym pliku (commit na main). Nie pytaj o zgodę — wpisz wynik pod `### WYNIK`, zmień status na DONE i zrób commit.

---

## ZADANIE: badanie-gier-edukacyjnych
**Status:** DONE  
**Pytanie:** Jakie mechaniki nagradzania (gwiazdki, monety, odznaki, animacje) są najskuteczniejsze w grach edukacyjnych dla dzieci 3-6 lat? Wymień 3-5 konkretnych przykładów z istniejących gier (np. Khan Academy Kids, Endless Numbers, Montessori Math). Skup się na tym, co utrzymuje uwagę dziecka dłużej niż 5 minut.  
**Kontekst:** Gra "Wesołe liczenie" uczy liczb 1-10, ma sklep z zestawami ikon (kupuje się gwiazdkami), rundy z klawiszami numerycznymi.  
**Format odpowiedzi:** lista punktorów, po polsku, max 300 słów

### WYNIK:
- **Nagroda powiązana z celem nauki, nie "deszcz gwiazdek".** Analiza aplikacji dla przedszkolaków wykazała niższe oceny dla ogólnych efektów dźwiękowych i nadmiaru nagród niezwiązanych z nauką (np. gwiazdki zasypujące ekran). Lepsze są "naturalne" nagrody, np. po poprawnej odpowiedzi pojawia się to, co dziecko policzyło.
- **Endless Numbers (Originator):** każda liczba ma krótką animację z potworkami (np. cztery maluchy w wózku), która pokazuje sens liczby. Animacja jest nagrodą i nauką jednocześnie. Brak punktów, porażek i limitów, więc nie ma stresu i dziecko gra we własnym tempie. Dla "Wesołego liczenia": po rundzie krótka scenka z daną liczbą zamiast samej gwiazdki.
- **Khan Academy Kids:** postacie-przewodnicy, zbieranie przedmiotów i personalizacja avatara jako nagroda za ukończone aktywności. Daje to cel długoterminowy ponad pojedynczą rundę. Pasuje do Twojego sklepu z ikonami. Ceny w gwiazdkach powinny być niskie, aby pierwszy zakup był możliwy po 1-2 rundach.
- **Gamifikacja zamiast samego ćwiczenia:** w badaniu z 2024 r. dzieci wyżej oceniały aplikacje o silniejszym wątku growym (np. "Węże i drabiny") niż czyste ćwiczenie pisania cyfr. Liczy się sposób podania treści, nie sama treść.
- **Wyzwanie + zabawa podtrzymuje wytrwałość:** nagrody mają "zjeżdżać" w stronę wewnętrznej motywacji, a nie zastępować ją. Nadmierna pochwała po każdej akcji może osłabiać wewnętrzne zainteresowanie.
- **Wskazówki dla gry (powyżej 5 min):** krótkie rundy (5-10 zadań) z wyraźnym końcem, nagroda skalowana do wysiłku (większa za serię), brak kar za błąd (tylko łagodna zachęta), widoczny postęp do następnego zakupu w sklepie, zmienność animacji, by się nie nudziły.
- Źródła: PMC8916741 (Meyer i in., 2021), Computers in Human Behavior 2024 (S0747563224002292), Common Sense Media i Children and Media Australia (Endless Numbers), Edutopia.

---

## ZADANIE: ekonomia-gwiazdek-i-ceny
**Status:** DONE  
**Pytanie:** Jestem twórcą gry edukacyjnej dla dzieci 3-6 lat (nauka liczenia). Mam trzy rodzaje gwiazdek: niebieskie (łatwe, za każde zadanie), złote (za koniec rundy i serie), różowe (rzadkie, z wymiany złotych). Sklep ma przedmioty w różnych cenach. Jak optymalnie zabalansować ceny, żeby: (1) dziecko miało co kupić po 2-3 rundach, (2) rzadsze rzeczy były pożądane, (3) wymiana walut była motywująca? Podaj konkretne przykłady z badań lub innych gier.  
**Kontekst:** Dziecko zwykle ma 6-8 niebieskich gwiazdek do wydania. Aktualny rozkład cen (287 przedmiotów): tanie (1-3 niebieskie) 51 rzeczy, średnie (1-2 złote) 87, drogie (3+ złote lub różowe) 149. Brak rzeczy za 4-9 niebieskich. Arek rozważa wymianę 10 niebieskich = 1 złota. Pełna tabela cen: https://github.com/Arqdiusz/Latka-gra/blob/main/liczenie/ceny/tabela-cen-v1.112.md  
**Format odpowiedzi:** po polsku, max 400 słów, lista punktorów z konkretnymi rekomendacjami liczbowymi

### WYNIK:
- **Wymiana 10 nb = 1 zł jest za droga.** Dziecko ma po 2-3 rundach 6-8 niebieskich, więc nie wymieni ich ani razu, a wymiana nie będzie motywować. Rekomendacja: 5 niebieskich = 1 złota (liczenie piątkami, pasuje do palców jednej ręki). Dziecko wymienia już po ok. 3-4 rundach i widzi efekt. Wymiana ma wymagać minimum matematyki, np. "trzy za jedno" (badania nad token economy w przedszkolach).
- **Złote → różowe: 3 zł = 1 ró.** Trzy puste sloty do wypełnienia dziecko policzy samo. Nie używaj losowych przeliczników u 3-6-latków; przewidywalność jest ważniejsza niż element hazardu.
- **Wypełnij lukę 4-9 nb.** Dziś jest skok od 3 nb do 1 zł. Dodaj ceny 4, 5 i 6 nb (np. 3-4 przedmioty na zestaw zamiast samych 1-2 nb). Cel: po 2-3 rundach (6-8 nb) dziecko stać na 1-2 rzeczy.
- **Cel rozkładu cen (z 287 rzeczy):** tanie 1-3 nb ok. 25% (ok. 70), średnie 4-6 nb lub 1-2 zł ok. 40% (ok. 115), drogie 3+ zł ok. 20% (ok. 55), różowe ok. 15% (ok. 45). Dziś 52% katalogu to "drogie"; zbyt wiele rzeczy poza zasięgiem dziecka zniechęca.
- **Różowe tylko 1-3 ró** (w tabeli już tak jest), ale ogranicz ich liczbę i zróżnicuj nagrodę: animowane, z dźwiękiem, wyróżniająca ramka. Wartość różowej wynika z tego, co daje, nie tylko z ceny.
- **Widoczny cel:** pokaż w sklepie rzadki przedmiot z paskiem postępu (puste sloty na gwiazdki). Khan Academy Kids stosuje długoterminowe cele (kolekcjonowanie, personalizacja), a Endless Numbers nagradza animacją zamiast punktów.
- **Ekonomia gier (źródła/ujścia):** zasada "motywowanej obfitości": dość, by kupować regularnie, za mało, by kupić wszystko naraz. Zasypanie gwiazdkami obniża wartość nagrody, więc modeluj zarobki na rundę w arkuszu i sprawdź, w którym dniu każdy przedmiot staje się osiągalny.
- **Stare zestawy:** 8 starych zestawów (nie wracają na plansze) ma identyczny układ cen 1-2 nb, 1-3 zł, 1-2 ró. Nie wliczaj ich do balansu, a w statystykach liczb przedmiotów policz tylko aktywne.
- **Test:** zmierz na dzieciach mediany zarobku po 3 rundach i pierwszy zakup. Cel: pierwszy zakup po 1-2 rundach, pierwsza wymiana po 3-4, pierwsza różowa po ok. 10-12 rundach.
- Uwaga: liczby to punkt wyjścia z ogólnych zasad, nie sprawdzone wartości dla tej grupy wiekowej.

---

## ZADANIE: proporcja-rzeczy-za-rozowe
**Status:** TODO
**Pytanie:** W grze edukacyjnej dla dzieci 3-6 lat są trzy waluty: niebieskie gwiazdki (zdobywane najłatwiej), złote (5 niebieskich = 1 złota), różowe (10 złotych = 1 różowa; zdobywa się je najciężej). Obecny rozkład 287 rzeczy w sklepie (v1.115): za niebieskie 97, za złote 98, za różowe 92. Arek chce, żeby rzeczy za różowe było mniej, a za złote stosunkowo więcej. Jak dobrać proporcje i ceny w trzech walutach, żeby (1) dziecko regularnie dostawało cel w zasięgu, (2) rzadkie różowe nagrody były wyjątkowe, ale nie frustrująco odległe, (3) sklep nie wydawał się pusty? Podaj rekomendowany podział (np. w procentach i liczbie rzeczy) oraz drabinkę cen w każdej walucie, z przykładami z innych gier lub badań.
**Kontekst:** Pełna tabela cen: https://github.com/Arqdiusz/Latka-gra/blob/main/liczenie/ceny/tabela-cen-v1.115.md; wcześniejsze zalecenia: zadanie ekonomia-gwiazdek-i-ceny w tym pliku.
**Format odpowiedzi:** po polsku, max 400 słów, lista z konkretnymi liczbami

### WYNIK:
*(Perplexity wpisuje tutaj odpowiedź)*
