# Lernspiel — Anleitung für die unabhängige Gegenprüfung

Du prüfst Fragen, die ein anderer geschrieben hat. Lies zuerst `ANLEITUNG.md` (gleicher Ordner): Zweck, Rangfolge der Lösungswege,
Quellen, Dateiformat, Qualitätsregeln, Schreibregeln, Prüfbefehl. Sie gilt auch für dich. Diese Datei sagt, **wie** du prüfst.

Worum es geht: In zwei Tagen ist das Testat. Der Student lernt die Lösungen mit diesem Spiel auswendig. Ein falscher Schlüssel,
eine zweite richtige Antwort oder eine falsche Begründung prägt ihm etwas Falsches ein. Eine zu leichte Frage prägt gar nichts ein.

## Reihenfolge (einhalten)

### 1. Blind lösen — bevor du die Lösungsdatei öffnest
- Lies das Aufgabenblatt und die maßgebliche Quelle der Teilaufgabe (Musterlösung, Tafelfotos, Korrektur — siehe ANLEITUNG, „Quellen“).
- Öffne dann `quiz/quiz_<id>.md`. Dort stehen die Fragen mit den vier Antworten A–D in gemischter Reihenfolge, ohne Kennzeichnung,
  ohne Begründungen, ohne den Aufschrieb. Manche Fragen beziehen sich auf frühere Zeilen des Aufschriebs, die du dort nicht siehst;
  die Lösung kennst du aber aus der Quelle.
- Notiere **je Frage**: welche Antwort du wählst und zu **jeder** der vier Antworten ein Urteil
  `richtig` / `falsch` / `vertretbar` (= für sich genommen auch richtig oder ein gültiger anderer Weg) / `unklar`.
  Rechne nach, wo Zahlen oder Ketten stehen (`py -X utf8 -c "…"`, `fractions`, Stichproben).
- Schreibe das Ergebnis nach `quiz/blind_<id>.txt` (eine Zeile je Frage). Erst **danach** `quiz/key_<id>.txt` und `lern_<id>.js` öffnen.

### 2. Abgleich
- Jede Frage, bei der deine Wahl vom Schlüssel abweicht oder bei der du mehr als eine Antwort `richtig`/`vertretbar` genannt hast,
  ist ein Befund. Kläre ihn an der Quelle: Ist der Schlüssel falsch? Ist eine falsche Antwort in Wahrheit richtig oder ein gültiger
  anderer Weg? Ist die Frage ohne Raten nicht entscheidbar? Dann **reparieren** (Frage schärfen, Antwort ersetzen), nicht wegdiskutieren.

### 3. Aufschrieb als Ganzes
Lies `ziel` und alle `s` in Reihenfolge wie eine abgegebene Lösung.
- `ziel` gibt die Aufgabe so wieder, wie sie auf dem Blatt steht (Voraussetzungen vollständig, Bezeichnungen des Blatts).
- Vollständig, lückenlos, jede Zeile mathematisch richtig, jede Variable eingeführt, Quantoren richtig, Voraussetzungen von
  zitierten Sätzen genannt, Schlusssatz/Antwortsatz vorhanden. Würde ein strenger Korrektor volle Punkte geben?
- Der Weg folgt der Rangfolge (Modul/Tutor vor eigenem Weg vor Abgabe). Folgt er einer Modul-/Tutor-Quelle, dann vergleiche Zeile
  für Zeile mit dem Original: Bezeichnungen, Reihenfolge, Konstanten. Abweichungen nur, wo das Original eine Lücke oder einen
  Druckfehler hat — und dann steht das in `qnote` oder im Merksatz `m` der Zeile.
- Kurz: keine Zeile, die man im Testat nicht schreiben würde. Aber auch kein Schritt, der zwei Gedanken auf einmal schenkt.

### 4. Jede Frage einzeln
1. `r` ist richtig und passt zu `s` (gleiche Aussage; `s` darf ausführlicher gesetzt sein).
2. Jede falsche Antwort ist **sicher** falsch: mathematisch falsch, logisch unzulässig, führt nachweislich nicht zum Ziel, oder ein
   belegter Formfehler. Prüfe das wirklich (Gegenbeispiel, Zahl einsetzen). „Wahr, aber hier nicht ausreichend“ ist nur dann eine
   zulässige falsche Antwort, wenn die Frage `f` so gestellt ist, dass das eindeutig durchfällt.
3. **Nie** wird als falsch geführt: ein gültiger anderer Weg · eine Fassung, die wörtlich in Musterlösung oder Tafelaufschrieb
   steht · eine Fassung, die der Korrektor in der Abgabe abgehakt hat · der Weg der ausführlichen Lösung der Seite (`hu47.js`).
   Einzige Ausnahme: Die Fassung enthält eine echte mathematische Lücke oder eine falsche Behauptung. Dann muss die Begründung die
   Lücke konkret benennen (Gegenbeispiel) und darf dazusagen, dass es im Original so stand.
4. Die Begründung `x[j][1]` stimmt, benennt den Fehler **dieser** Antwort konkret (möglichst Zahl/Gegenbeispiel) und verrät nicht
   mehr als nötig. Sie darf nicht selbst etwas Falsches behaupten.
5. **Schwierigkeit.** Mindestens zwei der drei falschen Antworten sind Beinahe-Treffer: gleicher Aufbau, gleiche Länge, gleicher
   Ton, Unterschied in einem Detail (Index, Vorzeichen, \(\le\) gegen \( < \), Quantorenreihenfolge, Voraussetzung, Startwert,
   Konstante, zitierter Satz). Offensichtlich absurde, viel kürzere oder sprachlich auffällige Antworten ersetzen.
   Keine Verräter: Die richtige Antwort ist nicht die einzige mit Begründung, nicht die längste, nicht die vorsichtigste.
   Die Frage `f` nennt die Antwort nicht schon selbst.
6. Wer die Lösung auswendig kann, beantwortet die Frage eindeutig. Wer sie nur ungefähr kennt, fällt herein.
7. `w` (Werkzeuge): das erste ist das Werkzeug, das die Zeile trägt (es bestimmt die Farbe); nur Schlüssel aus `werkzeuge.txt`.
   `ref`: nur Zeilen, die wirklich benutzt werden. `tag` bei Induktionen. `m` sparsam, richtig, hilfreich.

### 5. Feld `abw` (neu, optional, je Teil neben `quelle`)
`abw:R\`…\`` — **ein Satz**, nur wenn der Weg des Spiels sich von der ausführlichen Lösung der Seite (`hu47.js`) merklich
unterscheidet (anderes Beispiel, andere Abschätzung oder Konstante, anderer Aufbau, andere Reihenfolge der Schritte; nicht bei bloß
anderer Schreibweise). Der Satz sagt, **was** dort anders ist, sodass klar ist: beide Wege sind richtig. Beispiel:
`abw:R\`Die ausführliche Lösung schätzt mit \(\frac1n\) ab und wählt \(N>\frac1\varepsilon\); hier steht der Weg der Abgabe mit \(\frac4n\) und \(N>\frac4\varepsilon\).\``
Die Seite zeigt den Satz im Spiel und an der ausführlichen Lösung. Stimmen die Wege überein: kein `abw`.

## Festgelegt (nicht neu entscheiden)
- Rangfolge wie in ANLEITUNG. „Vom Korrektor abgehakt“ zählt als bestätigt, **wenn der Weg lückenlos ist**. Hat der abgehakte Weg
  eine echte Lücke (Zirkelschluss, unbewiesene Behauptung), gilt der lückenlose Weg; `quelle` ist dann `"eigen"`, `qnote` sagt es.
- `quelle:"fb"` darf bleiben, wenn der abgehakte Weg der Abgabe nur an einzelnen Zeilen berichtigt oder ergänzt wurde; `qnote`
  nennt dann, was berichtigt wurde.
- Modul-Konvention: \(\mathbb N\) enthält die \(0\). Steht in einer Musterlösung eine andere Zählweise, gilt die Konvention des
  Moduls und des Aufgabenblatts; ein Merksatz darf auf die Zählweise der Musterlösung hinweisen.
- Das Vorlesungsskript wird nicht geöffnet. Keine Nummern aus dem Skript, außer sie stehen in Aufgabe, Musterlösung oder an der Tafel.
- Namen und Matrikelnummern erscheinen nirgends.

## Arbeiten und melden
- Ändere direkt in `lern_<id>.js` (Werkzeug Edit; Format und Schreibregeln der ANLEITUNG einhalten). Nur dort und in `quiz/blind_<id>.txt`
  schreiben; im Kursordner nichts ändern. Kein Browser-Werkzeug.
- Nach den Änderungen: `py -X utf8 check.py lern_<id>.js` bis **0 FEHLER**; Warnungen ansehen und beheben, wo berechtigt.
- Ändere nur, was einen Grund hat. Gute Fragen bleiben, wie sie sind. Kein Umschreiben aus Geschmack.
- Melde am Ende je Teil: wie viele Fragen blind abwichen, jede Änderung (Frage, was, warum) und was offen bleibt
  (nur echte Zweifel, die jemand entscheiden muss). Kein Lob, keine Wiederholung dessen, was in Ordnung war.
