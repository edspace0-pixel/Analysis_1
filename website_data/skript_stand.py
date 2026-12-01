"""Skript-Stand: zeigt, welche Seiten des Vorlesungsskripts seit dem letzten Stand NEU oder GEAENDERT sind.
Gibt nur Seitennummern aus (keinen Inhalt). Aufruf im Kursordner:
    py -I website_data/skript_stand.py            -> Vergleich mit website_data/skript_stand.json
    py -I website_data/skript_stand.py --merken   -> aktuellen Stand als neue Basis speichern (erst NACH dem Verarbeiten)
"""
import sys, json, hashlib, os, pymupdf
PDF, LEDGER = "Skript_Vorlesung/Analysis_I_WS26_27.pdf", "website_data/skript_stand.json"
d = pymupdf.open(PDF)
now = {"datei_md5": hashlib.md5(open(PDF, "rb").read()).hexdigest(), "seiten": d.page_count,
       "seiten_hash": [hashlib.md5(p.get_text().encode("utf-8")).hexdigest()[:12] for p in d],
       "inhaltsverzeichnis": [[lvl, title, page] for lvl, title, page in d.get_toc()]}
old = json.load(open(LEDGER, encoding="utf-8")) if os.path.exists(LEDGER) else None
if "--merken" in sys.argv or old is None:
    now["verarbeitet"] = (old or {}).get("verarbeitet", "nur Inhaltsverzeichnis (Geruest der Website); Inhalt nicht verwendet")
    json.dump(now, open(LEDGER, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("Stand gespeichert:", now["seiten"], "Seiten")
else:
    oh, nh = old["seiten_hash"], now["seiten_hash"]
    geaendert = [i + 1 for i in range(min(len(oh), len(nh))) if oh[i] != nh[i]]
    neu = list(range(len(oh) + 1, len(nh) + 1))
    toc_neu = [t for t in now["inhaltsverzeichnis"] if t not in old["inhaltsverzeichnis"]]
    print("unveraendert" if now["datei_md5"] == old["datei_md5"] else "Datei geaendert")
    print("Seiten bisher/jetzt:", len(oh), "/", len(nh), "| geaenderte Seiten:", geaendert or "keine", "| neue Seiten:", neu or "keine")
    print("neue Ueberschriften:", len(toc_neu))
    for lvl, title, page in toc_neu: print("  ", "  " * (lvl - 1) + title, "(S.", page, ")")
