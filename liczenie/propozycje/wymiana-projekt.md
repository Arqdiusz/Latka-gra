# Wymiana gwiazdek w sklepie — projekt (etap 1, bez zmian w kodzie)

Stan: v1.54+ (`XCHG_B = 3`, `showXchg`, `exchange()` w `liczenie.js`; przycisk `.buyXchg` w okienku zakupu).
Zasady Arka: wymiana tylko w sklepie, 1 złota = 3 niebieskie (złotą zdobywa się za 5), te same reguły we wszystkich biomach, czytelne dla 6-latka (ikony, animacja, lektor, minimum tekstu).

## Co jest dziś
- Przycisk „złota ➜ 3 niebieskie” pojawia się TYLKO w okienku zakupu, gdy brakuje niebieskich i jest ≥1 złota.
- Lektor wspomina o wymianie przy braku gwiazdek (`V_WYMIANA`).
- Braki: dziecko, które nie wejdzie w okienko, nie wie, że wymiana istnieje; „➜” nie mówi nic o stracie ani zysku; nic nie pokazuje, że po wymianie starczy na zakup.

## Pomysł przewodni
Nie pokazujemy „straty”, tylko **„złota pęka na 3 niebieskie”** — dziecko widzi zysk: 1 gwiazdka zamienia się w kilka. Nigdy nie pokazujemy liczby „5”, „2 stracone” ani przeliczania. Reszta niebieskich po zakupie zostaje w portfelu (widać, że nic nie przepada).

## (1) Odkrywanie wymiany
1. **Przycisk w okienku zakupu** (jest) — wzmocnić: wyraźna ramka, złota gwiazdka z „pęknięciem” ➜ 3 niebieskie, delikatne pulsowanie. Gdy po wymianie będzie można kupić, dodatkowo zielony znaczek ✔ na przycisku (podpowiedź „tu się opłaca”).
2. **Dotknięcie złotej gwiazdki w portfelu (na pasku sklepu)** otwiera dymek: złota ➜ 3 niebieskie + lektor. Działa w każdym biomie jednakowo, także gdy nic nie jest otwarte.
3. **Pierwsze spotkanie**: gdy dziecko po raz pierwszy ma złotą, a brakuje niebieskich, okienko robi pokaz: złota sama „pęka” (bez dotykania), lektor tłumaczy; kolejny raz tylko krótka zachęta. Flaga `D.xchgSeen`.
4. **Gdy brakuje niebieskich, a złotych brak** — przycisku nie ma, lektor mówi tylko o zbieraniu (jak dziś; nie kusimy czymś niedostępnym).

## (2) Wygląd i animacja
- Przycisk: `[ ★złota ]  ➜  [ ★ ★ ★ niebieskie ]`, wszystko ikonami; ✔ gdy wystarczy na zakup.
- Po stuknięciu: (a) złota leci z portfela do środka przycisku (jak dziś), (b) **„pęknięcie”**: błysk, 2–3 iskry, lekki obrót i powiększenie, dźwięk `magic` + dzwoneczek, (c) 3 niebieskie wylatują po kolei do portfela z rosnącym tonem (jak dziś `tick(5+k*3)`), każda z małym podskokiem licznika, (d) na końcu krótkie „brawo” (konfetti 6–8 sztuk, bez kart i okienek).
- Jeśli po wymianie starcza na zakup: przycisk „Kupuję!” miga na zielono, lektor zachęca.
- Całość ≤ 2,5 s, bez blokowania przycisku ✕ (wyjście bez skutków).
- Liczba niebieskich w portfelu nigdy nie przekracza 4 (jak dziś, `xchgGet`) — gdy portfel prawie pełny, wymiana daje mniej niż 3; wtedy ikona pokazuje faktyczną liczbę gwiazdek (uczciwie), lektor nadal mówi „niebieskie gwiazdki”, bez liczby.

## (3) Wymiana odwrotna i „strata” — opcje
| Opcja | Opis | Plusy / minusy |
|---|---|---|
| A (rekomendacja) | Zostaje 1 złota → 3 niebieskie; odwrotnie tylko automatycznie (5 niebieskich → 1 złota, jak dziś). | Zgodne z decyzją Arka, żadnej ręcznej „straty”; zero nowych reguł. |
| B | Dodatkowa wymiana 5 niebieskich → 1 złota na życzenie. | Zbędne: dzieje się samo; ryzyko pomyłek. |
| C | Wymiana 1 złota → 5 niebieskich (bez straty). | Łamie zasadę Arka (3=1) i ekonomię cen; odrzucone. |
| D | „Bonus pierwszej wymiany” (+1 niebieska, tylko raz). | Miłe, ale niespójne („te same zasady wszędzie”); nie polecam. |

Rekomendacja: **A**. Strata znika z oczu dzięki (a) komunikatowi „pęka na 3” zamiast „kosztuje”, (b) zostawieniu reszty w portfelu, (c) ✔ tylko wtedy, gdy wymiana naprawdę pozwala kupić (dziecko nie wymienia „na zapas”, więc nie ma poczucia straty).

## (4) Teksty lektora (do dopisania w `lektor/teksty.txt` przy wdrożeniu)
```
sk_wym_pokaz1 | Patrz! Złota gwiazdka pęka na trzy niebieskie!
sk_wym_pokaz2 | Złota gwiazdka zamienia się w niebieskie. Stuknij!
sk_wym_zacheta1 | Możesz wymienić złotą gwiazdkę na niebieskie!
sk_wym_zacheta2 | Masz złotą gwiazdkę? Zamień ją na niebieskie!
sk_wym_zacheta3 | Stuknij strzałkę, a złota pęknie na niebieskie.
sk_wym_start | Pęka!
sk_wym_koniec1 | Hura! Masz niebieskie gwiazdki!
sk_wym_koniec2 | Brawo! Teraz możesz kupować!
sk_wym_stac | Teraz ci wystarczy! Stuknij kupuję!
sk_wym_portfel | Złota gwiazdka zamienia się w trzy niebieskie.
```
(Teksty bez liczby „pięć” i bez słowa „strata”; „trzy” tylko przy pokazie.)

## (5) Szkic układu okienka zakupu
```
┌──────────────────────────────┐
│                         [✕]  │
│            [ obrazek ]       │
│            nazwa rzeczy      │
│        cena: ☆ ☆ ☆ (puste)   │
│  ┌────────────────────────┐  │
│  │ ★(złota) ➜ ★ ★ ★ (nieb.) │ ✔ ← gdy starczy│
│  └────────────────────────┘  │   (pulsuje, ramka niebieska)
│        [ Kupuję! / Zbieram ] │
└──────────────────────────────┘
Pasek sklepu:  [dom]  ★3(nieb.)  ★1(złota ← stuknij = dymek)  ★0(różowa)
Dymek z portfela:  ( ★złota ➜ ★★★ niebieskie )  + lektor sk_wym_portfel
```

## Wdrożenie (etap 2, po akceptacji)
1. CSS/HTML: wzmocnić `.buyXchg`, dodać ✔ i dymek `.xchgTip` w pasku.
2. JS: dotyk złotej w portfelu → dymek; `D.xchgSeen` + pokaz; animacja „pęknięcia” w `exchange()`; ✔ gdy `D.blue + xchgGet() >= wymagane`.
3. Lektor: nowe klucze do `teksty.txt` + warianty (`vary`).
4. Test Playwright (360 i 390 px), zrzut przed/po, podbić wersję, STATUS.md.
