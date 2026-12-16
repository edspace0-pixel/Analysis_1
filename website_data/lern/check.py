# -*- coding: utf-8 -*-
"""Prueft eine Lernspiel-Datei (lern_<id>.js): Format, Regeln, KaTeX.  Aufruf (im Ordner website_data/lern):  py -X utf8 check.py lern_h4a3.js [weitere ...]
Laedt die Datei in einem Edge ohne Fenster, rendert jede Formel streng mit KaTeX und druckt einen Bericht.
Ende mit Code 0 = keine FEHLER (Warnungen sind erlaubt, aber ansehen)."""
import io, os, re, sys, subprocess, html, json, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
KATEX = "file:///" + os.path.abspath(os.path.join(HERE, "..", "katex", "katex.min.js")).replace("\\", "/")
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
VALID = io.open(os.path.join(HERE, "validate.js"), encoding="utf-8").read()
META = io.open(os.path.join(HERE, "meta.js"), encoding="utf-8").read()

def check(path):
    name = os.path.basename(path)
    m = re.match(r"lern_(h\d+a\d+)\.js$", name)
    if not m:
        return ["FEHLER: Dateiname muss lern_<id>.js heissen, z. B. lern_h4a3.js"], []
    src = io.open(path, encoding="utf-8").read()
    pre = []
    if "</script" in src.lower(): pre.append("FEHLER: Text enthaelt </script")
    if "${" in src: pre.append("FEHLER: '${' kommt vor (in R`...` verboten: vor { nie ein $)")
    page = ("<!doctype html><meta charset='utf-8'><pre id='report'>LADE</pre>\n<script src='" + KATEX + "'></script>\n<script>" + META +
            "\nwindow.EXPECT=" + json.dumps(m.group(1)) + "; window.JSERR=[]; window.addEventListener('error', e => window.JSERR.push((e.message||'Fehler') + ' (Zeile ' + (e.lineno - window.L0) + ')'));\n" +
            "</script>\n<script>window.L0 = 0;</script>\n<script>\n" + src + "\n</script>\n<script>\n" + VALID + "\n</script>\n")
    # Zeilenversatz fuer Fehlermeldungen: Zeile des Daten-<script> in der Seite
    l0 = page[:page.index("\n" + src[:40])].count("\n") + 1 if src[:40] in page else 0
    page = page.replace("window.L0 = 0;", "window.L0 = %d;" % l0)
    tmp = os.path.join(tempfile.gettempdir(), "lerncheck_%s_%d.html" % (m.group(1), os.getpid()))
    io.open(tmp, "w", encoding="utf-8", newline="\n").write(page)
    exe = EDGE if os.path.exists(EDGE) else CHROME
    try:
        out = subprocess.run([exe, "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files", "--virtual-time-budget=6000",
                              "--dump-dom", "file:///" + tmp.replace("\\", "/")], capture_output=True, timeout=90).stdout.decode("utf-8", "replace")
    finally:
        try: os.remove(tmp)
        except OSError: pass
    r = re.search(r"<pre id=\"report\">(.*?)</pre>", out, re.S)
    if not r: return pre + ["FEHLER: kein Bericht (Browser-Ausgabe leer?)"], []
    lines = html.unescape(r.group(1)).strip().split("\n")
    return pre + [l for l in lines if l.startswith("FEHLER")], [l for l in lines if not l.startswith("FEHLER")]

bad = 0
for p in sys.argv[1:]:
    errs, rest = check(p)
    print("=====", os.path.basename(p))
    for l in rest: print(l)
    for l in errs: print(l)
    print("=> %d FEHLER" % len(errs))
    bad += len(errs)
sys.exit(1 if bad else 0)
