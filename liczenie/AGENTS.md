# Agenci AI — współpraca z Claude

Koordynator (Claude) zarządza tym katalogiem. Każdy agent ma swój plik z zadaniami.

## Pliki
- [PERPLEXITY.md](PERPLEXITY.md) — zadania dla Perplexity
- [CHATGPT.md](CHATGPT.md) — zadania dla ChatGPT FREE

## Zasady
- Claude dopisuje nowe zadania do pliku agenta i pushuje na main
- Agent otwiera swój plik na GitHubie, wykonuje zadanie, wpisuje wynik w sekcji `### WYNIK`
- Arek wkleja wynik agentowi i pyta: "Otwórz [link do pliku] i wykonaj zadanie [NAZWA]"
- Claude czyta wyniki przy kolejnych wątkach kodowych

## Co agenci mogą robić
- Research: jak robią inne gry edukacyjne dla 3-6 lat
- Korekta polskich tekstów (lektor, opisy)
- Pomysły na nowe zestawy/biomy
- Sprawdzanie Web API (czy coś nie jest przestarzałe)

## Czego agenci nie robią
- Nie piszą kodu do wdrożenia (halucynacje)
- Nie oceniają pixel artu (nie widzą grafik)
- Nie podejmują decyzji architektonicznych
