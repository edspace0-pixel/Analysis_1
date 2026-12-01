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
- **Gerüst:** Vortragsübung (VÜ 1–5 verlinkt, VÜ 4 fehlt im Ordner), Übung (HÜ 1–6 verlinkt),
  Testat 2/3, Klausur, alle Hands-on-Seiten, alle Skript-Abschnitte.

## 3. Daten (alles im `<script>` von index.html)
| Konstante | Inhalt |
|---|---|
| `BEREICHE` | die 4 Kacheln oben |
| `VT`, `UE` | Material je Vortragsübung / Hausübung (Pfade relativ zu index.html) |
| `HANDSON` | Hands-on-Kacheln: `plan` = geplante Karten, `seen` = passende Aufgaben-IDs |
| `SKRIPT` | Kapitelstruktur (nur Überschriften) |
| `TOOLS`, `TYPEN` | Werkzeugkasten: `{typ, n (Name), d (Ein-Satz-Erklärung)}` |
| `T1_BLAETTER` | Testat 1: Blätter → Aufgaben `{id, hu, nr, t, pts, sec, tools, stmt, plan, sol, falle}` |
| `TESTATE` | Testat 1–3; Testat 2/3 haben noch kein `blaetter` → Platzhalterseite |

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
- Alle 28 verlinkten PDFs/Bilder liefern HTTP 200; alle 25 Skript-Seiten, 10 Hands-on-Seiten, Klausur, Testat 2/3 rendern.
- Mindmap: keine Überlappungen (Kap. 2 mit 7 Ästen, „Beweistechniken“ mit 10 Ästen); Suche, Deep-Links, Selbsttest-Schalter, Dunkelmodus ok.
- Nach Datei-Edits im Browser `location.reload()` (Hash-Navigation allein lädt die Daten nicht neu).

## 6. Nächste Schritte (Vorschlag)
1. Testat 2 und 3 ausarbeiten, sobald das Material in `Testate/` liegt (gleiches Schema).
2. Hands-on-Spickzettel füllen (Karten: Regel → in Worten → Rechenbeispiel), beginnend mit Induktion und Sup/Inf.
3. Vortragsübungen ausarbeiten; Klausurbereich mit Altklausuren befüllen.
