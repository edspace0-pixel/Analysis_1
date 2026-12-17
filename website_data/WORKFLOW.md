# Übersicht Analysis 1 [W26/27] — Workflow & Doku

> **Zuerst lesen (für Claude): Abschnitt 0 — Prüfstand & sparsamer Ablauf.** Nichts doppelt prüfen, wenig Quota, kurze Antworten.

## 0. Prüfstand & sparsamer Ablauf (verbindlich)

### Drei Stufen (automatisch, im Code verankert: `VERIF`, `vstatus` in index.html)
| Zeichen | Stufe | Bedeutung |
|---|---|---|
| ✓ | **verifiziert** | geprüft, aber noch nicht generalgeprüft |
| ✓✓ | **generalgeprüft** | bei einer Generalprüfung geprüft und seitdem unverändert |
| ? | **ungeprüft** | neu **oder seit der letzten Prüfung geändert** |

- Einheit = Hausübungs-Aufgabe (`h1a2`), Vortragsübungs-Aufgabe (`v3a1`), Werkzeug (`w:bernoulli`), Thema (`s:B4`),
  Korrektur-Blatt (`f:hu4`) oder die Lernspiel-Fragen einer Aufgabe (`l:h4a3`).
  Zu jeder Einheit steht in `VERIF` der Inhalts-Hash
  der letzten Prüfung und der letzten Generalprüfung. Ändert sich der Inhalt, fällt die Einheit **von selbst** auf „?“.
- **Vererbung:** Alles, was nur aus geprüften Einheiten zusammengebaut ist (Kuchen, Merkzettel, Werkzeugkasten, Mindmap,
  Suche, Verlinkungen, künftige Spickzettel-Karten, die nur geprüfte Schritte zitieren), gilt automatisch als geprüft.
  Layout, CSS, Umbenennen und Verlinken sind **keine** Inhaltsänderung und brauchen keine Inhaltsprüfung.
- Sichtbar auf der Website nur als kleines ✓ / ✓✓ / ? an der Aufgabe und eine Fußzeile auf der Testat-Seite.

### Ablauf bei jeder Änderung
1. Ändern. Seite neu laden, in der Konsole `verifReport()` → Liste der Einheiten mit „?“.
2. **Nur diese** prüfen (gezielt; Aufwand passend zur Änderung: Tippfehler = selbst gegenlesen, neue Lösung = unabhängig prüfen).
3. `verifStamp("v", [ids])` → neue `VERIF`-Zeile in index.html einsetzen, `VERIF_META.v` auf das Datum setzen.
4. **Generalprüfung** (nur wenn der Nutzer sie ansagt): alles prüfen, dann `verifStamp("g")`, `VERIF_META.g` setzen.
5. **Commit und Push (Nutzer am 2026-12-16):** Ist ein in sich funktionierender Baustein fertig und geprüft, sofort committen und
   `git push origin main` — ohne Rückfrage, auch mitten in einem längeren Lauf, nicht erst am Ende. Halbfertiges nicht pushen,
   kein Force-Push (Einzelheiten: Abschnitt 5, „Git“).

### Skript (wächst im Semester)
`py -I website_data/skript_stand.py` zeigt **nur Seitennummern und neue Überschriften**, die seit dem gespeicherten Stand
(`skript_stand.json`) neu oder geändert sind. Nur diese bearbeiten; danach `--merken`. Stand jetzt: 49 Seiten (28.11.2026,
endet bei lim sup / lim inf; Cauchy-Folgen stehen dort noch nicht — Thema C6 ist Standardstoff und beim nächsten Stand abzugleichen).
Verwendet wird nur der Inhalt, siehe Skript-Verfahren in Abschnitt 5.

### Neues Material einpflegen (so wächst die Seite mit)
| Was kommt dazu | Was tun |
|---|---|
| Dateien (Blatt, Lösung, Abgabe, Feedback, Tafelbild, Testat-Aufschrieb) | `py -I -X utf8 website_data/material_scan.py` → schreibt `material.js`, Links erscheinen von selbst (`--gliederung` zeigt Aufgabentitel/Punkte) |
| Neue Vortragsübung | Themen in `VT_INFO` (index.html) + Aufgaben in `website_data/vu.js` anhängen (`sec` = Thema, `tools`) |
| Neue Hausübung | Themen/Abgabe in `UE_INFO`; Aufgaben wie `HU_4_7` in index.html (Wortlaut, `schritte:[]`, je Teil möglichst gleich `pz`); Lösung als Block `window.HU_SOL[id]` in `website_data/hu47.js` (Hausübung 4–7) bzw. `website_data/hu811.js` (Hausübung 8–11; Aufgaben in `HU_8_11`). Seite `#/hu/<n>` entsteht von selbst |
| Korrigierte Abgabe oder geschriebenes Testat (Fotos) | Fotos **in Seitenreihenfolge** umbenennen (`fbNN_sMM.jpg`, `pruNN_sMM.jpg`, Tafelbilder `taNN_sMM.jpg` — siehe Abschnitt 4), Scan laufen lassen. Auswertung als Block `blaetter["hu<n>"]` bzw. `["t<n>"]` in `website_data/feedback.js` anhängen, bei `regeln` die `belege` und `aufg` ergänzen. Seite `#/fehler`, die Blöcke „Aus deiner Korrektur“ an den Aufgaben und die Checkliste auf der Seite des nächsten Testats folgen von selbst |
| Lernspiel „Durchklicken“ für weitere Aufgaben | je Aufgabe eine Datei `website_data/lern/lern_<id>.js` nach `lern/ANLEITUNG.md` schreiben; `py -X utf8 website_data/lern/check.py website_data/lern/lern_<id>.js` bis 0 FEHLER; unabhängig gegenprüfen nach `lern/PRUEFEN.md` (erst blind lösen: `lern/quiz.py`); dann `py -X utf8 website_data/lern/build.py` → `lern47.js`. Neue Aufgaben oder Werkzeuge: `lern/meta.js` neu erzeugen (Konsole: `copy(lernMeta())`). Für Testat 3: in `build.py` `ORDER` und Ausgabedatei erweitern (z. B. `lern811.js`, in index.html einbinden). Einheit `l:<id>` stempeln |
| Umfang eines Testats ändert sich | nur `TESTATE[n].hue` anpassen — Kuchen, Merkzettel, Werkzeugkasten, Links folgen |
| Neuer Stoff | Abschnitt in `SKRIPT` (index.html) + Eintrag in `STOFF` (`website_data/stoff.js`); neue Werkzeuge in `TOOLS_PLUS` + `TOOL_SEC` |
Querverweise entstehen **nur** aus zwei Angaben: `sec` an jeder Aufgabe (Aufgabe → Thema) und `TOOL_SEC` (Werkzeug → Thema).
Themenseite, Hands-on-Seite, Werkzeug-Popover, Suche und Mindmap leiten alles Weitere daraus ab — nichts doppelt pflegen.

### Hilfe in drei Stufen (Wunsch des Nutzers vom 2026-12-07 — Leitbild für alles Neue)
1. **Puzzleteile** je Teilaufgabe (`pz:[Werkzeug-Schlüssel]`, sonst aus den `w` der Schritte): Aufklapper zeigt nur die Namen.
2. **Kurzerklärung**: Antippen eines Puzzleteils → Ein-Satz-Erklärung (`TOOLS[k].d`) im Popover.
3. **Ausführlich**: Link zur Karte im Stoff (`#/stoff/<Thema>/p-<Schlüssel>`) — dort „In Worten“, **Bild** und **Beispiel** zum Aufklappen.
Nichts ist standardmäßig aufgeklappt. Beispiele: klein, konkret, mathematisch vorstellbar — keine Alltags-Analogien. Bild nur, wenn es etwas zeigt.
Bilder sind Daten (`viz:{ t:"strahl", … }`), gezeichnet vom Bild-Baukasten `website_data/figuren.js` (alle Typen und Felder im Kopfkommentar dort).
Ordner je Abgabe: `Uebung_Abgaben/HA_NN/Feedback_NN_Abgabe/` und `…/Loesung_Tafelaufschrieb_NN_Abgabe/` (für 01–13 angelegt, leere mit `.gitkeep`);
der Scan verlinkt ihre Seiten, leere Blätter erscheinen nicht. Ausgewertet (Stand 2026-12-15): Feedback Hausübung 1–5 und das
geschriebene Testat 1 → `feedback.js`; Musterlösung und Tafelaufschrieb zu Blatt 6 und 7 → in die Lösungen in `hu47.js` eingearbeitet.
Es gibt **11 Hausübungen** (die Ordner HA_12 und HA_13 sind leer und werden nicht gebraucht).

### Token-Sparregeln (verbindlich, in dieser Reihenfolge anwenden)
1. **Lesen:** Nur diese Datei (Abschnitt 0) + gezielt per Suche die Stelle, die geändert wird. Nie die ganze index.html lesen,
   nie selbst Geschriebenes zurücklesen, PDFs/Bilder nur öffnen, wenn ihr Inhalt wirklich gebraucht wird.
2. **Ändern:** Alles zu einer Aufgabe in **einem** Patch bündeln (ein Skript mit eindeutigen Ankern, das bei Nichttreffer abbricht).
   Layout bevorzugt über den CSS-Block „DESIGN v2“ am Ende des Stylesheets statt vieler Einzeländerungen.
3. **Inhalt vs. Layout trennen:** Darstellung im Renderer/CSS lösen, nicht in den Daten — dann bleibt der Prüfstand gültig
   (Beispiel: `vert()` bricht Formelketten nur in der Anzeige um).
4. **Prüfen:** Genau **ein** Browser-Aufruf am Ende, der alles zugleich misst (Formelfehler, Konsole, `verifReport()`, Zähler);
   höchstens 1–2 verkleinerte Screenshots, nur wenn das Aussehen beurteilt werden muss.
5. **Agenten/Workflows:** nur für neue oder geänderte Inhalts-Einheiten („?“) oder auf ausdrückliche Ansage — nie für Layout,
   Verlinken, Umformatieren, schon Geprüftes.
6. **Reden:** Keine Zwischenberichte außer bei echten Überraschungen. Abschluss in wenigen Zeilen: Ergebnis, Offenes.

### Design-Notizen (Layout-Wünsche des Nutzers)
Einzige Quelle: Konstante `DESIGN_NOTES` in index.html (Seite `#/notizen`, Knopf „📝 Notizen“ in der Kopfzeile).
Neue Wünsche dort anhängen (`s:"offen"`), **erst auf Ansage umsetzen**, danach `s:"erledigt"` + Datum `e`. `s:"behalten"` = nicht ändern.
Reine Layout-Änderungen ändern den Prüfstand nicht — Inhalt dabei nicht anfassen.

### Stand der Prüfung (2026-12-16)
180 Einheiten (31 Hausübungs-Aufgaben, 20 Vortragsübungs-Aufgaben, 87 Werkzeuge, 20 Themen, 7 Korrektur-Einheiten `f:…`,
15 Lernspiel-Einheiten `l:…`); `verifReport()` meldet **0 × „?“**, 101 × ✓✓, 79 × ✓.
- **✓✓ generalgeprüft** (Generalprüfung 2026-12-02): Hausübung 1–3, Vortragsübungen 1–7, 69 Werkzeuge.
- **✓ verifiziert:** Lösungen Hausübung 4–8, alle 20 Themen, 18 Werkzeuge (6 vom 2026-12-08, 11 zu Reihen, `w:bernoulli`),
  die 7 Korrektur-Einheiten.
- **Prüfung vom 2026-12-15, Hausübung 4–7 (= Testat 2):** je Blatt ein Prüfer (Wortlaut gegen das Blatt, jede Teilaufgabe selbst
  gerechnet, Abgleich mit Musterlösung und Tafelaufschrieb) und eine unabhängige Gegenprüfung der Befunde samt Stichprobe; Blatt 7
  wurde zweimal unabhängig geprüft (zwei Prüfer, zwei Gegenprüfer). Ergebnis: **kein Rechen- oder Logikfehler**; eingearbeitet
  wurden rund 60 Formfragen (Aussage A(n) benennen, IV ausschreiben, Stelle der IV markieren, Schlusssatz der Induktion,
  Voraussetzung eines zitierten Satzes nennen, Definition statt Charakterisierung, Kurzweg der Tafel) und neue Fallen aus den
  eigenen Korrekturen. Damit ist auch die am 2026-12-08 ausgefallene Prüfung „Blatt/Form“ nachgeholt.
  Ein widerlegter Befund (h7a4: „ℝ ist vollständig: Jede reelle Cauchy-Folge konvergiert“) blieb unverändert.
- **Hausübung 8 und Teil D (Reihen):** je ein unabhängiger Prüfer (alles selbst gerechnet, Zahlenbeispiele mit Brüchen); 16 Befunde
  eingearbeitet, darunter ein echter Fehler (Majoranten-Aussage ohne Betrag in der Kernidee von D2). Keine Gegenprüfung der Befunde
  — sie wurden beim Einarbeiten einzeln nachgerechnet. Mit dem Skript nicht abgleichbar (es endet vor Cauchy-Folgen und Reihen).
- **Korrektur-Einheiten** (`f:hu1` … `f:hu5`, `f:t1`, `f:regeln`): aus den Fotos gelesen; ein zweites Mal gegengelesen wurden
  Hausübung 2, Hausübung 5 und Testat 1 ganz, bei Hausübung 1, 3 und 4 die Seiten mit den Abzügen. Punkte Testat 1, Aufgabe 3,
  unsicher gelesen (steht so auf der Seite).
- **Lernspiel (`l:h4a1` … `l:h7a4`, 2026-12-16):** geschrieben von 8 Autoren (je Aufgabengruppe; Weg nach der Rangfolge aus Abschnitt 5: Musterlösung, Tafel, abgehakter Weg der Abgabe, sonst `hu47.js`), danach 8 unabhängige Prüfer nach `lern/PRUEFEN.md`: erst **blind gelöst** (Antworten gemischt, ohne Kennzeichnung — alle 240 Schlüssel bestätigt; bei 9 Fragen war eine zweite Antwort für sich vertretbar und wurde geschärft), dann Aufschrieb, jede falsche Antwort und jede Begründung geprüft: 71 Stellen nachgebessert, 20 × `abw` gesetzt. Die 79 geänderten Stellen haben 3 weitere Prüfer gegengelesen (5 kleine Befunde, behoben). Entscheidungen dabei: h7a2 (c) Induktionsanfang bei k = 0 (Tafel und Modul-Konvention; die Musterlösung zählt ab 1 — steht im Merksatz); h7a4 Schluss auf Cauchy wie in der Musterlösung (zitiert (1/4)^n → 0; Bernoulli/Archimedes nur im Merksatz, dadurch 239 statt 240 Fragen); h5a3 lückenloser Weg über die Definition statt der abgehakten Kette (Zirkel); h4a1 (j) Antwortsatz mit x_3 statt Intervallmitte (beides richtig). Nicht mit dem Skript abgeglichen. Nebenbei ein Satz in der Lösung h5a3 (`hu47.js`) präzisiert und neu gestempelt.
- **Lehre aus dem Lauf vom 2026-12-15:** Der Browser-Check muss neben `.katex-error` auch **rot gesetzte unbekannte Befehle** zählen
  (`.katex [style*="cc0000"]`) — KaTeX meldet einen unbekannten Befehl nicht als Fehler-Element. So blieb ein `\tox` (aus
  `\to(x^*)` nach Suchen-und-Ersetzen) zunächst unbemerkt; gefunden hat ihn die Gegenprüfung. Beim Ersetzen von Symbolen prüfen,
  ob davor ein Befehl ohne Leerzeichen endet.
`pz` (Puzzleteile) zählt nicht zum Inhalts-Hash — es ist Wegweiser wie `tools` und `sec`.
Für eine Generalprüfung: Ausschnitte mit einem kleinen Skript in Textdateien legen (Werkzeuge + Aufgaben + Blatt-Auszug),
damit die Prüfer nicht die ganze index.html lesen. Agenten ggf. auf einem anderen Modell laufen lassen (`model:'opus'`),
wenn das Kontingent des Hauptmodells knapp ist — mehrere Läufe sind am Limit abgebrochen. Ergebnisse abgebrochener Läufe stehen
im `journal.jsonl` des Laufs und lassen sich von dort retten. Befunde als `alt → neu` liefern lassen (alt = eindeutiger Ausschnitt)
und mit einem Skript einsetzen, das bei Nichttreffer nichts schreibt; einzelne Stempel: Hash aus `VUNITS[id]` in `VERIF` eintragen.

Interaktive, **offline** lauffähige Lern-Übersicht als eine Datei: `../index.html`
(liegt direkt im Ordner `00_Analysis_1`, damit sie die PDFs in `Testate/`, `Uebung_Abgaben/`,
`Vortragsuebung/` per relativem Pfad verlinken kann). Hilfsdateien liegen hier in `website_data/`.
Stil und Technik wie die Analysis-2- und LAG-2-Seiten (KaTeX lokal, Hash-Routing, Hell/Dunkel, Suche).

## 1. Aufbau der Startseite (Nutzer-Vorgabe)
1. **Nach Bereich** — 4 Kacheln: Vortragsübung · Übung · Testate · Klausur (`#/bereich/<key>`)
2. **Schnellzugriff Hands-on-Themen** — 10 Kacheln (`#/ref/<key>`): Einstieg nach Fertigkeit; jede Seite zeigt Stoff,
   Werkzeuge und alle passenden Aufgaben ihrer Themen (`HANDSON[].secs`)
3. **Mindmaps** — radialer Drill-down (Renderer `RadialMap`): *Nach Thema* (Stoffgliederung) und
   *Nach Typ* (Werkzeuge: Definitionen · Sätze · Beweistechniken · Rechentricks)
4. **Stoff nach Themen** — eigene Gliederung in vier Teilen A–D mit 20 Themen (`#/stoff/<id>`, z. B. `#/stoff/B4`)

Über den Kacheln steht eine Zeile „Als Nächstes“ (nächstes Testat mit Datum, Link zur Fehleranalyse); in der Kopfzeile der Knopf
„🖍️ Korrektur“ (`#/fehler`).

## 2. Stand (2026-12-16)
- **Testat 1** (`#/testat/1`, 20.11.2026) = Hausübung 1–3: 12 Aufgaben ausgearbeitet; oben „Ergebnis & Korrektur“ aus dem
  geschriebenen Testat (28/40; Fotos `pru01_s01…s04`).
- **Testat 2** (`#/testat/2`, 18.12.2026) = Hausübung 4–7 (**bestätigt**, kein `vorlaeufig` mehr): 15 Aufgaben ausgearbeitet
  (`hu47.js`), am 2026-12-15 gegen Blatt, Musterlösung (Blatt 4 Aufgabe 2, Blatt 6, Blatt 7) und Tafelaufschrieb (Blatt 6, 7) geprüft.
  Oben die „Checkliste aus deinen Korrekturen“ (11 Regeln).
- **Lernspiel „Durchklicken“** (`#/lernen`, `#/lernen/<Aufgabe>/<teil>`): alle 36 Teilaufgaben von Hausübung 4–7, 240 Fragen
  (`lern47.js`, gebaut aus `lern/lern_<id>.js`). Einstieg: Startseite, Seite von Testat 2, Knopf „▶ Durchklicken“ an jeder Aufgabe und
  Teilaufgabe. Für Testat 1 und Hausübung 8 gibt es noch keine Fragen.
- **Testat 3** (`#/testat/3`, 29.01.2027) = Hausübung 8–11 (`TESTATE[2].hue`); bisher nur Hausübung 8 (4 Aufgaben, `hu811.js`).
- **Fehleranalyse** (`#/fehler`): Korrekturen von Hausübung 1–5 und Testat 1 ausgewertet — 58 Befunde, 11 Regeln, Punkte je Blatt.
  An jeder betroffenen Aufgabe steht der Block „Aus deiner Korrektur“.
- **Seite je Hausübung** (`#/hu/<n>`, 1–8): Dateien, „Stoff dazu“, Werkzeugkasten, Aufgaben mit Puzzleteilen und Lösungen.
- **Vortragsübungen 1–7** (`#/vu/<n>`): 20 Aufgaben kompakt ausgearbeitet; Blatt, Lösung, Tafelbilder verlinkt.
- **Stoff** (`#/stoff/<id>`): 20 Themen (neu Teil D: Reihen, D1 und D2), 190 Bausteine, davon 152 mit Bild und alle mit Beispiel;
  87 Werkzeuge (= Puzzleteile).
- **Übung/Dateien:** HÜ 1–8 mit 4 Slots (Abgabe HÜ 8 seit 2026-12-16 verlinkt); Feedback-Fotos HÜ 1–5, Tafelaufschrieb HÜ 6 und 7, Musterlösung HÜ 6 und 7 verlinkt.
  HÜ 6: Abgabedatum auf dem Blatt widersprüchlich → kein Datum eingetragen.
- **Noch leer:** Klausur-Bereich (kein Material), Hausübung 9–11.
- **Offene Sachfragen:** Der Aufschrieb von Testat 1 nennt in der Fußzeile den 02.12.2026, die Seite führt den 20.11.2026 (nicht
  geändert — Nutzer fragen). Punkte von Testat 1, Aufgabe 3, sind auf dem Foto schwer zu lesen (5 oder 8; eingetragen 5 → 28/40).

## 3. Testat-Seite (Nutzer-Vorgabe: übersichtlich, strukturiert, zum Auswendiglernen)
Leitgedanke: **Im Testat wird genau das abgefragt, was in den Hausübungen dran war.** Deshalb ist jede Aufgabe zum
Einprägen aufbereitet. Aufbau der Seite von oben nach unten:

1. **Themen-Kuchendiagramm** (`themenStats`, `donutSvg`, `vizHtml`): Anteil der Themen nach Punkten, daneben eine Tabelle
   mit Thema · Anteil · Punkte · Aufgaben. Klick auf Stück, Tabellenzeile oder Themen-Chip einer Aufgabe filtert die
   Aufgaben (`setThemaFilter`); Sprung zu einer weggefilterten Aufgabe hebt den Filter auf.
2. **Werkzeugleiste:** 🧠 Abfrage-Modus · Lösungen ein-/ausklappen · 📝 Merkzettel · 🧰 Werkzeugkasten · Sprung-Chips.
3. **Merkzettel** (`renderMerkzettel`): jede Aufgabe in ein, zwei Zeilen = die `merk`-Felder aller Teile.
4. **Werkzeugkasten** (`renderWK(t)`): nur die in diesem Testat benutzten Werkzeuge, nach Typ.
5. **Pro Hausübung:** Blattkopf mit den 4 Datei-Slots, dann die Aufgaben-Karten.

### Aufgaben-Karte (`renderTask`, `renderTeil`)
`📋 Aufgabe` (Wortlaut des Blattes; Teile mit Punkten) → `🎯 Kernidee` → optional Wissenskasten (`box`) →
`🧰 Werkzeuge` als Chips (Klick = Erklärung als Popover) → **je Teilaufgabe eine eigene Lösungskarte**:
`💡 Idee` → nummerierte **Schritte** (links Nummer + Stichwort + Werkzeug-Chips = das Beweis-Skelett, rechts die Rechnung)
→ Fazit → `🧠 Merke` → optional „Schön zu wissen“. Am Ende `📌 Ergebnis auf einen Blick` (optional) und `⚠️ Typische Fallen`.

**Abfrage-Modus:** Klasse `recall` auf `#app`. Alles mit Klasse `rv` (Idee, Schritt-Inhalte, Fazit, Merke, Bilder,
Ergebnis) wird verdeckt; die Stichwörter bleiben stehen. Klick deckt ein Feld auf (ein Listener auf `#app`).

### Lernspiel „Durchklicken“ (`renderLernHub`, `renderLernen`) — Wunsch des Nutzers vom 2026-12-16
Zweck: die Lösungen **auswendig** lernen, weil das Testat die Hausübungen wörtlich abfragt. Man klickt sich je Teilaufgabe Schritt für
Schritt durch: vier gemischte Antworten, genau eine richtig. Richtig → die Zeile wird in den Aufschrieb geschrieben, nächste Frage.
Falsch → Begründung, **warum** falsch; der Fehlklick zählt. Am Ende steht der ganze, kurze Aufschrieb da. Vorgaben des Nutzers:
- **Absichtlich schwer:** falsche Antworten sind Beinahe-Treffer (ein Detail anders) oder ein plausibler falscher Weg, nie trivial.
  Zu jeder falschen Antwort gehört eine konkrete Begründung.
- **Nichts wird gespeichert** (kein localStorage) — man klickt sich beliebig oft durch.
- **Visuelle Hilfen, aber übersichtlich:** linke Kante jeder Zeile in der Farbe der Werkzeug-Kategorie (`TYPCOL`, wie Kuchen und
  Puzzleteile; maßgeblich ist das erste Werkzeug in `w`), festes Zeichen für wiederkehrende Werkzeuge (`TOOL_SYM`, z. B. ↻ Induktion),
  Pfeile im rechten Rand von der zitierten zur zitierenden Zeile (`ref` → `lgDrawRefs`, SVG über dem Blatt, Spuren je nach Überlappung).
- **Kurze, präzise Lösungen:** `s` ist die Zeile, wie man sie im Testat schreibt; Erklärungen gehören in den Merksatz `m` oder in die
  Begründungen.
- **Layout (Nutzer am 2026-12-17): super minimalistisch, mittig, klar getrennte Felder.** Reihenfolge von oben: Kopfzeile ·
  Einstellungsleiste (Fortschritt, Fehlklicks, Streng, Neu, Aufschrieb zeigen) · Feld „Gegeben“ (Vorspann des Blatts `geg` und `vor`:
  Ergebnisse früherer Teile **ohne Erklärung**, Quelle über dem Relationszeichen, z. B. \(x_n\overset{(a)}{>}0\)) · Teilaufgabe im
  Wortlaut des Blatts **neben** dem Ziel · Aufschrieb · Frage mit vier Antworten im **2×2-Raster** (höhere, schmalere Felder) ·
  Fußzeile (Legende, Weg/Quelle, `abw`). Nebeneinander nur, wenn es ohne Gedränge passt (`lgFit`: Mindestbreite, kein Überlauf,
  Antwortfeld nicht übermäßig hoch) — sonst untereinander (Handy). Nichts Zusätzliches zwischen Teilaufgabe und Antwortfeldern.
- **Keine Hilfsnamen aus dem Nichts (2026-12-17):** Sätze in ihren eigenen Bezeichnungen einsetzen (4.1 (b): AM-GM mit \(k=2\),
  \(z_1:=x_n\), \(z_2:=\frac a{x_n}\) statt \(u,v\)). Regel 8 in `lern/ANLEITUNG.md`.

Daten `window.LERN[id].teile[k]` (`k` wie bei den Aufgaben, einziger Teil = `""`): `quelle` (`ml` Musterlösung · `tafel` · `fb` vom
Korrektor bestätigter Weg der Abgabe · `eigen`), `qnote?`, `abw?` (ein Satz, wenn der Weg von der ausführlichen Lösung abweicht —
erscheint in der Fußzeile des Spiels und als Kasten an der Lösung, Klasse `labw`), `vor?` (Ergebnisse früherer Teile, Feld „Gegeben“),
`ziel` (Feld „Ziel“), `schritte[{ art: weg|zeile|grund|form, f, r, x:[[falsch, warum]×3], s, w?, ref? (Nummer, "Z" Ziel, "G" Gegeben),
tag?, m? }]`. Vollständige Regeln: `lern/ANLEITUNG.md`.
Code (index.html, Block „LERNSPIEL“): `LERN_LIST` (alle Teile mit Fragen), `lernHref`, Zustand `LG` / `LG_STRICT`, `lgAsk` (Frage,
Tasten 1–4), `lgPick` (richtig/falsch, Streng-Modus: ein Fehlklick = von vorn), `lgWrite`/`lgLine`/`lgSet` (Zeile; lange Ketten
werden nur umgebrochen, wenn sie nicht in die Breite passen), `lgDrawRefs`, `lgRev` („?“ an einer Zeile: Frage mit allen vier
Antworten und Begründungen), `lgFinish` (Sterne: 0 Fehlklicks ★★★, bis 2 ★★☆), „Aufschrieb zeigen“ (ohne Wertung), `lgFit`
(nebeneinander oder untereinander; läuft nach jeder Frage und bei Größenänderung). Die Begründung einer falschen Antwort erscheint
im Antwortfeld selbst. Handy: breite Formeln scrollen in ihrer Zeile.

### Datenschema (`THEMEN`, `T1_BLAETTER`)
```js
THEMEN = [ { key, slot (fester Farbslot 1..8), label, short? } ]     // Farbe folgt dem Thema, nie dem Rang
Aufgabe = { id, hu, nr, t (Titel laut Blatt), u (Untertitel, reiner Text), p (Punkte), thema, sec (Skript-Abschnitt),
            tools:[…], geg?, hinweis?, kern?, box?, fig? ("venn"|"cantor"|"sup"), ergebnis?, teile:[Teil…], fallen:[…] }
Teil    = { k ("(a)", "(a)(i)" oder "" bei nur einem Teil), t (Kurztitel), p, auf (Aufgabenstellung, Wortlaut des Blattes),
            hinweis?, idee, fig?, schritte:[Schritt…], fazit?, merk (eine Zeile), extra? }
Schritt = { h (Stichwort, 2–5 Wörter), tag? ("IA"|"IV"|"IS"|"Existenz"|"Eindeutigkeit"), w?:[TOOLS-Keys], b (Inhalt) }
```
- Sprungmarken: `#/testat/<n>/a-<id>` (Aufgabe), `…/a-<id>-<teil>` (Teil; `-l` bei nur einem Teil, sonst z. B. `-a`, `-aii`),
  `…/w-<tool>` (Werkzeug im Werkzeugkasten), `…/b-<blatt>` (Hausübung).
- Werkzeuge, die nur an einem Schritt stehen (`w`), werden automatisch auch auf Aufgaben-Ebene geführt.
- **Neues Testat:** `T2_BLAETTER` im selben Schema anlegen, bei `TESTATE[1].blaetter` eintragen; neue Themen bekommen in
  `THEMEN` die freien Slots 7 und 8 (danach in „Sonstiges“ falten). Kuchen, Merkzettel, Werkzeugkasten entstehen automatisch.

### Kuchendiagramm — Gestaltungsregeln
- Farbslots `--s1 … --s8` (CSS, hell + dunkel) = kategoriale Palette, mit dem Palette-Validator des dataviz-Skills geprüft:
  benachbarte Stücke inkl. Ringschluss letztes→erstes, hell auf `#ffffff`, dunkel auf `#161d27` — alle Prüfungen bestanden.
  Drei helle Slots liegen unter 3:1 Kontrast → die Tabelle mit Namen und Zahlen neben dem Kuchen ist Pflicht.
- 2 px Lücke in Flächenfarbe zwischen den Stücken (kein Rahmen); Prozent-Beschriftung nur auf Stücken ab 12 %;
  Text trägt nie die Stückfarbe; Tooltip auf Hover und Tastatur-Fokus; Reihenfolge: größtes Stück zuerst, ab 12 Uhr im Uhrzeigersinn.

## 4. Übrige Daten (index.html + Datendateien in `website_data/`)
| Wo | Konstante | Inhalt |
|---|---|---|
| `material.js` (erzeugt) | `window.MATERIAL` | Dateipfade aller Vortragsübungen/Hausübungen — nie von Hand ändern, `material_scan.py` laufen lassen |
| `stoff.js` | `TOOLS_PLUS`, `TOOL_SEC`, `STOFF[id]` | 55 weitere Werkzeuge · Zuordnung Werkzeug → Thema (alle 87) · je Thema ein Block mit Bausteinen `{ y, n, tk?, b, w?, viz?, ex? }`; Teil D (Reihen) steht am Dateiende |
| `vu.js` | `VU_BLAETTER` | Aufgaben der Vortragsübungen (Testat-Schema ohne Punkte/`thema`; `k` je Aufgabe mit verschiedenen Buchstaben) |
| `hu47.js` | `window.HU_SOL` | Lösungen Hausübung 4–7: je Aufgabe `tools, kern, ergebnis?, fallen` und je Teil (Schlüssel = `k`) `t, pz, idee, schritte, fazit?, merk` — wird beim Laden in `BLAETTER` eingesetzt |
| `hu811.js` | `window.HU_SOL` | Lösungen Hausübung 8–11 (bisher nur 8), gleiche Bauart wie `hu47.js` |
| `feedback.js` | `window.FEEDBACK` | ausgewertete Korrekturen: `kat` (Fehlerarten), `regeln[{k, t, kat, kurz, warum, falsch, richtig, belege, aufg}]`, `blaetter["hu<n>" / "t<n>"]` mit `gesamt, kurz, fazit, punkte[{a, e, m, kurz}], lehren, staerken, befunde[{id, s (Foto-Seite), a (Aufgaben-ID), ta? (Aufgabe im Testat), teil, art, kat, zitat, stelle, diagnose, richtig, abzug, regel, sicher}]`. `art`: `fehler` / `hinweis` = Anmerkung des Korrektors · `eigen` = nicht angestrichen, beim Nachrechnen aufgefallen · `lob`. Wird von Hand gepflegt (Schreibregeln wie `stoff.js`) |
| `lern47.js` (gebaut) | `window.LERN` | Fragen des Lernspiels zu Hausübung 4–7 — nie von Hand ändern; Quelle `lern/lern_<id>.js`, bauen mit `lern/build.py` |
| `lern/` | — | Quelldateien der Fragen und Werkzeug dazu: `ANLEITUNG.md` (Schreiben), `PRUEFEN.md` (Gegenprüfen), `check.py` + `validate.js` + `meta.js` (Format, Regeln, KaTeX streng, in Edge ohne Fenster), `quiz.py` (Blind-Quiz ohne Schlüssel), `build.py`, `werkzeuge.txt` |
| `figuren.js` | `FIG(spec)` | Bild-Baukasten: strahl · folge · graph · ebene · pfeile · venn · tabelle · kette · pascal · cantor · svg |
| index.html | `BEREICHE` | die 4 Kacheln oben |
| index.html | `VT_INFO`, `VT` · `UE_INFO`, `UE`, `UE_SLOTS` | Themen/Termine je Vortragsübung bzw. Hausübung; Dateien kommen aus `MATERIAL`; Renderer `vuFiles(v)`, `slotGrid(u, mini)` |
| index.html | `HANDSON` | Hands-on-Kacheln mit `secs` (Themen) — Inhalt der Seite wird abgeleitet |
| index.html | `SKRIPT` | eigene Stoffgliederung: Teile A/B/C → Themen (`id`, `title`) |
| index.html | `TOOLS`, `TYPEN` | 32 Werkzeuge aus Testat 1: `{typ, n (Name), d (Ein-Satz-Erklärung)}` |
| index.html | `T1_BLAETTER`, `HU_4_7`, `HU_8_11`, `TESTATE` | Hausübungs-Aufgaben; `TESTATE[n].hue` legt den Umfang eines Testats fest |
| index.html | `FB`, `fbCard`, `fbTask`, `fbSheet`, `fbCheck`, `fbMini`, `renderFehler` | Korrektur-Ansichten: Befund-Karte · Block an der Aufgabe · Zusammenfassung je Blatt · Checkliste fürs nächste Testat · Seite `#/fehler` (Sprungmarken `fb-<Befund>`, `r-<Regel>`). Prüfstand-Einheiten `f:<Blatt>` und `f:regeln` |
| index.html | `ALL_TASKS`, `VU_TASKS`, `EVERY_TASK`, `TOOL_USES`, `toolHref`, `secTasks` | abgeleitet: Aufgabenlisten, Werkzeug → Aufgaben, Thema → Aufgaben |

Seiten: `renderTestat` · `renderVu` (`#/vu/<n>`) · `renderSkript` (`#/stoff/<id>`) · `renderRef` (`#/ref/<key>`) ·
`renderLernHub` / `renderLernen` (`#/lernen`) — bis auf das Lernspiel nutzen alle
`renderTask`; Aufgaben tragen `lab` (Beschriftung) und `base` (Seite), dadurch funktionieren Links für HÜ und VÜ gleich.

### Hausübungen: 4 Slots pro Blatt (Ordner `Uebung_Abgaben/HA_xx/`)
| Slot | Feld | Datei (Konvention) |
|---|---|---|
| 1 📄 Aufgabe | `slots.aufgabe` | `Uebung_Abgaben/HA_xx/Hausübungxx.pdf` (offizielles Blatt) |
| 2 📤 Abgabe | `slots.abgabe` | `Uebung_Abgaben/HA_xx/Hausuebung_xx_Abgabe.pdf` |
| 3 ✍️ Testat-Aufschrieb | `slots.aufschrieb` | `Testate/Testat_xx/…` (falls vorhanden) |
| 4 🖍️ Tutor-Feedback | `slots.feedback` | korrigierte Abgabe: PDF oder Fotos `Feedback_NN_Abgabe/fbNN_sMM.jpg` |

- Fehlt eine Datei → `null` → grauer, nicht klickbarer Platzhalter („fehlt“ / „noch keiner“ / „noch keins“).
- `notes.<slot>` = kleiner Hinweis unter dem Slot (z. B. HÜ 1: Testat-Aufschrieb = identische Datei wie die Abgabe).
- **Nachträge** (`nachtrag: [{aufgabe, zu, text, file}]`) werden doppelt markiert: Badge „➕ Nachtrag“ im Kartentitel
  und orange Zeile „➕ NACHTRAG zu Aufgabe n“ unter den Slots — auch auf der Testat-Seite.
- Die Testat-Seite liest die Dateien pro Blatt ebenfalls aus `UE` (eine Quelle).
- Sprungmarken: `#/bereich/uebung/hu-<n>`. Neue Datei einhängen = Pfad im passenden Slot eintragen.
- **Dateinamen für Fotos** (NN = Blatt bzw. Testat, MM = Seite, beide zweistellig, in Seitenreihenfolge):
  `Uebung_Abgaben/HA_NN/Feedback_NN_Abgabe/fbNN_sMM.jpg` (Korrektur) · `…/Loesung_Tafelaufschrieb_NN_Abgabe/taNN_sMM.jpg`
  (Tafelaufschrieb; eine Musterlösung als PDF liegt im selben Ordner) · `Testate/Testat_NN/PRU_Testat_NN/pruNN_sMM.jpg`
  (geschriebenes Testat mit Korrektur). Reihenfolge am Inhalt prüfen (Aufgabe 1 zuerst), nicht am Aufnahmedatum.

## 5. Regeln / Fallstricke
- Text-/Formelfelder als `String.raw` mit Backticks; darin **keine Backticks** und kein Dollar-Zeichen vor `{`.
- In Formeln nach `<` **immer ein Leerzeichen** (`a < b`) — sonst liest der HTML-Parser `<b…` als Tag.
- Keine deutschen Anführungszeichen „…“ innerhalb von `\( \)` / `\[ \]`; in SVG-Texten kein KaTeX (nur Unicode).
- Elemente mit eigenem `display` (flex/grid) ignorieren das `hidden`-Attribut — dafür gibt es global `[hidden]{display:none !important}`.
- Container mit `overflow-x:auto` um Formeln brauchen `overflow-y:hidden`, sonst erzeugen KaTeX-Zeilenhöhen Mini-Scrollbalken.
- IDs müssen eindeutig sein: Aufgabe `a-<id>`, ihre Teile `a-<id>-<teil>` (nie dieselbe ID wie die Aufgabe).
- **Dateinamen:** Manche Dateien haben ein zerlegtes „ü“ (u + Unicode 0308). Deshalb Pfade nie abtippen — `material_scan.py`
  schreibt sie als ASCII-Escapes in `material.js`.
- In abgesetzten Formeln (`\[ \]`) von Lösungsschritten bricht `vert()` an =, <, > um. Mengenklammern mit Relationen darin
  (`\{n > n_k : …\}`) deshalb in `{…}` einschließen oder als Fließformel `\( \)` schreiben.
- Teil-Kennungen `k` einer Aufgabe müssen sich in den **Buchstaben** unterscheiden („(a)“, „(b)“, „(a)(i)“) — nur daraus entsteht die Sprungmarke.
- `body` nicht auf `height:100%` setzen (sonst ist der Sticky-Header nach einer Bildschirmhöhe weg);
  Seitenkopf-CSS heißt `body>header`, damit Aufgaben-`<header>` nicht mitgestylt werden.
- **Vorlesungsskript — Verfahren (Entscheidung des Nutzers vom 2026-12-02):** Seite 1 des Skripts untersagt das Hochladen in ein
  KI-Sprachmodell; der Nutzer hat entschieden, den Stoff trotzdem als Quelle zu nutzen. Dafür gilt verbindlich:
  **nur den Inhalt entnehmen** (Begriffe, Aussagen, Beweisideen — Standardstoff), **eigene Anordnung der Themen**, eigene
  Formulierungen, **keine wörtliche Übernahme** und **keine Verweise auf das Skript** (keine Kapitel-/Satznummern von dort).
  Auf der Seite steht dazu: „Der Inhalt orientiert sich am Modul Analysis 1 an der Universität Stuttgart.“
  Vortragsübungen und Übungsblätter bleiben, wie sie sind (auch deren eigene Nummernverweise im Aufgabentext).
  Umgesetzt am 2026-12-02: eigene Gliederung A/B/C, keine Skript-Nummern mehr in eigenen Texten und Werkzeugnamen.
  Arbeitsweise: aus dem Skript nur ein Inventar (Begriffe/Sätze je Seite) und einzelne Definitionen zum Abgleich der
  Konventionen ziehen; den Text selbst schreiben. Konventionen des Moduls: ℕ enthält 0 (ℕ* ohne 0); „abzählbar“ = Bijektion
  ℕ → X; Ordnung über positive Elemente K⁺; Vollständigkeit als Trennungseigenschaft; sup = kleinste obere Schranke (sonst ∞);
  Bernoulli für a > −1; Häufungspunkt einer Folge = unendlich viele Indizes in jeder ε-Umgebung; lim a_n = ∞ mit a_n > K;
  lim sup = lim sup{a_k : k ≥ n}.
- **Persönliche Daten:** Die Feedback- und Testat-Fotos zeigen Namen und Matrikelnummern (auch die eines zweiten Studenten).
  Nichts davon in Texte der Seite, in `feedback.js`, in Dateinamen oder in Ausgaben übernehmen.
- **Korrektur-Texte:** Was der Korrektor geschrieben hat (`zitat`), getrennt halten von eigener Deutung (`diagnose`) und von
  Stellen, die nicht angestrichen waren (`art:"eigen"`). Unsicher Gelesenes mit `sicher:false` kennzeichnen statt glätten.
- **Emoji:** keine zusammengesetzten Emoji (mit Verbindungszeichen U+200D) — Windows 10 zeigt sie als zwei Zeichen.
- **Git (Nutzer am 2026-12-16):** Sobald ein in sich funktionierender, geprüfter Baustein fertig ist, ohne Rückfrage committen (kurze
  deutsche Meldung wie im Log) und direkt pushen (`git push origin main`) — auch mitten in einem längeren Lauf, nicht erst am Ende.
  Halbfertige oder kaputte Zwischenstände nicht pushen, kein Force-Push, sonst nichts am Repo-Zustand ändern, außer es wird verlangt.
- **Rangfolge der Lösungswege (Nutzer am 2026-12-16):** 1. Lösung des Moduls oder Tutors (Musterlösung, Tafelaufschrieb,
  Anmerkungen des Korrektors; ein abgehakter Weg der Abgabe gilt als bestätigt, wenn er lückenlos ist) · 2. der Weg, den man selbst
  als korrekt aufschreiben würde · 3. erst dann die Abgabe — sie kann Fehler enthalten. Das Lernspiel folgt dieser Rangfolge; weicht es
  dadurch von der ausführlichen Lösung (`hu47.js`) ab, steht ein Satz in `abw`. Die ausführlichen Lösungen selbst sind (noch) nicht
  auf die Modul-Wege umgestellt — der Nutzer hat am 2026-12-16 entschieden: erst **nach Testat 2 (18.12.2026)** angleichen, vorher
  nichts an den ausführlichen Lösungen umbauen (siehe Abschnitt 8, Schritt 6).
- **Lernspiel-Fragen:** Nie eine Antwort als falsch führen, die nur ein anderer gültiger Weg ist oder wörtlich in Musterlösung/Tafel
  steht (Ausnahme: echte Lücke, dann mit Gegenbeispiel begründen). Die Seite mischt die Antworten — nie auf Reihenfolge verweisen.

## 6. Verifikation (so geprüft)
Lokaler Server: `py -m http.server 8141` im Ordner `00_Analysis_1` (Config `.claude/launch.json`, Name `ana1`).
- Testat 1: 12 Aufgaben · 20 Teil-Karten · 86 Schritte · rund 760 KaTeX-Formeln, **0 Fehler**, keine ungerenderten Delimiter,
  keine doppelten IDs, keine Konsolen-Meldungen. Kuchen: 6 Stücke (50 % · 16,7 % · 4 × 8,3 %).
- Themenfilter, Sprung zu weggefilterter Aufgabe, Teil-Sprungmarken, Abfrage-Modus (auf-/zudecken), Werkzeug-Popover,
  Merkzettel, Dunkelmodus und Handy-Breite (Schritte einspaltig, lange Formeln scrollen in ihrem Feld) geprüft.
- Inhalte: Die Lösungen stammen aus Phase 1 (dort durchgerechnet) und wurden in Phase 3 nur umstrukturiert und neu
  formuliert (Schritte, Stichwörter, Merksätze). Eine unabhängige Gegenprüfung der Umstrukturierung wurde auf Wunsch des
  Nutzers **einmalig ausgelassen** (Quota sparen). **Normalfall bleibt: neue oder geänderte Inhalte immer unabhängig gegenprüfen.**
- Alle 31 verlinkten PDFs/Bilder existieren; jede Datei in `Uebung_Abgaben/`, `Testate/`, `Vortragsuebung/` ist verlinkt.
- Stand 2026-12-02: 18 Themenseiten, 7 Vortragsübungs-Seiten, 10 Hands-on-Seiten, Testat 1 + 2, Start: 0 Formelfehler,
  keine doppelten IDs, keine Konsolen-Meldungen; Sprungmarken (`#/vu/…/a-…`, `#/stoff/…/w-…`), Werkzeug-Popover, Suche geprüft.
- Nach Datei-Edits im Browser neu laden (Hash-Navigation allein lädt die Daten nicht neu).
- Lernspiel (2026-12-16): jede Formel streng gerendert (`lern/check.py`, 0 FEHLER); im Browser alle 36 Teilaufgaben automatisch
  durchgespielt (jede Frage, alle drei falschen Antworten mit Begründung, jede Zeile, jeder Pfeil, jedes „?“): 0 KaTeX-Fehler, kein
  roter Befehl, kein rohes LaTeX, kein Überlauf in Fragen und Antworten; Handy-Breite 375 px (breite Zeilen scrollen), Dunkelmodus,
  Tasten 1–4, Streng-Modus, Neustart, „Aufschrieb ganz zeigen“.

## 7. Änderungsprotokoll
- **2026-12-01 — Phase 1:** Gerüst der Seite + Testat 1 (12 Aufgaben, Werkzeugkasten, Venn/Cantor/Zahlenstrahl als SVG).
- **2026-12-01 — Phase 2:** Ordner `Uebung_Abgaben` umgebaut → Übungsseite mit 4 Slots je Hausübung, graue Platzhalter,
  Nachtrag-Markierung, Sprungmarken `hu-<n>`.
- **2026-12-01 — Phase 3 (Wunsch: übersichtlicher, strukturierter, zum Auswendiglernen):** Testat-Seite neu aufgebaut —
  Themen-Kuchendiagramm mit Filter, Merkzettel, Abfrage-Modus, Werkzeug-Chips mit Popover; alle 12 Aufgaben ins neue
  Schema überführt (Aufgabe im Wortlaut des Blattes, Teilaufgaben als eigene Lösungskarten, nummerierte Schritte mit
  Stichwort, Merksatz, Fallen als Liste). Altes Schema (`stmt/plan/sol/falle`) ist entfallen.

- **2026-12-01 — Phase 4:** Prüfstand (`VERIF`, Hash je Einheit, 3 Stufen), Skript-Stand (`skript_stand.py`), Design-Notizen-Seite,
  Hinweis-Zeile (KI-erstellt, privat, ohne Gewähr).
- **2026-12-01 — Phase 5 (Design v2, alle 10 offenen Notizen):** CSS-Block „DESIGN v2“ am Ende des Stylesheets — eckig, Serifenschrift,
  volle Breite, dezente Feldfarben (linke Kante + Tönung), mehr Luft. Aufgaben sind aufklappbare `<details class="task">` (Blätter offen),
  Reihenfolge Aufgabe → Lösungskarten → Kernidee → Werkzeuge → Fallen; an jeder Aufgabe Schalter (Abfrage-Modus, Lösungen klappen,
  nach oben). `vert()` bricht Formelketten nur in der Anzeige um. Merkzettel mit Leitgedanke + Teil-Titeln. Schnellzugriff nach
  Gruppe farbcodiert (`HGROUPS`). Inhalt unverändert → Prüfstand weiter 44 × ✓.
  Hinweise: Die KaTeX-Schrift hat keine Umlaute, deshalb Schriftstapel Latin Modern → CMU → Cambria (echtes LaTeX-Schriftbild nur,
  wenn Latin Modern installiert ist). Große Patches als Dateien anlegen (Befehlszeile verträgt nur wenige tausend Zeichen).

- **2026-12-02 — Phase 6 (To-do 1–3):** `material_scan.py` → `material.js` (alle Datei-Links automatisch, 7 Vortragsübungen,
  7 Hausübungen), Termine der Testate, Testat 2 angelegt (HÜ 4–7 im Wortlaut, Kuchen, Einschätzung), `TESTATE[n].hue`.
- **2026-12-02 — Phase 7 (To-do 3a):** eigene Stoffgliederung A/B/C statt Skript-Gliederung, Route `#/stoff/<id>`,
  Skript-Nummern aus eigenen Texten entfernt, Hinweiszeile „orientiert sich am Modul Analysis 1 an der Universität Stuttgart“.
- **2026-12-02 — Phase 8 (To-do 4 + 5):** `stoff.js` (18 Themen, 38 weitere Werkzeuge, `TOOL_SEC`), `vu.js` (20 Aufgaben der
  Vortragsübungen 1–7), Seiten `#/vu/<n>`, Themenseiten und Hands-on-Seiten mit Inhalt; Querverweise Aufgabe ↔ Thema ↔ Werkzeug
  (an jeder Aufgabe „Stoff dazu“, im Werkzeug-Popover „Thema …“, auf jeder Themenseite Werkzeuge + Vortrags-/Hausübungen).
- **2026-12-02 — Phase 9 (To-do 6):** Generalprüfung, 9 Ungenauigkeiten behoben, alle 135 Einheiten ✓✓.

- **2026-12-07/08 — Phase 10 (Puzzleteile, Seite je Hausübung, Bild + Beispiel):** Ordner HA_01–HA_13 mit Unterordnern; `material_scan.py`
  liest Feedback-/Tafel-Unterordner. Seite `#/hu/<n>`, Puzzleteile je Teilaufgabe, Werkzeugkasten für beliebige Aufgabenlisten,
  Popover-Link „Ausführlich mit Bild und Beispiel“. Bild-Baukasten `figuren.js`. Lösungen Hausübung 4–7 (`hu47.js`), Testat 2 ausgearbeitet.
  Stoff neu als Bausteine mit Bild und Beispiel (18 Themen). Seitenwechsel setzt `PAGE_BASE` (Sprungmarken bleiben auf der Seite).
  Hinweis fürs Testen über den lokalen Server: Der Browser hält die Datendateien im Cache — nach Änderungen an `website_data/*.js`
  einmal `fetch(datei, {cache:'reload'})` oder Hard-Reload, sonst sieht man alte Daten.

- **2026-12-14/15 — Phase 11 (Korrekturen auswerten, Testat 2 absichern, Hausübung 8):** Feedback-Fotos Hausübung 2–5, Testat 1
  und Tafelaufschrieb Blatt 7 umbenannt (`fbNN_sMM`, `pruNN_sMM`, `taNN_sMM`), Scan kennt Musterlösung und geschriebenes Testat.
  Neue Datei `feedback.js` (58 Befunde, 11 Regeln), Seite `#/fehler`, Block „Aus deiner Korrektur“ an den Aufgaben, „Ergebnis &
  Korrektur“ auf der Seite von Testat 1, Checkliste auf der Seite von Testat 2, Zeile „Als Nächstes“ auf der Startseite.
  Testat 2 bestätigt (Hausübung 4–7), Testat 3 = Hausübung 8–11. Hausübung 8 (`HU_8_11`, `hu811.js`), Stoff Teil D (Reihen: D1, D2,
  11 Werkzeuge). Lösungen Hausübung 4–7 geprüft und nachgeschärft (siehe „Stand der Prüfung“); in h6a3 heißt der Grenzwert jetzt
  wie auf dem Blatt \(x_*\). Feedback-Slot-Symbol 🖍️ statt eines zusammengesetzten Emoji.

- **2026-12-16 — Phase 12 (Lernspiel „Durchklicken“ für Testat 2):** neue Seiten `#/lernen`, Datei `lern47.js` (36 Teilaufgaben,
  239 Fragen), Ordner `lern/` mit Quelldateien, Anleitungen und Prüfwerkzeug; Knöpfe „▶ Durchklicken“ an Aufgaben, Teilaufgaben,
  Testat-2-Seite und Startseite; Kasten „Durchklicken zeigt einen anderen Weg“ an der ausführlichen Lösung (`abw`). Fragen von 8
  Autoren geschrieben und von 8 unabhängigen Prüfern gegengeprüft (erst blind gelöst). Abgabe Hausübung 8 verlinkt. Neue Regeln:
  Committen erlaubt, Rangfolge der Lösungswege (Abschnitt 5). Später am selben Tag erweitert: jeder fertige Baustein wird direkt
  committet **und gepusht** (Abschnitt 0, Schritt 5); ausführliche Lösungen erst nach Testat 2 angleichen (Abschnitt 8).
- **2026-12-17 — Phase 13 (Durchklicken übersichtlicher, Wunsch des Nutzers):** Seite mittig und minimalistisch: Einstellungen oben,
  Feld „Gegeben“ (Vorspann des Blatts + `vor`: Ergebnisse früherer Teile als reine Formeln, Quelle über dem Relationszeichen, in
  12 Teilen), Teilaufgabe neben Ziel, Antworten im 2×2-Raster (untereinander, wenn es nicht passt), Begründung im Antwortfeld,
  Pfeile auch von Ziel- und Gegeben-Feld (ref "G"). Ziel-Felder ohne Doppelungen (kein „Erlaubt: …“, kein zweites Mal der Vorspann
  oder die Teilaufgabe). 4.1 (b) im Spiel und in der ausführlichen Lösung auf AM-GM mit \(k=2\), \(z_1:=x_n\), \(z_2:=\frac a{x_n}\)
  umgestellt (statt \(u,v\) und Indexverschiebung), 6.3 (a) zeigt den Bernoulli-Schritt wie die Musterlösung (\(k\cdot\frac1k\)) ohne
  Hilfsnamen \(h\). Je Blatt ein Autor und ein unabhängiger Prüfer (geänderte Fragen blind gelöst: alle Schlüssel bestätigt,
  5 kleine Befunde behoben). Jetzt 240 Fragen; Einheiten `h4a1`, `l:h4a1`, `l:h4a3`, `l:h6a3`, `l:h7a1`, `l:h7a2` neu gestempelt.

## 8. Nächste Schritte (Vorschlag)
1. Hausübung 9–11 einpflegen, sobald die Blätter da sind (`HU_8_11`, `hu811.js`, `UE_INFO`); neue Korrekturen (Hausübung 6 ff.,
   Testat 2) wie in Abschnitt 0 beschrieben auswerten.
2. Auf Ansage Generalprüfung (✓ → ✓✓) für Hausübung 4–8, Teil D und die Korrektur-Einheiten; Hausübung 8 und Teil D dabei mit dem
   Skript abgleichen, sobald es Cauchy-Folgen und Reihen enthält.
3. Datum von Testat 1 klären (Seite: 20.11.2026, Aufschrieb: 02.12.2026) und die Punktzahl von Aufgabe 3 nachtragen.
4. Neue Skript-Seiten (`skript_stand.py`) in `STOFF` einarbeiten; C6 (Cauchy-Folgen) und Teil D mit dem Skript abgleichen.
5. Klausurbereich füllen, sobald Material da ist.
6. **Nach Testat 2 (ab 19.12.2026, vom Nutzer so entschieden):** die ausführlichen Lösungen (`hu47.js`) in den 20 Teilen mit `abw`
   auf den Weg des Lernspiels (Musterlösung/Tafel/Korrektur) umstellen, die Einheiten neu prüfen und stempeln, danach die
   `abw`-Sätze entfernen, die dann nicht mehr zutreffen (`lern/lern_<id>.js`, `build.py`). Die Teile:
   `grep -n "abw:" website_data/lern/lern_h*.js`.
7. Lernspiel: Fragen für Hausübung 8–11 (Testat 3) schreiben, sobald Lösungen und Korrekturen da sind (Ablauf: `lern/ANLEITUNG.md`,
   `lern/PRUEFEN.md`).
