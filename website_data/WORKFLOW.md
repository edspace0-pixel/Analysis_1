# Übersicht Analysis 1 [W26/27] — Workflow & Doku

> **Zuerst lesen (für Claude): Abschnitt 0 — Prüfstand & sparsamer Ablauf.** Nichts doppelt prüfen, wenig Quota, kurze Antworten.

## 0. Prüfstand & sparsamer Ablauf (verbindlich)

### Drei Stufen (automatisch, im Code verankert: `VERIF`, `vstatus` in index.html)
| Zeichen | Stufe | Bedeutung |
|---|---|---|
| ✓ | **verifiziert** | geprüft, aber noch nicht generalgeprüft |
| ✓✓ | **generalgeprüft** | bei einer Generalprüfung geprüft und seitdem unverändert |
| ? | **ungeprüft** | neu **oder seit der letzten Prüfung geändert** |

- Einheit = Hausübungs-Aufgabe (`h1a2`), Vortragsübungs-Aufgabe (`v3a1`), Werkzeug (`w:bernoulli`) oder Thema (`s:B4`).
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
| Neue Hausübung | Themen/Abgabe in `UE_INFO`, Aufgaben wie `HU_4_7` (erst Wortlaut, `schritte:[]`; Lösung später ergänzen) |
| Umfang eines Testats ändert sich | nur `TESTATE[n].hue` anpassen — Kuchen, Merkzettel, Werkzeugkasten, Links folgen |
| Neuer Stoff | Abschnitt in `SKRIPT` (index.html) + Eintrag in `STOFF` (`website_data/stoff.js`); neue Werkzeuge in `TOOLS_PLUS` + `TOOL_SEC` |
Querverweise entstehen **nur** aus zwei Angaben: `sec` an jeder Aufgabe (Aufgabe → Thema) und `TOOL_SEC` (Werkzeug → Thema).
Themenseite, Hands-on-Seite, Werkzeug-Popover, Suche und Mindmap leiten alles Weitere daraus ab — nichts doppelt pflegen.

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

### Stand der Prüfung (2026-12-02) — Generalprüfung durchgeführt
Alle **135 Einheiten ✓✓ generalgeprüft**: 27 Hausübungs-Aufgaben (HÜ 1–3 mit Lösung; HÜ 4–7 nur Wortlaut gegen das Blatt),
20 Vortragsübungs-Aufgaben (gegen die Musterlösungen), 70 Werkzeuge, 18 Themen. Verfahren: drei unabhängige Prüfer
(je ein Ausschnitt als Datei, nur Befunde zurück); 0 Rechen-/Beweisfehler, 9 Ungenauigkeiten behoben (u. a. sup einer
unbeschränkten Menge = ∞, „abzählbar“ braucht „unendlich“, 0 ≠ 1 bei den Körperaxiomen, fehlende Voraussetzungen).
Achtung: Sobald zu HÜ 4–7 Lösungen ergänzt werden, fallen diese Einheiten von selbst auf „?“ und sind dann zu prüfen.
Für eine nächste Generalprüfung: Ausschnitte mit einem kleinen Skript in Textdateien legen (Werkzeuge + Aufgaben + Blatt-Auszug),
damit die Prüfer nicht die ganze index.html lesen.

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
4. **Stoff nach Themen** — eigene Gliederung in drei Teilen A/B/C mit 18 Themen (`#/stoff/<id>`, z. B. `#/stoff/B4`)

## 2. Stand (2026-12-02)
- **Testat 1** (`#/testat/1`, 20.11.2026) = Hausübung 1–3: 12 Aufgaben ausgearbeitet. Quellen: Aufgabenblätter, eigene
  Lösungen in `Testate/Testat_01/`, Standardmathematik.
- **Testat 2** (`#/testat/2`, 18.12.2026) = voraussichtlich Hausübung 4–7 (`TESTATE[1].hue`, `vorlaeufig:true`): 15 Aufgaben im
  Wortlaut, Kuchen und Einschätzung — **Lösungen fehlen noch** (`schritte:[]`). **Testat 3:** 29.01.2027, Umfang offen.
- **Vortragsübungen 1–7** (`#/vu/<n>`): 20 Aufgaben kompakt ausgearbeitet (Idee → Schlüsselschritte → Merksatz), dem Weg der
  Musterlösungen folgend; Blatt, Lösung und Tafelbilder verlinkt.
- **Stoff** (`#/stoff/<id>`): 18 Themen mit Kernidee, Definitionen/Sätzen in Worten, Beispielen, Fallen; 70 Werkzeuge.
- **Übung:** HÜ 1–7 mit 4 Slots (Dateien aus `material.js`); Tutor-Feedback noch nirgends. HÜ 6: Abgabedatum auf dem Blatt
  widersprüchlich (Abgabe 09.12., Besprechung 03./04.12.) → kein Datum eingetragen.
- **Noch leer:** Klausur-Bereich (kein Material), Lösungen zu Hausübung 4–7, Testat 3.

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

## 4. Übrige Daten (index.html + drei Datendateien in `website_data/`)
| Wo | Konstante | Inhalt |
|---|---|---|
| `material.js` (erzeugt) | `window.MATERIAL` | Dateipfade aller Vortragsübungen/Hausübungen — nie von Hand ändern, `material_scan.py` laufen lassen |
| `stoff.js` | `STOFF`, `TOOLS_PLUS`, `TOOL_SEC` | Themenseiten · 38 weitere Werkzeuge · Zuordnung Werkzeug → Thema (alle 70) |
| `vu.js` | `VU_BLAETTER` | Aufgaben der Vortragsübungen (Testat-Schema ohne Punkte/`thema`; `k` je Aufgabe mit verschiedenen Buchstaben) |
| index.html | `BEREICHE` | die 4 Kacheln oben |
| index.html | `VT_INFO`, `VT` · `UE_INFO`, `UE`, `UE_SLOTS` | Themen/Termine je Vortragsübung bzw. Hausübung; Dateien kommen aus `MATERIAL`; Renderer `vuFiles(v)`, `slotGrid(u, mini)` |
| index.html | `HANDSON` | Hands-on-Kacheln mit `secs` (Themen) — Inhalt der Seite wird abgeleitet |
| index.html | `SKRIPT` | eigene Stoffgliederung: Teile A/B/C → Themen (`id`, `title`) |
| index.html | `TOOLS`, `TYPEN` | 32 Werkzeuge aus Testat 1: `{typ, n (Name), d (Ein-Satz-Erklärung)}` |
| index.html | `T1_BLAETTER`, `HU_4_7`, `TESTATE` | Hausübungs-Aufgaben; `TESTATE[n].hue` legt den Umfang eines Testats fest |
| index.html | `ALL_TASKS`, `VU_TASKS`, `EVERY_TASK`, `TOOL_USES`, `toolHref`, `secTasks` | abgeleitet: Aufgabenlisten, Werkzeug → Aufgaben, Thema → Aufgaben |

Seiten: `renderTestat` · `renderVu` (`#/vu/<n>`) · `renderSkript` (`#/stoff/<id>`) · `renderRef` (`#/ref/<key>`) — alle nutzen
`renderTask`; Aufgaben tragen `lab` (Beschriftung) und `base` (Seite), dadurch funktionieren Links für HÜ und VÜ gleich.

### Hausübungen: 4 Slots pro Blatt (Ordner `Uebung_Abgaben/HA_xx/`)
| Slot | Feld | Datei (Konvention) |
|---|---|---|
| 1 📄 Aufgabe | `slots.aufgabe` | `Uebung_Abgaben/HA_xx/Hausübungxx.pdf` (offizielles Blatt) |
| 2 📤 Abgabe | `slots.abgabe` | `Uebung_Abgaben/HA_xx/Hausuebung_xx_Abgabe.pdf` |
| 3 ✍️ Testat-Aufschrieb | `slots.aufschrieb` | `Testate/Testat_xx/…` (falls vorhanden) |
| 4 🧑‍🏫 Tutor-Feedback | `slots.feedback` | korrigierte Abgabe als PDF (sobald vorhanden) |

- Fehlt eine Datei → `null` → grauer, nicht klickbarer Platzhalter („fehlt“ / „noch keiner“ / „noch keins“).
- `notes.<slot>` = kleiner Hinweis unter dem Slot (z. B. HÜ 1: Testat-Aufschrieb = identische Datei wie die Abgabe).
- **Nachträge** (`nachtrag: [{aufgabe, zu, text, file}]`) werden doppelt markiert: Badge „➕ Nachtrag“ im Kartentitel
  und orange Zeile „➕ NACHTRAG zu Aufgabe n“ unter den Slots — auch auf der Testat-Seite.
- Die Testat-Seite liest die Dateien pro Blatt ebenfalls aus `UE` (eine Quelle).
- Sprungmarken: `#/bereich/uebung/hu-<n>`. Neue Datei einhängen = Pfad im passenden Slot eintragen.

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
- **Git:** Der Ordner ist ein Git-Repo des Nutzers. Nicht committen, nichts am Repo-Zustand ändern, außer es wird ausdrücklich verlangt.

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

## 8. Nächste Schritte (Vorschlag)
1. **Lösungen zu Hausübung 4–7** für Testat 2 (18.12.2026) — am besten aus den eigenen Aufschrieben in `Testate/Testat_02/`,
   wie bei Testat 1; Schema wie `T1_BLAETTER`, `thema`/`sec` stehen schon, Werkzeuge aus `TOOLS_PLUS` wiederverwenden.
2. Umfang von Testat 2 bestätigen (`vorlaeufig` entfernen, `status:"fertig"`), Testat 3 anlegen, sobald Blätter da sind.
3. Neue Skript-Seiten (`skript_stand.py`) in `STOFF` einarbeiten; C6 (Cauchy-Folgen) mit dem Skript abgleichen.
4. Klausurbereich füllen, sobald Material da ist.
