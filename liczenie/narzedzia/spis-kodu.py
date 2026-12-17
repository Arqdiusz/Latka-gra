#!/usr/bin/env python3
"""Spis sekcji i funkcji liczenie.js / liczenie.css z numerami linii (do MAPA-KODU.md).
Użycie: python3 liczenie/narzedzia/spis-kodu.py [-f]  (bez -f: sekcje + funkcje; -f tylko funkcje)"""
import re, sys, os
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
js = open(os.path.join(d, "liczenie.js"), encoding="utf-8").read().split("\n")
sec = re.compile(r"^\s{0,2}//\s*(═{3,}|─{3,}|={3,}|-{3,})")
fn = re.compile(r"^\s{0,4}(?:async\s+)?function\s+([A-Za-z_$][\w$]*)")
top = re.compile(r"^(?:const|let|var)\s+([A-Za-z_$][\w$]*)")
only_f = "-f" in sys.argv
for i, l in enumerate(js, 1):
    m = fn.match(l)
    if m: print(f"{i:5} fn  {m.group(1)}"); continue
    m = top.match(l)
    if m and not only_f: print(f"{i:5} var {m.group(1)}"); continue
    if not only_f and sec.match(l) and i + 1 < len(js):
        print(f"{i:5} ### {js[i].strip(' /')[:70]}")
