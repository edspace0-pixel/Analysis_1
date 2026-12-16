# -*- coding: utf-8 -*-
"""Baut website_data/lern47.js aus den Einzeldateien lern_<id>.js (Reihenfolge der Aufgaben). Aufruf: py -X utf8 build.py [id ...]"""
import io, os, sys, re
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "lern47.js")
ORDER = ["h4a1","h4a2","h4a3","h5a1","h5a2","h5a3","h5a4","h6a1","h6a2","h6a3","h6a4","h7a1","h7a2","h7a3","h7a4"]
ids = sys.argv[1:] or ORDER
head = """/* =========================================================================
   LERNSPIEL „Durchklicken“ — Fragen zu Hausübung 4–7 (Testat 2). Je Aufgabe ein Block window.LERN[id]; index.html baut daraus #/lernen.
   Je Teil (Schlüssel wie bei den Aufgaben, ein einziger Teil = ""): quelle ("ml" Musterlösung · "tafel" Tafelaufschrieb ·
   "fb" vom Korrektor bestätigter Weg der Abgabe · "eigen" eigene Ausarbeitung), qnote?, abw? (ein Satz, wenn der Weg von der
   ausführlichen Lösung abweicht), ziel (steht von Anfang an im Aufschrieb),
   schritte[{ art: weg|zeile|grund|form, f: Frage, r: richtige Antwort, x: [[falsche Antwort, warum falsch] × 3],
              s: Zeile im Aufschrieb, w?: Werkzeuge (erstes = Farbe der Zeile), ref?: frühere Zeilen (Nummer oder "Z") → Pfeil am Rand,
              tag?: IA|IV|IS, m?: Merksatz }].
   Die Seite mischt die Antworten bei jedem Durchgang — nie auf Reihenfolge oder andere Antworten verweisen.
   Schreibregeln wie in hu47.js (R`…` ohne Backtick, nie $ vor {, in Formeln nach < ein Leerzeichen). NICHT VON HAND ÄNDERN: Diese Datei wird gebaut. Quelle sind website_data/lern/lern_<id>.js; dort ändern, mit check.py prüfen,
   dann build.py. Regeln: lern/ANLEITUNG.md, lern/PRUEFEN.md, WORKFLOW.md.
   ========================================================================= */
"""
parts = []
for i in ids:
    p = os.path.join(HERE, "lern_%s.js" % i)
    if not os.path.exists(p): print("fehlt:", i); continue
    s = io.open(p, encoding="utf-8").read().strip()
    s = re.sub(r"^/\*.*?\*/\s*", "", s, count=1, flags=re.S)          # Kopfkommentar der Einzeldatei weglassen
    parts.append("/* ---------- %s ---------- */\n%s\n" % (i, s))
io.open(OUT, "w", encoding="utf-8", newline="\n").write(head + "\n" + "\n".join(parts))
print("lern47.js:", len(parts), "Aufgaben,", sum(len(x) for x in parts), "Zeichen")
