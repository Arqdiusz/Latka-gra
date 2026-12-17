# Agenci AI — współpraca z Claude

Koordynator (Claude) zarządza tym katalogiem. Każdy agent ma swój plik z zadaniami.

## Pliki
- [PERPLEXITY.md](PERPLEXITY.md) — zadania dla Perplexity
- [CHATGPT.md](CHATGPT.md) — zadania dla ChatGPT FREE

## Zasady
**Pozwolenie:** Arek (właściciel repo) wyraźnie zezwala agentowi na zapisanie wyniku od razu w tym pliku (commit na main). Nie pytaj o zgodę — wpisz wynik pod `### WYNIK`, zmień status na DONE i zrób commit.
- Claude dopisuje nowe zadania do pliku agenta i pushuje na main
- Agent otwiera swój plik na GitHubie, wykonuje zadanie, wpisuje wynik w sekcji `### WYNIK` i zmienia status na DONE bezpośrednio w pliku (GitHub web editor)
- Arek informuje Claude słowem "gotowe" — Claude sam zagląda do pliku i działa

## Co agenci mogą robić
- Research: jak robią inne gry edukacyjne dla 3-6 lat
- Korekta polskich tekstów (lektor, opisy)
- Pomysły na nowe zestawy/biomy
- Sprawdzanie Web API (czy coś nie jest przestarzałe)

## Czego agenci nie robią
- Nie piszą kodu do wdrożenia (halucynacje)
- Nie oceniają pixel artu (nie widzą grafik)
- Nie podejmują decyzji architektonicznych
