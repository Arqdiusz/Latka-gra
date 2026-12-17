# Wymiana gwiazdek w sklepie — projekt v2 (kurs 5 = 1, etap 1, bez zmian w kodzie)

Decyzja Arka (2026-12-17): dziecko słyszy **zawsze to samo: 5 niebieskich = 1 złota**, w obie strony. Wymiana „1 złota = 3 niebieskie” (v1.54, `XCHG_B = 3`) znika. Powód: sprzeczne komunikaty (5 → złota w grze, 1 złota → 3 w sklepie).

## Problem
Portfel mieści najwyżej 4 niebieskie (`BLUE_N = 5`: piąta zamienia się w złotą). Wymiana 1 zł → 5 nb wprost zderza się z limitem.

## Rozwiązanie: „dopłata w locie”
Wymiany nie ma jako osobnej czynności. Jest **zakup złotą**: gdy dziecko kupuje rzecz za niebieskie, brakuje mu niebieskich i ma ≥1 złotą, w okienku pojawia się przycisk `★ ➜ ★★★★★`. Po stuknięciu:
1. złota leci do środka okienka i **pęka na 5 niebieskich**,
2. tyle niebieskich, ile brakowało do ceny, zostaje na cenie (rzecz kupiona),
3. **reszta wraca do portfela** (fruwa po kolei do licznika).

Rachunek: niech `b` = niebieskie w portfelu, `c` = pozostała cena (cena − wpłacone raty), `b < c ≤ 3`. Po zakupie w portfelu `b + 5 − c`. Ponieważ `b < c`, wynik ≤ 4, więc **limit nigdy nie jest przekroczony i nic nie przepada**. Przykłady: cena 3, b=1 → zostaje 3; cena 2, b=0 → zostaje 3; cena 1, b=0 → zostaje 4.
Wymiany „na zapas” nie ma (dziecko nie rozmienia bez zakupu), więc nie ma drugiego kursu do tłumaczenia.

## Spójne komunikaty (wszędzie ta sama liczba 5)
- Licznik niebieskich w portfelu: `x/5` (jest).
- Na przycisku: jedna złota ➜ pięć niebieskich (ikony 1 + 5).
- Lektor: „Złota gwiazdka to pięć niebieskich.” Nigdy „trzy”.
- Stały znaczek w pasku sklepu (ikony, bez czytania): ★ = ★★★★★, dotknięcie odtwarza lektora.
- Zarobek w grze: 5 nb → złota sama (jak dziś), lektor mówi to samo zdanie.

## Odkrywanie
1. Przycisk w okienku zakupu (jak dziś, wzmocniony ramką), ✔ zawsze (zakup jest zagwarantowany, bo 5 ≥ każda cena nb).
2. Dotknięcie złotej w portfelu: dymek `★ = ★★★★★` + lektor.
3. Pierwszy raz (`D.xchgSeen`): złota sama „pęka” w okienku, lektor tłumaczy; potem tylko zachęta.
4. Brak złotych i niebieskich: przycisku nie ma, lektor mówi o zbieraniu.

## Animacja (≤ 2,5 s, ✕ działa zawsze)
Złota z portfela → środek okienka, błysk + `sfx.magic` → 5 niebieskich wylatuje; pierwsze `c−b` leci na cenę (znika w rzeczy), pozostałe do portfela z rosnącym tonem → „Kupuję” kończy się zwykłym zakupem (brawo, bez kart).

## Teksty lektora (do `lektor/teksty.txt` przy wdrożeniu)
```
sk_wym_pokaz1 | Patrz! Jedna złota gwiazdka to pięć niebieskich!
sk_wym_zacheta1 | Masz złotą gwiazdkę? Zapłać nią, a reszta wróci do ciebie!
sk_wym_zacheta2 | Stuknij złotą gwiazdkę, a pęknie na pięć niebieskich.
sk_wym_portfel | Jedna złota gwiazdka to pięć niebieskich.
sk_wym_reszta | Reszta niebieskich wraca do ciebie!
sk_wym_start | Pęka!
sk_wym_koniec1 | Hura! Kupione!
```

## Zmiany w kodzie (etap 2, po akceptacji)
- `liczenie.js`: usunąć `XCHG_B`, `xchgGet`; `showXchg` pokazuje się, gdy `costCol==="b"`, `!canBuy`, `D.bar>=1`; `exchange()` robi dopłatę w locie (D.bar--, `need = nOf(c) − paidOf(it) − D.blue`, D.blue = D.blue + 5 − need… i oznacza zakup jak `buy`), animacja 5 gwiazdek, reszta do portfela.
- `V_WYMIANA` (linia ~336) przepisać na „pięć”; `lektor/teksty.txt`: zmienić `sk_wymiana` („trzy niebieskie” → „pięć niebieskich”), dopisać klucze wyżej.
- Dokumentacja do poprawki: `CLAUDE.md` (linia 36, `XCHG_B = 3`), `STATUS.md` (v1.54), `SKLEP.md`, nowy wpis w STATUS.
- Zadanie `komunikat-wymiany-gwiazdek` w `CHATGPT.md`: teksty „trzy” zastąpić „pięć” (do uaktualnienia przy zleceniu).
- Test Playwright (360/390 px): b=0..4 × cena 1..3 × raty; asercje: b_po ≤ 4, suma „wartości” (5·zł + nb) zmienia się dokładnie o cenę.

## Ryzyka
- Dziecko może uznać, że „zapłaciło za dużo”: dlatego reszta ma być widoczna i głośna (animacja, lektor).
- Rzeczy za złote nadal płaci się złotymi (bez przeliczeń); nie mieszamy kursów.
