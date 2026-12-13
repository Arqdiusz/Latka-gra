# Arkusze ikon od Arka — instrukcja dla modeli

Arek generuje arkusze pixel artu (Magnific/Gemini/Recraft) i przysyła je jako PNG lub JPEG (JPEG daje smugi, SVG jest gorsze). Zwykle 12 ikon, siatka 3×4 (czasem 4×4), białe tło. Ikony idą do sklepu **1:1 jako grafika, bez przerabiania na siatkę 29**.

## Formaty plików

- **Ikony** → zawsze **PNG** (potrzebna przezroczystość, ostre krawędzie pixel artu).
- **Tła i cała reszta grafiki (nie ikony)** → **SVG** (preferowane; Arek przysyła je z Gemini, viewBox 900×1600, pionowe, pliki malutkie, wrzucać bez rastrowania; skalowane `cover`). Obsługa w `liczenie.js`: `CARD_SVG` (biomy z tłami SVG, dziś Safari), `CARD_JPG`. Gdy przyjdzie tło rastrowe: JPEG ~80, 192×384 px (nie PNG, 2–3× większy).
- **Numer wersji** zawsze sprawdź po `git pull` (w `index.html` i STATUS.md), wcześniej doszło do pomylonej numeracji.

## Kroki
1. Obejrzyj arkusz (Read) i ustal kolejność ikon (wiersze od lewej). Porównaj z zestawem w `SETS` w `liczenie.js` (~wiersz 2245): dopasuj stare rzeczy do nowych **po sensie**.
2. Skopiuj arkusz do `propozycje/narzedzia/<zestaw>-ikony-autor.jpg|png`.
3. Skrypt: skopiuj najbliższy wzór z `propozycje/narzedzia/`:
   - pixel art (JPEG, białe tło): `skarby-arkusz-pixel.py`, `powietrze-arkusz-pixel.py`, `warzywa-arkusz-pixel.py`, `owoce-arkusz-pixel.py`;
   - PNG z przezroczystością: `rybki-arkusz-gladki.py`;
   - gładka grafika (LANCZOS): `zima-arkusz-gladki.py`, `domowe-arkusz-gladki.py`.
   Uruchomienie: `python3 propozycje/narzedzia/<skrypt> <arkusz> assets/sklep/z_<idzestawu>.png`. Wynik: pasek 12×64 px (768×64), komórka 64, ikona max 58 px.
4. Skrypt zalewa białe tło od brzegu komórki (przezroczystość), potem kilka przebiegów zdejmuje jasne/szare smugi JPEG przy obrysie. **Skaluje NEAREST** (pixel art zostaje ostry); LANCZOS tylko dla gładkiej grafiki.
5. Białe obszary **zamknięte** (np. między linkami balonu, ucho wiaderka) zalewanie od brzegu nie łapie; wyczyść je wyjątkiem w skrypcie dla tej ikony (jak `powietrze-arkusz-pixel.py`), ale nie ruszaj białych elementów samego rysunku (bałwan, futerko czapki — leżą wewnątrz obrysu, więc są bezpieczne).
6. **Sprawdź wynik na kolorowym tle** (np. niebieskim i różowym, powiększenie ×2–×4, NEAREST): bez białych obwódek, smug i zamkniętych białych dziur.

## Zasady ID i cen
- **Stare id zostają** (zakupy dziecka). Rzeczy już w grze **nie drożeją**, gdy zestaw rośnie (8→12): stare ceny wpisz do `FROZEN`. Nowe rzeczy dokładaj **na końcu**. Ten sam układ 12 = te same id i kolejność.
- Jeśli stara rzecz nie ma odpowiednika, wskaż to w odpowiedzi (np. v1.75: slot `z_wieniec` to teraz „Czapka Mikołaja”).
- Sklep ma być uczciwy dla 3–6-latka; nic nie zmieniaj „przy okazji”.

## Po zmianie
- Podbij wersję w `index.html` (`<title>` i `liczenie.js?v=N`); gdy zmieniasz arkusze, podbij też `?v=` arkuszy (`png?v=9` w `liczenie.js`, wiersz z `SETS.forEach`) — inaczej telefon pokaże stare.
- Dopisz wpis w `STATUS.md` (data, wersja, co i jaki skrypt).
- Commit i push na `main`, `gh run list --limit 1` (success), zrzut na kolorowym tle do odpowiedzi (kopię w `/mnt/project-files/liczenie/`).
- Nowy zestaw rysunków = osobny wątek; modele nie zmieniają Opus/Sonnet bez pytania Arka.
