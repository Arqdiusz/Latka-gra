# Mój mały jamniczek (Łatka)

Polska gra w stylu tamagotchi z pikselowym jamnikiem — dla małych dzieci (PEGI 3). Działa w przeglądarce (Canvas 2D),
bez bibliotek i bez budowania: zwykłe pliki, publikowane z gałęzi `main` na GitHub Pages.
**https://arqdiusz.github.io/Latka-gra/**

## Uruchomienie lokalnie
```
python3 -m http.server 8793      # w katalogu głównym repozytorium
# otwórz http://localhost:8793/
```

## Układ katalogów
| Katalog | Zawartość |
|---|---|
| `index.html`, `css/style.css` | strona i style (czcionki osadzone, bez Google Fonts) |
| `js/` | kod gry: `game-*.js` (rdzeń gry podzielony tematycznie, wczytywany w tej kolejności co w `index.html`), `loader.js` (ekran startowy), `minigame-*.js` (gry), `event-*.js`, `arc-carousel.js` (koło menu), … |
| `assets/sprites/` | arkusze animacji pieska i zwierząt, piłki, bańki, szmatka, kupka — **WebP** |
| `assets/sprites/feed/` | karmienie „Miska pieska”: klatki pieska przy misce (dog1–9), worki karmy — **PNG** 1:1 (poprawki łap: `python3 source/feed/popraw-klatki.py`, REGULY §82) |
| `assets/sprites/drink/` | picie: dawne klatki picia a01 (5, 6, 11, 12) **bez wrysowanej miski** — w grze podmieniają klatki arkusza, miskę rysuje kod — **PNG** 1:1 (`python3 source/drink/oczysc-klatki.py`, REGULY §90) |
| `assets/ui/` | atlas ikon |
| `assets/icons/`, `manifest.webmanifest` | ikona gry na ekranie głównym telefonu („Jamniczek”) i faviconka |
| `assets/backgrounds/` | `rooms/` (tła pokoi 768×2136), `games/` (łąka gier), `start-sky/lawn` (ekran startowy) |
| `assets/fonts/` | Ranchers, Baloo 2, Quicksand (+ licencje OFL) |
| `data/config.json` | ścieżki grafik, ikony, ramki animacji (`meta`), środki dymków |
| `data/puzzle.json`, `assets/puzzle/` | lista i pliki obrazków puzzli — gry „Puzzle” (łatwe 4/9/16 kawałków i trudne przesuwanie) oraz naprawy naczynia (dodaje `tools/puzzle-dodaj.py`) |
| `data/animations/` | ustawienia animacji z edytora (klatki, presety, `szkielet.json` = punkty łap) |
| `source/` | **źródłowe PNG** (z tych powstają pliki w `assets/`), pełne czcionki |
| `tools/` | edytor animacji, `png-to-webp.py`, `puzzle-dodaj.py`, `make-icons.py`, `szkielet.py`, `tlo-gry.py` |
| `docs/` | `REGULY.md` (zasady i dziennik zmian), `AUDYT.md` (audyt z 27.11.2026) |
| `archive/` | stare, nieużywane pliki (workflow, prototyp koła, stare arkusze) — zostają jako archiwum |

## Nowa lub zmieniona grafika
1. PNG wrzuć do `source/…` (te same podkatalogi co dotąd).
2. `python3 tools/png-to-webp.py` — bezstratna konwersja do `assets/…` (nowy plik dopisz do `MAP` w skrypcie).
3. Jeśli podmieniasz plik o tej samej nazwie: podbij `window.ART_V` w `index.html` (inaczej przeglądarki zostaną przy starej kopii).

### Nowy obrazek do puzzli („Naprawiamy naczynie”)
Jedno polecenie, w kodzie nic się nie zmienia: `python3 tools/puzzle-dodaj.py arkusz.png --nazwy a,b,c,d --skorupy 0,1,2,3`
(arkusz z **różowymi liniami** tnie sam; pojedynczy obrazek: `plik.png --nazwa kotek --skorupy 1`). Powstaje
`source/puzzle/<nazwa>.png`, `assets/puzzle/<nazwa>.webp` i wpis w `data/puzzle.json`. Szczegóły: `docs/REGULY.md` §74.

## Wersje
Numer wersji jest w `<title>` w `index.html`, a `?v=NNN` przy skryptach/stylach wymusza pobranie nowego kodu. Zasady pracy,
dziennik zmian i opisy mechanik: `docs/REGULY.md`.
