# -*- coding: utf-8 -*-
"""Blind-Quiz aus einer Lernspiel-Datei: Fragen und die vier Antworten gemischt, OHNE Kennzeichnung, ohne Begruendungen, ohne Aufschrieb.
Aufruf:  py -X utf8 quiz.py lern_h4a3.js [weitere ...]   ->  quiz/quiz_<id>.md  und  quiz/key_<id>.txt (Schluessel, erst danach oeffnen)
Auch:    py -X utf8 quiz.py --json lern_h4a3.js          ->  druckt window.LERN[id] als JSON"""
import io, os, re, sys, subprocess, html, json, tempfile, random, hashlib
HERE = os.path.dirname(os.path.abspath(__file__))
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

def load(path):
    src = io.open(path, encoding="utf-8").read()
    page = ("<!doctype html><meta charset='utf-8'><pre id='report'>LADE</pre>\n<script>\n" + src +
            "\n</script>\n<script>document.getElementById('report').textContent = JSON.stringify(window.LERN || {});</script>\n")
    tmp = os.path.join(tempfile.gettempdir(), "lernquiz_%d.html" % os.getpid())
    io.open(tmp, "w", encoding="utf-8", newline="\n").write(page)
    exe = EDGE if os.path.exists(EDGE) else CHROME
    try:
        out = subprocess.run([exe, "--headless=new", "--disable-gpu", "--no-first-run", "--allow-file-access-from-files", "--virtual-time-budget=4000",
                              "--dump-dom", "file:///" + tmp.replace("\\", "/")], capture_output=True, timeout=90).stdout.decode("utf-8", "replace")
    finally:
        try: os.remove(tmp)
        except OSError: pass
    r = re.search(r"<pre id=\"report\">(.*?)</pre>", out, re.S)
    return json.loads(html.unescape(r.group(1)))

if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--json":
        for p in args[1:]: print(json.dumps(load(p), ensure_ascii=False, indent=1))
        sys.exit(0)
    os.makedirs(os.path.join(HERE, "quiz"), exist_ok=True)
    for p in args:
        L = load(p)
        for aid, A in L.items():
            q, key = ["# Blind-Quiz " + aid, "", "Je Frage vier Antworten A–D in zufaelliger Reihenfolge. Genau eine soll richtig sein.", ""], []
            for k, P in A["teile"].items():
                q += ["## Teil " + (k or "(ganze Aufgabe)"), "", "**Aufgabe / Ziel:** " + P["ziel"], ""]
                for i, s in enumerate(P["schritte"]):
                    opts = [s["r"]] + [x[0] for x in s["x"]]
                    order = list(range(4))
                    random.Random(int(hashlib.md5(("%s|%s|%d" % (aid, k, i)).encode()).hexdigest(), 16)).shuffle(order)
                    q += ["### %s %s Frage %d" % (aid, k, i + 1), s["f"], ""]
                    for j, o in enumerate(order): q.append("- **%s** %s" % ("ABCD"[j], opts[o]))
                    q.append("")
                    key.append("%s %s Frage %d: %s" % (aid, k or "-", i + 1, "ABCD"[order.index(0)]))
            io.open(os.path.join(HERE, "quiz", "quiz_%s.md" % aid), "w", encoding="utf-8", newline="\n").write("\n".join(q))
            io.open(os.path.join(HERE, "quiz", "key_%s.txt" % aid), "w", encoding="utf-8", newline="\n").write("\n".join(key) + "\n")
            print("quiz_%s.md: %d Fragen" % (aid, len(key)))
