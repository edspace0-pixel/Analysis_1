/* =========================================================================
   FIGUREN — kleiner Bild-Baukasten: aus einer kurzen Beschreibung (Objekt) wird ein SVG-Bild.   Aufruf: FIG(spec) → HTML
   Zweck: Bilder stehen als DATEN in stoff.js (Feld viz) — einheitlicher Stil, hell/dunkel automatisch, keine Handarbeit am SVG.
   Texte IM Bild: nur einfacher Text/Unicode (x₁, aₙ, ε, ≤, √2, ℝ) — KEIN LaTeX. Bildunterschrift cap: HTML, darf \( … \) enthalten.
   Farben: farbe:1…8 (Farbplätze der Seite; 1 = Standard, 2/3/4 für Zweites/Drittes/Warnung). Zahlen mit Dezimalpunkt schreiben.
   Formeln für Werte sind JavaScript-Ausdrücke als Text: "1/(n+1)", "pow(-1,n)", "sqrt(x)", "abs(x)" (erlaubt: abs sqrt pow sin cos floor ceil min max exp log sign PI).

   ALLE BILDTYPEN (t):
   ---------------------------------------------------------------------------------------------------------------------------
   strahl   Zahlenstrahl.            { t:"strahl", x:[-1,3], ticks:[0,1,2], beschr:{"0.5":"½"},
              punkte:[{ x:1, text:"1", hohl:true, farbe:2, pos:"unten", hoch:1 }],           // hohl = gehört nicht dazu; hoch = Text eine Stufe höher
              intervalle:[{ a:0, b:1, l:"[", r:")", text:"M", farbe:1, zeile:0 }],           // l/r: "[" "]" = Rand gehört dazu, "(" ")" = nicht;
                                                                                             // a:"-inf" / b:"inf" = läuft aus dem Bild; zeile 1,2,… = Reihen über der Achse
              marken:[{ x:1, text:"sup M", farbe:4, pos:"oben", hoch:1 }],                   // senkrechter Strich mit Beschriftung
              spannen:[{ a:0.75, b:1.25, text:"ε" }] }                                       // Doppelpfeil über der Achse (Abstand zeigen)
   folge    Folge als Punkte (n, aₙ). { t:"folge", a:"1/(n+1)", n:[0,20], y:[-0.2,1.1],        // statt a auch werte:[1,0.5,…]
              folgen:[{ a:"…", text:"aₙ", farbe:1 }, { a:"…", text:"bₙ", farbe:2 }],          // mehrere Folgen (statt a)
              linien:[{ y:0, text:"Grenzwert 0", farbe:4, strich:true }],                    // waagrechte Linie (oder { x:… } senkrecht)
              band:{ y:0, eps:0.2, text:"ε-Streifen" },                                      // getönter Streifen y ± eps
              ab:{ n:5, text:"ab N = 5" },                                                   // senkrechte Marke VOR dem Index n
              teil:[{ wenn:"n%2==0", text:"gerade n", farbe:2 }],                            // Teilfolge der ersten Folge einfärben
              achsen:["n","aₙ"] }
   graph    Funktions-Schaubild.     { t:"graph", x:[-2,2], y:[-0.5,2.5], kurven:[{ f:"abs(x)", text:"|x|", farbe:1, von:-2, bis:2, strich:false }],
              punkte:[{ x:1, y:1, text:"(1,1)", pos:"rechts", hohl:false }], linien:[{ y:1 }, { x:1 }], achsen:["x","y"], gleich:true }
   ebene    Komplexe Zahlenebene (gleiche Maßstäbe, Achsen Re/Im). { t:"ebene", x:[-2,2], y:[-2,2],
              punkte:[{ x:1, y:1, text:"z = 1 + i" }], kreise:[{ x:0, y:0, r:1, voll:false, strich:true, text:"|z| = 1", farbe:2 }],
              strecken:[{ von:[0,0], nach:[1,1], pfeil:true, text:"z", farbe:1, strich:false }],
              flaechen:[{ x:[1,2], y:[-2,2], farbe:3 }], texte:[{ x:0.5, y:1.5, text:"…" }] }
            (punkte, kreise, strecken, flaechen, texte, linien, kurven, folgen gehen in graph UND ebene.)
   pfeile   Pfeildiagramm für Abbildungen. { t:"pfeile", spalten:[{ titel:"A", el:["1","2","3"] }, { titel:"B", el:["a","b","c"] }],
              pf:[[0,0],[1,0],[2,2]],                 // Pfeil von Element i der linken zu Element j der rechten Spalte (ab 0 gezählt)
              namen:["f"], rot:[[1,1]] }              // rot: [Spalte, Element] hervorheben (z. B. „wird nicht getroffen“)
            Drei Spalten (Verkettung): pf:[ [[0,0],[1,1]], [[0,1],[1,0]] ], namen:["g","f"].
   venn     Mengenbild.              { t:"venn", mengen:2, fuell:["AB"], namen:["A","B"], farbe:1 }
            Gebiete: Großbuchstaben der Mengen, in denen das Gebiet liegt: 2 Mengen: "A" (nur A), "B", "AB", "X" (außerhalb);
            3 Mengen: "A","B","C","AB","AC","BC","ABC","X". Ganz A bei 2 Mengen = ["A","AB"].
   tabelle  Tabelle (HTML, Zellen dürfen \( … \) enthalten). { t:"tabelle", kopf:["\\(A\\)","\\(B\\)","\\(A\\land B\\)"], zeilen:[["w","w","w"],["w","f","f"]], hervor:[2] }
   kette    Kästchen-Kette mit Pfeilen (Induktion, Beweisplan, Rekursion). { t:"kette", glieder:["A(0)","A(1)","A(2)","…"], pfeil:"⇒", oben:["IS","IS","IS"], unten:["IA","","",""], farbe:1 }
   pascal   Pascalsches Dreieck.     { t:"pascal", n:5, hervor:[[4,1],[4,2],[5,2]] }                     // [Zeile n, Stelle k]
   cantor   Diagonal-Abzählung von ℕ×ℕ. { t:"cantor" }
   svg      Notlösung: fertiges SVG. { t:"svg", code:"<svg viewBox=…>…</svg>" }   (nur wenn kein Typ passt; Farben über currentColor / var(--s1))
   Überall möglich: cap:"Bildunterschrift", b:Breite (Standard 440–460), h:Höhe (graph/folge).
   ========================================================================= */
(function(){
let UID = 0;
const COL = c => `var(--s${c || 1})`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const r1 = v => Math.round(v * 10) / 10;
const num = v => String(Math.round(v * 1000) / 1000).replace(".", ",").replace("-", "−");
const FN = {};
const fn = e => FN[e] || (FN[e] = new Function("n", "x", "M", "const {abs,sqrt,pow,sin,cos,floor,ceil,min,max,exp,log,sign,round,PI,E}=M; return (" + e + ");"));
const ev = (e, v) => fn(e)(v, v, Math);
function ticks(lo, hi, want){
  const raw = (hi - lo) / (want || 6), p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p, st = (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p, out = [];
  for(let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) out.push(Math.round(v / st) * st);
  return out;
}
const svgOpen = (W, H, label) => `<svg viewBox="0 0 ${r1(W)} ${r1(H)}" width="${r1(W)}" height="${r1(H)}" role="img" aria-label="${esc(label || "Abbildung")}">`;
function T(x, y, text, o){
  o = o || {};
  return `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${o.a || "middle"}"${o.c ? ` style="fill:${o.c}"` : ""}${o.k ? ` class="${o.k}"` : ""}>${esc(text)}</text>`;
}
function arrow(x1, y1, x2, y2, col, extra){
  const a = Math.atan2(y2 - y1, x2 - x1), h = 8, P = ang => `${r1(x2 - h * Math.cos(a + ang))},${r1(y2 - h * Math.sin(a + ang))}`;
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2 - 4 * Math.cos(a))}" y2="${r1(y2 - 4 * Math.sin(a))}" stroke="${col}" ${extra || 'stroke-width="1.6"'}/>` +
         `<polygon points="${r1(x2)},${r1(y2)} ${P(0.4)} ${P(-0.4)}" fill="${col}"${/opacity/.test(extra || "") ? ' fill-opacity=".55"' : ""}/>`;
}
const AX = 'stroke-width="1.2" stroke-opacity=".55"';

/* ---------- Zahlenstrahl ---------- */
function strahl(sp){
  const W = sp.b || 460, x0 = sp.x[0], x1 = sp.x[1], iv = sp.intervalle || [], pk = sp.punkte || [], mk = sp.marken || [];
  const rows = iv.reduce((m, i) => Math.max(m, i.zeile || 0), 0), lv = pk.concat(mk).reduce((m, p) => Math.max(m, p.pos === "unten" ? 0 : (p.hoch || 0)), 0);
  const ay = 34 + rows * 17 + lv * 14 + (sp.spannen ? 20 : 0), below = pk.concat(mk).filter(p => p.pos === "unten").reduce((m, p) => Math.max(m, 1 + (p.hoch || 0)), 0);
  const H = ay + 28 + below * 15;
  const X = v => v === "inf" ? W - 16 : v === "-inf" ? 16 : 36 + (v - x0) / (x1 - x0) * (W - 72);
  let s = svgOpen(W, H, sp.alt || "Zahlenstrahl") + arrow(8, ay, W - 6, ay, "currentColor", AX);
  (Array.isArray(sp.ticks) ? sp.ticks : ticks(x0, x1, 8)).forEach(v => {
    const lab = (sp.beschr || {})[v];
    s += `<line x1="${r1(X(v))}" y1="${ay - 4}" x2="${r1(X(v))}" y2="${ay + 4}" stroke="currentColor" ${AX}/>` + T(X(v), ay + 19, lab != null ? lab : num(v), { k:"mu" });
  });
  iv.forEach(i => {
    const y = ay - (i.zeile || 0) * 17, c = COL(i.farbe), xa = X(i.a), xb = X(i.b);
    s += `<line x1="${r1(xa)}" y1="${y}" x2="${r1(xb)}" y2="${y}" stroke="${c}" stroke-width="5" opacity=".85"/>`;
    [[i.a, xa, (i.l || "[") === "["], [i.b, xb, (i.r || "]") === "]"]].forEach(([v, x, zu]) => {
      if(typeof v !== "string") s += `<circle cx="${r1(x)}" cy="${y}" r="5" fill="${zu ? c : "var(--panel)"}" stroke="${c}" stroke-width="2"/>`; });
    if(i.text) s += T((xa + xb) / 2, y - 9, i.text, { c, k:"fb" });
  });
  (sp.spannen || []).forEach(q => {
    const y = ay - rows * 17 - lv * 14 - 22, xa = X(q.a), xb = X(q.b), c = COL(q.farbe || 4);
    s += arrow((xa + xb) / 2, y, xb, y, c) + arrow((xa + xb) / 2, y, xa, y, c) + (q.text ? T((xa + xb) / 2, y - 6, q.text, { c, k:"fb" }) : "");
  });
  mk.forEach(m => {
    const x = X(m.x), c = COL(m.farbe || 4), up = m.pos !== "unten";
    s += `<line x1="${r1(x)}" y1="${ay - 10}" x2="${r1(x)}" y2="${ay + 10}" stroke="${c}" stroke-width="2.2"/>` +
         (m.text ? T(x, up ? ay - 15 - (m.hoch || 0) * 14 : ay + 33 + (m.hoch || 0) * 15, m.text, { c, k:"fb" }) : "");
  });
  pk.forEach(p => {
    const x = X(p.x), c = COL(p.farbe), up = p.pos !== "unten";
    s += `<circle cx="${r1(x)}" cy="${ay}" r="${p.klein ? 2.6 : 4.6}" fill="${p.hohl ? "var(--panel)" : c}" stroke="${c}" stroke-width="2"/>` +
         (p.text ? T(x, up ? ay - 11 - (p.hoch || 0) * 14 : ay + 33 + (p.hoch || 0) * 15, p.text, { c }) : "");
  });
  return s + "</svg>";
}

/* ---------- Koordinatenbild: folge · graph · ebene ---------- */
function plot(sp, kind){
  const id = "fg" + (++UID), eq = kind === "ebene" ? sp.gleich !== false : !!sp.gleich, W = sp.b || 440;
  const seqs = sp.folgen || (kind === "folge" ? [{ a:sp.a, werte:sp.werte, text:sp.text, farbe:sp.farbe }] : []), nR = sp.n || [0, 20];
  const pts = seqs.map(q => { const r = q.n || nR, o = [];
    if(q.werte) q.werte.forEach((v, i) => o.push([r[0] + i, v])); else for(let n = r[0]; n <= r[1]; n++){ const v = ev(q.a, n); if(isFinite(v)) o.push([n, v]); }
    return o; });
  const teil = sp.teil ? (Array.isArray(sp.teil) ? sp.teil : [sp.teil]) : [];
  const leg = [];
  seqs.forEach(q => { if(q.text) leg.push([COL(q.farbe), q.text, "p"]); });
  teil.forEach(t => { if(t.text) leg.push([COL(t.farbe || 2), t.text, "p"]); });
  (sp.kurven || []).forEach(k => { if(k.text) leg.push([COL(k.farbe), k.text, "l"]); });
  let x0, x1, y0, y1;
  if(sp.x){ x0 = sp.x[0]; x1 = sp.x[1]; } else { x0 = nR[0] - 0.7; x1 = nR[1] + 0.7; }
  if(sp.y){ y0 = sp.y[0]; y1 = sp.y[1]; }
  else {
    const all = pts.flat().map(p => p[1]).concat((sp.linien || []).filter(l => l.y != null).map(l => l.y));
    if(sp.band) all.push(sp.band.y - sp.band.eps, sp.band.y + sp.band.eps);
    if(!all.length) all.push(-1, 1);
    let lo = Math.min(...all), hi = Math.max(...all); if(hi - lo < 1e-9){ lo -= 1; hi += 1; }
    const pad = (hi - lo) * 0.12; y0 = lo - pad; y1 = hi + pad;
  }
  const L = 44, Rm = 18, B = 30, T0 = 14 + (leg.length ? 20 : 0);
  const H = eq ? T0 + B + (W - L - Rm) * (y1 - y0) / (x1 - x0) : (sp.h || 250);
  const X = v => L + (v - x0) / (x1 - x0) * (W - L - Rm), Y = v => H - B - (v - y0) / (y1 - y0) * (H - B - T0);
  const ach = sp.achsen || (kind === "ebene" ? ["Re", "Im"] : kind === "folge" ? ["n", ""] : ["x", "y"]);
  let s = svgOpen(W, H, sp.alt || "Schaubild") + `<defs><clipPath id="${id}"><rect x="${L}" y="${T0 - 6}" width="${W - L - Rm}" height="${r1(H - B - T0 + 12)}"/></clipPath></defs>`;
  /* Legende */
  let lx = L; leg.forEach(([c, t, k]) => { s += (k === "p" ? `<circle cx="${lx + 5}" cy="11" r="4" fill="${c}"/>` : `<line x1="${lx}" y1="11" x2="${lx + 12}" y2="11" stroke="${c}" stroke-width="2.4"/>`) + T(lx + 17, 15, t, { a:"start" }); lx += 30 + String(t).length * 6.6; });
  /* Achsen + Teilstriche (Beschriftung immer unten bzw. links) */
  const xa = (y0 <= 0 && y1 >= 0) ? Y(0) : H - B, ya = (kind !== "folge" && x0 <= 0 && x1 >= 0) ? X(0) : L;
  let xt = sp.xt || ticks(x0, x1, kind === "folge" ? 10 : 7); if(kind === "folge") xt = xt.filter(v => Number.isInteger(v) && v >= x0 && v <= x1);
  const yt = sp.yt || ticks(y0, y1, 5);
  xt.forEach(v => { s += `<line x1="${r1(X(v))}" y1="${r1(xa - 3)}" x2="${r1(X(v))}" y2="${r1(xa + 3)}" stroke="currentColor" ${AX}/>` + T(X(v), H - B + 16, num(v), { k:"mu" }); });
  yt.forEach(v => { s += `<line x1="${r1(ya - 3)}" y1="${r1(Y(v))}" x2="${r1(ya + 3)}" y2="${r1(Y(v))}" stroke="currentColor" ${AX}/>` + T(L - 8, Y(v) + 4, num(v), { a:"end", k:"mu" }); });
  s += arrow(L - 4, xa, W - 4, xa, "currentColor", AX) + arrow(ya, H - B + 4, ya, T0 - 10, "currentColor", AX);
  if(ach[0]) s += T(W - 6, xa - 7, ach[0], { a:"end", k:"mu" });
  if(ach[1]) s += T(ya + 8, T0 - 2, ach[1], { a:"start", k:"mu" });
  s += `<g clip-path="url(#${id})">`;
  (sp.flaechen || []).forEach(f => { const c = COL(f.farbe || 3), ax = X(Math.max(x0, f.x[0])), bx = X(Math.min(x1, f.x[1])), ty = Y(Math.min(y1, f.y[1])), by = Y(Math.max(y0, f.y[0]));
    s += `<rect x="${r1(ax)}" y="${r1(ty)}" width="${r1(bx - ax)}" height="${r1(by - ty)}" fill="${c}" fill-opacity=".16"/>`; });
  if(sp.band){ const b = sp.band, c = COL(b.farbe || 3), ty = Y(b.y + b.eps), by = Y(b.y - b.eps);
    s += `<rect x="${L}" y="${r1(ty)}" width="${W - L - Rm}" height="${r1(by - ty)}" fill="${c}" fill-opacity=".15"/>` +
         [ty, by].map(y => `<line x1="${L}" y1="${r1(y)}" x2="${W - Rm}" y2="${r1(y)}" stroke="${c}" stroke-dasharray="5 4" stroke-width="1.3"/>`).join(""); }
  (sp.linien || []).forEach(l => { const c = COL(l.farbe || 4), da = l.strich === false ? "" : ' stroke-dasharray="6 4"';
    s += l.y != null ? `<line x1="${L}" y1="${r1(Y(l.y))}" x2="${W - Rm}" y2="${r1(Y(l.y))}" stroke="${c}" stroke-width="1.6"${da}/>`
                     : `<line x1="${r1(X(l.x))}" y1="${T0 - 6}" x2="${r1(X(l.x))}" y2="${H - B}" stroke="${c}" stroke-width="1.6"${da}/>`; });
  (sp.kreise || []).forEach(k => { const c = COL(k.farbe);
    s += `<ellipse cx="${r1(X(k.x))}" cy="${r1(Y(k.y))}" rx="${r1(k.r * (W - L - Rm) / (x1 - x0))}" ry="${r1(k.r * (H - B - T0) / (y1 - y0))}" fill="${k.voll ? c : "none"}" fill-opacity=".16" stroke="${c}" stroke-width="1.8"${k.strich ? ' stroke-dasharray="6 4"' : ""}/>`; });
  (sp.kurven || []).forEach(k => { const c = COL(k.farbe), a = Math.max(x0, k.von != null ? k.von : x0), b = Math.min(x1, k.bis != null ? k.bis : x1), span = y1 - y0; let d = "", pen = false;
    for(let i = 0; i <= 240; i++){ const x = a + (b - a) * i / 240, y = ev(k.f, x);
      if(!isFinite(y) || y > y1 + span || y < y0 - span){ pen = false; continue; }
      d += (pen ? "L" : "M") + r1(X(x)) + "," + r1(Y(y)); pen = true; }
    s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2"${k.strich ? ' stroke-dasharray="6 4"' : ""}/>`; });
  (sp.strecken || []).forEach(q => { const c = COL(q.farbe), ax = X(q.von[0]), ay = Y(q.von[1]), bx = X(q.nach[0]), by = Y(q.nach[1]), ex = `stroke-width="2"${q.strich ? ' stroke-dasharray="6 4"' : ""}`;
    s += q.pfeil ? arrow(ax, ay, bx, by, c, ex) : `<line x1="${r1(ax)}" y1="${r1(ay)}" x2="${r1(bx)}" y2="${r1(by)}" stroke="${c}" ${ex}/>`; });
  pts.forEach((o, qi) => { const q = seqs[qi], c = COL(q.farbe);
    o.forEach(([n, v]) => { const t = qi === 0 ? teil.find(z => ev(z.wenn, n)) : null;
      s += `<circle cx="${r1(X(n))}" cy="${r1(Y(v))}" r="${t ? 4.2 : 3.3}" fill="${t ? COL(t.farbe || 2) : c}"/>`; }); });
  s += "</g>";
  if(sp.ab){ const x = X(sp.ab.n - 0.5), c = COL(sp.ab.farbe || 2);
    s += `<line x1="${r1(x)}" y1="${T0 - 4}" x2="${r1(x)}" y2="${H - B}" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 3"/>` + (sp.ab.text ? T(x + 5, T0 + 8, sp.ab.text, { a:"start", c, k:"fb" }) : ""); }
  if(sp.band && sp.band.text) s += T(W - Rm - 4, Y(sp.band.y + sp.band.eps) - 5, sp.band.text, { a:"end", c:COL(sp.band.farbe || 3), k:"fb" });
  (sp.linien || []).forEach(l => { if(!l.text) return; const c = COL(l.farbe || 4);
    s += l.y != null ? T(W - Rm - 4, Y(l.y) + (l.unten ? 15 : -5), l.text, { a:"end", c, k:"fb" }) : T(X(l.x) + 5, T0 + 8, l.text, { a:"start", c, k:"fb" }); });
  (sp.kreise || []).forEach(k => { if(k.text) s += T(X(k.x), Y(k.y + k.r) - 6, k.text, { c:COL(k.farbe), k:"fb" }); });
  (sp.strecken || []).forEach(q => { if(q.text) s += T((X(q.von[0]) + X(q.nach[0])) / 2 + 8, (Y(q.von[1]) + Y(q.nach[1])) / 2 - 6, q.text, { a:"start", c:COL(q.farbe), k:"fb" }); });
  (sp.punkte || []).forEach(p => { const x = X(p.x), y = Y(p.y), c = COL(p.farbe), pos = p.pos || "oben";
    s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.4" fill="${p.hohl ? "var(--panel)" : c}" stroke="${c}" stroke-width="2"/>`;
    if(p.text) s += pos === "unten" ? T(x, y + 17, p.text, { c }) : pos === "links" ? T(x - 9, y + 4, p.text, { a:"end", c }) : pos === "rechts" ? T(x + 9, y + 4, p.text, { a:"start", c }) : T(x, y - 9, p.text, { c }); });
  (sp.texte || []).forEach(t => { s += T(X(t.x), Y(t.y), t.text, { c: t.farbe ? COL(t.farbe) : null, a: t.anker || "middle" }); });
  return s + "</svg>";
}

/* ---------- Pfeildiagramm ---------- */
function pfeile(sp){
  const cols = sp.spalten, n = cols.length, gap = sp.abstand || 120, cw = 78, rh = 30, mx = Math.max(...cols.map(c => c.el.length));
  const W = 24 + n * cw + (n - 1) * gap, H = 34 + mx * rh + 14, cx = i => 12 + cw / 2 + i * (cw + gap), ey = (c, j) => 34 + (mx - c.el.length) * rh / 2 + j * rh + rh / 2;
  let pf = sp.pf || []; if(pf.length && typeof pf[0][0] === "number") pf = [pf];
  const rot = (sp.rot || []).map(r => r.join(",")), c0 = COL(sp.farbe);
  let s = svgOpen(W, H, sp.alt || "Pfeildiagramm");
  cols.forEach((c, i) => {
    s += `<ellipse cx="${cx(i)}" cy="${34 + mx * rh / 2}" rx="${cw / 2}" ry="${c.el.length * rh / 2 + 7}" fill="currentColor" fill-opacity=".05" stroke="currentColor" stroke-opacity=".45"/>` + (c.titel ? T(cx(i), 17, c.titel, { k:"fb" }) : "");
    c.el.forEach((e, j) => { const hot = rot.includes(i + "," + j); s += T(cx(i), ey(c, j) + 4, e, hot ? { c:COL(4), k:"fb" } : {}); });
  });
  pf.forEach((list, g) => { list.forEach(([i, j]) => { const a = cols[g], b = cols[g + 1];
    s += arrow(cx(g) + 12 + String(a.el[i]).length * 3.6, ey(a, i), cx(g + 1) - 12 - String(b.el[j]).length * 3.6, ey(b, j), c0); });
    if((sp.namen || [])[g]) s += T((cx(g) + cx(g + 1)) / 2, 17, sp.namen[g], { c:c0, k:"fb" }); });
  return s + "</svg>";
}

/* ---------- Venn ---------- */
function venn(sp){
  const id = "fv" + (++UID), k = sp.mengen === 3 ? 3 : 2, W = 240, H = k === 3 ? 176 : 160, nm = sp.namen || ["A", "B", "C"], c = COL(sp.farbe);
  const C = k === 3 ? { A:[96, 70, 42], B:[146, 70, 42], C:[121, 112, 42] } : { A:[94, 80, 48], B:[146, 80, 48] }, keys = Object.keys(C);
  const circ = (q, at) => `<circle cx="${C[q][0]}" cy="${C[q][1]}" r="${C[q][2]}" ${at}/>`;
  let defs = keys.map(q => `<clipPath id="${id}${q}">${circ(q, "")}</clipPath>`).join(""), body = "";
  (sp.fuell || []).forEach((reg, ri) => {
    const inn = keys.filter(q => reg.includes(q)), out = keys.filter(q => !reg.includes(q));
    let m = `<rect width="${W}" height="${H}" fill="black"/>`;
    if(reg === "X") m = `<rect width="${W}" height="${H}" fill="white"/>` + keys.map(q => circ(q, 'fill="black"')).join("");
    else m += inn.reduce((acc, q) => `<g clip-path="url(#${id}${q})">${acc}</g>`, `<rect width="${W}" height="${H}" fill="white"/>`) + out.map(q => circ(q, 'fill="black"')).join("");
    defs += `<mask id="${id}m${ri}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">${m}</mask>`;
    body += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="${c}" fill-opacity=".38" mask="url(#${id}m${ri})"/>`;
  });
  let s = svgOpen(W, H, sp.alt || "Mengenbild") + `<defs>${defs}</defs>${body}<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="currentColor" stroke-opacity=".45"/>` +
    keys.map(q => circ(q, 'fill="none" stroke="currentColor" stroke-opacity=".7" stroke-width="1.4"')).join("") + T(18, 24, sp.grund || "X", { k:"mu" });
  s += T(C.A[0] - C.A[2] * 0.62, C.A[1] - C.A[2] * 0.5, nm[0], { k:"fb" }) + T(C.B[0] + C.B[2] * 0.62, C.B[1] - C.B[2] * 0.5, nm[1], { k:"fb" });
  if(k === 3) s += T(C.C[0], C.C[1] + C.C[2] * 0.72, nm[2], { k:"fb" });
  return s + "</svg>";
}

/* ---------- Kästchen-Kette ---------- */
function kette(sp){
  const g = sp.glieder, c = COL(sp.farbe), w = g.map(t => Math.max(46, String(t).length * 8.2 + 22)), gap = sp.abstand || 46, top = sp.oben ? 20 : 6;
  const W = 12 + w.reduce((a, b) => a + b, 0) + (g.length - 1) * gap, H = top + 34 + (sp.unten ? 20 : 6);
  let s = svgOpen(W, H, sp.alt || "Kette"), x = 6;
  g.forEach((t, i) => {
    const dots = /^[….]+$/.test(String(t).trim());
    if(!dots) s += `<rect x="${r1(x)}" y="${top}" width="${r1(w[i])}" height="30" fill="${c}" fill-opacity="${i === 0 && sp.erst !== false ? ".22" : ".08"}" stroke="${c}" stroke-width="1.5"/>`;
    s += T(x + w[i] / 2, top + 20, t, {}) + ((sp.unten || [])[i] ? T(x + w[i] / 2, top + 48, sp.unten[i], { k:"mu" }) : "");
    if(i < g.length - 1){ const ax = x + w[i] + 5, bx = x + w[i] + gap - 5, lab = (sp.pfeile || [])[i] != null ? sp.pfeile[i] : (sp.pfeil || "");
      s += arrow(ax, top + 15, bx, top + 15, "currentColor", 'stroke-width="1.5" stroke-opacity=".7"') + (lab ? T((ax + bx) / 2, top + 9, lab, { k:"mu" }) : "") + ((sp.oben || [])[i] ? T((ax + bx) / 2, top - 6, sp.oben[i], { c, k:"fb" }) : ""); }
    x += w[i] + gap;
  });
  return s + "</svg>";
}

/* ---------- Pascalsches Dreieck ---------- */
function pascal(sp){
  const n = sp.n || 5, dx = 38, dy = 28, W = (n + 1) * dx + 70, H = (n + 1) * dy + 14, hot = (sp.hervor || []).map(h => h.join(",")), c = COL(sp.farbe);
  let s = svgOpen(W, H, sp.alt || "Pascalsches Dreieck"), row = [1];
  for(let i = 0; i <= n; i++){
    row.forEach((v, k) => { const x = 60 + (n - i) * dx / 2 + k * dx + dx / 2, y = 22 + i * dy, h = hot.includes(i + "," + k);
      if(h) s += `<circle cx="${r1(x)}" cy="${y - 4}" r="13" fill="${c}" fill-opacity=".25" stroke="${c}"/>`;
      s += T(x, y, v, h ? { k:"fb" } : {}); });
    s += T(6, 22 + i * dy, "n = " + i, { a:"start", k:"mu" });
    row = row.map((v, k) => v + (row[k - 1] || 0)).concat(1);
  }
  return s + "</svg>";
}

function tabelle(sp){
  const hv = sp.hervor || [];
  return `<table class="wt">${sp.kopf ? `<tr>${sp.kopf.map((h, i) => `<th${hv.includes(i) ? ' class="hv"' : ""}>${h}</th>`).join("")}</tr>` : ""}` +
    sp.zeilen.map(z => `<tr>${z.map((v, i) => `<td${hv.includes(i) ? ' class="hv"' : ""}>${v}</td>`).join("")}</tr>`).join("") + `</table>`;
}

window.FIG = function(sp){
  try{
    if(!sp || !sp.t) return "";
    const body = sp.t === "strahl" ? strahl(sp) : (sp.t === "folge" || sp.t === "graph" || sp.t === "ebene") ? plot(sp, sp.t) : sp.t === "pfeile" ? pfeile(sp) :
      sp.t === "venn" ? venn(sp) : sp.t === "kette" ? kette(sp) : sp.t === "pascal" ? pascal(sp) : sp.t === "tabelle" ? tabelle(sp) :
      sp.t === "cantor" ? (typeof cantorSvg === "function" ? cantorSvg() : "") : sp.t === "svg" ? sp.code : null;
    if(body == null) throw new Error("unbekannter Bildtyp " + sp.t);
    return `<figure class="fg fg-${sp.t}">${body}${sp.cap ? `<figcaption>${sp.cap}</figcaption>` : ""}</figure>`;
  }catch(e){ return `<div class="fgerr">Abbildung fehlerhaft (${esc(sp && sp.t)}): ${esc(e.message)}</div>`; }
};
})();
