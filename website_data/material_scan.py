"""Material-Scan: liest die Ordner Vortragsuebung/, Uebung_Abgaben/, Testate/ und schreibt website_data/material.js.
Die Website baut ihre Datei-Links daraus -> neue Dateien erscheinen ohne Umbau. Aufruf im Kursordner:
    py -I -X utf8 website_data/material_scan.py              -> material.js neu schreiben, Kurzbericht
    py -I -X utf8 website_data/material_scan.py --gliederung -> zusaetzlich Aufgabentitel + Punkte je Blatt (nur Titelzeilen)
Namensschema (wird per Muster erkannt, Umlaute egal ob zusammengesetzt oder zerlegt):
    Vortragsuebung/Vortragsuebung_Material/…Vortragsübung NN am (TT.MM.JJJJ).pdf   + Loesungen/Lösung Vortragsübung NN.pdf
    Vortragsuebung/Vortragsuebung_Tafelbilder/VTUE_N_Tafelaufschrieb/*.jpeg
    Uebung_Abgaben/HA_NN/HausübungNN.pdf · Hausuebung_NN_Abgabe.pdf · Nachtrag Hausübung NN Aufgabe M.pdf
    Uebung_Abgaben/HA_NN/Feedback_NN_Abgabe/*  (Seiten des Tutor-Feedbacks) · Loesung_Tafelaufschrieb_NN_Abgabe/*  (Loesung aus der Uebung)
    Testate/Testat_NN/Blatt<N>*.pdf  (Aufschrieb fuers Testat zu Hausuebung N)
"""
import os, re, sys, json, datetime, unicodedata
nfc = lambda s: unicodedata.normalize("NFC", s)
def files(d):
    return sorted(os.listdir(d)) if os.path.isdir(d) else []
vt, ue = {}, {}
V = "Vortragsuebung/Vortragsuebung_Material"
for f in files(V):
    m = re.search(r"Vortrags.bung\s+(\d+)\s+am\s+\((\d\d\.\d\d\.\d{4})\)", nfc(f))
    if m and f.lower().endswith(".pdf"):
        vt.setdefault(int(m.group(1)), {})["blatt"] = f"{V}/{f}"; vt[int(m.group(1))]["datum"] = m.group(2)
for f in files(V + "/Loesungen"):
    m = re.search(r"Vortrags.bung\s+(\d+)", nfc(f))
    if m: vt.setdefault(int(m.group(1)), {})["loesung"] = f"{V}/Loesungen/{f}"
T = "Vortragsuebung/Vortragsuebung_Tafelbilder"
for d in files(T):
    m = re.match(r"VTUE_(\d+)", d)
    if m: vt.setdefault(int(m.group(1)), {})["tafel"] = [f"{T}/{d}/{f}" for f in files(f"{T}/{d}")]
U = "Uebung_Abgaben"
for d in files(U):
    m = re.match(r"HA_(\d+)$", d)
    if not m: continue
    e = {"nachtrag": []}
    for f in files(f"{U}/{d}"):
        g, p = nfc(f), f"{U}/{d}/{f}"
        if os.path.isdir(p):                                   # Unterordner: mehrere Seiten (Bilder/PDFs), .gitkeep zaehlt nicht
            seiten = [f"{p}/{x}" for x in files(p) if not x.startswith(".")]
            if seiten and re.match(r"(?i)feedback", g): e["feedback"] = seiten
            elif seiten and re.match(r"(?i)loesung_tafel|tafel", g): e["tafel"] = seiten
            continue
        if f.startswith("."): continue
        mn = re.search(r"Nachtrag.*?Aufgabe\s+(\d+)", g)
        if mn: e["nachtrag"].append({"aufgabe": int(mn.group(1)), "file": p})
        elif re.search(r"(?i)feedback|korrektur|korrigiert", g): e["feedback"] = [p]
        elif re.search(r"(?i)abgabe", g): e["abgabe"] = p
        elif re.match(r"Haus.bung\s*\d+\.pdf$", g): e["aufgabe"] = p
        else: e.setdefault("sonstige", []).append(p)
    if len(e) > 1 or e["nachtrag"]: ue[int(m.group(1))] = e      # leere (nur vorbereitete) Ordner erscheinen nicht auf der Seite
for d in files("Testate"):
    for f in files(f"Testate/{d}"):
        m = re.match(r"Blatt\s*(\d+)", f)
        if m: ue.setdefault(int(m.group(1)), {"nachtrag": []})["aufschrieb"] = f"Testate/{d}/{f}"
out = {"stand": datetime.date.today().isoformat(),
       "vt": [dict(n=n, **vt[n]) for n in sorted(vt)], "ue": [dict(n=n, **ue[n]) for n in sorted(ue)]}
open("website_data/material.js", "w", encoding="utf-8", newline="\n").write(
    "/* automatisch erzeugt von material_scan.py - nicht von Hand aendern */\nwindow.MATERIAL = " + json.dumps(out, ensure_ascii=True) + ";\n")
print("material.js:", len(out["vt"]), "Vortragsuebungen,", len(out["ue"]), "Hausuebungen")
for n in sorted(vt): print(f"  VUE {n}: " + ", ".join(k for k in ("blatt", "loesung", "tafel") if k in vt[n]))
for n in sorted(ue): print(f"  HUE {n}: " + ", ".join(k for k in ("aufgabe", "abgabe", "aufschrieb", "feedback", "tafel") if k in ue[n]) + (f", nachtrag x{len(ue[n]['nachtrag'])}" if ue[n]["nachtrag"] else "") + (" , SONSTIGE: " + str(ue[n]["sonstige"]) if "sonstige" in ue[n] else ""))
if "--gliederung" in sys.argv:
    import pymupdf
    for kind, items, key in (("VUE", out["vt"], "blatt"), ("HUE", out["ue"], "aufgabe")):
        for it in items:
            if key not in it: continue
            txt = "\n".join(p.get_text() for p in pymupdf.open(it[key]))
            heads = re.findall(r"Aufgabe\s+(\d+)\s*\n\s*\(([^)]*)\)\s*\n?\s*([0-9 +·x=]*Punkte)?", txt)
            ab = re.search(r"Abgabe:\s*(\d\d\.\d\d\.\d{4})", txt)
            print(f"{kind} {it['n']}" + (f" (Abgabe {ab.group(1)})" if ab else "") + ": " + " | ".join(f"A{a} {t.strip()}" + (f" [{p.strip()}]" if p else "") for a, t, p in heads))
