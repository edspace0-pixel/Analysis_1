/* Validator fuer Lernspiel-Daten (laeuft in check.py und — dieselbe Logik — auf der Seite). Schreibt den Bericht nach #report. */
(function(){
  const E = [], W = [], I = [];
  const id = window.EXPECT, L = (window.LERN || {})[id];
  (window.JSERR || []).forEach(m => E.push("FEHLER: JavaScript: " + m));
  const out = () => { document.getElementById("report").textContent = I.concat(W, E).join("\n") || "leer"; };
  if(!L){ E.push("FEHLER: window.LERN[\"" + id + "\"] fehlt (Syntaxfehler in der Datei oder falscher Schluessel)"); return out(); }
  const others = Object.keys(window.LERN).filter(k => k !== id);
  if(others.length) E.push("FEHLER: Datei definiert weitere Schluessel: " + others.join(", "));
  const want = window.TEILE[id] || [], have = Object.keys(L.teile || {});
  want.forEach(k => { if(!have.includes(k)) E.push("FEHLER: Teil " + JSON.stringify(k) + " fehlt"); });
  have.forEach(k => { if(!want.includes(k)) E.push("FEHLER: unbekannter Teil " + JSON.stringify(k) + " (erlaubt: " + JSON.stringify(want) + ")"); });

  const mathSegs = t => { const segs = []; const re = /\\\(([^]*?)\\\)|\\\[([^]*?)\\\]/g; let m; while((m = re.exec(t))) segs.push([m[1] != null ? m[1] : m[2], m[2] != null]); return segs; };
  function text(t, where, opt){
    if(typeof t !== "string" || !t.trim()){ E.push("FEHLER: " + where + ": leer oder kein Text"); return; }
    const o1 = (t.match(/\\\(/g) || []).length, c1 = (t.match(/\\\)/g) || []).length, o2 = (t.match(/\\\[/g) || []).length, c2 = (t.match(/\\\]/g) || []).length;
    if(o1 !== c1 || o2 !== c2) E.push("FEHLER: " + where + ": \\( \\) oder \\[ \\] nicht paarig");
    const plain = t.replace(/\\\(([^]*?)\\\)|\\\[([^]*?)\\\]/g, " ");
    if(/\\[a-zA-Z]+/.test(plain)) E.push("FEHLER: " + where + ": LaTeX-Befehl ausserhalb einer Formel: " + plain.match(/\\[a-zA-Z]+/)[0]);
    if(/\$/.test(plain)) W.push("WARNUNG: " + where + ": Dollarzeichen im Text");
    if(/\\\)\s*·|·\s*\\\(/.test(t)) W.push("WARNUNG: " + where + ": \"·\" als Trennzeichen neben einer Formel liest sich wie ein Malpunkt — mit \";\" trennen");
    const tags = plain.match(/<\/?[a-zA-Z][^>]*>/g) || [];
    tags.forEach(g => { if(!/^<\/?(b|i|br|u|sub|sup)>$/.test(g)) E.push("FEHLER: " + where + ": HTML-Tag nicht erlaubt: " + g); });
    ["b","i","u"].forEach(g => { if((plain.match(new RegExp("<" + g + ">", "g")) || []).length !== (plain.match(new RegExp("</" + g + ">", "g")) || []).length) E.push("FEHLER: " + where + ": <" + g + "> nicht geschlossen"); });
    for(const [tex, disp] of mathSegs(t)){
      if(/<[A-Za-z\/!]/.test(tex)) E.push("FEHLER: " + where + ": nach < fehlt ein Leerzeichen in der Formel: " + tex.slice(0, 50));
      if(/[„“”]/.test(tex)) E.push("FEHLER: " + where + ": deutsche Anfuehrungszeichen in der Formel");
      if(/\d\.\d/.test(tex.replace(/\\text\{[^{}]*\}/g, ""))) W.push("WARNUNG: " + where + ": Dezimalpunkt in Formel (Komma als 0{,}5 schreiben): " + tex.slice(0, 40));
      try{ katex.renderToString(tex, { throwOnError:true, displayMode:disp, strict:"ignore" }); }
      catch(e){ E.push("FEHLER: " + where + ": KaTeX: " + String(e.message).slice(0, 140) + "  [" + tex.slice(0, 60) + "]"); }
    }
    if(opt && opt.max && t.length > opt.max) W.push("WARNUNG: " + where + ": sehr lang (" + t.length + " Zeichen, Richtwert " + opt.max + ")");
    if(opt && opt.min && t.length < opt.min) W.push("WARNUNG: " + where + ": sehr kurz (" + t.length + " Zeichen)");
  }
  const norm = t => String(t).replace(/\s+/g, "").toLowerCase();
  let nq = 0;
  for(const k of have){
    const P = L.teile[k], wk = id + " " + (k || "(ein Teil)");
    if(!P || typeof P !== "object"){ E.push("FEHLER: " + wk + ": kein Objekt"); continue; }
    if(!["ml","tafel","fb","eigen"].includes(P.quelle)) E.push("FEHLER: " + wk + ": quelle muss \"ml\", \"tafel\", \"fb\" oder \"eigen\" sein");
    if(P.qnote != null) text(P.qnote, wk + " qnote", { max:260 });
    if(P.abw != null) text(P.abw, wk + " abw", { max:300 });
    Object.keys(P).filter(x => !["quelle","qnote","abw","vor","ziel","schritte"].includes(x)).forEach(x => E.push("FEHLER: " + wk + ": unbekanntes Feld " + x));
    if(P.vor != null){
      if(!Array.isArray(P.vor) || !P.vor.length || P.vor.length > 5) E.push("FEHLER: " + wk + ": vor muss eine Liste mit 1 bis 5 Eintraegen sein");
      else P.vor.forEach((v, j) => {
        text(v, wk + " vor[" + j + "]", { max:200 });
        if(typeof v === "string" && !/\\\(|\\\[/.test(v)) E.push("FEHLER: " + wk + " vor[" + j + "]: muss eine Formel enthalten");
        const words = typeof v === "string" ? v.replace(/\\\(([^]*?)\\\)|\\\[([^]*?)\\\]/g, " ").trim() : "";
        if(words.split(/\s+/).filter(Boolean).length > 4) W.push("WARNUNG: " + wk + " vor[" + j + "]: Text ausserhalb der Formel — vor soll ohne Erklaerung auskommen");
      });
    }
    const hasG = (Array.isArray(P.vor) && P.vor.length > 0) || !!(window.GEG && window.GEG[id]);       /* Feld „Gegeben“ = Vorspann des Blatts (geg) und/oder vor */
    text(P.ziel, wk + " ziel", { max:520 });
    const S = P.schritte;
    if(!Array.isArray(S) || !S.length){ E.push("FEHLER: " + wk + ": schritte fehlt"); continue; }
    if(S.length < 3) W.push("WARNUNG: " + wk + ": nur " + S.length + " Fragen");
    if(S.length > 12) W.push("WARNUNG: " + wk + ": " + S.length + " Fragen — pruefen, ob der Aufschrieb noch kurz ist");
    let longest = 0;
    S.forEach((s, i) => {
      const w = wk + " Frage " + (i + 1); nq++;
      const extra = Object.keys(s).filter(x => !["art","f","r","x","s","w","ref","tag","m"].includes(x));
      if(extra.length) E.push("FEHLER: " + w + ": unbekannte Felder " + extra.join(", "));
      if(!["weg","zeile","grund","form"].includes(s.art)) E.push("FEHLER: " + w + ": art muss weg | zeile | grund | form sein");
      text(s.f, w + " f", { max:240 });
      text(s.r, w + " r", { max:330 });
      text(s.s, w + " s", { max:520 });
      if(s.m != null) text(s.m, w + " m", { max:260 });
      if(!Array.isArray(s.x) || s.x.length !== 3){ E.push("FEHLER: " + w + ": x braucht genau 3 falsche Optionen [Text, Begruendung]"); }
      else {
        s.x.forEach((p, j) => {
          if(!Array.isArray(p) || p.length !== 2){ E.push("FEHLER: " + w + " x[" + j + "]: muss [Text, Begruendung] sein"); return; }
          text(p[0], w + " x[" + j + "] Text", { max:330 });
          text(p[1], w + " x[" + j + "] Begruendung", { max:420, min:30 });
        });
        const all = [s.r].concat(s.x.map(p => Array.isArray(p) ? p[0] : "")).map(norm);
        if(new Set(all).size !== 4) E.push("FEHLER: " + w + ": zwei Optionen sind gleich");
        const len = [String(s.r).length].concat(s.x.map(p => Array.isArray(p) ? String(p[0]).length : 0));
        if(len[0] > Math.max(len[1], len[2], len[3]) * 1.15) longest++;
        const mn = Math.min.apply(null, len), mx = Math.max.apply(null, len);
        if(mx > 60 && mx > mn * 2.6) W.push("WARNUNG: " + w + ": Optionen sehr unterschiedlich lang (" + len.join("/") + ") — die Laenge darf die Antwort nicht verraten");
      }
      if(s.w != null){ if(!Array.isArray(s.w)) E.push("FEHLER: " + w + ": w muss eine Liste sein"); else s.w.forEach(t => { if(!window.TOOLKEYS[t]) E.push("FEHLER: " + w + ": unbekanntes Werkzeug \"" + t + "\" (siehe werkzeuge.txt)"); }); }
      if(s.ref != null){ if(!Array.isArray(s.ref)) E.push("FEHLER: " + w + ": ref muss eine Liste sein"); else s.ref.forEach(r => { if(!(r === "Z" || (r === "G" && hasG) || (Number.isInteger(r) && r >= 1 && r <= i))) E.push("FEHLER: " + w + ": ref " + JSON.stringify(r) + " ungueltig (erlaubt: \"Z\", \"G\" nur mit Feld Gegeben (geg der Aufgabe oder vor), oder Nummer einer FRUEHEREN Frage, hier 1 bis " + i + ")"); }); }
      if(s.tag != null && !["IA","IV","IS"].includes(s.tag)) E.push("FEHLER: " + w + ": tag nur IA | IV | IS");
      const cited = (String(s.s).match(/\((\d+)\)/g) || []).map(c => +c.slice(1, -1)).filter(n => n > i);
      if(cited.length) W.push("WARNUNG: " + w + ": s zitiert (" + cited.join("), (") + "), das ist keine fruehere Zeile");
    });
    if(S.length >= 4 && longest > S.length * 0.5) W.push("WARNUNG: " + wk + ": bei " + longest + " von " + S.length + " Fragen ist die richtige Option deutlich die laengste — angleichen");
    const arts = {}; S.forEach(s => arts[s.art] = (arts[s.art] || 0) + 1);
    I.push("INFO: " + wk + ": " + S.length + " Fragen (" + Object.entries(arts).map(([a, n]) => a + " " + n).join(", ") + "), Weg: " + P.quelle);
  }
  I.push("INFO: " + id + ": " + have.length + " Teil(e), " + nq + " Fragen");
  out();
})();
