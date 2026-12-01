# Übersicht Analysis 1 [W26/27] — Workflow & Doku

Interaktive, **offline** lauffähige Lern-Übersicht als eine Datei: `../index.html`
(liegt direkt im Ordner `00_Analysis_1`, damit sie die PDFs in `Testate/`, `Uebung_Abgaben/`,
`Vortragsuebung/` per relativem Pfad verlinken kann). Hilfsdateien liegen hier in `website_data/`.
Stil und Technik wie die Analysis-2- und LAG-2-Seiten (KaTeX lokal, Hash-Routing, Hell/Dunkel, Suche).

## 1. Aufbau der Startseite (Nutzer-Vorgabe)
1. **Nach Bereich** — 4 Kacheln: Vortragsübung · Übung · Testate · Klausur (`#/bereich/<key>`)
2. **Schnellzugriff Hands-on-Themen** — 10 Spickzettel-Kacheln (`#/ref/<key>`), noch Gerüst
3. **Mindmaps** — radialer Drill-down (Renderer `RadialMap`): *Nach Kapitel* (Skript-Struktur) und
   *Nach Typ* (Werkzeuge: Definitionen · Sätze · Beweistechniken · Rechentricks)
4. **Skript chronologisch** — Kapitel → Abschnitte → Unterabschnitte (`#/skript/<id>`), noch Gerüst

## 2. Stand (2026-12-01)
- **Befüllt:** nur **Testate → Testat 1** (`#/testat/1`) = Hausübung 1–3, 12 Aufgaben, 32 Werkzeuge.
  Jede Aufgabe: 📋 Aufgabe → 🧰 Werkzeuge (je ein Satz) → 🧭 Plan in Worten → ✍️ Lösung → ⚠️ Fallen.
  Quellen: die drei PDFs in `Testate/Testat_01/` (Blätter + handschriftliche Lösungen) und Standardmathematik.
  Werkzeug-Nummern (Def. 2.1, Bem. 2.3, Satz 2.20, Lemma 2.31, Satz 2.67 …) stammen aus den Übungsblättern.
- **Übung (Stand 01.12.2026, nach Umbau des Ordners `Uebung_Abgaben`):** HÜ 1–6 mit 4 Slots verlinkt —
  Aufgabe + Abgabe überall, Testat-Aufschrieb für HÜ 1–3 (`Testate/Testat_01/`, bei HÜ 1 identisch mit der Abgabe),
  Tutor-Feedback noch nirgends (grau). Nachtrag: HÜ 4, Aufgabe 2. Inhalte der PDFs wurden bewusst nicht erneut geprüft.
- **Gerüst:** Vortragsübung (VÜ 1–5 verlinkt, VÜ 4 fehlt im Ordner), Testat 2/3, Klausur, alle Hands-on-Seiten,
  alle Skript-Abschnitte.

## 3. Daten (alles im `<script>` von index.html)
| Konstante | Inhalt |
|---|---|
| `BEREICHE` | die 4 Kacheln oben |
| `VT` | Material je Vortragsübung (Pfade relativ zu index.html) |
| `UE`, `UE_SLOTS` | Hausübungen mit **4 festen Slots** (siehe unten) + `nachtrag`-Liste; Renderer `slotGrid(u, mini)` |
| `HANDSON` | Hands-on-Kacheln: `plan` = geplante Karten, `seen` = passende Aufgaben-IDs |
| `SKRIPT` | Kapitelstruktur (nur Überschriften) |
| `TOOLS`, `TYPEN` | Werkzeugkasten: `{typ, n (Name), d (Ein-Satz-Erklärung)}` |
| `T1_BLAETTER` | Testat 1: Blätter → Aufgaben `{id, hu, nr, t, pts, sec, tools, stmt, plan, sol, falle}` |
| `TESTATE` | Testat 1–3; Testat 2/3 haben noch kein `blaetter` → Platzhalterseite |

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
  und orange Zeile „➕ NACHTRAG zu Aufgabe n“ unter den Slots — auch auf der Testat-Seite, falls die HÜ zu einem Testat gehört.
- Die Testat-Seite liest die Dateien pro Blatt ebenfalls aus `UE` (eine Quelle; `T1_BLAETTER` hat keine Pfade mehr).
- Sprungmarken: `#/bereich/uebung/hu-<n>` (z. B. aus der Suche oder vom Testat-Blattkopf).
- Neue Datei einhängen = Pfad im passenden Slot eintragen (Umlaute exakt wie auf der Platte!).

**Neues Testat:** analog `T1_BLAETTER` ein `T2_BLAETTER` anlegen und bei `TESTATE[1].blaetter` eintragen
(Renderer `renderTestat` ist generisch; Deep-Links `#/testat/<n>/a-<id>` bzw. `/w-<tool>` bzw. `/b-<blatt>`).
`sec` einer Aufgabe = Skript-Abschnitt → erscheint automatisch in Skript-Liste, Abschnittsseite und Mindmap.

## 4. Regeln / Fallstricke
- Text-/Formelfelder als `String.raw` mit Backticks; darin **keine Backticks** und kein `${`.
- In Formeln nach `<` **immer ein Leerzeichen** (`a < b`) — sonst liest der HTML-Parser `<b…` als Tag.
- Keine deutschen Anführungszeichen „…“ innerhalb von `\( \)` / `\[ \]`; in SVG-Texten kein KaTeX (nur Unicode).
- **Dateinamen:** `Vortragsuebung/VTUE1` und `VTUE2` sind mit zerlegtem „ü“ (u + U+0308) gespeichert →
  im Pfad `ü` schreiben. Andere PDFs nutzen normales „ü“.
- `body` nicht auf `height:100%` setzen (sonst ist der Sticky-Header nach einer Bildschirmhöhe weg);
  Seitenkopf-CSS heißt `body>header`, damit Aufgaben-`<header>` nicht mitgestylt werden.
- **Vorlesungsskript:** Seite 1 des Skripts untersagt das Hochladen in ein KI-Sprachmodell. Deshalb wurde
  daraus nur das Inhaltsverzeichnis (Kapitelüberschriften) für das Gerüst verwendet. Inhalte für „Skript
  chronologisch“ besser aus eigenen Mitschrieben/Literatur erstellen bzw. vorher klären.

## 5. Verifikation (so geprüft)
Lokaler Server: `py -m http.server 8141` im Ordner `00_Analysis_1` (Config `.claude/launch.json`, Name `ana1`).
- Testat 1: 716 KaTeX-Formeln, 0 Fehler, keine ungerenderten Delimiter; 4 Venn-Diagramme, Cantor-Raster, Zahlenstrahl.
- Alle 31 verlinkten PDFs/Bilder existieren (Skript `linkcheck`: Pfade aus index.html gegen die Platte, inkl. ̈-Pfade);
  umgekehrt ist jede Datei in `Uebung_Abgaben/`, `Testate/`, `Vortragsuebung/` verlinkt. Alle 25 Skript-Seiten,
  10 Hands-on-Seiten, Klausur, Testat 2/3 rendern; Übungsseite: 6 Karten, Sprung `#/bereich/uebung/hu-4` ok.
- Mindmap: keine Überlappungen (Kap. 2 mit 7 Ästen, „Beweistechniken“ mit 10 Ästen); Suche, Deep-Links, Selbsttest-Schalter, Dunkelmodus ok.
- Nach Datei-Edits im Browser `location.reload()` (Hash-Navigation allein lädt die Daten nicht neu).

## 6. Nächste Schritte (Vorschlag)
1. Testat 2 und 3 ausarbeiten, sobald das Material in `Testate/` liegt (gleiches Schema).
2. Hands-on-Spickzettel füllen (Karten: Regel → in Worten → Rechenbeispiel), beginnend mit Induktion und Sup/Inf.
3. Vortragsübungen ausarbeiten; Klausurbereich mit Altklausuren befüllen.
