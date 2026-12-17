# Lernspiel „Durchklicken“ — Anleitung für das Schreiben und Prüfen der Fragen

## Wozu
Analysis 1, Uni Stuttgart. Im **Testat 2** (18.12.2026) werden Aufgaben der Hausübungen 4–7 **genau so abgefragt, wie sie in der
Hausübung dran waren**. Der Student will die Lösungen deshalb auswendig können — bis ins Detail.
Das Lernspiel: Zu jeder Teilaufgabe klickt man sich Schritt für Schritt durch die Lösung. Pro Schritt gibt es **4 Antworten**,
genau eine ist richtig. Wählt man richtig, wird die Zeile in den Aufschrieb geschrieben und die nächste Frage erscheint. Wählt man
falsch, erscheint die Begründung, **warum** diese Antwort falsch ist. Am Ende steht der komplette, kurze Aufschrieb da.

Wunsch des Studenten (sinngemäß): Das Spiel soll **absichtlich schwer** sein. Die falschen Antworten dürfen nicht trivial
erkennbar sein; sie sollen der richtigen sehr ähnlich sein oder einen plausiblen falschen Weg einschlagen, sodass man sich alle
Details einprägen muss. Zu jeder falschen Antwort gehört eine Begründung. Der Aufschrieb soll **kurz, präzise und übersichtlich** sein.

## Welcher Lösungsweg? (Rangfolge, verbindlich)
1. **Lösung des Moduls oder des Tutors**, wenn es eine gibt: Musterlösung (PDF im Ordner `Loesung_Tafelaufschrieb_NN_Abgabe`),
   Tafelaufschrieb aus der Übung (`taNN_sMM.jpg`), Anmerkungen des Korrektors (`website_data/feedback.js`, Fotos `fbNN_sMM.jpg`).
   Hat der Korrektor einen Weg der Abgabe abgehakt, gilt dieser Weg als bestätigt.
2. Sonst der Weg, den du selbst als korrekt und für volle Punkte geeignet aufschreiben würdest. Die ausgearbeitete Lösung der
   Website (`website_data/hu47.js`) ist so ein Weg; sie wurde zweimal unabhängig geprüft und ist der Normalfall für Rang 2.
3. Erst danach die Abgabe des Studenten (`Hausuebung_NN_Abgabe.pdf`) — sie kann Fehler enthalten.

Gibt es zu einer Teilaufgabe eine Modul-/Tutor-Lösung mit **anderem Weg** als `hu47.js`, dann folgt das Lernspiel der
Modul-/Tutor-Lösung (sofern sie lückenlos ist) und du meldest die Abweichung. Lücken in einer Tafel-Lösung schließt du mit einem
korrekten Schritt und meldest das. Bekannt: Der Alternativweg an der Tafel zu Hausübung 7, Aufgabe 4 (Grenzwert über eine
Teilfolge) hat eine Lücke — dort gilt die Musterlösung.

## Quellen (Pfade ab dem Kursordner `00_Analysis_1/`)
- Aufgabenblatt: `Uebung_Abgaben/HA_0N/Hausübung0N.pdf` (maßgeblich für Wortlaut und Bezeichnungen)
- Aufgabe im Wortlaut, wie sie auf der Seite steht: `index.html`, Block `HU_4_7` (suche `id:"h4a3"`)
- Ausgearbeitete Lösung der Seite: `website_data/hu47.js`, Block `window.HU_SOL["<id>"]` (Schritte, Fallen, Merksätze)
- Korrektur-Auswertung: `website_data/feedback.js` (Befunde mit `a:"<id>"`, dazu die Liste `regeln`) — nur Hausübung 4 und 5
- Musterlösung: `Uebung_Abgaben/HA_06/Loesung_Tafelaufschrieb_06_Abgabe/Blatt06mulo Seiten 4-7.pdf`,
  `Uebung_Abgaben/HA_07/Loesung_Tafelaufschrieb_07_Abgabe/Blatt07ml Seiten 3-5.pdf`
- Tafelaufschrieb: `…/HA_06/Loesung_Tafelaufschrieb_06_Abgabe/ta06_s01…s04.jpg`, `…/HA_07/…/ta07_s01…s06.jpg`
- Nachtrag: `Uebung_Abgaben/HA_04/Nachtrag Hausübung 04 Aufgabe 2.pdf`
- Werkzeug-Schlüssel (für das Feld `w`): `werkzeuge.txt` in diesem Ordner
- PDF lesen: `pdftotext -layout <pdf> -` oder mit PyMuPDF (`py -X utf8`, `import fitz`) als Bild rendern und ansehen.
- **Nicht öffnen:** das Vorlesungsskript (Ordner `Vorlesung`). **Nicht benutzen:** Browser-Werkzeuge (`mcp__Claude_Browser__*`,
  Chrome) — der Browser ist belegt. Geprüft wird mit `check.py` (siehe unten).
- **Sonst nichts im Kursordner ändern.** Geschrieben wird nur in diesen Ordner (`website_data/lern/`); `lern47.js` baut `build.py`.
- **Persönliche Daten:** Auf Fotos und Abgaben stehen Namen und Matrikelnummern. Sie dürfen in keinem Text, keiner Datei und
  keiner Ausgabe auftauchen.

## Dateiformat: eine Datei je Aufgabe, `lern_<id>.js`
Muster: `lern_h4a3.js`, Teil `(a)` — Stil, Länge und Schwierigkeit daran ausrichten.

```js
/* Lernspiel h4a3 — … */
(function(){ const R = String.raw; window.LERN = window.LERN || {};
window.LERN["h4a3"] = {
  teile:{
    "(a)":{ quelle:"fb", qnote:R`…`, ziel:R`…`,
      schritte:[
        { art:"zeile", tag:"IA", f:R`Frage`, r:R`richtige Antwort`,
          x:[ [R`falsche Antwort`, R`warum falsch`], [R`…`, R`…`], [R`…`, R`…`] ],
          s:R`Zeile im Aufschrieb`, w:["induktionN0"], ref:["Z", 1], m:R`Merksatz` }
      ] }
  }
};
})();
```
- Schlüssel der Teile genau wie auf der Seite: `"(a)"`, `"(b)"`, …; Aufgaben mit nur einem Teil haben den Schlüssel `""`.
- `quelle`: `"ml"` Musterlösung · `"tafel"` Tafelaufschrieb · `"fb"` vom Korrektor bestätigter Weg der Abgabe · `"eigen"` eigener Weg (`hu47.js`).
- `qnote` (optional, ein Satz): woher der Weg stammt bzw. worin er von der Abgabe abweicht. Keine Namen.
- `abw` (optional, ein Satz): nur wenn der Weg des Spiels sich von der ausführlichen Lösung der Seite (`hu47.js`) merklich
  unterscheidet — was dort anders ist (anderes Beispiel, andere Abschätzung, anderer Aufbau). Die Seite zeigt den Satz im Spiel
  und an der ausführlichen Lösung. Siehe `PRUEFEN.md`, Abschnitt 5.
- `vor` (optional, neu am 2026-12-17): Liste (1–5) der Ergebnisse **früherer Teilaufgaben derselben Aufgabe**, die man in diesem
  Teil benutzen kann — vor allem die, die der Aufschrieb wirklich benutzt. Dazu darf ein Ergebnis kommen, das der Text der
  Teilaufgabe ausdrücklich zu benutzen sagt (z. B. „Ungleichung aus Hausübung 2, Aufgabe 3“), in seinen eigenen Bezeichnungen.
  **Ohne Erklärung**, nur die Formel; die Quelle steht über dem Relationszeichen:
  `R\`\(x_n\overset{(a)}{>}0\ \ (n\in\mathbb N)\)\``, `R\`\(x_{n+1}\overset{(d)}{\le}x_n\)\``,
  `R\`\(\prod_{i=1}^k z_i\overset{\text{HÜ 2.3}}{\le}\Big(\frac1k\sum_{i=1}^k z_i\Big)^k\ \ (z_i\ge0)\)\``.
  Die Seite zeigt `vor` im Feld „Gegeben“ unter dem Vorspann des Blatts (`geg` der Aufgabe, den nicht wiederholen).
- `ziel`: Voraussetzung und Behauptung bzw. „Gegeben / Gesucht“, knapp, in den Bezeichnungen des Blatts. Steht neben der
  Teilaufgabe; nichts wiederholen, was schon in `vor` oder im Vorspann des Blatts steht (kein „Erlaubt: Teil (a) …“ mehr, keine
  zweite Abschrift der Teilaufgabe).
- `schritte`: die Fragen in der Reihenfolge des Aufschriebs. Je Frage:
  - `art`: `"weg"` (welcher Ansatz / welcher Schritt kommt jetzt) · `"zeile"` (wie lautet die Zeile genau) ·
    `"grund"` (welche Begründung, welcher Satz, welche Voraussetzung) · `"form"` (Form des Aufschriebs, auf die der Korrektor achtet)
  - `f`: die Frage. Sie muss auch ohne die Antworten verständlich sein.
  - `r`: die richtige Antwort.
  - `x`: genau drei falsche Antworten, jede als `[Antwort, Begründung warum falsch]`.
  - `s`: die Zeile, die nach der richtigen Wahl im Aufschrieb erscheint — so, wie man sie im Testat hinschreibt.
  - `w` (optional): 0–2 Werkzeug-Schlüssel, die in dieser Zeile wirklich benutzt werden. Das erste bestimmt die Farbe der Zeile.
  - `ref` (optional): Zeilen, auf die diese Zeile zurückgreift: Nummern **früherer** Fragen (1 = erste Frage), `"Z"` für das
    Ziel-Feld oder `"G"` für das Feld „Gegeben“ (Vorspann des Blatts `geg` und `vor`; nur wenn es dieses Feld gibt). Daraus zeichnet die Seite Pfeile am Rand. Nur echte Rückgriffe, höchstens zwei je Zeile.
    Im Text darf man die Zeile als „(2)“ zitieren, z. B. „nach (2)“. Die Nummer einer Zeile ist ihre Position.
  - `tag` (optional): `"IA"`, `"IV"`, `"IS"` bei Induktionen.
  - `m` (optional, sparsam): ein Merksatz, der nach der richtigen Wahl erscheint (was man sich an dieser Stelle einprägen soll).
- Die Seite mischt die vier Antworten bei jedem Durchgang. Also nie auf Reihenfolge oder andere Antworten verweisen
  („die erste“, „obige“, „alle genannten“, „keine davon“).

## Was gute Fragen ausmacht
1. **Der Aufschrieb** (`ziel` + alle `s` in Reihenfolge) ist ein vollständiger, korrekter, knapper Beweis bzw. Rechenweg, mit dem
   man im Testat volle Punkte bekäme. Jede Zeile kurz (meist 1–2 Zeilen, höchstens eine abgesetzte Formel). Erklärungen, die man
   im Testat nicht schreiben würde, gehören in `m` oder in die Begründungen, nicht in `s`.
2. **Jede Zeile des Aufschriebs wird gewählt.** Richtwert 4–9 Fragen je Teilaufgabe (sehr kleine Teile 3–4). Lieber eine Frage
   mehr als eine Zeile, die zwei Gedanken auf einmal schenkt.
3. **Genau eine Antwort ist richtig.** Eine falsche Antwort ist: mathematisch falsch · logisch unzulässig (Zirkelschluss,
   Voraussetzung nicht erfüllt oder nicht geprüft, Quantoren vertauscht, beweist zu wenig) · ein Weg, der nachweislich nicht zum
   Ziel führt · oder ein Formfehler, der Punkte kostet (so in `feedback.js` belegt). **Niemals** eine Antwort als falsch führen,
   die nur ein anderer gültiger Weg wäre — solche Antworten gar nicht erst anbieten.
4. **Schwer.** Die falschen Antworten sind Beinahe-Treffer: gleicher Aufbau, gleiche Länge, gleicher Ton; der Unterschied steckt
   in einem Detail (\(\le\) statt \( < \), Index, Quantor, fehlende oder falsche Voraussetzung, vertauschte Begründung, falscher
   Startwert) oder in einem typischen Denkfehler. Die eigenen Fehler des Studenten aus `feedback.js` sind die besten Vorlagen.
   Keine Scherz-Antworten, nichts offensichtlich Absurdes. Die richtige Antwort darf nicht an Länge, Ausführlichkeit oder
   vorsichtiger Formulierung erkennbar sein — `check.py` warnt, wenn sie auffällig oft die längste ist.
5. **Begründungen** (zweites Element in `x`): 1–2 Sätze, konkret. Den Fehler genau benennen, wenn möglich mit Zahl oder
   Gegenbeispiel („für \(a=0\) stünde dort \(0 < 0\)“). Nicht bloß „das ist falsch“ oder „richtig wäre …“.
6. **Mischung der Fragearten:** nicht nur Formeln. Auch: Womit fängt man an? Welcher Satz wird zitiert und warum darf man das?
   Wie lautet der Schlusssatz? Formfragen (`art:"form"`) überall dort, wo der Korrektor Punkte abgezogen hat oder abziehen würde
   (Aussage \(A(n)\) benennen, IV „für ein beliebiges, festes \(n\)“, jede Variable einführen, „Zu zeigen“, Antwortsatz).
7. Bezeichnungen wie auf dem Blatt. Eigene Formulierungen; keine Nummern aus dem Skript (außer sie stehen in der Aufgabe selbst).
8. **Keine Hilfsnamen aus dem Nichts** (Wunsch des Nutzers, 2026-12-17). Wird ein Satz oder eine Ungleichung angewandt, dann in
   dessen eigenen Bezeichnungen einsetzen („AM-GM mit \(k=2\), \(z_1:=x_n\), \(z_2:=\frac a{x_n}\)“), statt vorher neue Namen wie
   \(u,v\) einzuführen, die nirgends herkommen. Neue Namen nur, wo sie den Aufschrieb wirklich kürzer machen oder so in
   Musterlösung/Tafel stehen.

## Schreibregeln (sonst bricht die Seite)
- Texte stehen in `R\`…\`` (String.raw): **kein Backtick** im Text, **nie `$` direkt vor `{`**.
- Formeln im Text mit `\(…\)`, abgesetzt mit `\[…\]`. Außerhalb von Formeln kein LaTeX-Befehl. Erlaubtes HTML: `<b>`, `<i>`, `<br>`.
- In Formeln **nach `<` immer ein Leerzeichen**: `a < b`, `\overset{\text{IV}}{< }`. (Sonst hält der Browser es für ein HTML-Tag.)
- Keine deutschen Anführungszeichen in Formeln. Dezimalkomma als `0{,}5`.
- **Kein „·“ als Trennzeichen neben Formeln** (liest sich wie ein Malpunkt: „\(k=0\) · \(k\ge1\)“ sieht aus wie \(k=0\cdot k\ge1\)).
  Aufzählungen mit „;“ trennen. `check.py` warnt.
- Abgesetzte Formeln `\[…\]` bricht die Seite an `=`, `\le`, `<`, `>` automatisch um. Wo nicht umgebrochen werden darf
  (Relation in einer Mengenklammer, unter einem Quantor, in einer Bedingung), den Teil in `{…}` setzen.
- Konventionen des Moduls: \(\mathbb N\) enthält die \(0\), \(\mathbb N^*=\mathbb N\setminus\{0\}\). Bernoulli gilt für \(a>-1\)
  (als Voraussetzung nennen). Häufungspunkt: in jeder \(\varepsilon\)-Umgebung liegen unendlich viele Folgenglieder
  (unendlich viele Indizes). \(\mathbb R\) ist vollständig: Jede reelle Cauchy-Folge konvergiert.

## Prüfen
```
py -X utf8 website_data/lern/check.py website_data/lern/lern_<id>.js      (prüfen)
py -X utf8 website_data/lern/build.py                                    (danach: lern47.js neu bauen)
```
Der Lauf rendert jede Formel streng mit KaTeX und prüft das Format. **0 FEHLER** ist Pflicht; Warnungen ansehen und beheben,
wo sie berechtigt sind (vor allem „richtige Antwort ist die längste“ und „Optionen sehr unterschiedlich lang“).
