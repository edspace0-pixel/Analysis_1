/* =========================================================================
   STOFF — Inhalte der Themenseiten (#/stoff/<id>) + weitere Werkzeuge + Zuordnung Werkzeug → Thema.
   Eigene Gliederung und eigene Formulierungen; der Inhalt orientiert sich am Modul Analysis 1 (Uni Stuttgart).
   Erweitern: neues Thema = Abschnitt in SKRIPT (index.html) + Eintrag hier. Neues Werkzeug = Eintrag in TOOLS_PLUS + TOOL_SEC.
   Regeln wie in index.html: R`…`-Texte ohne Backtick und ohne Dollar-Klammer; in Formeln nach < immer ein Leerzeichen.
   Schema Thema:  kern (Kernidee) · items:[{ y:"def|satz|technik|rechnen", n:Name, tk?:[Werkzeug-Schlüssel], b:Aussage, w?:in Worten,
                  viz?:Bild-Beschreibung für FIG() (siehe figuren.js), ex?:einfaches Beispiel }] · fallen:[…]
   Jeder Werkzeug-Schlüssel eines Themas steht in genau einem Baustein unter tk (sonst bekommt er automatisch eine schlichte Karte).
   ========================================================================= */
(function(){
const R = String.raw;

/* ---------- weitere Werkzeuge (gleiches Format wie TOOLS in index.html) ---------- */
window.TOOLS_PLUS = {
  wahrheit:{ typ:"def", n:R`Wahrheitstafel`,
    d:R`Alle Kombinationen von wahr/falsch durchgehen. Zwei Aussagen sind äquivalent, wenn ihre Spalten übereinstimmen.` },
  ordnung:{ typ:"def", n:R`Ordnungsaxiome`,
    d:R`Es gibt eine Menge \(K^+\) positiver Elemente: Für jedes \(a\) gilt genau eines von \(a\in K^+\), \(a=0\), \(-a\in K^+\); mit \(a,b\in K^+\) sind auch \(a+b\) und \(ab\) in \(K^+\). Man setzt \(a < b:\Leftrightarrow b-a\in K^+\).` },
  summe:{ typ:"def", n:R`Summe & Produkt (rekursiv)`,
    d:R`\(\sum_{i=m}^{n}a_i=0\) für \(n < m\) (leere Summe), sonst \(\sum_{i=m}^{n+1}a_i=\sum_{i=m}^{n}a_i+a_{n+1}\). Das leere Produkt ist \(1\).` },
  binom:{ typ:"def", n:R`Binomialkoeffizient`,
    d:R`\(\binom nk=\frac{n!}{k!\,(n-k)!}\) für \(k\le n\), sonst \(0\). Zählt die \(k\)-elementigen Teilmengen einer \(n\)-elementigen Menge.` },
  intervallsch:{ typ:"def", n:R`Intervallschachtelung`,
    d:R`\(I_n=[a_n,b_n]\) mit \(I_{n+1}\subseteq I_n\) und beliebig kleinen Längen \(b_n-a_n\). Dann liegt genau eine reelle Zahl in allen \(I_n\).` },
  kompl:{ typ:"def", n:R`Rechnen in ℂ`,
    d:R`\(z=x+\mathrm iy\), \(\mathrm i^2=-1\), \(\bar z=x-\mathrm iy\), \(|z|^2=z\bar z=x^2+y^2\), \(\ z^{-1}=\bar z/|z|^2\) für \(z\ne0\).` },
  konvdef:{ typ:"def", n:R`Konvergenz (ε-N)`,
    d:R`\(a_n\to a^*\): Zu jedem \(\varepsilon>0\) gibt es ein \(N_\varepsilon\), sodass \(|a_n-a^*| < \varepsilon\) für alle \(n\ge N_\varepsilon\).` },
  teilfolge:{ typ:"def", n:R`Teilfolge`,
    d:R`\((a_{n_k})_{k}\) mit streng wachsenden Indizes \(n_0 < n_1 < n_2 < \dots\) — Glieder weglassen, Reihenfolge behalten.` },
  hp:{ typ:"def", n:R`Häufungspunkt`,
    d:R`Für jedes \(\varepsilon>0\) gibt es unendlich viele \(n\) mit \(|a_n-a^*| < \varepsilon\). Gleichwertig: \(a^*\) ist Grenzwert einer Teilfolge.` },
  limsup:{ typ:"def", n:R`lim sup · lim inf`,
    d:R`\(\limsup a_n=\lim_{n\to\infty}\sup\{a_k:k\ge n\}\), \(\liminf\) entsprechend mit \(\inf\). Bei beschränkten Folgen: größter bzw. kleinster Häufungspunkt.` },
  bestdiv:{ typ:"def", n:R`Bestimmte Divergenz`,
    d:R`\(\lim a_n=\infty\): Zu jedem \(K\in\mathbb R\) gibt es ein \(N_K\) mit \(a_n>K\) für alle \(n\ge N_K\).` },
  cauchy:{ typ:"def", n:R`Cauchy-Folge`,
    d:R`Zu jedem \(\varepsilon>0\) gibt es ein \(N\) mit \(|a_n-a_m| < \varepsilon\) für alle \(n,m\ge N\). In \(\mathbb R\) und \(\mathbb C\): Cauchy \(\Leftrightarrow\) konvergent.` },

  betrag:{ typ:"satz", n:R`Betrag & Dreiecksungleichung`,
    d:R`\(|x+y|\le|x|+|y|\), \(\ \big||x|-|y|\big|\le|x-y|\), \(\ |xy|=|x|\,|y|\) — diese Regeln gelten genauso in \(\mathbb C\). Nur in \(\mathbb R\): \(|x-a| < \varepsilon\Leftrightarrow a-\varepsilon < x < a+\varepsilon\).` },
  potmono:{ typ:"satz", n:R`Monotonie der Potenz`,
    d:R`Aus \(0\le a < b\) folgt \(a^k < b^k\) für alle \(k\in\mathbb N^*\).` },
  geosumme:{ typ:"satz", n:R`Geometrische Summe`,
    d:R`Für \(x\ne1\): \(\sum_{j=0}^{n}x^j=\frac{1-x^{n+1}}{1-x}\). Gleichwertig: \(1-x^{n+1}=(1-x)\sum_{j=0}^{n}x^j\).` },
  pascal:{ typ:"satz", n:R`Pascal-Identität`,
    d:R`\(\binom{n+1}{k}=\binom nk+\binom n{k-1}\) für \(k\ge1\) — jede Zahl im Pascalschen Dreieck ist die Summe der beiden darüber.` },
  binomsatz:{ typ:"satz", n:R`Binomischer Lehrsatz`,
    d:R`\((x+y)^n=\sum_{k=0}^{n}\binom nk x^k y^{n-k}\).` },
  wohlordnung:{ typ:"satz", n:R`Kleinstes Element in ℕ`,
    d:R`Jede nichtleere Teilmenge von \(\mathbb N\) besitzt ein Minimum.` },
  supchar:{ typ:"satz", n:R`Supremum erkennen`,
    d:R`\(s=\sup X\) genau dann, wenn (i) \(x\le s\) für alle \(x\in X\) und (ii) es zu jedem \(y < s\) ein \(x\in X\) mit \(y < x\) gibt. Für das Infimum alles spiegeln.` },
  maxsup:{ typ:"satz", n:R`max existiert ⇔ sup ∈ X`,
    d:R`Eine nichtleere Menge \(X\) hat genau dann ein Maximum, wenn \(\sup X\in X\); dann ist \(\max X=\sup X\). Entsprechend für min und inf.` },
  supsumme:{ typ:"satz", n:R`sup(A+B) = sup A + sup B`,
    d:R`Für nichtleere beschränkte \(A,B\subseteq\mathbb R\) und \(A+B=\{a+b:a\in A,b\in B\}\) gilt \(\sup(A+B)=\sup A+\sup B\) und \(\inf(A+B)=\inf A+\inf B\).` },
  dicht:{ typ:"satz", n:R`ℚ liegt dicht in ℝ`,
    d:R`Zu jedem \(x\in\mathbb R\) und \(\varepsilon>0\) gibt es \(q\in\mathbb Q\) mit \(x-\varepsilon\le q\le x+\varepsilon\). Dasselbe gilt für die irrationalen Zahlen.` },
  wurzel2:{ typ:"satz", n:R`√2 ist irrational`,
    d:R`\(\sqrt2\in\mathbb R\setminus\mathbb Q\). Die Wurzel existiert in \(\mathbb R\), aber nicht in \(\mathbb Q\) — \(\mathbb Q\) hat Lücken.` },
  komplbetrag:{ typ:"satz", n:R`Betrag in ℂ`,
    d:R`\(|zw|=|z|\,|w|\), also \(|z^n|=|z|^n\); \(\ |z+w|\le|z|+|w|\); \(\ |\operatorname{Re}z|\le|z|\), \(|\operatorname{Im}z|\le|z|\).` },
  konvbeschr:{ typ:"satz", n:R`Konvergent ⇒ beschränkt`,
    d:R`Jede konvergente Folge ist beschränkt. Umgekehrt gelesen: Eine unbeschränkte Folge divergiert.` },
  indexshift:{ typ:"satz", n:R`Verschieben ändert den Grenzwert nicht`,
    d:R`\((a_n)\) und \((a_{n+1})\) haben dasselbe Konvergenzverhalten und denselben Grenzwert; endlich viele Glieder spielen keine Rolle.` },
  grenzwertsaetze:{ typ:"satz", n:R`Grenzwertsätze`,
    d:R`Aus \(a_n\to a\), \(b_n\to b\) folgt \(a_n+b_n\to a+b\), \(a_nb_n\to ab\) und, falls \(b\ne0\), \(a_n/b_n\to a/b\).` },
  quetsch:{ typ:"satz", n:R`Quetschlemma`,
    d:R`Aus \(a_n\le b_n\le c_n\) und \(a_n\to L\), \(c_n\to L\) folgt \(b_n\to L\).` },
  grenzmono:{ typ:"satz", n:R`Grenzwert erhält ≤`,
    d:R`Sind \((a_n)\) und \((b_n)\) konvergent mit \(a_n\le b_n\) für alle \(n\), dann gilt \(\lim a_n\le\lim b_n\). Aus \(a_n < b_n\) folgt ebenfalls nur \(\le\).` },
  monokonv:{ typ:"satz", n:R`Monoton + beschränkt ⇒ konvergent`,
    d:R`Wachsend und nach oben beschränkt: \(\lim a_n=\sup\{a_n\}\). Fallend und nach unten beschränkt: \(\lim a_n=\inf\{a_n\}\).` },
  bw:{ typ:"satz", n:R`Bolzano–Weierstraß`,
    d:R`Jede beschränkte reelle Folge besitzt eine konvergente Teilfolge — also mindestens einen Häufungspunkt.` },

  widerspruch:{ typ:"technik", n:R`Widerspruchsbeweis`,
    d:R`Das Gegenteil der Behauptung annehmen und daraus etwas Falsches herleiten (z. B. \(1=0\) oder \(s < s\)).` },
  epswahl:{ typ:"technik", n:R`ε geschickt wählen`,
    d:R`Die Toleranz aufteilen (\(\varepsilon/2\) für jeden Teil) oder passend zur Aufgabe festlegen, z. B. \(\varepsilon:=\) halber Abstand zweier Punkte.` },
  rekkonstr:{ typ:"technik", n:R`Teilfolge rekursiv bauen`,
    d:R`\(n_{k+1}:=\min\{n>n_k:\ \dots\}\). Das Minimum existiert, sobald die Menge nichtleer ist; \(n_{k+1}>n_k\) macht daraus eine Teilfolge.` },

  quantoren:{ typ:"rechnen", n:R`Quantoren negieren`,
    d:R`\(\neg(\forall x:A(x))\Leftrightarrow\exists x:\neg A(x)\) und \(\neg(\exists x:A(x))\Leftrightarrow\forall x:\neg A(x)\). Von außen nach innen jeden Quantor umdrehen, die Aussage ganz innen verneinen.` },
  summenregeln:{ typ:"rechnen", n:R`Σ-Rechenregeln`,
    d:R`Faktor hineinziehen, Summe bei \(k\) aufteilen, Index verschieben: \(\sum_{j=0}^{n}x^{j+1}=\sum_{j=1}^{n+1}x^{j}\).` },
  pq:{ typ:"rechnen", n:R`p-q-Formel in ℂ`,
    d:R`\(z^2+pz+q=0\) mit \(p,q\in\mathbb R\), \(D=(p/2)^2-q\): für \(D\ge0\) ist \(z=-\tfrac p2\pm\sqrt D\), für \(D < 0\) ist \(z=-\tfrac p2\pm\mathrm i\sqrt{-D}\).` },
  faktor:{ typ:"rechnen", n:R`Faktor abspalten`,
    d:R`\(z^3-1=(z-1)(z^2+z+1)\) und \(z^3+1=(z+1)(z^2-z+1)\) — die geometrische Summe rückwärts gelesen.` },

  /* ---- dazugekommen mit den Lösungen zu Hausübung 4–7 ---- */
  amgm:{ typ:"satz", n:R`AM-GM-Ungleichung`,
    d:R`Für \(u,v\ge0\) gilt \(\sqrt{uv}\le\frac{u+v}2\): Das geometrische Mittel ist höchstens das arithmetische.` },
  kwurzel:{ typ:"def", n:R`k-te Wurzel`,
    d:R`Zu \(a\ge0\) und \(k\in\mathbb N^*\) gibt es genau eine Zahl \(y\ge0\) mit \(y^k=a\); sie heißt \(\sqrt[k]{a}\). Für \(a>0\) ist \(\sqrt[k]{a}>0\).` },
  gaussebene:{ typ:"def", n:R`Gaußsche Zahlenebene`,
    d:R`\(z=x+\mathrm iy\) ist der Punkt \((x,y)\) der Ebene: \(\operatorname{Re}z=x\) nach rechts, \(\operatorname{Im}z=y\) nach oben.` },
  kreisc:{ typ:"def", n:R`Abstand & Kreis in ℂ`,
    d:R`\(|z-a|\) ist der Abstand von \(z\) zu \(a\). Für \(r>0\): \(|z-a|=r\) Kreis um \(a\) mit Radius \(r\); \(\ |z-a|\le r\) Kreisscheibe mit Rand; \(\ |z-a|\ge r\) alles außerhalb, mit Rand.` },
  komplmult:{ typ:"def", n:R`Produkt in ℂ (Definition)`,
    d:R`\((x+\mathrm iy)(u+\mathrm iv):=(xu-yv)+\mathrm i\,(xv+yu)\) für \(x,y,u,v\in\mathbb R\) — Real- und Imaginärteil des Produkts sind reelle Ausdrücke.` },
  substitution:{ typ:"technik", n:R`Substitution`,
    d:R`Kommt \(z\) nur in Potenzen von \(z^k\) vor (z. B. \(z^4\) und \(z^2\)): \(w:=z^k\) setzen, die einfachere Gleichung in \(w\) lösen und danach \(z^k=w\) für jede Lösung \(w\) zurückrechnen.` }
};

/* ---------- Werkzeug → Thema (für Themenseiten, Popover, Suche). Auch die Werkzeuge aus index.html stehen hier. ---------- */
window.TOOL_SEC = {
  wahrheit:"A1", quantoren:"A1", demorgan:"A1", widerspruch:"A1", eindeutig:"A1", ringschluss:"A1", gegenbeispiel:"A1", fallunterscheidung:"A1", entwederoder:"A1", testen:"A1",
  mengenops:"A2", mengengleich:"A2",
  abbildung:"A3", bildurbild:"A3", umkehr:"A3", verkettung:"A3",
  induktion:"A4", induktionN0:"A4", induktion2:"A4",
  summe:"A5", summenregeln:"A5", abspalten:"A5", ausklammern:"A5", geosumme:"A5", binom:"A5", pascal:"A5", binomsatz:"A5",
  koerper:"B1", bem23:"B1",
  ordnung:"B2", amgm:"B2", betrag:"B2", bernoulli:"B2", potmono:"B2", ukette:"B2", umformen:"B2", quaderg:"B2", mittel:"B2",
  ninduktiv:"B3", nminus1:"B3", wohlordnung:"B3",
  supinf:"B4", supchar:"B4", maxsup:"B4", supsumme:"B4", archimedes:"B4",
  intervallsch:"B5", kwurzel:"B5", dicht:"B5", wurzel2:"B5",
  abzaehlbar:"B6", cantor:"B6", surjbild:"B6",
  kompl:"B7", komplmult:"B7", gaussebene:"B7", kreisc:"B7", substitution:"B7", komplbetrag:"B7", pq:"B7", faktor:"B7",
  konvdef:"C1", konvbeschr:"C1", indexshift:"C1", epswahl:"C1",
  grenzwertsaetze:"C2", quetsch:"C2", grenzmono:"C2",
  monokonv:"C3",
  teilfolge:"C4", hp:"C4", bw:"C4", rekkonstr:"C4",
  limsup:"C5", bestdiv:"C5",
  cauchy:"C6"
};

/* ---------- Themenseiten: je Thema ein Block window.STOFF[id] (siehe unten) ---------- */
window.STOFF = {};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["A1"] = {
  kern:R`Eine Aussage ist entweder wahr oder falsch. Mit <i>nicht, und, oder, folgt</i> baut man neue Aussagen, mit \(\forall\) und \(\exists\) spricht man über alle bzw. über mindestens ein Element. Fast jeder Beweis folgt einer von wenigen Standardformen.`,
  items:[
    { y:"def", n:R`Verknüpfungen und Wahrheitstafel`, tk:["wahrheit"],
      b:R`Eine <b>Aussage</b> ist entweder wahr (w) oder falsch (f). Aus Aussagen \(A,B\) baut man neue: \(\neg A\) (nicht — vertauscht w und f), \(A\land B\) (und), \(A\lor B\) (oder), \(A\Rightarrow B\) (aus A folgt B), \(A\Leftrightarrow B\) (genau dann, wenn).<br>Eine <b>Wahrheitstafel</b> geht alle Kombinationen von w und f durch. Zwei zusammengesetzte Aussagen sind äquivalent, wenn ihre Spalten übereinstimmen.`,
      w:R`Das mathematische „oder“ schließt „beides“ ein. \(A\Rightarrow B\) ist nur dann falsch, wenn \(A\) wahr und \(B\) falsch ist — über die Wahrheit von \(A\) sagt es nichts.`,
      viz:{ t:"tabelle",
        kopf:[R`\(A\)`, R`\(B\)`, R`\(A\land B\)`, R`\(A\lor B\)`, R`\(A\Leftrightarrow B\)`, R`\(A\Rightarrow B\)`, R`\(\neg A\lor B\)`],
        zeilen:[["w","w","w","w","w","w","w"],["w","f","f","w","f","f","f"],["f","w","f","w","f","w","w"],["f","f","f","f","w","w","w"]],
        hervor:[5,6],
        cap:R`Vier Zeilen = alle Kombinationen von wahr (w) und falsch (f). Die beiden hervorgehobenen Spalten stimmen überein: \(A\Rightarrow B\) und \(\neg A\lor B\) sind äquivalent.` },
      ex:R`Gegeben: \(A\): \(2 < 3\) (wahr) und \(B\): \(3 < 2\) (falsch) — das ist die Zeile w, f.<br>Ablesen: \(A\land B\) falsch, \(A\lor B\) wahr, \(A\Rightarrow B\) falsch, \(A\Leftrightarrow B\) falsch.<br>\(B\Rightarrow A\) ist dagegen wahr: Hier steht links etwas Falsches.<br>Spalten vergleichen: \(\neg A\lor B\) hat die Werte w, f, w, w — dieselben wie \(A\Rightarrow B\). Also sind beide äquivalent.` },

    { y:"rechnen", n:R`De Morgan`, tk:["demorgan"],
      b:R`\[\neg(A\land B)\Leftrightarrow(\neg A)\lor(\neg B),\qquad \neg(A\lor B)\Leftrightarrow(\neg A)\land(\neg B)\]`,
      w:R`Beim Verneinen tauschen „und“ und „oder“ die Rollen. Nachweis: Wahrheitstafel.`,
      viz:{ t:"strahl", x:[-2,6], ticks:[0,3],
        intervalle:[
          { a:0, b:3, l:"(", r:")", text:"A und B", farbe:1, zeile:0 },
          { a:"-inf", b:0, l:"(", r:"]", text:"x ≤ 0", farbe:2, zeile:1 },
          { a:3, b:"inf", l:"[", r:")", text:"x ≥ 3", farbe:2, zeile:1 } ],
        punkte:[{ x:5, text:"x = 5", pos:"unten" }],
        cap:R`Das Stück zwischen 0 und 3 ist „\(A\) und \(B\)“. Die Verneinung ist alles Übrige: \(x\le 0\) <b>oder</b> \(x\ge 3\) — zum Beispiel \(x=5\).` },
      ex:R`Gegeben \(x\in\mathbb R\) mit \(A\): \(x>0\) und \(B\): \(x < 3\). Dann bedeutet \(A\land B\): \(0 < x < 3\).<br>Verneinung: \(\neg(A\land B)\Leftrightarrow\neg A\lor\neg B\), also \(x\le 0\) <b>oder</b> \(x\ge 3\).<br>Probe mit \(x=5\): \(A\land B\) ist falsch (denn \(5 < 3\) ist falsch), und \(x\ge 3\) ist wahr — passt.<br>Zweite Regel: „\(x < 0\) oder \(x>3\)“ wird verneint zu „\(x\ge 0\) und \(x\le 3\)“.` },

    { y:"def", n:R`Quantoren`,
      b:R`\(\forall x\in X: A(x)\) — für alle \(x\) aus \(X\) gilt \(A(x)\).<br>\(\exists x\in X: A(x)\) — es gibt mindestens ein \(x\) in \(X\) mit \(A(x)\).<br>\(\exists!\,x\in X: A(x)\) — es gibt genau ein \(x\) in \(X\) mit \(A(x)\).`,
      w:R`Bei \(\forall\) muss jedes Element bestehen, bei \(\exists\) reicht ein einziges. Stehen mehrere Quantoren hintereinander, kommt es auf die Reihenfolge an.`,
      viz:{ t:"strahl", x:[0,4.5], ticks:[0,4],
        punkte:[{ x:1, text:"1", pos:"unten" }, { x:2, text:"2", pos:"unten" }, { x:3, text:"3", pos:"unten", farbe:2 }],
        intervalle:[{ a:2, b:"inf", l:"(", r:")", text:"größer als 2", farbe:2, zeile:1 }],
        cap:R`Die Punkte sind \(X=\{1,2,3\}\). Nur die 3 liegt im Bereich \(x>2\): Es gibt ein solches \(x\) (sogar genau eins), aber nicht alle \(x\in X\) erfüllen \(x>2\).` },
      ex:R`Gegeben \(X=\{1,2,3\}\).<br>\(\forall x\in X: x>0\) ist wahr (1, 2 und 3 sind positiv). \(\forall x\in X: x>2\) ist falsch (\(x=1\) besteht nicht).<br>\(\exists x\in X: x>2\) ist wahr (\(x=3\)), sogar \(\exists!\,x\in X: x>2\). Dagegen ist \(\exists!\,x\in X: x>1\) falsch (2 und 3 passen beide).<br><b>Reihenfolge:</b> \(\forall x\in\mathbb N\ \exists y\in\mathbb N: y>x\) ist wahr (nimm \(y=x+1\)). \(\exists y\in\mathbb N\ \forall x\in\mathbb N: y>x\) ist falsch (es gäbe eine größte natürliche Zahl).` },

    { y:"rechnen", n:R`Quantoren negieren`, tk:["quantoren"],
      b:R`\[\neg\big(\forall x: A(x)\big)\Leftrightarrow\exists x:\neg A(x),\qquad \neg\big(\exists x: A(x)\big)\Leftrightarrow\forall x:\neg A(x)\]`,
      w:R`Bei mehreren Quantoren von außen nach innen jeden umdrehen und die Aussage ganz innen verneinen. Zusätze am Quantor wie \(\varepsilon>0\) oder \(n\ge N\) bleiben stehen.`,
      viz:{ t:"kette", glieder:["¬ ∀x ∃y: A", "∃x ¬ ∃y: A", "∃x ∀y: ¬A"], pfeil:"⇔", oben:["∀ wird ∃", "∃ wird ∀"], farbe:1,
        cap:R`Das „nicht“ wandert von außen nach innen. Jeder Quantor, an dem es vorbeikommt, wird umgedreht; am Ende steht es vor der Aussage \(A\).` },
      ex:R`Gegeben \(X=\{1,2,3\}\). „Alle \(x\in X\) sind gerade“ ist falsch. Verneinung: „Es gibt ein \(x\in X\), das ungerade ist“ — wahr (\(x=1\)).<br>Zwei Quantoren: \(\neg\big(\forall x\in\mathbb N\ \exists y\in\mathbb N: y>x\big)\Leftrightarrow\exists x\in\mathbb N\ \forall y\in\mathbb N: y\le x\).<br><b>Konvergenz verneinen:</b> „\(\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |a_n-a| < \varepsilon\)“ wird verneint zu „\(\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ |a_n-a|\ge\varepsilon\)“ — es gibt eine Toleranz, die immer wieder verletzt wird.` },

    { y:"technik", n:R`Direkter Beweis und Kontraposition`,
      b:R`Um \(A\Rightarrow B\) zu zeigen: <b>direkt</b> — \(A\) voraussetzen und Schritt für Schritt \(B\) folgern. Oder per <b>Kontraposition</b> — stattdessen \(\neg B\Rightarrow\neg A\) zeigen; das ist dieselbe Aussage.`,
      w:R`Kontraposition lohnt sich, wenn sich mit \(\neg B\) leichter rechnen lässt als mit \(A\).`,
      viz:{ t:"tabelle",
        kopf:[R`\(A\)`, R`\(B\)`, R`\(A\Rightarrow B\)`, R`\(\neg B\)`, R`\(\neg A\)`, R`\(\neg B\Rightarrow\neg A\)`],
        zeilen:[["w","w","w","f","f","w"],["w","f","f","w","f","f"],["f","w","w","f","w","w"],["f","f","w","w","w","w"]],
        hervor:[2,5],
        cap:R`Die hervorgehobenen Spalten sind gleich: \(A\Rightarrow B\) und \(\neg B\Rightarrow\neg A\) sind dieselbe Aussage.` },
      ex:R`Sei \(n\in\mathbb N\).<br><b>Direkt:</b> \(n\) gerade \(\Rightarrow\) \(n^2\) gerade. Denn \(n=2k\) gibt \(n^2=4k^2=2\cdot(2k^2)\).<br><b>Kontraposition:</b> \(n^2\) gerade \(\Rightarrow\) \(n\) gerade. Zeige stattdessen: \(n\) ungerade \(\Rightarrow\) \(n^2\) ungerade. Denn \(n=2k+1\) gibt \(n^2=4k^2+4k+1=2\cdot(2k^2+2k)+1\).<br>Probe: \(n=3\) ist ungerade, \(n^2=9\) auch.` },

    { y:"technik", n:R`Widerspruchsbeweis`, tk:["widerspruch"],
      b:R`Um eine Behauptung zu zeigen: ihr <b>Gegenteil annehmen</b> und daraus etwas Falsches herleiten (z. B. \(1=0\) oder \(s < s\)). Dann war die Annahme falsch — die Behauptung gilt. Für \(A\Rightarrow B\) heißt das: \(A\) und \(\neg B\) annehmen.`,
      w:R`Das angenommene Gegenteil ist eine zusätzliche Voraussetzung, mit der man rechnen darf. Wichtig: die Verneinung sauber bilden.`,
      viz:{ t:"strahl", x:[-0.5,2.5], ticks:[0],
        punkte:[{ x:2, text:"s", pos:"oben" }, { x:1, text:"s/2", pos:"oben", farbe:4 }],
        cap:R`Die angeblich kleinste positive Zahl \(s\): Auch \(\tfrac s2\) ist positiv und liegt links von \(s\) — Widerspruch.` },
      ex:R`Behauptung: Es gibt keine kleinste positive reelle Zahl.<br>Annahme (Gegenteil): Es gibt eine, also ein \(s>0\) mit \(s\le x\) für alle \(x>0\).<br>Dann ist auch \(\tfrac s2>0\), also \(s\le\tfrac s2\). Wegen \(s>0\) gilt aber \(\tfrac s2 < s\).<br>Zusammen: \(s\le\tfrac s2 < s\), also \(s < s\) — falsch. Die Annahme war falsch, die Behauptung gilt.<br>Mit Zahlen: Wäre \(s=1\), so wäre \(\tfrac12\) positiv und kleiner.` },

    { y:"technik", n:R`Fallunterscheidung`, tk:["fallunterscheidung"],
      b:R`Liefert eine Voraussetzung ein „oder“ oder stört ein Sonderfall (z. B. Teilen durch 0): in Fälle aufteilen, die zusammen <b>alle</b> Möglichkeiten abdecken, und jeden Fall einzeln zu Ende führen.`,
      w:R`In jedem Fall weiß man mehr als vorher (z. B. das Vorzeichen) und kann damit rechnen. Ein vergessener Fall macht den Beweis unvollständig.`,
      viz:{ t:"strahl", x:[-3,3], ticks:[0],
        intervalle:[
          { a:0, b:"inf", l:"[", r:")", text:"Fall 1: x ≥ 0", farbe:1, zeile:1 },
          { a:"-inf", b:0, l:"(", r:")", text:"Fall 2: x negativ", farbe:2, zeile:2 } ],
        punkte:[{ x:2, text:"x = 2", pos:"unten" }, { x:-2, text:"x = −2", pos:"unten" }],
        cap:R`Die beiden Fälle decken zusammen die ganze Zahlengerade ab; die 0 gehört zu Fall 1. Jeder Fall wird einzeln bewiesen.` },
      ex:R`Behauptung: \(x\le|x|\) für alle \(x\in\mathbb R\).<br><b>Fall 1</b> (\(x\ge 0\)): \(|x|=x\), also \(x\le|x|\). Beispiel \(x=2\): \(2\le 2\).<br><b>Fall 2</b> (\(x < 0\)): \(|x|=-x>0>x\), also \(x\le|x|\). Beispiel \(x=-2\): \(-2\le 2\).<br><b>Sonderfall Teilen durch 0:</b> Löse \(x^2=x\). Fall \(x=0\): \(0^2=0\) stimmt. Fall \(x\ne 0\): Teilen durch \(x\) gibt \(x=1\). Lösungen: \(0\) und \(1\) — ohne Fallunterscheidung ginge \(x=0\) verloren.` },

    { y:"technik", n:R`Äquivalenz und Ringschluss`, tk:["ringschluss"],
      b:R`\(A\Leftrightarrow B\) zeigt man in zwei Richtungen: \(A\Rightarrow B\) und \(B\Rightarrow A\).<br>Sollen drei Aussagen (i), (ii), (iii) alle äquivalent sein, genügt ein <b>Ringschluss</b>: (i)\(\Rightarrow\)(ii)\(\Rightarrow\)(iii)\(\Rightarrow\)(i). Die Reihenfolge im Ring ist frei wählbar, z. B. auch (ii)\(\Rightarrow\)(i)\(\Rightarrow\)(iii)\(\Rightarrow\)(ii).`,
      w:R`Drei Implikationen statt sechs: Über den Ring kommt man von jeder Aussage zu jeder anderen.`,
      viz:{ t:"kette", glieder:["(i) x = 2", "(ii) 2x = 4", "(iii) 2x + 1 = 5", "(i) x = 2"], pfeil:"⇒", oben:["·2", "+1", "−1, :2"], farbe:1,
        cap:R`Der Ring schließt sich wieder bei (i). Entlang der Pfeile führt von jeder Aussage ein Weg zu jeder anderen.` },
      ex:R`Für \(x\in\mathbb R\) sind äquivalent: (i) \(x=2\), (ii) \(2x=4\), (iii) \(2x+1=5\).<br>(i)\(\Rightarrow\)(ii): mal 2. (ii)\(\Rightarrow\)(iii): plus 1. (iii)\(\Rightarrow\)(i): minus 1, dann durch 2.<br>Damit gilt auch jede andere Richtung, z. B. (iii)\(\Rightarrow\)(ii): gehe (iii)\(\Rightarrow\)(i)\(\Rightarrow\)(ii).` },

    { y:"technik", n:R`Existenz und Eindeutigkeit`, tk:["eindeutig"],
      b:R`„Es gibt genau ein \(x\) mit \(A(x)\)“ braucht zwei Beweise. <b>Existenz:</b> einen Kandidaten angeben und einsetzen. <b>Eindeutigkeit:</b> zwei Lösungen \(x,y\) annehmen und \(x=y\) folgern.`,
      w:R`Existenz heißt mindestens eins, Eindeutigkeit heißt höchstens eins. Erst beides zusammen ergibt „genau eins“.`,
      ex:R`Behauptung: Es gibt genau ein \(x\in\mathbb R\) mit \(2x+1=7\).<br><b>Existenz:</b> Kandidat \(x=3\). Einsetzen: \(2\cdot 3+1=7\) — stimmt.<br><b>Eindeutigkeit:</b> Seien \(x,y\) Lösungen. Dann \(2x+1=2y+1\), also \(2x=2y\), also \(x=y\).<br>Nicht eindeutig: \(x^2=4\) hat in \(\mathbb R\) die zwei Lösungen \(2\) und \(-2\) — Existenz ja, Eindeutigkeit nein.` },

    { y:"technik", n:R`„Entweder … oder“ = genau eins`, tk:["entwederoder"],
      b:R`„Entweder \(A\) oder \(B\)“ heißt: <b>genau eine</b> der beiden Aussagen gilt. Zu zeigen sind zwei Dinge: (1) mindestens eine gilt, also \(A\lor B\); (2) nicht beide gelten, also \(\neg(A\land B)\).`,
      w:R`Das gewöhnliche „oder“ erlaubt, dass beide gelten; „entweder … oder“ verbietet es. Deshalb braucht man den zweiten Schritt.`,
      viz:{ t:"venn", mengen:2, fuell:["A","B"], namen:["A","B"], farbe:1,
        cap:R`Kreis \(A\): die Fälle, in denen \(A\) gilt; Kreis \(B\) entsprechend. Gefärbt ist „genau eine gilt“. Frei bleiben die Mitte (beide gelten) und außen (keine gilt) — genau diese zwei Möglichkeiten schließt der Beweis aus.` },
      ex:R`Behauptung: Für jedes \(n\in\{1,2,3,4\}\) gilt entweder \(n\le 2\) oder \(n\ge 3\).<br>(1) Mindestens eine: 1 und 2 erfüllen \(n\le 2\); 3 und 4 erfüllen \(n\ge 3\).<br>(2) Nicht beide: Aus \(n\le 2\) und \(n\ge 3\) folgte \(3\le n\le 2\), also \(3\le 2\) — falsch.<br>Kein „entweder … oder“: „\(n\le 3\) oder \(n\ge 3\)“ — für \(n=3\) gelten beide.` },

    { y:"technik", n:R`Gegenbeispiel`, tk:["gegenbeispiel"],
      b:R`Eine Aussage der Form „für alle \(x\in X\) gilt \(A(x)\)“ widerlegt man mit <b>einem einzigen</b> konkreten \(x\in X\), für das \(A(x)\) falsch ist.`,
      w:R`Das ist genau die Verneinung: \(\neg\big(\forall x: A(x)\big)\Leftrightarrow\exists x:\neg A(x)\). Umgekehrt beweisen noch so viele passende Beispiele eine Für-alle-Aussage nicht.`,
      viz:{ t:"strahl", x:[-0.25,1.25], ticks:[0,1],
        punkte:[{ x:0.5, text:"x = ½", pos:"oben" }, { x:0.25, text:"x² = ¼", pos:"oben", hoch:1, farbe:4 }],
        cap:R`Für \(x=\tfrac12\) liegt \(x^2=\tfrac14\) links von \(x\), ist also kleiner: \(x^2\ge x\) ist hier falsch.` },
      ex:R`Behauptung: Für alle \(x\in\mathbb R\) gilt \(x^2\ge x\).<br>Gegenbeispiel \(x=\tfrac12\): \(x^2=\tfrac14\) und \(\tfrac14 < \tfrac12\). Also ist die Behauptung falsch.<br>Dass sie für \(x=0,1,2,3\) stimmt (\(0\ge 0\), \(1\ge 1\), \(4\ge 2\), \(9\ge 3\)), rettet sie nicht.` },

    { y:"technik", n:R`Erst testen, dann beweisen`, tk:["testen"],
      b:R`Ist unklar, ob oder was gilt: kleine Werte ausrechnen \(\Rightarrow\) Vermutung aufstellen \(\Rightarrow\) Vermutung beweisen. Passt ein Wert nicht, hat man sofort ein Gegenbeispiel.`,
      w:R`Die Rechnung mit kleinen Zahlen zeigt, <i>was</i> zu beweisen ist. Den Beweis ersetzt sie nicht.`,
      viz:{ t:"tabelle",
        kopf:[R`\(n\)`, R`\(1+3+\dots+(2n-1)\)`, R`\(n^2\)`],
        zeilen:[["1", R`\(1\)`, "1"], ["2", R`\(1+3=4\)`, "4"], ["3", R`\(1+3+5=9\)`, "9"], ["4", R`\(1+3+5+7=16\)`, "16"]],
        hervor:[1,2],
        cap:R`Vier kleine Werte ausgerechnet: Die Summe stimmt jedes Mal mit \(n^2\) überein. Das ist die Vermutung — noch kein Beweis.` },
      ex:R`Frage: Was ergibt \(1+3+5+\dots+(2n-1)\)?<br>Testen: \(n=1\): \(1\). \(n=2\): \(1+3=4\). \(n=3\): \(1+3+5=9\). \(n=4\): \(1+3+5+7=16\).<br>Vermutung: Die Summe ist \(n^2\). Der Beweis für alle \(n\) folgt danach (mit vollständiger Induktion).<br>Testen kann auch widerlegen: „\(2^n\ge n^2\) für alle \(n\in\mathbb N\)“? \(n=0\): \(1\ge 0\). \(n=1\): \(2\ge 1\). \(n=2\): \(4\ge 4\). \(n=3\): \(8\ge 9\) ist falsch — Gegenbeispiel \(n=3\).` }
  ],
  fallen:[
    R`\(\forall\exists\) und \(\exists\forall\) sind verschiedene Aussagen — die Reihenfolge der Quantoren nie vertauschen.`,
    R`Beispiele beweisen keine „für alle“-Aussage; sie helfen nur beim Vermuten.`,
    R`Im Widerspruchsbeweis die Verneinung sauber bilden — dort passieren die meisten Fehler.`,
    R`\(A\Rightarrow B\) ist nicht dasselbe wie die Umkehrung \(B\Rightarrow A\). Gleichwertig ist nur die Kontraposition \(\neg B\Rightarrow\neg A\).`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["A2"] = {
  kern:R`Eine Menge fasst Elemente zusammen. Aussagen über Mengen beweist man fast immer <b>elementweise</b>: ein beliebiges \(x\) nehmen und \(\cup,\cap,\setminus\) in <i>oder, und, nicht</i> übersetzen.`,
  items:[
    { y:"def", n:R`Menge, Element, leere Menge`,
      b:R`Eine <b>Menge</b> fasst Objekte zusammen, ihre <b>Elemente</b>. \(x\in A\) heißt: \(x\) ist Element von \(A\); \(x\notin A\) heißt: \(x\) ist kein Element von \(A\). Die <b>leere Menge</b> \(\emptyset\) hat kein Element. Zwei Mengen sind genau dann gleich, wenn sie dieselben Elemente haben.<br>Schreibweisen: aufzählend \(\{1,2,3\}\) oder beschreibend \(\{x\in X:\ E(x)\}\) = alle \(x\) aus \(X\) mit der Eigenschaft \(E(x)\).`,
      w:R`Eine Menge ist allein durch ihre Elemente bestimmt. Reihenfolge und Wiederholungen beim Aufschreiben ändern nichts.`,
      ex:R`Gegeben \(A=\{1,2,3\}\). Dann \(2\in A\) und \(4\notin A\).<br>\(\{1,2,3\}=\{3,1,2\}=\{1,1,2,3\}\): jedes Mal dieselben Elemente 1, 2, 3.<br>\(\{x\in\mathbb N:\ x < 3\}=\{0,1,2\}\), denn \(0\in\mathbb N\).` },

    { y:"def", n:R`Teilmenge`,
      b:R`\(A\subseteq B\ :\Leftrightarrow\ \forall x\in A:\ x\in B\). Dann heißt \(A\) <b>Teilmenge</b> von \(B\).<br>Für jede Menge \(A\) gilt \(\emptyset\subseteq A\) und \(A\subseteq A\).`,
      w:R`Jedes Element von \(A\) liegt auch in \(B\). Zeigen: ein beliebiges \(x\in A\) nehmen und \(x\in B\) folgern. Widerlegen: ein einziges \(x\in A\) mit \(x\notin B\) angeben.`,
      viz:{ t:"strahl", x:[-1,4], ticks:[0,1,2,3],
        intervalle:[{ a:1, b:2, l:"[", r:"]", text:"A", farbe:1, zeile:0 }, { a:0, b:3, l:"[", r:"]", text:"B", farbe:2, zeile:1 }],
        cap:R`\(A=[1,2]\) und \(B=[0,3]\): Der Balken von \(A\) reicht nirgends über den Balken von \(B\) hinaus, also \(A\subseteq B\).` },
      ex:R`Gegeben \(A=[1,2]\) und \(B=[0,3]\).<br>Prüfung: Ist \(x\in A\), also \(1\le x\le 2\), dann gilt erst recht \(0\le x\le 3\), also \(x\in B\).<br>Ergebnis: \(A\subseteq B\). Kein \(B\subseteq A\): \(0\in B\), aber \(0\notin A\).<br>Endliche Mengen: \(\{1,2\}\subseteq\{1,2,3\}\), aber \(\{1,4\}\nsubseteq\{1,2,3\}\), weil \(4\notin\{1,2,3\}\).<br>\(\emptyset\subseteq\{1,2\}\): Es gibt kein \(x\in\emptyset\), das man prüfen müsste.` },

    { y:"def", n:R`Vereinigung, Schnitt, Differenz`, tk:["mengenops"],
      b:R`<b>Vereinigung:</b> \(A\cup B=\{x:\ x\in A\lor x\in B\}\)<br><b>Schnitt:</b> \(A\cap B=\{x:\ x\in A\land x\in B\}\)<br><b>Differenz:</b> \(A\setminus B=\{x:\ x\in A\land x\notin B\}\)`,
      w:R`Mengenoperationen sind Logik: \(\cup\) heißt <i>oder</i> (auch beides ist erlaubt), \(\cap\) heißt <i>und</i>, \(\setminus\) heißt <i>und nicht</i>. So wird aus \(x\in A\cup B\) die Aussage \(x\in A\lor x\in B\).`,
      viz:{ t:"venn", mengen:2, fuell:["AB"], namen:["A","B"], farbe:1,
        cap:R`Gefärbt ist \(A\cap B\). Kreis \(A\) ohne das gefärbte Gebiet ist \(A\setminus B\); beide Kreise zusammen sind \(A\cup B\). Im Beispiel liegt im gefärbten Gebiet nur die 3.` },
      ex:R`Gegeben \(A=\{1,2,3\}\) und \(B=\{3,4\}\).<br>\(A\cup B=\{1,2,3,4\}\) (in \(A\) oder in \(B\))<br>\(A\cap B=\{3\}\) (in \(A\) und in \(B\))<br>\(A\setminus B=\{1,2\}\) (in \(A\), aber nicht in \(B\))<br>\(B\setminus A=\{4\}\) — die Differenz hängt von der Reihenfolge ab.` },

    { y:"def", n:R`Produktmenge`,
      b:R`\(A\times B=\{(a,b):\ a\in A,\ b\in B\}\) — die Menge aller geordneten Paare.<br>Für Paare gilt \((a,b)=(a',b')\Leftrightarrow a=a'\land b=b'\).`,
      w:R`Alle Kombinationen: erster Eintrag aus \(A\), zweiter Eintrag aus \(B\). Die Reihenfolge der Einträge zählt. So ist \(\mathbb R\times\mathbb R\) die Menge aller Punkte der Ebene.`,
      viz:{ t:"graph", x:[0,5], y:[0,5],
        punkte:[{ x:1, y:3, text:"(1,3)", pos:"rechts" }, { x:1, y:4, text:"(1,4)", pos:"rechts" }, { x:2, y:3, text:"(2,3)", pos:"rechts" }, { x:2, y:4, text:"(2,4)", pos:"rechts" },
                { x:3, y:1, text:"(3,1) ∉ A×B", pos:"rechts", hohl:true }],
        achsen:["1. Eintrag","2. Eintrag"],
        cap:R`Die vier ausgefüllten Punkte sind \(A\times B\) für \(A=\{1,2\}\) und \(B=\{3,4\}\). Der hohle Punkt \((3,1)\) gehört nicht dazu.` },
      ex:R`Gegeben \(A=\{1,2\}\) und \(B=\{3,4\}\).<br>\(A\times B=\{(1,3),(1,4),(2,3),(2,4)\}\) — vier Paare.<br>Reihenfolge zählt: \((1,3)\in A\times B\), aber \((3,1)\notin A\times B\), denn \(3\notin A\).<br>Also \(A\times B\ne B\times A\).` },

    { y:"def", n:R`Schnitt beliebig vieler Mengen`,
      b:R`Für eine nichtleere Familie \(\mathcal M\) von Mengen ist \[\bigcap_{X\in\mathcal M}X=\{x:\ x\in X\text{ für alle }X\in\mathcal M\}.\]`,
      w:R`Ein \(x\) liegt im Schnitt, wenn es in <b>jeder</b> Menge der Familie liegt. So entsteht \(\mathbb N\): als Schnitt aller induktiven Teilmengen von \(\mathbb R\).`,
      viz:{ t:"strahl", x:[-1,6], ticks:[0,1,2,3,4,5],
        intervalle:[{ a:2, b:3, l:"[", r:"]", text:"Schnitt", farbe:2, zeile:0 },
                    { a:0, b:3, l:"[", r:"]", text:"X₁", farbe:1, zeile:1 }, { a:1, b:4, l:"[", r:"]", text:"X₂", farbe:1, zeile:2 }, { a:2, b:5, l:"[", r:"]", text:"X₃", farbe:1, zeile:3 }],
        cap:R`Im Schnitt liegen genau die \(x\), über denen alle drei Balken \(X_1,X_2,X_3\) liegen: das ist \([2,3]\).` },
      ex:R`Gegeben \(\mathcal M=\{X_1,X_2,X_3\}\) mit \(X_1=[0,3]\), \(X_2=[1,4]\), \(X_3=[2,5]\).<br>Prüfung: \(x\) liegt in allen drei Mengen \(\Leftrightarrow\ 0\le x\le 3\) und \(1\le x\le 4\) und \(2\le x\le 5\ \Leftrightarrow\ 2\le x\le 3\).<br>Ergebnis: \(\bigcap_{X\in\mathcal M}X=[2,3]\).<br>Unendlich viele Mengen: Der Schnitt aller \([0,t]\) mit \(t\ge 1\) ist \([0,1]\). Denn \([0,1]\) gehört zur Familie (\(t=1\)) und ist Teilmenge jeder anderen.` },

    { y:"rechnen", n:R`De Morgan für Mengen`,
      b:R`Für Mengen \(X,A,B\) gilt \[X\setminus(A\cup B)=(X\setminus A)\cap(X\setminus B)\] \[X\setminus(A\cap B)=(X\setminus A)\cup(X\setminus B)\]`,
      w:R`Beim Wegnehmen tauschen \(\cup\) und \(\cap\) die Rollen: <i>nicht (in \(A\) oder in \(B\))</i> ist dasselbe wie <i>nicht in \(A\) und nicht in \(B\)</i>.`,
      viz:{ t:"venn", mengen:2, fuell:["X"], namen:["A","B"], farbe:1,
        cap:R`Die ganze Fläche ist \(X\). Gefärbt ist, was außerhalb von \(A\) <b>und</b> außerhalb von \(B\) liegt — genau das, was außerhalb von \(A\cup B\) liegt. Im Beispiel sind das 4 und 5.` },
      ex:R`Gegeben \(X=\{1,2,3,4,5\}\), \(A=\{1,2\}\), \(B=\{2,3\}\).<br>Linke Seite: \(A\cup B=\{1,2,3\}\), also \(X\setminus(A\cup B)=\{4,5\}\).<br>Rechte Seite: \(X\setminus A=\{3,4,5\}\) und \(X\setminus B=\{1,4,5\}\), ihr Schnitt ist \(\{4,5\}\). Beide Seiten sind gleich.<br>Zweite Regel: \(X\setminus(A\cap B)=X\setminus\{2\}=\{1,3,4,5\}\) und \(\{3,4,5\}\cup\{1,4,5\}=\{1,3,4,5\}\).` },

    { y:"rechnen", n:R`Distributivgesetze`,
      b:R`Für Mengen \(A,B,C\) gilt \[A\cap(B\cup C)=(A\cap B)\cup(A\cap C)\] \[A\cup(B\cap C)=(A\cup B)\cap(A\cup C)\]`,
      w:R`Wie beim Ausmultiplizieren einer Klammer: \(\cap\) verteilt sich auf beide Teile von \(\cup\) — und genauso \(\cup\) auf beide Teile von \(\cap\).`,
      viz:{ t:"venn", mengen:3, fuell:["AB","AC","ABC"], namen:["A","B","C"], farbe:1,
        cap:R`Gefärbt ist \(A\cap(B\cup C)\): der Teil von \(A\), der in \(B\) oder in \(C\) liegt. Er besteht aus \(A\cap B\) und \(A\cap C\) zusammen. Im Beispiel liegen dort 2 und 3.` },
      ex:R`Gegeben \(A=\{1,2,3\}\), \(B=\{2,4\}\), \(C=\{3,4,5\}\).<br>Linke Seite: \(B\cup C=\{2,3,4,5\}\), also \(A\cap(B\cup C)=\{2,3\}\).<br>Rechte Seite: \(A\cap B=\{2\}\) und \(A\cap C=\{3\}\), ihre Vereinigung ist \(\{2,3\}\). Beide Seiten sind gleich.<br>Zweite Regel: \(B\cap C=\{4\}\), also \(A\cup(B\cap C)=\{1,2,3,4\}\); und \((A\cup B)\cap(A\cup C)=\{1,2,3,4\}\cap\{1,2,3,4,5\}=\{1,2,3,4\}\).` },

    { y:"technik", n:R`Mengengleichheit zeigen`, tk:["mengengleich"],
      b:R`Für Mengen \(X,Y\) gilt \(X=Y\Leftrightarrow X\subseteq Y\land Y\subseteq X\). Daraus zwei Wege:<br><b>Weg 1 (zwei Inklusionen):</b> „\(\subseteq\)“: Sei \(x\in X\) beliebig … also \(x\in Y\). „\(\supseteq\)“: Sei \(x\in Y\) beliebig … also \(x\in X\).<br><b>Weg 2 (Äquivalenzkette):</b> Für beliebiges \(x\): \(x\in X\Leftrightarrow\dots\Leftrightarrow x\in Y\).`,
      w:R`Immer ein beliebiges \(x\) nehmen und \(\cup,\cap,\setminus\) in <i>oder, und, nicht</i> übersetzen. Weg 2 ist kürzer, verlangt aber, dass <b>jeder</b> Schritt in beide Richtungen gilt; sonst Weg 1 nehmen.`,
      ex:R`<b>Weg 2</b> — zeige \(A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)\). Für beliebiges \(x\):<br>\(x\in A\setminus(B\cup C)\)<br>\(\Leftrightarrow\ x\in A\land\neg(x\in B\lor x\in C)\) (Definition von \(\setminus\) und \(\cup\))<br>\(\Leftrightarrow\ x\in A\land x\notin B\land x\notin C\) (nicht (… oder …) = nicht … und nicht …)<br>\(\Leftrightarrow\ x\in(A\setminus B)\cap(A\setminus C)\) (Definition von \(\setminus\) und \(\cap\)).<br><b>Weg 1</b> — \(A\cup(A\cap B)=A\): „\(\subseteq\)“ aus \(x\in A\) oder \(x\in A\cap B\) folgt \(x\in A\); „\(\supseteq\)“ aus \(x\in A\) folgt \(x\in A\cup(A\cap B)\).` }
  ],
  fallen:[
    R`Ein Venn-Diagramm ist eine Skizze, kein Beweis.`,
    R`\(\in\) und \(\subseteq\) nicht verwechseln: \(1\in\{1,2\}\), aber \(\{1\}\subseteq\{1,2\}\).`,
    R`Die leere Menge ist Teilmenge jeder Menge.`,
    R`In einer Äquivalenzkette muss jeder Schritt in beide Richtungen gelten — sonst ist nur eine Inklusion gezeigt.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["A3"] = {
  kern:R`Eine Abbildung \(f:X\to Y\) ordnet jedem \(x\in X\) genau ein \(f(x)\in Y\) zu. <b>Injektiv</b>: kein Wert wird doppelt getroffen. <b>Surjektiv</b>: jedes \(y\in Y\) wird getroffen. <b>Bijektiv</b>: beides – dann lässt sich \(f\) umkehren.`,
  items:[
    { y:"def", n:R`Abbildung`,
      b:R`Eine <b>Abbildung</b> \(f:X\to Y\) ordnet <b>jedem</b> \(x\in X\) <b>genau ein</b> Element \(f(x)\in Y\) zu. \(X\) heißt Definitionsmenge, \(Y\) Zielmenge – beide gehören zur Abbildung dazu. Ist \(f(x)=y\), so heißt \(y\) das Bild von \(x\) und \(x\) ein Urbild von \(y\).`,
      w:R`Im Pfeilbild: Von jedem Element links geht genau ein Pfeil aus. Wie viele Pfeile rechts ankommen, ist egal.`,
      viz:{ t:"pfeile", spalten:[{ titel:"X", el:["1","2","3"] }, { titel:"Y", el:["a","b","c"] }], pf:[[0,0],[1,0],[2,2]], namen:["f"],
        cap:R`Von 1, 2 und 3 geht je genau ein Pfeil aus – also eine Abbildung. Dass \(a\) zweimal und \(b\) gar nicht getroffen wird, ist erlaubt.` },
      ex:R`<b>Gegeben:</b> \(X=\{1,2,3\}\), \(Y=\{a,b,c\}\), \(f(1)=a,\ f(2)=a,\ f(3)=c\).<br><b>Prüfung:</b> Jede der Zahlen 1, 2, 3 hat genau einen Wert, und alle Werte liegen in \(Y\). Also ist \(f\) eine Abbildung.<br><b>Keine Abbildung</b> \(\mathbb N\to\mathbb N\): \(n\mapsto n-1\), denn \(0\mapsto -1\notin\mathbb N\) (nicht wohldefiniert).` },

    { y:"def", n:R`Injektiv`,
      b:R`\(f:X\to Y\) heißt <b>injektiv</b>, wenn für alle \(x_1,x_2\in X\) gilt: \[f(x_1)=f(x_2)\ \Rightarrow\ x_1=x_2.\] Gleichbedeutend: \(x_1\neq x_2\ \Rightarrow\ f(x_1)\neq f(x_2)\).`,
      w:R`Verschiedene Stellen haben verschiedene Werte. Jedes \(y\in Y\) hat <b>höchstens ein</b> Urbild.`,
      viz:{ t:"pfeile", spalten:[{ titel:"X", el:["1","2","3"] }, { titel:"Y", el:["a","b","c","d"] }], pf:[[0,0],[1,1],[2,3]], namen:["f"],
        cap:R`Bei keinem Element rechts kommen zwei Pfeile an – injektiv. Dass \(c\) nicht getroffen wird, stört nicht.` },
      ex:R`<b>Gegeben:</b> \(f:\{1,2,3\}\to\{a,b,c,d\}\), \(f(1)=a,\ f(2)=b,\ f(3)=d\).<br><b>Prüfung:</b> \(a\), \(b\), \(d\) haben je ein Urbild, \(c\) hat keines – nie mehr als eines. Also ist \(f\) injektiv.<br><b>Nicht injektiv:</b> \(g:\mathbb R\to\mathbb R\), \(g(x)=x^2\), denn \(g(-1)=1=g(1)\), aber \(-1\neq 1\).` },

    { y:"def", n:R`Surjektiv`,
      b:R`\(f:X\to Y\) heißt <b>surjektiv</b>, wenn es zu jedem \(y\in Y\) ein \(x\in X\) mit \(f(x)=y\) gibt: \[\forall y\in Y\ \exists x\in X:\ f(x)=y.\]`,
      w:R`Jedes Element der Zielmenge wird getroffen. Jedes \(y\in Y\) hat <b>mindestens ein</b> Urbild.`,
      viz:{ t:"pfeile", spalten:[{ titel:"X", el:["1","2","3"] }, { titel:"Y", el:["a","b"] }], pf:[[0,0],[1,0],[2,1]], namen:["f"],
        cap:R`Bei jedem Element rechts kommt mindestens ein Pfeil an – surjektiv. Dass bei \(a\) zwei Pfeile ankommen, stört nicht.` },
      ex:R`<b>Gegeben:</b> \(f:\{1,2,3\}\to\{a,b\}\), \(f(1)=a,\ f(2)=a,\ f(3)=b\).<br><b>Prüfung:</b> \(a\) hat die Urbilder 1 und 2, \(b\) hat das Urbild 3. Also ist \(f\) surjektiv.<br><b>Die Zielmenge entscheidet:</b> \(g(n)=n+1\) ist als Abbildung \(\mathbb N\to\mathbb N\) nicht surjektiv (die \(0\) wird nie getroffen, denn \(n+1\ge 1\)). Als Abbildung \(\mathbb N\to\mathbb N^*\) ist \(g\) surjektiv: Jedes \(m\in\mathbb N^*\) hat das Urbild \(m-1\in\mathbb N\).` },

    { y:"def", n:R`Bijektiv`, tk:["abbildung"],
      b:R`\(f:X\to Y\) heißt <b>bijektiv</b>, wenn \(f\) injektiv <b>und</b> surjektiv ist. Gleichbedeutend: Zu jedem \(y\in Y\) gibt es <b>genau ein</b> \(x\in X\) mit \(f(x)=y\).`,
      w:R`Urbilder zählen: injektiv = höchstens eins, surjektiv = mindestens eins, bijektiv = genau eins. Genau die bijektiven Abbildungen lassen sich umkehren.`,
      viz:{ t:"tabelle", kopf:["Eigenschaft", R`jedes \(y\in Y\) hat …`, "Bedingung"],
        zeilen:[
          ["injektiv", "höchstens ein Urbild", R`\(f(x_1)=f(x_2)\Rightarrow x_1=x_2\)`],
          ["surjektiv", "mindestens ein Urbild", R`\(\forall y\in Y\ \exists x\in X:\ f(x)=y\)`],
          ["bijektiv", "genau ein Urbild", "injektiv und surjektiv"]
        ],
        cap:R`Die drei Begriffe unterscheiden sich nur darin, wie viele Urbilder jedes \(y\in Y\) hat.` },
      ex:R`<b>Gegeben:</b> \(f:\{1,2,3\}\to\{a,b,c\}\), \(f(1)=a,\ f(2)=c,\ f(3)=b\).<br><b>Prüfung:</b> \(a\), \(b\), \(c\) werden je genau einmal getroffen. Also ist \(f\) bijektiv.<br><b>Mit Formel:</b> \(g:\mathbb R\to\mathbb R\), \(g(x)=x+1\). Zu jedem \(y\) ist \(x=y-1\) das einzige Urbild. Also ist \(g\) bijektiv.<br><b>Nicht bijektiv:</b> jede Abbildung \(h:\{1,2\}\to\{a,b,c\}\) – zwei Pfeile können nicht drei Elemente treffen.` },

    { y:"def", n:R`Verkettung`,
      b:R`Für \(g:X\to Y\) und \(f:Y\to Z\) ist die <b>Verkettung</b> \[f\circ g:X\to Z,\qquad (f\circ g)(x)=f(g(x)).\] Gelesen <i>f nach g</i>: erst \(g\) anwenden, dann \(f\).`,
      w:R`Zwei Abbildungen hintereinander ausführen – die rechte zuerst. Das geht nur, wenn die Werte von \(g\) in der Definitionsmenge von \(f\) liegen.`,
      viz:{ t:"pfeile", spalten:[{ titel:"X", el:["1","2","3"] }, { titel:"Y", el:["a","b","c"] }, { titel:"Z", el:["r","s"] }],
        pf:[ [[0,1],[1,0],[2,2]], [[0,0],[1,1],[2,1]] ], namen:["g","f"],
        cap:R`Erst \(g\), dann \(f\): Der Weg \(1\to b\to s\) zeigt \((f\circ g)(1)=s\).` },
      ex:R`<b>Gegeben:</b> \(g(1)=b,\ g(2)=a,\ g(3)=c\) und \(f(a)=r,\ f(b)=s,\ f(c)=s\).<br><b>Rechnung:</b> \((f\circ g)(1)=f(b)=s\), \(\ (f\circ g)(2)=f(a)=r\), \(\ (f\circ g)(3)=f(c)=s\).<br><b>Reihenfolge zählt:</b> Für \(g(x)=x+1\) und \(f(x)=2x\) auf \(\mathbb R\) ist \((f\circ g)(3)=f(4)=8\), aber \((g\circ f)(3)=g(6)=7\).` },

    { y:"def", n:R`Umkehrabbildung`, tk:["umkehr"],
      b:R`\(f:X\to Y\) ist bijektiv \(\Leftrightarrow\) es gibt eine Abbildung \(g:Y\to X\) mit \[g\circ f=\mathrm{id}_X\quad\text{und}\quad f\circ g=\mathrm{id}_Y.\] Dann ist \(g=f^{-1}\) die <b>Umkehrabbildung</b>: \(f^{-1}(f(x))=x\) für alle \(x\in X\) und \(f(f^{-1}(y))=y\) für alle \(y\in Y\). Dabei ist \(\mathrm{id}_X(x)=x\) für alle \(x\in X\).`,
      w:R`\(f^{-1}\) macht \(f\) rückgängig: \(f^{-1}(y)\) ist das eine \(x\) mit \(f(x)=y\). Berechnen: \(y=f(x)\) nach \(x\) auflösen.`,
      viz:{ t:"pfeile", spalten:[{ titel:"X", el:["1","2","3"] }, { titel:"Y", el:["a","b","c"] }, { titel:"X", el:["1","2","3"] }],
        pf:[ [[0,0],[1,2],[2,1]], [[0,0],[1,2],[2,1]] ], namen:["f","f⁻¹"],
        cap:R`Hin mit \(f\), zurück mit \(f^{-1}\): Jeder Weg endet dort, wo er begonnen hat – das bedeutet \(f^{-1}\circ f=\mathrm{id}_X\).` },
      ex:R`<b>Mit Formel:</b> \(f:\mathbb R\to\mathbb R\), \(f(x)=2x+1\). Aus \(y=2x+1\) folgt \(x=\frac{y-1}{2}\), also \(f^{-1}(y)=\frac{y-1}{2}\). Probe: \(f(3)=7\) und \(f^{-1}(7)=\frac{7-1}{2}=3\).<br><b>Die Zielmenge entscheidet:</b> \(f(x)=\frac1x\) ist als Abbildung \(\mathbb R\setminus\{0\}\to\mathbb R\) nicht surjektiv (die \(0\) wird nie getroffen), als \(\mathbb R\setminus\{0\}\to\mathbb R\setminus\{0\}\) bijektiv mit \(f^{-1}=f\).` },

    { y:"def", n:R`Bild und Urbild von Mengen`, tk:["bildurbild"],
      b:R`Sei \(f:X\to Y\), \(A\subseteq X\) und \(B\subseteq Y\). <b>Bild</b> von \(A\): \[f(A)=\{f(a):\ a\in A\}\subseteq Y.\] <b>Urbild</b> von \(B\): \[f^{-1}(B)=\{x\in X:\ f(x)\in B\}\subseteq X.\] Das Urbild gibt es immer – auch wenn \(f\) keine Umkehrabbildung hat.`,
      w:R`Bild: alle Werte, die auf \(A\) angenommen werden. Urbild: alle Stellen, deren Wert in \(B\) liegt.`,
      viz:{ t:"pfeile", spalten:[{ titel:"X", el:["−1","0","1","2"] }, { titel:"Y", el:["0","1","4","5"] }], pf:[[0,1],[1,0],[2,1],[3,2]], namen:["f"], rot:[[1,1],[0,0],[0,2]],
        cap:R`\(f(x)=x^2\). Hervorgehoben: \(B=\{1\}\) rechts und sein Urbild \(f^{-1}(B)=\{-1,1\}\) links – alle Stellen, deren Pfeil in \(B\) endet.` },
      ex:R`<b>Gegeben:</b> \(f:\{-1,0,1,2\}\to\{0,1,4,5\}\), \(f(x)=x^2\).<br><b>Bild:</b> \(f(\{-1,1\})=\{1\}\), \(\ f(\{0,2\})=\{0,4\}\).<br><b>Urbild:</b> \(f^{-1}(\{1\})=\{-1,1\}\), \(\ f^{-1}(\{0,4\})=\{0,2\}\), \(\ f^{-1}(\{5\})=\emptyset\).<br>\(f\) ist nicht bijektiv (die \(1\) wird zweimal getroffen, die \(5\) nie) – die Urbilder gibt es trotzdem.<br><b>Achtung:</b> \(f^{-1}(f(\{1\}))=f^{-1}(\{1\})=\{-1,1\}\) ist größer als \(\{1\}\).` },

    { y:"satz", n:R`Verkettung erhält injektiv, surjektiv, bijektiv`, tk:["verkettung"],
      b:R`Seien \(g:X\to Y\) und \(f:Y\to Z\). Sind \(f\) und \(g\) beide injektiv, so ist auch \(f\circ g\) injektiv. Dasselbe gilt für surjektiv und für bijektiv.`,
      w:R`Haben beide Teile die Eigenschaft, dann hat sie auch die Verkettung. Im Beweis benutzt man die Eigenschaft erst für \(f\), dann für \(g\).`,
      viz:{ t:"kette", glieder:["f(g(x₁)) = f(g(x₂))", "g(x₁) = g(x₂)", "x₁ = x₂"], pfeil:"⇒", oben:["f injektiv", "g injektiv"], b:560,
        cap:R`Beweis für injektiv: Aus gleichen Werten von \(f\circ g\) folgt in zwei Schritten \(x_1=x_2\).` },
      ex:R`<b>Gegeben:</b> \(g(x)=x+1\) und \(f(x)=2x\) auf \(\mathbb R\) – beide bijektiv.<br><b>Ergebnis:</b> \((f\circ g)(x)=2(x+1)=2x+2\) ist bijektiv: Zu jedem \(z\) ist \(x=\frac{z-2}{2}\) das einzige Urbild.<br><b>Beweis für surjektiv:</b> Sei \(z\in Z\). Weil \(f\) surjektiv ist, gibt es \(y\in Y\) mit \(f(y)=z\). Weil \(g\) surjektiv ist, gibt es \(x\in X\) mit \(g(x)=y\). Dann ist \((f\circ g)(x)=f(y)=z\).` },

    { y:"technik", n:R`Injektiv und surjektiv nachweisen`,
      b:R`<b>Injektiv:</b> \(f(x_1)=f(x_2)\) annehmen und umformen, bis \(x_1=x_2\) dasteht.<br><b>Surjektiv:</b> ein beliebiges \(y\in Y\) vorgeben, \(f(x)=y\) nach \(x\) auflösen und prüfen, dass \(x\in X\) liegt.`,
      w:R`Für bijektiv beide Rezepte nacheinander. Das aufgelöste \(x\) ist dann zugleich \(f^{-1}(y)\).`,
      ex:R`<b>Gegeben:</b> \(f:\mathbb R\to\mathbb R\), \(f(x)=2x+1\).<br><b>Injektiv:</b> \(2x_1+1=2x_2+1\ \Rightarrow\ 2x_1=2x_2\ \Rightarrow\ x_1=x_2\).<br><b>Surjektiv:</b> Sei \(y\in\mathbb R\). Aus \(2x+1=y\) folgt \(x=\frac{y-1}{2}\in\mathbb R\), und \(f\!\left(\frac{y-1}{2}\right)=(y-1)+1=y\).<br><b>Die Prüfung am Ende zählt:</b> Dieselbe Vorschrift als Abbildung \(\mathbb N\to\mathbb N\) ist nicht surjektiv – zu \(y=4\) wäre \(x=\frac32\notin\mathbb N\).` },

    { y:"technik", n:R`Widerlegen mit Gegenbeispiel`,
      b:R`<b>Nicht injektiv:</b> zwei verschiedene Stellen \(x_1\neq x_2\) mit gleichem Wert \(f(x_1)=f(x_2)\) angeben.<br><b>Nicht surjektiv:</b> ein \(y\in Y\) angeben, das nie getroffen wird – mit Begründung.`,
      w:R`Injektiv und surjektiv sind Aussagen über <b>alle</b> Elemente. Zum Widerlegen genügt ein einziges konkretes Gegenbeispiel.`,
      viz:{ t:"graph", x:[-2.5,2.5], y:[-1.5,4.5], kurven:[{ f:"x*x", text:"x²", farbe:1, von:-2, bis:2 }],
        linien:[{ y:1, text:"y = 1", farbe:2, strich:true }, { y:-1, text:"y = −1", farbe:4, strich:true }],
        punkte:[{ x:-1, y:1, text:"" }, { x:1, y:1, text:"" }], achsen:["x","y"],
        cap:R`Die Gerade \(y=1\) trifft die Parabel zweimal (bei \(x=-1\) und \(x=1\)) – nicht injektiv. Die Gerade \(y=-1\) trifft sie nie – nicht surjektiv.` },
      ex:R`<b>Gegeben:</b> \(f:\mathbb R\to\mathbb R\), \(f(x)=x^2\).<br><b>Nicht injektiv:</b> \(f(-1)=1=f(1)\), aber \(-1\neq 1\).<br><b>Nicht surjektiv:</b> \(y=-1\) wird nie getroffen, denn \(x^2\ge 0\) für alle \(x\in\mathbb R\).` }
  ],
  fallen:[
    R`Definitions- und Zielmenge gehören zur Abbildung – ohne sie ist „surjektiv“ sinnlos.`,
    R`Das Urbild \(f^{-1}(B)\) gibt es immer, auch wenn \(f\) keine Umkehrabbildung hat.`,
    R`Wohldefiniertheit prüfen: Landet \(f(x)\) wirklich für jedes \(x\) in der Zielmenge?`,
    R`Bei \(f\circ g\) wird zuerst \(g\) angewendet, dann \(f\) – \(f\circ g\) und \(g\circ f\) sind meist verschieden.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["A4"] = {
  kern:R`Um \(A(n)\) für alle natürlichen \(n\) zu zeigen, genügen zwei Dinge: der Start und der Schritt von \(n\) auf \(n+1\). Rekursive Definitionen arbeiten genauso: ein Startwert und eine Vorschrift für den Nachfolger.`,
  items:[
    { y:"def", n:R`Rekursive Definition`,
      b:R`Eine Folge \(x_0,x_1,x_2,\dots\) wird festgelegt durch einen Startwert \(x_0\) und eine Vorschrift \(x_{n+1}=F(n,x_n)\) für alle \(n\in\mathbb N\). Beispiele: die Potenz \(x^0=1,\ x^{n+1}=x^n\cdot x\) und die Fakultät \(0!=1,\ (n+1)!=(n+1)\cdot n!\).`,
      w:R`Man gibt nur den Anfang an und wie es zum Nachfolger weitergeht — damit ist jeder Wert eindeutig bestimmt. Aussagen über so definierte Größen beweist man mit Induktion.`,
      viz:{ t:"kette", glieder:["1","1","2","6","24"], pfeil:"→", oben:["·1","·2","·3","·4"], unten:["0!","1!","2!","3!","4!"], farbe:1,
            cap:R`Im Kästchen steht der Wert, darunter sein Name: Jede Fakultät entsteht aus der vorigen durch Multiplikation mit der nächsten Zahl.` },
      ex:R`Fakultät: Start \(0!=1\). Dann \(1!=1\cdot 0!=1\), \(2!=2\cdot 1!=2\), \(3!=3\cdot 2!=6\), \(4!=4\cdot 3!=24\).<br>Potenz mit \(x=2\): Start \(2^0=1\). Dann \(2^1=2^0\cdot 2=2\), \(2^2=2^1\cdot 2=4\), \(2^3=2^2\cdot 2=8\).` },

    { y:"satz", n:R`Vollständige Induktion (Induktionsprinzip)`, tk:["induktion"],
      b:R`Gilt \(A(0)\) und für alle \(n\in\mathbb N\) die Folgerung \(A(n)\Rightarrow A(n+1)\), dann gilt \(A(n)\) für alle \(n\in\mathbb N\).`,
      w:R`Der Anfang liefert \(A(0)\), der Schritt macht daraus \(A(1)\), daraus \(A(2)\) und so weiter — so wird jedes \(n\) erreicht. Aufschreiben in drei Teilen: <b>IA</b> (Induktionsanfang: Start nachrechnen), <b>IV</b> (Induktionsvoraussetzung: \(A(n)\) annehmen), <b>IS</b> (Induktionsschritt: \(A(n+1)\) herleiten und dabei die IV benutzen).`,
      viz:{ t:"kette", glieder:["A(0)","A(1)","A(2)","…"], pfeil:"⇒", oben:["IS","IS","IS"], unten:["IA","","",""], farbe:1,
            cap:R`Der Induktionsanfang liefert \(A(0)\); jeder Pfeil ist der Induktionsschritt \(A(n)\Rightarrow A(n+1)\) für ein bestimmtes \(n\).` },
      ex:R`Behauptung \(A(n)\): \(1+2+\dots+n=\frac{n(n+1)}2\). Probe für \(n=3\): \(1+2+3=6=\frac{3\cdot 4}2\).<br><b>IA</b> (\(n=0\)): Links steht die leere Summe \(0\), rechts \(\frac{0\cdot 1}2=0\). Stimmt.<br><b>IV</b>: Für ein \(n\in\mathbb N\) gelte \(A(n)\).<br><b>IS</b>: \(\underbrace{1+2+\dots+n}_{\text{IV}}+(n+1)=\frac{n(n+1)}2+(n+1)=\frac{n(n+1)+2(n+1)}2=\frac{(n+1)(n+2)}2\). Das ist \(A(n+1)\).<br>Ohne IA kein Beweis: Für \(A(n)\): \(n=n+1\) gelingt der Schritt (auf beiden Seiten \(1\) addieren), trotzdem ist \(A(n)\) für jedes \(n\) falsch.` },

    { y:"satz", n:R`Induktion ab n₀`, tk:["induktionN0"],
      b:R`Sei \(n_0\in\mathbb N\). Gilt \(A(n_0)\) und \(A(n)\Rightarrow A(n+1)\) für alle \(n\ge n_0\), dann gilt \(A(n)\) für alle \(n\ge n_0\).`,
      w:R`Der Start darf bei einem späteren \(n_0\) statt bei \(0\) liegen — nötig, wenn die Aussage für kleine \(n\) falsch ist. Im Schritt darf man \(n\ge n_0\) benutzen.`,
      viz:{ t:"tabelle", kopf:[R`\(n\)`, R`\(n!\)`, R`\(2^n\)`, R`\(n! > 2^n\)`],
            zeilen:[["0","1","1","falsch"],["1","1","2","falsch"],["2","2","4","falsch"],["3","6","8","falsch"],["4","24","16","wahr"],["5","120","32","wahr"]], hervor:[3],
            cap:R`Für \(n=0,1,2,3\) ist die Aussage \(n! > 2^n\) falsch, ab \(n_0=4\) ist sie wahr — dort startet die Induktion.` },
      ex:R`Behauptung: \(n! > 2^n\) für alle \(n\ge 4\).<br><b>IA</b> (\(n=4\)): \(4!=24 > 16=2^4\). Stimmt.<br><b>IS</b>: Für ein \(n\ge 4\) gelte \(n! > 2^n\). Dann \((n+1)!=(n+1)\cdot n! > (n+1)\cdot 2^n\ge 2\cdot 2^n=2^{n+1}\). Benutzt wurde \(n+1\ge 2\); das gilt wegen \(n\ge 4\).<br>Kein Start bei \(3\): \(3!=6\), aber \(2^3=8\).` },

    { y:"satz", n:R`Mehrere Vorgänger benutzen`,
      b:R`Gilt \(A(n_0)\) und folgt für jedes \(n\ge n_0\) aus \(A(n_0),A(n_0+1),\dots,A(n)\) zusammen die Aussage \(A(n+1)\), dann gilt \(A(n)\) für alle \(n\ge n_0\). Im Schritt dürfen also alle bisherigen Aussagen benutzt werden, nicht nur \(A(n)\).`,
      w:R`Nötig, wenn \(A(n+1)\) auf mehr als einen Vorgänger zurückgreift. Braucht der Schritt immer zwei bestimmte Vorgänger, sind entsprechend zwei Startwerte zu prüfen.`,
      ex:R`Behauptung \(A(n)\) für \(n\ge 2\): \(n\) ist eine Primzahl oder ein Produkt von Primzahlen.<br><b>IA</b> (\(n=2\)): \(2\) ist eine Primzahl.<br><b>IS</b>: Ist \(n+1\) eine Primzahl, ist nichts zu tun. Sonst ist \(n+1=a\cdot b\) mit \(2\le a,b\le n\); nach IV gelten \(A(a)\) und \(A(b)\), also ist auch \(a\cdot b\) ein Produkt von Primzahlen.<br>Konkret \(n+1=12=3\cdot 4\): Gebraucht werden \(A(3)\) und \(A(4)\) — der direkte Vorgänger \(A(11)\) hilft nicht.` },

    { y:"satz", n:R`Kleinstes Element`,
      b:R`Jede nichtleere Teilmenge von \(\mathbb N\) hat ein Minimum.`,
      w:R`Gäbe es ein Gegenbeispiel zu einer Aussage über natürliche Zahlen, dann auch ein kleinstes — daraus baut man Widersprüche und rekursive Konstruktionen.`,
      viz:{ t:"strahl", x:[-0.5,8.5], ticks:[0,1,2,3,4,5,6,7,8],
            punkte:[{ x:0, text:"", hohl:true }, { x:1, text:"", hohl:true }, { x:2, text:"", hohl:true }, { x:3, text:"", hohl:true },
                    { x:4, text:"", farbe:1 }, { x:5, text:"", farbe:1 }, { x:6, text:"", farbe:1 }, { x:7, text:"", farbe:1 }, { x:8, text:"", farbe:1 }],
            marken:[{ x:4, text:"min M = 4", farbe:2, pos:"oben" }],
            cap:R`Ausgefüllte Punkte gehören zu \(M=\{n\in\mathbb N:\ n^2 > 10\}=\{4,5,6,\dots\}\), hohle nicht; das kleinste Element ist \(4\).` },
      ex:R`\(M=\{n\in\mathbb N:\ n^2 > 10\}\) ist nicht leer, denn \(4\in M\) (\(16 > 10\)).<br>Die Zahlen \(0,1,2,3\) liegen nicht in \(M\) (Quadrate \(0,1,4,9\le 10\)). Also \(\min M=4\).<br>Kein Minimum außerhalb von \(\mathbb N\): Das Intervall \((0,1)\subset\mathbb R\) hat keines — zu jedem \(x\in(0,1)\) liegt das kleinere \(\frac x2\) wieder in \((0,1)\).` },

    { y:"technik", n:R`Aussage sauber festlegen`,
      b:R`Vor dem Start klären: Über welche Variable läuft die Induktion? Was ist fest? Was steht mit „für alle“ <i>in</i> der Aussage \(A(n)\)?`,
      w:R`Erst wenn \(A(n)\) als ganzer Satz dasteht, ist klar, was IA und IV genau sagen.`,
      ex:R`Behauptung: \(x^{m+n}=x^m\cdot x^n\) für alle \(m,n\in\mathbb N\) und eine reelle Zahl \(x\).<br>Induktion über \(n\). Fest: \(x\) und \(m\) (beliebig, aber fest).<br>\(A(n)\): \(x^{m+n}=x^m\cdot x^n\).<br><b>IA</b>: \(A(0)\) lautet \(x^{m+0}=x^m\cdot x^0\) — stimmt wegen \(x^0=1\).<br><b>IS</b>: \(x^{m+(n+1)}=x^{m+n}\cdot x=x^m\cdot x^n\cdot x=x^m\cdot x^{n+1}\). Die IV (zweites Gleichheitszeichen) wird nur für dasselbe \(m\) gebraucht, also darf \(m\) fest bleiben.<br>Bräuchte der Schritt die IV für ein anderes \(m\) (etwa \(m+1\)), müsste „für alle \(m\)“ in \(A(n)\) stehen.` },

    { y:"technik", n:R`Summenformel per Induktion`,
      b:R`Rezept für eine Behauptung \(\sum_{i=1}^{n}a_i=f(n)\): Im IS den letzten Summanden abspalten, \[\sum_{i=1}^{n+1}a_i=\sum_{i=1}^{n}a_i+a_{n+1},\] für die verbleibende Summe die IV einsetzen und das Ergebnis zu \(f(n+1)\) umformen.`,
      w:R`Die Summe bis \(n+1\) ist die Summe bis \(n\) plus ein Summand — genau dort greift die IV.`,
      viz:{ t:"tabelle", kopf:[R`\(n\)`, R`\(1^2+\dots+n^2\)`, R`\(\frac{n(n+1)(2n+1)}{6}\)`],
            zeilen:[["1","1",R`\(\frac{1\cdot 2\cdot 3}{6}=1\)`],["2","1 + 4 = 5",R`\(\frac{2\cdot 3\cdot 5}{6}=5\)`],["3","1 + 4 + 9 = 14",R`\(\frac{3\cdot 4\cdot 7}{6}=14\)`],["4","1 + 4 + 9 + 16 = 30",R`\(\frac{4\cdot 5\cdot 9}{6}=30\)`]],
            cap:R`Summe und Formel stimmen für \(n=1,\dots,4\) überein — das ist nur eine Probe; für alle \(n\) braucht man die Induktion.` },
      ex:R`Behauptung: \(\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}6\) für alle \(n\in\mathbb N\).<br><b>IA</b> (\(n=0\)): Links die leere Summe \(0\), rechts \(\frac{0\cdot 1\cdot 1}6=0\). Stimmt.<br><b>IS</b>: Letzten Summanden abspalten, IV einsetzen, \(\frac{n+1}6\) ausklammern: \[\sum_{i=1}^{n+1}i^2=\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{n+1}6\big(2n^2+7n+6\big)=\frac{(n+1)(n+2)(2n+3)}6\] Das ist die rechte Seite für \(n+1\), denn \(2(n+1)+1=2n+3\).` },

    { y:"technik", n:R`Ungleichung per Induktion`,
      b:R`Rezept: Mit der linken Seite von \(A(n+1)\) beginnen und sie so zerlegen, dass die linke Seite von \(A(n)\) erscheint. Dort die IV einsetzen (das erzeugt ein \(\ge\) bzw. \(\le\)) und weiter abschätzen, bis die rechte Seite von \(A(n+1)\) dasteht.`,
      w:R`Statt einer Gleichungskette entsteht eine Ungleichungskette — alle Zeichen müssen in dieselbe Richtung zeigen.`,
      viz:{ t:"folge", folgen:[{ a:"pow(2,n)", text:"2ⁿ", farbe:1 }, { a:"n+1", text:"n + 1", farbe:2 }], n:[0,4], y:[0,17], achsen:["n","Wert"],
            cap:R`Die Punkte von \(2^n\) liegen nie unter denen von \(n+1\); bei \(n=0\) und \(n=1\) liegen beide aufeinander (Gleichheit).` },
      ex:R`Behauptung: \(2^n\ge n+1\) für alle \(n\in\mathbb N\).<br><b>IA</b> (\(n=0\)): \(2^0=1\ge 0+1\). Stimmt.<br><b>IS</b>: \(2^{n+1}=2\cdot 2^n\ge 2\cdot(n+1)=2n+2\ge n+2\). Das erste \(\ge\) ist die IV, das zweite gilt wegen \(n\ge 0\).<br>Probe für \(n=3\): \(2^3=8\ge 4\).` },

    { y:"technik", n:R`Induktion mit zwei Vorgängern`, tk:["induktion2"],
      b:R`Braucht der Schritt zwei Vorgänger (etwa \(x_n\) <b>und</b> \(x_{n-1}\)), beweist man die Aussage für Paare: \(B(n):\ A(n)\land A(n+1)\).<br><b>IA</b>: \(B(0)\), das sind die zwei Startwerte \(A(0)\) und \(A(1)\).<br><b>IS</b>: Aus \(A(n)\) und \(A(n+1)\) folgt \(A(n+2)\); zusammen mit \(A(n+1)\) ist das \(B(n+1)\).<br>Dann gilt \(B(n)\) und damit \(A(n)\) für alle \(n\in\mathbb N\).`,
      w:R`Typisch bei Rekursionen, in denen ein Folgenglied aus den zwei vorigen entsteht: Ein einzelner Startwert reicht nicht, weil schon der erste Schritt zwei Werte braucht.`,
      viz:{ t:"kette", glieder:["B(0)","B(1)","B(2)","…"], pfeil:"⇒", oben:["IS","IS","IS"], unten:["A(0)∧A(1)","A(1)∧A(2)","A(2)∧A(3)",""], farbe:1,
            cap:R`Jedes Kästchen ist ein Paar \(B(n)=A(n)\land A(n+1)\); der Anfang \(B(0)\) besteht aus den zwei Startwerten \(A(0)\) und \(A(1)\).` },
      ex:R`Gegeben: \(x_0=0,\ x_1=1\) und \(x_{n+2}=2x_{n+1}-x_n\) für alle \(n\in\mathbb N\). Behauptung \(A(n)\): \(x_n=n\).<br><b>IA</b> (zwei Startwerte): \(x_0=0\) und \(x_1=1\). Stimmt.<br><b>IS</b>: Gelten \(x_n=n\) und \(x_{n+1}=n+1\), dann \(x_{n+2}=2(n+1)-n=n+2\).<br>Probe: \(x_2=2\cdot 1-0=2\), \(x_3=2\cdot 2-1=3\).<br>Ein Startwert genügt nicht: Mit \(x_1=2\) statt \(1\) wäre \(x_2=2\cdot 2-0=4\) — die Formel \(x_n=n\) ist dann falsch, obwohl \(x_0=0\) stimmt.` }
  ],
  fallen:[
    R`Den Induktionsanfang nicht vergessen — ohne ihn ist der Schritt wertlos.`,
    R`Im Schritt muss die Induktionsvoraussetzung wirklich benutzt werden; die Stelle markieren.`,
    R`Nicht die Behauptung umformen, bis „wahr“ dasteht — von der linken Seite zur rechten rechnen.`,
    R`Greift der Schritt auf zwei Vorgänger zurück, genügt ein einzelner Startwert nicht — zwei Startwerte prüfen.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["A5"] = {
  kern:R`\(\sum\) und \(\prod\) sind rekursiv definierte Kurzschreibweisen. Mit wenigen Regeln — aufteilen, Faktor hineinziehen, Index verschieben — formt man die meisten Summen ohne neue Induktion um. Die Binomialkoeffizienten \(\binom nk\) zählen Teilmengen und sind die Vorfaktoren beim Ausmultiplizieren von \((x+y)^n\).`,
  items:[
    { y:"def", n:R`Summe und Produkt`, tk:["summe"],
      b:R`Für Zahlen \(a_m,a_{m+1},\dots\) ist rekursiv festgelegt:<br><b>Summe:</b> \(\sum_{i=m}^{n}a_i:=0\) für \(n < m\) (leere Summe), sonst \(\sum_{i=m}^{n+1}a_i:=\sum_{i=m}^{n}a_i+a_{n+1}\).<br><b>Produkt:</b> \(\prod_{i=m}^{n}a_i:=1\) für \(n < m\) (leeres Produkt), sonst \(\prod_{i=m}^{n+1}a_i:=\Big(\prod_{i=m}^{n}a_i\Big)\cdot a_{n+1}\).`,
      w:R`\(\sum\) und \(\prod\) sind Kurzschreibweisen für \(a_m+a_{m+1}+\dots+a_n\) und \(a_m\cdot a_{m+1}\cdots a_n\). Man startet bei \(0\) (Summe) bzw. \(1\) (Produkt) und nimmt Schritt für Schritt das nächste Glied dazu.`,
      viz:{ t:"kette", glieder:["0","1","3","6","10"], pfeil:"→", oben:["+1","+2","+3","+4"], unten:["n = 0","n = 1","n = 2","n = 3","n = 4"],
        cap:R`Die Werte von \(\sum_{i=1}^{n}i\) für \(n=0,\dots,4\): Start ist die leere Summe \(0\), jeder Pfeil nimmt den nächsten Summanden dazu.` },
      ex:R`Gegeben \(a_i=i\).<br>\(\sum_{i=1}^{4}i=1+2+3+4=10\) und \(\prod_{i=1}^{4}i=1\cdot2\cdot3\cdot4=24\).<br>Anderer Startindex: \(\sum_{i=2}^{4}i^2=4+9+16=29\).<br>Leer (obere Grenze kleiner als untere): \(\sum_{i=1}^{0}i=0\) und \(\prod_{i=1}^{0}i=1\).<br>Der Name des Index ist frei: \(\sum_{i=1}^{4}i=\sum_{k=1}^{4}k\).` },

    { y:"rechnen", n:R`Letzten Summanden abspalten`, tk:["abspalten"],
      b:R`Für \(n+1\ge m\): \[\sum_{i=m}^{n+1}a_i=\sum_{i=m}^{n}a_i+a_{n+1}.\] Genauso beim Produkt: \(\prod_{i=m}^{n+1}a_i=\Big(\prod_{i=m}^{n}a_i\Big)\cdot a_{n+1}\). Im Induktionsschritt steht danach die Summe bis \(n\) da — genau dort wird die Induktionsvoraussetzung (IV) eingesetzt.`,
      w:R`Die Summe bis \(n+1\) ist die Summe bis \(n\) plus das letzte Glied. Damit beginnt fast jeder Induktionsschritt, in dem eine Summe vorkommt.`,
      viz:{ t:"kette", glieder:["1+2+3+4","(1+2+3)+4","6+4","10"], pfeil:"=", oben:["abspalten","bekannt: 6","addieren"],
        cap:R`Abspalten trennt den letzten Summanden \(4\) ab. Übrig bleibt die Summe bis \(3\), deren Wert \(6\) schon bekannt ist — im Induktionsschritt liefert die IV diesen Wert.` },
      ex:R`Gegeben: \(\sum_{i=1}^{3}i=6\) ist schon bekannt. Dann \[\sum_{i=1}^{4}i=\sum_{i=1}^{3}i+4=6+4=10.\] Im Induktionsschritt zur Behauptung \(\sum_{i=1}^{n}i=\frac{n(n+1)}2\): \[\sum_{i=1}^{n+1}i=\sum_{i=1}^{n}i+(n+1)\overset{\text{IV}}{=}\frac{n(n+1)}2+(n+1).\]` },

    { y:"rechnen", n:R`Σ-Rechenregeln`, tk:["summenregeln"],
      b:R`Für Zahlen \(a_i,b_i,c\):<br><b>Faktor hineinziehen:</b> \(c\sum_{i=m}^{n}a_i=\sum_{i=m}^{n}c\,a_i\)<br><b>Summanden trennen:</b> \(\sum_{i=m}^{n}(a_i+b_i)=\sum_{i=m}^{n}a_i+\sum_{i=m}^{n}b_i\)<br><b>Bei \(k\) aufteilen</b> (für \(m\le k\le n\)): \(\sum_{i=m}^{n}a_i=\sum_{i=m}^{k}a_i+\sum_{i=k+1}^{n}a_i\)<br><b>Index verschieben:</b> \(\sum_{i=m}^{n}a_{i+1}=\sum_{i=m+1}^{n+1}a_i\)`,
      w:R`Mit \(\sum\) rechnet man wie mit einer ausgeschriebenen Summe: ausklammern, umsortieren, in zwei Stücke teilen. Beim Indexverschieben bleiben die Summanden dieselben, nur ihre Nummern ändern sich: Grenzen um \(1\) hoch, Index im Summanden um \(1\) herunter.`,
      viz:{ t:"tabelle", kopf:[R`links: \(j\)`, R`Summand \(2^{j+1}\)`, R`rechts: \(j\)`, R`Summand \(2^{j}\)`],
        zeilen:[["0","2","1","2"],["1","4","2","4"],["2","8","3","8"]],
        cap:R`Index verschieben bei \(\sum_{j=0}^{2}2^{j+1}=\sum_{j=1}^{3}2^{j}\): Beide Seiten haben dieselben Summanden \(2,4,8\) — rechts ist nur die Nummer \(j\) um \(1\) größer.` },
      ex:R`<b>Faktor:</b> \(2\cdot\sum_{i=1}^{3}i=2\cdot6=12\) und \(\sum_{i=1}^{3}2i=2+4+6=12\).<br><b>Trennen:</b> \(\sum_{i=1}^{3}(i+1)=2+3+4=9\) und \(\sum_{i=1}^{3}i+\sum_{i=1}^{3}1=6+3=9\).<br><b>Aufteilen bei \(k=2\):</b> \(\sum_{i=1}^{4}i=\sum_{i=1}^{2}i+\sum_{i=3}^{4}i=3+7=10\).<br><b>Index verschieben:</b> \(\sum_{j=0}^{2}2^{j+1}=2+4+8=14\) und \(\sum_{j=1}^{3}2^{j}=2+4+8=14\).` },

    { y:"satz", n:R`Bekannte Summen`,
      b:R`Für alle \(n\in\mathbb N\): \[\sum_{i=1}^{n}i=\frac{n(n+1)}2,\qquad \sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}6,\qquad \sum_{i=1}^{n}i^3=\Big(\frac{n(n+1)}2\Big)^2\]`,
      w:R`Geschlossene Formeln für die Summe der ersten \(n\) Zahlen, Quadratzahlen und Kubikzahlen. Alle drei beweist man gleich: Induktion, letzten Summanden abspalten, ausklammern.`,
      viz:{ t:"tabelle", kopf:[R`\(n\)`, R`\(\sum_{i=1}^{n}i\)`, R`\(\sum_{i=1}^{n}i^2\)`, R`\(\sum_{i=1}^{n}i^3\)`],
        zeilen:[["1","1","1","1"],["2","3","5","9"],["3","6","14","36"],["4","10","30","100"]],
        cap:R`Die ersten Werte der drei Summen. Die letzte Spalte ist das Quadrat der zweiten: \(1=1^2,\ 9=3^2,\ 36=6^2,\ 100=10^2\).` },
      ex:R`Für \(n=3\):<br>\(1+2+3=6\) und \(\frac{3\cdot4}{2}=6\).<br>\(1+4+9=14\) und \(\frac{3\cdot4\cdot7}{6}=\frac{84}{6}=14\).<br>\(1+8+27=36\) und \(\Big(\frac{3\cdot4}{2}\Big)^2=6^2=36\).` },

    { y:"rechnen", n:R`Zielgerichtet ausklammern`, tk:["ausklammern"],
      b:R`Nach dem Einsetzen der Induktionsvoraussetzung steht meist eine Summe da, das Ziel ist aber ein Produkt. Dann: zuerst das Ziel hinschreiben, dann den Faktor ausklammern, der im Ziel vorkommt und in jedem Summanden steckt: \[A\cdot B+A\cdot C=A\cdot(B+C).\] Nicht alles ausmultiplizieren.`,
      w:R`Ausmultiplizieren erzeugt ein langes Polynom, in dem man das Ziel nicht mehr erkennt. Ausklammern führt in ein bis zwei Schritten zur Zielform.`,
      ex:R`Ziel: \(\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2\). Der Faktor \((n+1)\) steht im Ziel und in beiden Summanden: \[\frac{n(n+1)}2+(n+1)=(n+1)\Big(\frac n2+1\Big)=(n+1)\cdot\frac{n+2}2.\] Kubikzahlen, Ziel \(\Big(\frac{(n+1)(n+2)}2\Big)^2\) — hier \((n+1)^2\) ausklammern: \[\Big(\frac{n(n+1)}2\Big)^2+(n+1)^3=(n+1)^2\Big(\frac{n^2}4+n+1\Big)=(n+1)^2\cdot\frac{(n+2)^2}4.\] Zahlenprobe \(n=2\): links \(9+27=36\), rechts \(9\cdot\frac{16}4=36\).` },

    { y:"satz", n:R`Geometrische Summe`, tk:["geosumme"],
      b:R`Für \(x\ne1\) und \(n\in\mathbb N\): \[\sum_{j=0}^{n}x^j=\frac{1-x^{n+1}}{1-x}.\] Gleichwertig, ohne Bruch: \(1-x^{n+1}=(1-x)\sum_{j=0}^{n}x^j\). Für \(x=1\) ist die Summe einfach \(n+1\).`,
      w:R`Die Summe der Potenzen \(1,x,x^2,\dots,x^n\) hat eine geschlossene Formel. Der Grund: Multipliziert man mit \((1-x)\), heben sich alle mittleren Potenzen weg (Teleskop), übrig bleiben nur \(1\) und \(-x^{n+1}\).`,
      viz:{ t:"tabelle", kopf:["", R`\(2^0\)`, R`\(2^1\)`, R`\(2^2\)`, R`\(2^3\)`, R`\(2^4\)`],
        zeilen:[[R`\(S\)`,"1","2","4","8",""],[R`\(2\cdot S\)`,"","2","4","8","16"],[R`\(S-2S\)`,"1","0","0","0",R`\(-16\)`]],
        cap:R`Teleskop für \(x=2,\ n=3\), also \(S=1+2+4+8\): In \(S-2S\) heben sich die mittleren Potenzen weg, es bleibt \(1-2^4=-15\). Aus \((1-2)\cdot S=-15\) folgt \(S=15\).` },
      ex:R`Gegeben \(x=2,\ n=3\): \(1+2+4+8=15\) und \(\frac{1-2^4}{1-2}=\frac{-15}{-1}=15\).<br>Gegeben \(x=\frac12,\ n=2\): \(1+\frac12+\frac14=\frac74\) und \(\frac{1-\frac18}{1-\frac12}=\frac{7/8}{1/2}=\frac74\).<br><b>Warum gilt das?</b> Faktor hineinziehen, Index verschieben — dann bleiben nur der erste und der letzte Summand: \[(1-x)\sum_{j=0}^{n}x^j=\sum_{j=0}^{n}x^j-\sum_{j=1}^{n+1}x^j=1-x^{n+1}\]` },

    { y:"def", n:R`Fakultät`,
      b:R`Für \(n\in\mathbb N\): \[n!:=\prod_{j=1}^{n}j=1\cdot2\cdots n.\] Insbesondere \(0!=1\) (leeres Produkt) und \((n+1)!=n!\cdot(n+1)\).`,
      w:R`\(n!\) (sprich: n Fakultät) ist das Produkt der Zahlen von \(1\) bis \(n\).`,
      viz:{ t:"kette", glieder:["1","1","2","6","24"], pfeil:"→", oben:["·1","·2","·3","·4"], unten:["0!","1!","2!","3!","4!"],
        cap:R`Jede Fakultät entsteht aus der vorigen durch Multiplikation mit der nächsten Zahl. Start ist das leere Produkt \(0!=1\).` },
      ex:R`\(0!=1,\quad 1!=1,\quad 2!=2,\quad 3!=6,\quad 4!=24,\quad 5!=4!\cdot5=120\).<br>Kürzen statt ausrechnen: \(\frac{5!}{3!}=\frac{1\cdot2\cdot3\cdot4\cdot5}{1\cdot2\cdot3}=4\cdot5=20\).` },

    { y:"def", n:R`Binomialkoeffizient`, tk:["binom"],
      b:R`Für \(n,k\in\mathbb N\): \[\binom nk:=\frac{n!}{k!\,(n-k)!}\quad(k\le n),\qquad \binom nk:=0\quad(k > n).\] \(\binom nk\) (sprich: n über k) ist die Anzahl der \(k\)-elementigen Teilmengen einer \(n\)-elementigen Menge.`,
      w:R`\(\binom nk\) sagt, auf wie viele Arten man aus \(n\) Elementen \(k\) Stück auswählen kann, wenn die Reihenfolge keine Rolle spielt.`,
      viz:{ t:"tabelle", kopf:[R`\(k\)`, R`\(k\)-elementige Teilmengen von \(\{1,2,3\}\)`, R`\(\binom 3k\)`],
        zeilen:[["0",R`\(\emptyset\)`,"1"],["1",R`\(\{1\},\ \{2\},\ \{3\}\)`,"3"],["2",R`\(\{1,2\},\ \{1,3\},\ \{2,3\}\)`,"3"],["3",R`\(\{1,2,3\}\)`,"1"]],
        cap:R`Alle Teilmengen von \(\{1,2,3\}\), sortiert nach der Anzahl \(k\) ihrer Elemente: \(\binom 3k\) ist die Anzahl der Mengen in der Zeile zu \(k\).` },
      ex:R`Gegeben \(n=3,\ k=2\): \(\binom 32=\frac{3!}{2!\,1!}=\frac{6}{2}=3\). Probe durch Zählen: \(\{1,2\},\{1,3\},\{2,3\}\) — drei Teilmengen.<br>Ränder: \(\binom 30=\frac{3!}{0!\,3!}=1\) (nur \(\emptyset\)) und \(\binom 33=1\) (nur die ganze Menge).<br>Etwas größer: \(\binom 42=\frac{4!}{2!\,2!}=\frac{24}{4}=6\).<br>Außerhalb: \(\binom 35=0\), denn \(5 > 3\).` },

    { y:"satz", n:R`Pascal-Identität`, tk:["pascal"],
      b:R`Für \(n,k\in\mathbb N\) mit \(k\ge1\): \[\binom{n+1}{k}=\binom nk+\binom n{k-1}.\]`,
      w:R`Jede Zahl im Pascalschen Dreieck ist die Summe der beiden Zahlen direkt darüber. So erhält man alle Binomialkoeffizienten durch bloßes Addieren, ohne Fakultäten.`,
      viz:{ t:"pascal", n:5, hervor:[[4,1],[4,2],[5,2]],
        cap:R`Pascalsches Dreieck bis Zeile \(5\) (Zeile \(n\) und Stelle \(k\) werden ab \(0\) gezählt): \(\binom 52=10\) ist die Summe der beiden Zahlen darüber, \(\binom 41=4\) und \(\binom 42=6\).` },
      ex:R`Gegeben \(n=4,\ k=2\): \(\binom 52=\binom 42+\binom 41=6+4=10\). Probe mit Fakultäten: \(\binom 52=\frac{5!}{2!\,3!}=\frac{120}{12}=10\).<br>Am Rand, \(k=5\): \(\binom 55=\binom 45+\binom 44=0+1=1\).<br><b>Warum?</b> Eine \(k\)-elementige Teilmenge von \(\{1,\dots,n+1\}\) enthält \(n+1\) entweder nicht (\(\binom nk\) Möglichkeiten) oder doch (\(\binom n{k-1}\) Möglichkeiten für die übrigen \(k-1\) Elemente).` },

    { y:"satz", n:R`Binomischer Lehrsatz`, tk:["binomsatz"],
      b:R`Für Zahlen \(x,y\) und \(n\in\mathbb N\): \[(x+y)^n=\sum_{k=0}^{n}\binom nk x^k y^{n-k}.\]`,
      w:R`Beim Ausmultiplizieren von \((x+y)^n\) sind die Vorfaktoren genau die Zahlen der Zeile \(n\) im Pascalschen Dreieck. In jedem Summanden ergänzen sich die Exponenten von \(x\) und \(y\) zu \(n\).`,
      viz:{ t:"pascal", n:4, hervor:[[3,0],[3,1],[3,2],[3,3]],
        cap:R`Zeile \(3\) liefert die Vorfaktoren \(1,3,3,1\) von \((x+y)^3\).` },
      ex:R`\(n=2\): \((x+y)^2=y^2+2xy+x^2\) — die bekannte binomische Formel.<br>\(n=3\): \((x+y)^3=y^3+3xy^2+3x^2y+x^3\) (die Summanden für \(k=0,1,2,3\)).<br>Zahlenprobe \(x=1,\ y=2\): links \(3^3=27\), rechts \(8+12+6+1=27\).` },

    { y:"satz", n:R`Zeilensumme: Anzahl aller Teilmengen`,
      b:R`Für \(n\in\mathbb N\): \[\sum_{k=0}^{n}\binom nk=2^n.\] Das ist der binomische Lehrsatz mit \(x=y=1\). Folgerung: Eine \(n\)-elementige Menge hat genau \(2^n\) Teilmengen.`,
      w:R`Addiert man die Anzahlen der Teilmengen mit \(0,1,\dots,n\) Elementen, so hat man jede Teilmenge genau einmal gezählt.`,
      viz:{ t:"tabelle", kopf:[R`\(n\)`, R`Zeile \(n\) des Pascalschen Dreiecks`, R`Summe`],
        zeilen:[["0","1","1"],["1",R`\(1+1\)`,"2"],["2",R`\(1+2+1\)`,"4"],["3",R`\(1+3+3+1\)`,"8"],["4",R`\(1+4+6+4+1\)`,"16"]],
        cap:R`Die Summe der Zeile \(n\) ist \(2^n\): Sie verdoppelt sich von Zeile zu Zeile.` },
      ex:R`Gegeben \(n=3\): \(\binom 30+\binom 31+\binom 32+\binom 33=1+3+3+1=8=2^3\).<br>Probe durch Zählen: \(\{1,2,3\}\) hat die Teilmengen \(\emptyset\); \(\{1\},\{2\},\{3\}\); \(\{1,2\},\{1,3\},\{2,3\}\); \(\{1,2,3\}\) — das sind \(1+3+3+1=8\).` }
  ],
  fallen:[
    R`Leere Summe \(=0\), leeres Produkt \(=1\) (darum \(0!=1\)).`,
    R`Bei der Indexverschiebung Grenzen <i>und</i> Summand gleichzeitig anpassen.`,
    R`Die Formel für die geometrische Summe gilt nur für \(x\ne1\); für \(x=1\) ist die Summe \(n+1\).`,
    R`Die geometrische Summe \(\sum_{j=0}^{n}x^j\) beginnt bei \(j=0\) und hat deshalb \(n+1\) Summanden — daher der Exponent \(n+1\) in der Formel.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["B1"] = {
  kern:R`Ein Körper ist eine Menge mit \(+\) und \(\cdot\), in der die gewohnten Rechengesetze gelten. Alles Weitere — \(a\cdot 0=0\), Vorzeichenregeln, Bruchrechnung — ist nicht geschenkt, sondern folgt aus den Axiomen. In Beweisen zählt deshalb nur, was ein Axiom oder eine schon bewiesene Regel hergibt.`,
  items:[
    { y:"def", n:R`Körper: die fünf Axiome`, tk:["koerper"],
      b:R`Ein Körper ist eine Menge \(K\) mit zwei Verknüpfungen \(+\) und \(\cdot\), sodass für alle \(a,b,c\in K\) gilt:<br>(i) kommutativ: \(a+b=b+a\), \(ab=ba\).<br>(ii) assoziativ: \((a+b)+c=a+(b+c)\), \((ab)c=a(bc)\).<br>(iii) neutrale Elemente: Es gibt \(0\neq 1\) in \(K\) mit \(a+0=a\) und \(a\cdot 1=a\).<br>(iv) Inverse: Zu jedem \(a\) gibt es ein \(-a\) mit \(a+(-a)=0\); zu jedem \(a\neq 0\) gibt es ein \(a^{-1}\) mit \(a\cdot a^{-1}=1\).<br>(v) distributiv: \(a(b+c)=ab+ac\).`,
      w:R`In einem Körper kann man uneingeschränkt addieren, subtrahieren, multiplizieren und durch alles außer \(0\) teilen. In Beweisen sind zunächst nur diese fünf Regeln erlaubt.`,
      viz:{ t:"tabelle", kopf:["Axiom", R`für \(+\)`, R`für \(\cdot\)`],
        zeilen:[
          ["(i) kommutativ", R`\(a+b=b+a\)`, R`\(ab=ba\)`],
          ["(ii) assoziativ", R`\((a+b)+c=a+(b+c)\)`, R`\((ab)c=a(bc)\)`],
          ["(iii) neutral", R`\(a+0=a\)`, R`\(a\cdot 1=a\)`],
          ["(iv) invers", R`\(a+(-a)=0\)`, R`\(a\cdot a^{-1}=1\) für \(a\neq 0\)`],
          ["(v) distributiv", R`verbindet \(+\) und \(\cdot\):`, R`\(a(b+c)=ab+ac\)`]
        ],
        cap:R`Die Axiome (i) bis (iv) gibt es je einmal für \(+\) und einmal für \(\cdot\); nur (v) verbindet beide Rechenarten.` },
      ex:R`Probe in \(\mathbb Q\) mit \(a=2,\ b=3,\ c=4\):<br>(i) \(2+3=5=3+2\) und \(2\cdot 3=6=3\cdot 2\).<br>(ii) \((2+3)+4=9=2+(3+4)\) und \((2\cdot 3)\cdot 4=24=2\cdot(3\cdot 4)\).<br>(iii), (iv) \(2+0=2\), \(\ 2\cdot 1=2\), \(\ 2+(-2)=0\), \(\ 2\cdot\tfrac12=1\).<br>(v) \(2\cdot(3+4)=14=6+8=2\cdot 3+2\cdot 4\).` },

    { y:"satz", n:R`Körper oder kein Körper?`,
      b:R`\(\mathbb Q\), \(\mathbb R\) und \(\mathbb C\) sind Körper. \(\mathbb N\) und \(\mathbb Z\) sind keine Körper: Es fehlen Inverse, Axiom (iv) ist verletzt.`,
      w:R`Um zu zeigen, dass etwas kein Körper ist, genügt ein einziges verletztes Axiom — also ein Element, zu dem das Inverse fehlt.`,
      viz:{ t:"tabelle", kopf:["Menge", R`\(1+x=0\) lösbar?`, R`\(2\cdot x=1\) lösbar?`, "Körper?"],
        zeilen:[
          [R`\(\mathbb N\)`, "nein", "nein", "nein"],
          [R`\(\mathbb Z\)`, R`ja: \(x=-1\)`, "nein", "nein"],
          [R`\(\mathbb Q,\ \mathbb R,\ \mathbb C\)`, R`ja: \(x=-1\)`, R`ja: \(x=\tfrac12\)`, "ja"]
        ],
        hervor:[3],
        cap:R`Zwei Testgleichungen für Axiom (iv): Erst ab \(\mathbb Q\) sind beide lösbar.` },
      ex:R`In \(\mathbb N=\{0,1,2,\dots\}\): \(1+x=0\) hat keine Lösung, denn \(1+x\ge 1\) für jedes \(x\in\mathbb N\). Es fehlt \(-1\).<br>In \(\mathbb Z\): \(-1\) ist vorhanden, aber \(2\cdot x=1\) hat keine Lösung, denn \(2x\) ist immer gerade. Es fehlt \(\tfrac12\).<br>In \(\mathbb Q\): \(2\cdot\tfrac12=1\). Allgemein hat \(\tfrac pq\neq 0\) das Inverse \(\tfrac qp\).` },

    { y:"satz", n:R`−a ist eindeutig · a·0 = 0`, tk:["bem23"],
      b:R`In jedem Körper gilt:<br>(1) Die Gleichung \(a+x=0\) hat <b>genau eine</b> Lösung; sie heißt \(-a\). Ebenso eindeutig bestimmt sind \(0\), \(1\) und für \(a\neq 0\) die Lösung \(a^{-1}\) von \(a\cdot x=1\).<br>(2) \(a\cdot 0=0\) für alle \(a\).`,
      w:R`Die Eindeutigkeit von \(-a\) und \(a\cdot 0=0\) dürfen in Aufgaben ohne Beweis zitiert werden; die Eindeutigkeit von \(0\), \(1\) und \(a^{-1}\) zeigt man genauso. (1) heißt praktisch: Um \(x=-a\) zu zeigen, genügt es, \(a+x=0\) nachzurechnen. (2) ist kein Axiom, sondern folgt aus dem Distributivgesetz.`,
      ex:R`<b>Zu (1):</b> Seien \(x\) und \(y\) zwei Lösungen, also \(a+x=0\) und \(a+y=0\). Dann \[x=x+0=x+(a+y)=(x+a)+y=0+y=y.\] Mit Zahlen: \(2+x=0\) hat in \(\mathbb Q\) nur die Lösung \(x=-2\).<br><b>Zu (2):</b> \(a\cdot 0=a\cdot(0+0)=a\cdot 0+a\cdot 0\). Addiert man auf beiden Seiten \(-(a\cdot 0)\), so bleibt \(0=a\cdot 0\). Mit Zahlen: \(5\cdot 0=0\).` },

    { y:"def", n:R`Schreibweisen: Differenz und Bruch`,
      b:R`\(a-b:=a+(-b)\) und, für \(b\neq 0\), \(\dfrac ab:=a\cdot b^{-1}\).`,
      w:R`Subtrahieren und Dividieren sind keine neuen Rechenarten, sondern Abkürzungen: plus das Negative, mal den Kehrwert.`,
      ex:R`\(5-3=5+(-3)=2\).<br>\(\dfrac 63=6\cdot 3^{-1}=6\cdot\tfrac13=2\).<br>Kein Bruch: \(\dfrac 10\). Die \(0\) hat kein Inverses, denn \(0\cdot x=0\neq 1\) für jedes \(x\).` },

    { y:"technik", n:R`Technik: x = −a nachweisen`,
      b:R`Ziel: \(x=-a\).<br>1. Rechne \(a+x\) aus, bis \(0\) dasteht — jeder Schritt mit einem Axiom oder einer schon bewiesenen Regel.<br>2. Zitiere die Eindeutigkeit: \(a+x=0\) hat nur die Lösung \(-a\), also \(x=-a\).<br>Genauso für \(a\neq 0\): Wer \(a\cdot x=1\) nachrechnet, hat \(x=a^{-1}\) gezeigt.`,
      w:R`Man muss das Inverse nicht ausrechnen: Kandidat einsetzen, Summe (oder Produkt) prüfen, Eindeutigkeit zitieren.`,
      viz:{ t:"kette", glieder:["ab + a(−b)", "a(b + (−b))", "a·0", "0"], pfeil:"=", oben:["(v)", "(iv)", "Satz"],
        cap:R`Beweisplan für \(a(-b)=-(ab)\): Die Summe \(ab+a(-b)\) wird Schritt für Schritt zu \(0\); über jedem Gleichheitszeichen steht die Begründung (Axiom (v), Axiom (iv), der Satz \(a\cdot 0=0\)).` },
      ex:R`<b>Behauptung:</b> \(a(-b)=-(ab)\).<br>\(ab+a(-b)=a\big(b+(-b)\big)=a\cdot 0=0\). Also löst \(a(-b)\) die Gleichung \(ab+x=0\); deren einzige Lösung ist \(-(ab)\).<br>Mit Zahlen \(a=2,\ b=3\): \(2\cdot 3+2\cdot(-3)=6+(-6)=0\), also \(2\cdot(-3)=-6=-(2\cdot 3)\).` },

    { y:"rechnen", n:R`Vorzeichenregeln`,
      b:R`\(-(-a)=a\), \(\ (-1)\cdot a=-a\), \(\ a(-b)=-(ab)\), \(\ (-a)(-b)=ab\).`,
      w:R`Minus mal Minus gibt Plus — das ist kein Axiom, sondern wird mit der Eindeutigkeit von \(-a\) bewiesen.`,
      ex:R`Mit \(a=2,\ b=3\): \(-(-2)=2\), \(\ (-1)\cdot 2=-2\), \(\ 2\cdot(-3)=-6\), \(\ (-2)(-3)=6\).<br>Beweis von \((-1)\cdot a=-a\): \(a+(-1)\cdot a=1\cdot a+(-1)\cdot a=\big(1+(-1)\big)\cdot a=0\cdot a=0\). Also löst \((-1)\cdot a\) die Gleichung \(a+x=0\) und ist deshalb \(-a\).<br>Beweis von \((-a)(-b)=ab\): \((-a)(-b)=-\big((-a)b\big)=-\big(b(-a)\big)=-\big(-(ba)\big)=-\big(-(ab)\big)=ab\) — nach \(a(-b)=-(ab)\), Kommutativität (i), wieder \(a(-b)=-(ab)\), (i) und \(-(-a)=a\).` },

    { y:"satz", n:R`Nullteilerfreiheit`,
      b:R`Aus \(ab=0\) folgt \(a=0\) oder \(b=0\).`,
      w:R`Ein Produkt ist nur dann \(0\), wenn mindestens ein Faktor \(0\) ist. Anders gelesen: Aus \(a\neq 0\) und \(b\neq 0\) folgt \(ab\neq 0\).`,
      viz:{ t:"tabelle", kopf:[R`\(\cdot\)`, R`\(-1\)`, R`\(0\)`, R`\(1\)`, R`\(2\)`],
        zeilen:[
          [R`\(-1\)`, R`\(1\)`, R`\(0\)`, R`\(-1\)`, R`\(-2\)`],
          [R`\(0\)`, R`\(0\)`, R`\(0\)`, R`\(0\)`, R`\(0\)`],
          [R`\(1\)`, R`\(-1\)`, R`\(0\)`, R`\(1\)`, R`\(2\)`],
          [R`\(2\)`, R`\(-2\)`, R`\(0\)`, R`\(2\)`, R`\(4\)`]
        ],
        hervor:[2],
        cap:R`Produkte kleiner Zahlen: Das Ergebnis \(0\) steht nur in der Zeile und in der Spalte des Faktors \(0\).` },
      ex:R`Beweis: Sei \(ab=0\) und \(a\neq 0\). Dann \[b=1\cdot b=(a^{-1}a)\,b=a^{-1}(ab)=a^{-1}\cdot 0=0.\] Anwendung in \(\mathbb R\): \((x-1)(x-2)=0\) gilt genau für \(x=1\) oder \(x=2\). Probe mit \(x=3\): \(2\cdot 1=2\neq 0\).` },

    { y:"rechnen", n:R`Kehrwert-Regeln`,
      b:R`Für \(a,b\neq 0\): \((a^{-1})^{-1}=a\) und \((ab)^{-1}=a^{-1}b^{-1}\).`,
      w:R`Der Kehrwert des Kehrwerts ist das Element selbst; der Kehrwert eines Produkts ist das Produkt der Kehrwerte.`,
      ex:R`Mit \(a=2,\ b=4\): \((2^{-1})^{-1}=\big(\tfrac12\big)^{-1}=2\) und \((2\cdot 4)^{-1}=\tfrac18=\tfrac12\cdot\tfrac14\).<br>Beweis der zweiten Regel: \((ab)\cdot(a^{-1}b^{-1})=(a\,a^{-1})(b\,b^{-1})=1\cdot 1=1\). Also löst \(a^{-1}b^{-1}\) die Gleichung \((ab)\cdot x=1\) und ist deshalb \((ab)^{-1}\).` },

    { y:"rechnen", n:R`Brüche addieren`,
      b:R`Für \(c,d\neq 0\): \[\frac ac+\frac bd=\frac{ad+bc}{cd}.\]`,
      w:R`Beide Brüche auf den gemeinsamen Nenner \(cd\) bringen, dann die Zähler addieren. Die Regel folgt aus \(\frac ab=a\cdot b^{-1}\) und \((cd)^{-1}=c^{-1}d^{-1}\).`,
      viz:{ t:"strahl", x:[0,1], ticks:[0,0.5,0.8333,1], beschr:{"0.5":"3/6", "0.8333":"5/6"},
        spannen:[{ a:0, b:0.5, text:"½" }, { a:0.5, b:0.8333, text:"⅓" }],
        cap:R`\(\tfrac12\) reicht bis \(\tfrac36\); hängt man \(\tfrac13=\tfrac26\) an, landet man bei \(\tfrac56\).` },
      ex:R`\(\dfrac12+\dfrac13=\dfrac{1\cdot 3+1\cdot 2}{2\cdot 3}=\dfrac56\).<br>Falsch wäre, Zähler und Nenner getrennt zu addieren: \(\dfrac{1+1}{2+3}=\dfrac25\neq\dfrac56\).<br>Warum die Regel stimmt: \(\dfrac{ad+bc}{cd}=(ad+bc)\,c^{-1}d^{-1}=a\,c^{-1}(d\,d^{-1})+b\,d^{-1}(c\,c^{-1})=a\,c^{-1}+b\,d^{-1}=\dfrac ac+\dfrac bd\).` }
  ],
  fallen:[
    R`Jeder Umformungsschritt braucht ein Axiom oder eine schon bewiesene Regel — dazuschreiben, welche.`,
    R`\(a\cdot 0=0\) ist kein Axiom, sondern eine Folgerung.`,
    R`Die \(0\) hat kein multiplikatives Inverses (\(0\cdot x=0\neq 1\)) — Teilen durch \(0\) gibt es nicht.`,
    R`Kürzen geht nur mit \(a\neq 0\): Aus \(ab=ac\) folgt \(b=c\) nur dann. Gegenbeispiel: \(0\cdot 1=0\cdot 0\), aber \(1\neq 0\).`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["B2"] = {
  kern:R`In einem geordneten Körper gibt es positive Elemente; daraus entstehen \( < \), \(\le\) und alle Regeln für Ungleichungen. Der Betrag misst Abstände: \(|x-a| < \varepsilon\) heißt, \(x\) liegt näher als \(\varepsilon\) an \(a\). Bernoulli und die Ungleichung zwischen den Mitteln sind die Standard-Abschätzungen, die Ungleichungskette ist die Standard-Technik.`,
  items:[
    { y:"def", n:R`Geordneter Körper`, tk:["ordnung"],
      b:R`Ein Körper \(K\) heißt <b>geordnet</b>, wenn es eine Menge \(K^+\subseteq K\) <i>positiver</i> Elemente gibt mit:<br>(i) Für jedes \(a\in K\) gilt genau eines von \(a\in K^+\), \(a=0\), \(-a\in K^+\).<br>(ii) Aus \(a,b\in K^+\) folgt \(a+b\in K^+\) und \(ab\in K^+\).<br>Man setzt \(a < b:\Leftrightarrow b-a\in K^+\) und \(a\le b:\Leftrightarrow a < b\) oder \(a=b\).`,
      w:R`Kleiner-Sein ist kein neuer Grundbegriff: \(a < b\) heißt nur, dass die Differenz \(b-a\) positiv ist. Alle Regeln für Ungleichungen folgen aus (i) und (ii).`,
      viz:{ t:"strahl", x:[-1,7], ticks:[0,2,5],
            marken:[{ x:2, text:"a = 2", hoch:1 },{ x:5, text:"b = 5", hoch:1 }],
            spannen:[{ a:2, b:5, text:"b − a = 3" }],
            cap:R`\(2 < 5\), weil die Differenz \(5-2=3\) positiv ist: \(b\) liegt um ein positives Stück rechts von \(a\).` },
      ex:R`In \(\mathbb R\) ist \(K^+\) die Menge der positiven Zahlen.<br>\(2 < 5\), denn \(5-2=3\in K^+\).<br>\(-5 < -2\), denn \(-2-(-5)=3\in K^+\).<br>Kein geordneter Körper: \(\mathbb C\). Quadrate \(\ne0\) sind in jedem geordneten Körper positiv; dann müssten \(1=1^2\) und \(-1=i^2\) beide positiv sein — das verbietet (i).` },

    { y:"rechnen", n:R`Rechnen mit Ungleichungen`,
      b:R`In einem geordneten Körper gilt:<br>• Kette: \(a < b,\ b < c\Rightarrow a < c\).<br>• Addieren: \(a < b\Rightarrow a+c < b+c\).<br>• Multiplizieren: \(a < b,\ c>0\Rightarrow ac < bc\); aber \(a < b,\ c < 0\Rightarrow ac>bc\).<br>• Quadrate: \(a^2>0\) für \(a\ne0\), insbesondere \(1>0\).<br>• Vorzeichen: \(ab>0\Leftrightarrow\) \(a\) und \(b\) haben dasselbe Vorzeichen.<br>• Kehrwert: \(0 < a < b\Rightarrow\frac1b < \frac1a\).`,
      w:R`Addieren ändert die Richtung nie. Multiplizieren erhält sie nur bei positivem Faktor — ein negativer Faktor dreht das Zeichen um.`,
      viz:{ t:"strahl", x:[-6,6], ticks:[-5,-2,0,2,5],
            punkte:[{ x:2, text:"a", farbe:1 },{ x:5, text:"b", farbe:1 },{ x:-2, text:"−a", farbe:2 },{ x:-5, text:"−b", farbe:2 }],
            cap:R`Multiplizieren mit \(-1\) spiegelt an der \(0\): aus \(2 < 5\) wird \(-2>-5\) — die Reihenfolge kehrt sich um.` },
      ex:R`Gegeben \(2 < 5\).<br>Plus \(1\): \(3 < 6\).<br>Mal \(3\) (positiv): \(6 < 15\) — Richtung bleibt.<br>Mal \(-1\) (negativ): \(-2>-5\) — Richtung dreht.<br>Kehrwert: \(0 < 2 < 5\Rightarrow\frac15 < \frac12\).` },

    { y:"def", n:R`Betrag`,
      b:R`Für \(x\) in einem geordneten Körper (z. B. \(\mathbb R\)): \[|x|=\begin{cases}x, & \text{falls }x\ge0,\\ -x, & \text{falls }x < 0,\end{cases}\qquad\text{also}\quad|x|=\max\{x,-x\}.\] \(|x-y|\) ist der Abstand von \(x\) und \(y\).`,
      w:R`Der Betrag streicht das Vorzeichen: \(|x|\) ist der Abstand von \(x\) zur \(0\) und nie negativ.`,
      viz:{ t:"strahl", x:[-4,4], ticks:[0],
            punkte:[{ x:-3, text:"−3", pos:"unten" },{ x:3, text:"3", pos:"unten" }],
            spannen:[{ a:-3, b:0, text:"|−3| = 3" },{ a:0, b:3, text:"|3| = 3" }],
            cap:R`\(-3\) und \(3\) haben beide den Abstand \(3\) von der \(0\), also denselben Betrag.` },
      ex:R`\(|3|=3\), \(\ |-3|=-(-3)=3\), \(\ |0|=0\).<br>Als Maximum: \(|-3|=\max\{-3,3\}=3\).<br>Abstand von \(2\) und \(5\): \(|2-5|=|-3|=3\).` },

    { y:"satz", n:R`Betragsregeln und Dreiecksungleichung`, tk:["betrag"],
      b:R`Für alle \(x,y\):<br>• \(|xy|=|x|\,|y|\)<br>• \(|x+y|\le|x|+|y|\) (Dreiecksungleichung)<br>• \(\big||x|-|y|\big|\le|x-y|\) (umgekehrte Dreiecksungleichung)<br>Diese drei Regeln gelten genauso für komplexe Zahlen.<br>Nur für reelle Zahlen: \(|x|\le c\Leftrightarrow-c\le x\le c\).`,
      w:R`Die Dreiecksungleichung schätzt den Betrag einer Summe nach oben ab: höchstens die Summe der Beträge. Die umgekehrte Form sagt: Liegen \(x\) und \(y\) nah beieinander, dann auch ihre Beträge. Die Abstands-Form \(|x-a| < \varepsilon\) steht im nächsten Baustein.`,
      ex:R`\(x=3,\ y=-5\):<br>\(|x+y|=|-2|=2\le8=|3|+|-5|\).<br>\(\big||x|-|y|\big|=|3-5|=2\le8=|3-(-5)|=|x-y|\).<br>\(|xy|=|-15|=15=3\cdot5\).<br>Gleichheit in der Dreiecksungleichung bei gleichem Vorzeichen: \(|3+5|=8=|3|+|5|\).` },

    { y:"rechnen", n:R`Betragsungleichung als Intervall`,
      b:R`Für reelle \(x,a\) und \(\varepsilon>0\): \[|x-a| < \varepsilon\iff-\varepsilon < x-a < \varepsilon\iff a-\varepsilon < x < a+\varepsilon.\] Genauso mit \(\le\) an Stelle von \( < \).`,
      w:R`\(|x-a| < \varepsilon\) heißt: \(x\) liegt im offenen Intervall \((a-\varepsilon,\,a+\varepsilon)\), also näher als \(\varepsilon\) an \(a\). Die rechte Seite gibt es nur in \(\mathbb R\): komplexe Zahlen lassen sich nicht der Größe nach ordnen.`,
      viz:{ t:"strahl", x:[0,6], ticks:[1,3,5],
            intervalle:[{ a:1, b:5, l:"(", r:")" }],
            marken:[{ x:3, text:"a = 3", hoch:1 }],
            spannen:[{ a:1, b:3, text:"ε = 2" },{ a:3, b:5, text:"ε = 2" }],
            cap:R`Alle \(x\) mit \(|x-3| < 2\): das offene Intervall \((1,5)\) — Mitte \(3\), nach beiden Seiten \(2\).` },
      ex:R`\(|x-3| < 2\iff-2 < x-3 < 2\iff1 < x < 5\).<br>Probe \(x=4\): \(|4-3|=1 < 2\) — gehört dazu.<br>Probe \(x=5\): \(|5-3|=2\), nicht kleiner als \(2\) — der Rand gehört nicht dazu.` },

    { y:"satz", n:R`Monotonie der Potenz`, tk:["potmono"],
      b:R`Aus \(0\le a < b\) folgt \(a^k < b^k\) für alle \(k\in\mathbb N^*\).`,
      w:R`Sind beide Seiten einer Ungleichung nichtnegativ, darf man sie mit demselben Exponenten potenzieren (z. B. quadrieren) — die Richtung bleibt.`,
      viz:{ t:"graph", x:[-4,5], y:[-1,11.5],
            kurven:[{ f:"x*x", text:"y = x²", farbe:1, von:-3.3, bis:3.3 }],
            punkte:[{ x:2, y:4, text:"(2, 4)", pos:"rechts" },{ x:3, y:9, text:"(3, 9)", pos:"rechts" },{ x:-3, y:9, text:"(−3, 9)", pos:"rechts" }],
            achsen:["x","y"],
            cap:R`Rechts von \(0\) steigt \(x^2\): aus \(2 < 3\) wird \(4 < 9\). Mit negativen Zahlen nicht: \(-3 < 2\), aber \(9>4\).` },
      ex:R`\(a=2,\ b=3\): aus \(2 < 3\) folgt \(2^2=4 < 9=3^2\) und \(2^3=8 < 27=3^3\).<br>Ohne \(0\le a\) falsch: \(-3 < 2\), aber \((-3)^2=9>4=2^2\).<br>Beweisidee (Induktion nach \(k\)): \(a^{k+1}=a\cdot a^k\le a\cdot b^k < b\cdot b^k=b^{k+1}\).` },

    { y:"satz", n:R`Bernoulli-Ungleichung`, tk:["bernoulli"],
      b:R`Für \(a>-1\) und \(n\in\mathbb N\) gilt \[(1+a)^n\ge1+na.\] (Sie stimmt auch noch für \(a=-1\).)`,
      w:R`Macht aus einer Potenz einen linearen Ausdruck — das Standardwerkzeug, um zu zeigen, dass \(q^n\) beliebig groß (\(q>1\)) oder beliebig klein (\(0 < q < 1\)) wird.`,
      viz:{ t:"folge", n:[0,4], y:[0,17],
            folgen:[{ a:"pow(2,n)", text:"2ⁿ", farbe:1 },{ a:"1+n", text:"1 + n", farbe:2 }],
            achsen:["n","Wert"],
            cap:R`\(2^n=(1+1)^n\) liegt nie unter \(1+n\); bei \(n=0\) und \(n=1\) sind beide gleich, danach läuft die Potenz davon.` },
      ex:R`\(a=1,\ n=3\): \((1+1)^3=8\ge4=1+3\cdot1\).<br>Allgemein: \(2^n=(1+1)^n\ge1+n>n\) — also wächst \(2^n\) über jede Schranke.<br>Kehrwert: \(\big(\tfrac12\big)^n=\dfrac1{2^n}\le\dfrac1{1+n}\) — wird beliebig klein.<br>\(a=-\tfrac12,\ n=2\): \(\big(\tfrac12\big)^2=\tfrac14\ge0=1-2\cdot\tfrac12\).` },

    { y:"satz", n:R`Arithmetisches und geometrisches Mittel`, tk:["amgm"],
      b:R`Für \(n\in\mathbb N^*\) und \(a_1,\dots,a_n\ge0\) gilt \[a_1\cdot a_2\cdots a_n\le\Big(\frac{a_1+\dots+a_n}n\Big)^n.\] Für zwei Zahlen \(u,v\ge0\) heißt das: \(\ \sqrt{uv}\le\dfrac{u+v}2\).`,
      w:R`Das geometrische Mittel ist höchstens so groß wie das arithmetische. Damit schätzt man ein Produkt durch eine Summe ab.`,
      viz:{ t:"strahl", x:[0,10], ticks:[1,3,5,9],
            punkte:[{ x:1, text:"u" },{ x:9, text:"v" }],
            marken:[{ x:3, text:"√(uv) = 3", farbe:2 },{ x:5, text:"(u+v)/2 = 5", farbe:3, hoch:1 }],
            cap:R`Für \(u=1\), \(v=9\) liegt das geometrische Mittel \(3\) links vom arithmetischen Mittel \(5\).` },
      ex:R`\(u=1,\ v=9\): \(\sqrt{1\cdot9}=3\le5=\dfrac{1+9}2\).<br>Drei Zahlen \(1,2,3\): \(1\cdot2\cdot3=6\le8=\Big(\dfrac{1+2+3}3\Big)^3\).<br>Gleichheit bei gleichen Zahlen: \(u=v=4\): \(\sqrt{16}=4=\dfrac{4+4}2\).<br>Warum (zwei Zahlen)? \(0\le(\sqrt u-\sqrt v)^2=u+v-2\sqrt{uv}\).` },

    { y:"rechnen", n:R`Mit Nennern multiplizieren`, tk:["umformen"],
      b:R`• Gleichung: Für \(c\ne0\) gilt \(x=y\iff cx=cy\).<br>• Ungleichung: Für \(c>0\) gilt \(x < y\iff cx < cy\) (ebenso mit \(\le\)). Für \(c < 0\) dreht sich das Zeichen: \(x < y\iff cx>cy\).<br>Für Brüche mit <b>positiven</b> Nennern \(s,t>0\) also: \(\ \dfrac ps\le\dfrac qt\iff pt\le qs\).`,
      w:R`Brüche wird man los, indem man mit dem Nenner multipliziert. Vorher prüfen: Ist der Nenner \(\ne0\) (Gleichung) bzw. positiv (Ungleichung)? Dann ist der Schritt umkehrbar und man darf \(\iff\) schreiben.`,
      ex:R`Gilt \(\frac23 < \frac34\)? Mit \(3\cdot4=12>0\) multiplizieren: \(\frac23 < \frac34\iff8 < 9\). Das stimmt, also auch \(\frac23 < \frac34\).<br>Mit Variable, \(x>0\): \(\dfrac1x < 2\iff1 < 2x\iff x>\dfrac12\).<br>Kein gültiger Schritt bei negativem Nenner: Für \(x=-1\) ist \(\frac1x=-1 < 2\) wahr, aber \(1 < 2x=-2\) falsch.` },

    { y:"rechnen", n:R`Ungleichungsketten`, tk:["ukette"],
      b:R`Um \(A\le B\) zu zeigen, formt man <b>eine</b> Seite schrittweise um, bis die andere dasteht: \[A=\dots\le\dots\le\dots=B.\] Jeder Schritt ist \(=\) oder \(\le\) (alle in dieselbe Richtung) und wird einzeln begründet. Erlaubte Vergrößerungen:<br>• einen Summanden vergrößern;<br>• einen Faktor vergrößern, wenn der andere Faktor \(\ge0\) ist (Multiplizieren mit \(c\ge0\) erhält \(\le\));<br>• einen positiven Nenner durch einen kleineren positiven ersetzen, wenn der Zähler \(\ge0\) ist.`,
      w:R`Man startet bei einer Seite und macht sie Schritt für Schritt größer, bis das Ziel dasteht. Nie die Richtung wechseln: ein einziges \(\ge\) mitten in einer \(\le\)-Kette macht sie wertlos.`,
      viz:{ t:"kette", glieder:["(n+1)/(n²+3)","(n+1)/n²","2n/n² = 2/n"], pfeil:"≤", oben:["Nenner kleiner","Zähler größer"],
            cap:R`Zwei Vergrößerungen hintereinander führen von der linken Seite zum Ziel \(\frac2n\) (für \(n\ge1\)).` },
      ex:R`Zeige für \(n\ge1\): \(\ \dfrac{n+1}{n^2+3}\le\dfrac2n\). \[\frac{n+1}{n^2+3}\le\frac{n+1}{n^2}\le\frac{n+n}{n^2}=\frac2n.\] 1. Schritt: Nenner verkleinert (\(n^2+3\ge n^2>0\)). 2. Schritt: Zähler vergrößert (\(1\le n\)).<br>Probe \(n=2\): \(\frac37\le\frac34\le\frac44=1=\frac22\).` },

    { y:"rechnen", n:R`Quadratische Ergänzung`, tk:["quaderg"],
      b:R`Für reelle \(p,q\) und alle \(x\): \[x^2+px+q=\Big(x+\frac p2\Big)^2+q-\frac{p^2}4.\] Ist der Rest \(q-\frac{p^2}4>0\), so ist \(x^2+px+q>0\) für alle reellen \(x\): Die Gleichung \(x^2+px+q=0\) hat dann keine reelle Lösung.`,
      w:R`Man schreibt den Ausdruck als Quadrat plus Rest. Ein Quadrat ist nie negativ — also liest man den kleinsten Wert (der Rest, angenommen bei \(x=-\frac p2\)) und die Lösbarkeit direkt ab.`,
      viz:{ t:"graph", x:[-4,2.6], y:[-1,7.5],
            kurven:[{ f:"x*x+2*x+3", text:"x² + 2x + 3", farbe:1, von:-3.1, bis:1.1 }],
            punkte:[{ x:-1, y:2, text:"(−1, 2)", pos:"unten" }],
            linien:[{ y:2, text:"Rest 2", farbe:4, strich:true }],
            achsen:["x","y"],
            cap:R`\(x^2+2x+3=(x+1)^2+2\): Der tiefste Punkt liegt bei \((-1,2)\), die Kurve bleibt über der \(x\)-Achse — keine reelle Nullstelle.` },
      ex:R`\(x^2+2x+3\): hier \(p=2,\ q=3\), also \(\frac p2=1\) und Rest \(3-\frac44=2\).<br>\(x^2+2x+3=(x+1)^2+2\ge2>0\) — keine reelle Nullstelle.<br>Mit negativem Rest: \(x^2-4x+3=(x-2)^2-1=0\iff(x-2)^2=1\iff x=1\) oder \(x=3\).` },

    { y:"rechnen", n:R`Neues Mittel aus altem`, tk:["mittel"],
      b:R`Sei \(b_n=\dfrac{a_1+\dots+a_n}n\) das arithmetische Mittel der ersten \(n\) Zahlen (\(n\in\mathbb N^*\)). Dann gilt \[b_{n+1}=\frac{n\,b_n+a_{n+1}}{n+1}=b_n+\frac{a_{n+1}-b_n}{n+1}.\]`,
      w:R`Die Summe der ersten \(n\) Zahlen ist \(n\,b_n\) — mehr braucht man von ihnen nicht. Das neue Mittel rückt vom alten um den \((n+1)\)-ten Teil des Abstands zur neuen Zahl. So kommt im Induktionsschritt die Voraussetzung über \(b_n\) ins Spiel.`,
      viz:{ t:"strahl", x:[1,10], ticks:[2,3,4,5,9],
            punkte:[{ x:2, text:"a₁" },{ x:4, text:"a₂" },{ x:9, text:"a₃" }],
            marken:[{ x:3, text:"b₂ = 3", farbe:2, hoch:1 },{ x:5, text:"b₃ = 5", farbe:3, hoch:1 }],
            cap:R`Kommt \(a_3=9\) dazu, rückt das Mittel von \(b_2=3\) um ein Drittel des Abstands \(9-3=6\) weiter: \(b_3=5\).` },
      ex:R`\(a_1=2,\ a_2=4,\ a_3=9\): \(b_2=\dfrac{2+4}2=3\).<br>\(b_3=\dfrac{2\cdot b_2+a_3}3=\dfrac{2\cdot3+9}3=5\). Probe: \(\dfrac{2+4+9}3=\dfrac{15}3=5\).<br>Zweite Form: \(b_3=b_2+\dfrac{a_3-b_2}3=3+\dfrac{9-3}3=3+2=5\).` }
  ],
  fallen:[
    R`Multiplizieren mit einer negativen Zahl dreht das Ungleichungszeichen um.`,
    R`Quadrieren erhält eine Ungleichung nur, wenn beide Seiten \(\ge0\) sind: \(-3 < 2\), aber \(9>4\).`,
    R`\(\mathbb C\) ist nicht angeordnet: Ungleichungen gibt es dort nur zwischen Beträgen.`,
    R`Gleichgerichtete Ungleichungen darf man addieren, aber nicht voneinander abziehen: aus \(1 < 2\) und \(0 < 5\) folgt nicht \(1-0 < 2-5\).`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["B3"] = {
  kern:R`\(\mathbb N\), \(\mathbb Z\) und \(\mathbb Q\) werden als Teilmengen von \(\mathbb R\) erklärt; es gilt \(\mathbb N\subseteq\mathbb Z\subseteq\mathbb Q\subseteq\mathbb R\). \(\mathbb N\) ist die kleinste Menge, die \(0\) enthält und mit \(n\) auch \(n+1\) — genau deshalb funktioniert Induktion.`,
  items:[
    { y:"def", n:R`Induktive Menge`,
      b:R`Eine Menge \(M\subseteq\mathbb R\) heißt <b>induktiv</b>, wenn \(0\in M\) gilt und aus \(x\in M\) stets \(x+1\in M\) folgt.`,
      w:R`Eine induktive Menge enthält die \(0\) und mit jeder ihrer Zahlen auch die um \(1\) größere — also mindestens \(0,1,2,3,\dots\). Sie darf aber noch viel mehr enthalten.`,
      viz:{ t:"strahl", x:[-1,5], ticks:[0,1,2,3,4], beschr:{"0.5":"½","1.5":"3/2"},
            intervalle:[{ a:0, b:"inf", l:"[", r:")", text:"M", farbe:1 }],
            spannen:[{ a:0.5, b:1.5, text:"+1" }],
            cap:R`\(M=[0,\infty)\) ist induktiv: \(0\) gehört dazu, und von jedem \(x\in M\) führt der Schritt \(+1\) wieder nach \(M\) — hier von \(x=\tfrac12\) zu \(x+1=\tfrac32\).` },
      ex:R`<b>Induktiv:</b> \(M=[0,\infty)\). Prüfung: \(0\in M\); ist \(x\ge 0\), dann ist auch \(x+1\ge 0\), also \(x+1\in M\). Auch \(\mathbb R\) selbst ist induktiv.<br><b>Nicht induktiv:</b> \(\{0,1,2\}\) — die \(2\) ist enthalten, aber \(2+1=3\) nicht. Auch \((0,\infty)\) ist nicht induktiv, denn die \(0\) fehlt.` },

    { y:"def", n:R`Natürliche Zahlen ℕ`,
      b:R`\(\mathbb N\) ist der Schnitt aller induktiven Teilmengen von \(\mathbb R\): Eine reelle Zahl ist genau dann natürlich, wenn sie in <i>jeder</i> induktiven Menge liegt. Ohne die Null: \(\mathbb N^*=\mathbb N\setminus\{0\}\).`,
      w:R`\(\mathbb N=\{0,1,2,\dots\}\) enthält nur die Zahlen, die in einer induktiven Menge unvermeidbar sind — nichts Zusätzliches wie \(\tfrac12\) oder \(-1\).`,
      viz:{ t:"strahl", x:[-1,4.5], ticks:[0,1,2,3,4],
            punkte:[{ x:0, text:"0 ∈ M" }, { x:0.5, text:"½ ∉ M", hohl:true, farbe:4, hoch:1 }],
            intervalle:[{ a:1, b:"inf", l:"[", r:")", text:"M", farbe:1 }],
            cap:R`Die Menge \(M=\{0\}\cup[1,\infty)\) ist induktiv, enthält aber \(\tfrac12\) nicht — deshalb ist \(\tfrac12\) keine natürliche Zahl.` },
      ex:R`<b>Natürlich:</b> \(3\in\mathbb N\). Denn jede induktive Menge enthält \(0\), also \(0+1=1\), also \(1+1=2\), also \(2+1=3\).<br><b>Nicht natürlich:</b> \(\tfrac12\notin\mathbb N\). Denn \(M=\{0\}\cup[1,\infty)\) ist induktiv (\(0\in M\); aus \(x\in M\) folgt \(x+1\ge 1\), also \(x+1\in M\)), aber \(\tfrac12\notin M\). Also liegt \(\tfrac12\) nicht in jeder induktiven Menge.` },

    { y:"satz", n:R`ℕ ist induktiv — die kleinste induktive Menge`, tk:["ninduktiv"],
      b:R`\(\mathbb N\) ist selbst induktiv: \(0\in\mathbb N\), und aus \(n\in\mathbb N\) folgt \(n+1\in\mathbb N\). Außerdem ist \(\mathbb N\) die kleinste induktive Menge: \(\mathbb N\subseteq M\) für jede induktive Menge \(M\subseteq\mathbb R\). Insbesondere: Ist \(M\subseteq\mathbb N\) induktiv, dann ist schon \(M=\mathbb N\).`,
      w:R`Von \(0\) aus erreicht man mit Schritten \(+1\) jede natürliche Zahl und verlässt \(\mathbb N\) dabei nie. Der letzte Satz ist der Grund, warum vollständige Induktion funktioniert; daraus folgt zum Beispiel, dass alle \(n\in\mathbb N\) \(\ge 0\) sind und dass Summen natürlicher Zahlen natürlich sind.`,
      viz:{ t:"kette", glieder:["0","1","2","3","…"], pfeil:"→", oben:["+1","+1","+1","+1"], unten:["Start","","","",""], farbe:1,
            cap:R`Start bei \(0\in\mathbb N\); jeder Schritt \(+1\) bleibt in \(\mathbb N\). So entstehen \(1,2,3,\dots\)` },
      ex:R`<b>Schritt:</b> \(4\in\mathbb N\), also auch \(4+1=5\in\mathbb N\).<br><b>Kleinste induktive Menge nutzen:</b> Sei \(M=\{n\in\mathbb N:\ n\ge 0\}\). Prüfung: \(0\in M\), denn \(0\ge 0\). Ist \(n\in M\), also \(n\ge 0\), dann ist \(n+1\ge 1\ge 0\), also \(n+1\in M\). Ergebnis: \(M\subseteq\mathbb N\) ist induktiv, also \(M=\mathbb N\) — jede natürliche Zahl ist \(\ge 0\).` },

    { y:"satz", n:R`Summe und Produkt bleiben in ℕ`,
      b:R`Für alle \(n,m\in\mathbb N\) gilt: \(n\ge 0\), \(\ n+m\in\mathbb N\) und \(n\cdot m\in\mathbb N\).`,
      w:R`Addieren und Multiplizieren führt nie aus \(\mathbb N\) heraus, und negative natürliche Zahlen gibt es nicht. Bewiesen wird das per Induktion.`,
      ex:R`<b>Zahlen:</b> \(2,3\in\mathbb N\), also \(2+3=5\in\mathbb N\) und \(2\cdot 3=6\in\mathbb N\).<br><b>Beweis für die Summe:</b> \(m\) festhalten, Induktion über \(n\). Anfang: \(m+0=m\in\mathbb N\). Schritt: Ist \(m+n\in\mathbb N\), dann auch \(m+(n+1)=(m+n)+1\in\mathbb N\), weil \(\mathbb N\) induktiv ist.<br><b>Kein</b> solcher Satz für die Differenz: \(2-3=-1\notin\mathbb N\).` },

    { y:"satz", n:R`Vorgänger: n ≠ 0 ⇒ n − 1 ∈ ℕ`, tk:["nminus1"],
      b:R`Ist \(n\in\mathbb N\) und \(n\ne 0\), dann ist \(n-1\in\mathbb N\). Allgemeiner: Für \(n,m\in\mathbb N\) mit \(n\ge m\) ist \(n-m\in\mathbb N\).<br><b>Folgerung:</b> Zwischen \(0\) und \(1\) liegt keine natürliche Zahl, d. h. es gibt kein \(n\in\mathbb N\) mit \(0 < n < 1\).`,
      w:R`Jede natürliche Zahl außer der \(0\) hat einen Vorgänger in \(\mathbb N\). Deshalb gilt für jedes \(n\in\mathbb N\): entweder \(n=0\) oder \(n\ge 1\).`,
      viz:{ t:"strahl", x:[-1.5,4.5], ticks:[-1,0,1,2,3,4],
            punkte:[{ x:2, text:"n − 1 = 2", farbe:2 }, { x:3, text:"n = 3" }],
            intervalle:[{ a:0, b:1, l:"(", r:")", text:"kein n ∈ ℕ", farbe:4 }],
            cap:R`Zu \(n=3\) liegt der Vorgänger \(n-1=2\) wieder in \(\mathbb N\). Im offenen Intervall \((0,1)\) liegt keine natürliche Zahl.` },
      ex:R`<b>Gegeben:</b> \(n=3\). Wegen \(3\ne 0\) ist \(3-1=2\in\mathbb N\). Ebenso \(5-2=3\in\mathbb N\), weil \(5\ge 2\).<br><b>Kein</b> Vorgänger für \(n=0\): \(0-1=-1\notin\mathbb N\), denn natürliche Zahlen sind \(\ge 0\).<br><b>Folgerung begründet:</b> Gäbe es \(n\in\mathbb N\) mit \(0 < n < 1\), dann wäre \(n\ne 0\), also \(n-1\in\mathbb N\) — aber \(n-1 < 0\). Widerspruch.` },

    { y:"satz", n:R`Gerade oder ungerade`,
      b:R`Jedes \(n\in\mathbb N\) ist entweder gerade (\(n=2k\) mit einem \(k\in\mathbb N\)) oder ungerade (\(n=2k+1\) mit einem \(k\in\mathbb N\)) — nie beides zugleich.`,
      w:R`Bei einer Fallunterscheidung über \(n\) genügen deshalb genau zwei Fälle: \(n=2k\) und \(n=2k+1\).`,
      viz:{ t:"tabelle", kopf:[R`\(n\)`, R`\(k\)`, "Darstellung", "Art"],
            zeilen:[ ["0","0",R`\(2\cdot 0\)`,"gerade"], ["1","0",R`\(2\cdot 0+1\)`,"ungerade"], ["2","1",R`\(2\cdot 1\)`,"gerade"],
                     ["3","1",R`\(2\cdot 1+1\)`,"ungerade"], ["4","2",R`\(2\cdot 2\)`,"gerade"], ["5","2",R`\(2\cdot 2+1\)`,"ungerade"] ],
            hervor:[2],
            cap:R`Gerade und ungerade Zahlen wechseln sich ab; jede Zahl hat genau eine der beiden Darstellungen \(2k\) oder \(2k+1\).` },
      ex:R`\(6=2\cdot 3\) ist gerade (\(k=3\)). \(7=2\cdot 3+1\) ist ungerade (\(k=3\)). \(0=2\cdot 0\) ist gerade.<br><b>Anwendung:</b> Das Quadrat einer ungeraden Zahl ist ungerade: \((2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1\). Für \(k=1\): \(3^2=9=2\cdot 4+1\).` },

    { y:"satz", n:R`Kleinstes Element in ℕ`, tk:["wohlordnung"],
      b:R`Jede nichtleere Teilmenge \(A\subseteq\mathbb N\) besitzt ein Minimum: Es gibt ein \(m\in A\) mit \(m\le a\) für alle \(a\in A\).`,
      w:R`In jeder nichtleeren Menge natürlicher Zahlen gibt es eine kleinste. Typische Anwendung: Man nimmt an, es gäbe Gegenbeispiele, wählt das kleinste und führt es zum Widerspruch.`,
      viz:{ t:"strahl", x:[-0.5,8.5], ticks:[0,1,2,3],
            punkte:[{ x:4, text:"min A = 4", farbe:2 }, { x:5, text:"5" }, { x:6, text:"6" }, { x:7, text:"7" }, { x:8, text:"8" }],
            cap:R`\(A=\{n\in\mathbb N:\ n^2 > 10\}=\{4,5,6,\dots\}\): Die Punkte sind Elemente von \(A\), die Zahlen \(0\) bis \(3\) gehören nicht dazu. Das kleinste Element ist \(4\).` },
      ex:R`<b>Gegeben:</b> \(A=\{n\in\mathbb N:\ n^2 > 10\}\). <b>Prüfung:</b> \(3^2=9\le 10\), also \(3\notin A\) (ebenso \(0,1,2\)); \(4^2=16 > 10\), also \(4\in A\). <b>Ergebnis:</b> \(\min A=4\).<br><b>Gilt nur für natürliche Zahlen:</b> Die Menge \((0,1]\subseteq\mathbb R\) hat kein Minimum — zu jedem \(x\) darin ist \(\tfrac x2\) noch kleiner und liegt auch darin. Auch \(\mathbb Z\) hat kein kleinstes Element.` },

    { y:"def", n:R`Ganze Zahlen ℤ`,
      b:R`\(\mathbb Z=\mathbb N\cup\{x\in\mathbb R:\ -x\in\mathbb N\}\). Summe, Differenz und Produkt ganzer Zahlen sind wieder ganz.`,
      w:R`\(\mathbb Z=\{\dots,-2,-1,0,1,2,\dots\}\): die natürlichen Zahlen und ihre Negativen. Anders als in \(\mathbb N\) darf man in \(\mathbb Z\) uneingeschränkt subtrahieren.`,
      viz:{ t:"strahl", x:[-3.6,3.6], ticks:[-3,-2,-1,0,1,2,3],
            punkte:[{ x:-3, farbe:2 }, { x:-2, farbe:2 }, { x:-1, farbe:2 },
                    { x:0 }, { x:1 }, { x:2 }, { x:3 }],
            cap:R`Die ganzen Zahlen von \(-3\) bis \(3\): ab der \(0\) nach rechts die natürlichen Zahlen, links davon ihre Negativen (dort ist \(-x\in\mathbb N\)).` },
      ex:R`\(-3\in\mathbb Z\), denn \(-(-3)=3\in\mathbb N\). \(\ 2\in\mathbb Z\), denn \(2\in\mathbb N\).<br>Rechnen bleibt in \(\mathbb Z\): \(2-5=-3\), \(\ (-2)+(-1)=-3\), \(\ (-2)\cdot 3=-6\).<br><b>Keine</b> ganze Zahl: \(\tfrac12\) — weder \(\tfrac12\) noch \(-\tfrac12\) liegt in \(\mathbb N\). Dividieren kann also aus \(\mathbb Z\) herausführen: \(1:2=\tfrac12\).` },

    { y:"satz", n:R`Zwischen a und a + 1 liegt keine ganze Zahl`,
      b:R`Für \(a\in\mathbb Z\) gibt es keine ganze Zahl \(m\) mit \(a < m < a+1\).`,
      w:R`Verschiedene ganze Zahlen haben mindestens den Abstand \(1\). Praktisch: Für ganze Zahlen folgt aus \(m > a\) schon \(m\ge a+1\).`,
      viz:{ t:"strahl", x:[0.4,4.6], ticks:[1,4],
            punkte:[{ x:2, text:"a = 2", pos:"unten" }, { x:3, text:"a + 1 = 3", pos:"unten" }],
            intervalle:[{ a:2, b:3, l:"(", r:")", text:"kein m ∈ ℤ", farbe:4 }],
            cap:R`Zwischen \(a=2\) und \(a+1=3\) liegt keine ganze Zahl; die nächste ganze Zahl nach \(2\) ist \(3\).` },
      ex:R`<b>Gegeben:</b> \(a=2\). Es gibt keine ganze Zahl \(m\) mit \(2 < m < 3\).<br><b>Anwendung:</b> Ist \(m\in\mathbb Z\) und \(m > 2\), dann ist \(m\ge 3\). Ebenso mit negativen Zahlen: Aus \(m > -2\) folgt \(m\ge -1\).<br><b>Nur für ganze Zahlen:</b> \(m=\tfrac52\) erfüllt \(2 < m < 3\), ist aber nicht ganz.` },

    { y:"def", n:R`Rationale Zahlen ℚ`,
      b:R`\(\mathbb Q=\left\{\tfrac pq:\ p\in\mathbb Z,\ q\in\mathbb N^*\right\}\) ist ein geordneter Körper.`,
      w:R`Rationale Zahlen sind die Brüche aus ganzen Zahlen. In \(\mathbb Q\) darf man addieren, subtrahieren, multiplizieren und durch alles außer \(0\) dividieren, ohne \(\mathbb Q\) zu verlassen.`,
      viz:{ t:"strahl", x:[-1.4,2.4], ticks:[-1,0,1,2],
            punkte:[{ x:-0.5, text:"−1/2" }, { x:0.75, text:"3/4" }, { x:1.5, text:"3/2" }],
            cap:R`Rationale Zahlen liegen auch zwischen den ganzen Zahlen, zum Beispiel \(-\tfrac12\), \(\tfrac34\) und \(\tfrac32\).` },
      ex:R`\(\tfrac34\in\mathbb Q\) (\(p=3\), \(q=4\)); \(\ \tfrac32\in\mathbb Q\) (\(p=3\), \(q=2\)); \(\ -\tfrac12=\tfrac{-1}{2}\in\mathbb Q\) (\(p=-1\), \(q=2\)). Jede ganze Zahl ist rational: \(-2=\tfrac{-2}{1}\).<br>Rechnen bleibt in \(\mathbb Q\): \(\tfrac12+\tfrac13=\tfrac56\), \(\ \tfrac12:\tfrac34=\tfrac12\cdot\tfrac43=\tfrac23\).<br>Die Darstellung ist nicht eindeutig: \(\tfrac12=\tfrac24\).` },

    { y:"satz", n:R`ℚ hat Lücken: √2 ist nicht rational`,
      b:R`Es gibt keine rationale Zahl \(x\) mit \(x^2=2\).`,
      w:R`\(\mathbb Q\) hat Lücken: An der Stelle, an der \(\sqrt2\) liegt, ist in \(\mathbb Q\) nichts. Erst die Vollständigkeit von \(\mathbb R\) schließt solche Lücken.`,
      viz:{ t:"strahl", x:[0.8,2.2], ticks:[1,2],
            punkte:[{ x:1.3333, text:"4/3" }, { x:1.4142, text:"√2", hohl:true, farbe:4, hoch:1 }, { x:1.5, text:"3/2" }],
            cap:R`\(\tfrac43\) und \(\tfrac32\) sind rational; die Stelle \(\sqrt2\) dazwischen (hohler Punkt) gehört nicht zu \(\mathbb Q\).` },
      ex:R`<b>Knapp daneben:</b> \(\left(\tfrac43\right)^2=\tfrac{16}{9} < 2 < \tfrac94=\left(\tfrac32\right)^2\). Noch näher: \(\left(\tfrac75\right)^2=\tfrac{49}{25}\) statt \(\tfrac{50}{25}=2\).<br><b>Warum nie genau 2?</b> Angenommen \(\left(\tfrac pq\right)^2=2\) mit \(p,q\in\mathbb N^*\) (das Vorzeichen von \(p\) spielt beim Quadrieren keine Rolle), und \(q\) sei dabei so klein wie möglich gewählt (kleinstes Element). Aus \(p^2=2q^2\) folgt: \(p\) ist gerade, \(p=2k\). Dann ist \(q^2=2k^2\), also ist auch \(q\) gerade, \(q=2l\). Damit wäre \(\tfrac pq=\tfrac kl\) mit kleinerem Nenner \(l < q\) — Widerspruch.` }
  ],
  fallen:[
    R`In diesem Modul gehört die \(0\) zu \(\mathbb N\); ohne Null schreibt man \(\mathbb N^*\).`,
    R`Auch „offensichtliche“ Eigenschaften von \(\mathbb N\) (z. B. \(n+m\in\mathbb N\)) werden per Induktion bewiesen.`,
    R`Induktiv bedeutet nicht, dass die Menge gleich \(\mathbb N\) ist: Auch \([0,\infty)\) und \(\mathbb R\) sind induktiv — \(\mathbb N\) ist nur die kleinste induktive Menge.`,
    R`\(n-1\in\mathbb N\) gilt nur für \(n\ne 0\) und \(n-m\in\mathbb N\) nur für \(n\ge m\); erst in \(\mathbb Z\) fällt diese Einschränkung weg.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["B4"] = {
  kern:R`\(\mathbb R\) hat keine Lücken: Jede nichtleere, nach oben beschränkte Menge hat eine <b>kleinste</b> obere Schranke, das Supremum. Es ist die bestmögliche obere Schranke — und muss nicht selbst zur Menge gehören.`,
  items:[
    { y:"def", n:R`Vollständigkeit`,
      b:R`Sind \(A,B\subseteq\mathbb R\) nichtleer mit \(a\le b\) für alle \(a\in A\), \(b\in B\), dann gibt es ein \(x\in\mathbb R\) mit \(a\le x\le b\) für alle \(a\in A\), \(b\in B\).`,
      w:R`Liegt \(A\) links von \(B\) (kein \(a\) ist größer als ein \(b\)), dann gibt es immer eine reelle Zahl \(x\) dazwischen. \(\mathbb R\) hat also keine Lücken — deshalb existieren Suprema.`,
      viz:{ t:"strahl", x:[-0.5,4.5], ticks:[0,1,2,3,4],
        intervalle:[{ a:0, b:1, l:"[", r:"]", text:"A", farbe:1 }, { a:3, b:4, l:"[", r:"]", text:"B", farbe:2 }],
        marken:[{ x:2, text:"x = 2", farbe:4 }],
        cap:R`\(A=[0,1]\) liegt links von \(B=[3,4]\); die Zahl \(x=2\) liegt dazwischen.` },
      ex:R`Gegeben: \(A=[0,1]\), \(B=[3,4]\). Jedes \(a\in A\) ist \(\le\) jedem \(b\in B\).<br>Trennende Zahlen: jedes \(x\) mit \(1\le x\le 3\), zum Beispiel \(x=2\).<br>Rücken die Mengen zusammen — \(A=[0,1)\), \(B=(1,2]\) — bleibt nur \(x=1\) übrig; dieses \(x\) liegt weder in \(A\) noch in \(B\).<br>Kein solches \(x\) gibt es in \(\mathbb Q\): Für \(A=\{q\in\mathbb Q : q>0,\ q^2 < 2\}\) und \(B=\{q\in\mathbb Q : q>0,\ q^2>2\}\) müsste \(x=\sqrt2\) sein, und \(\sqrt2\) ist nicht rational.` },

    { y:"def", n:R`Schranken, Maximum, Minimum`,
      b:R`Sei \(X\subseteq\mathbb R\). Eine Zahl \(p\in\mathbb R\) heißt <b>obere Schranke</b> von \(X\), wenn \(x\le p\) für alle \(x\in X\), und <b>untere Schranke</b>, wenn \(p\le x\) für alle \(x\in X\).<br>\(\max X\) ist eine obere Schranke, die in \(X\) liegt; \(\min X\) ist eine untere Schranke, die in \(X\) liegt.<br>\(X\) heißt nach oben (unten) beschränkt, wenn es eine obere (untere) Schranke gibt. Beschränkt = nach oben <i>und</i> unten beschränkt.`,
      w:R`Eine obere Schranke ist eine Zahl, über die kein Element von \(X\) hinauskommt. Sie darf viel zu groß sein und muss nicht zu \(X\) gehören — das Maximum dagegen gehört immer zu \(X\).`,
      viz:{ t:"strahl", x:[-2,3], ticks:[-1,0,1,2],
        intervalle:[{ a:0, b:1, l:"[", r:")", text:"X", farbe:1, zeile:0 },
          { a:1, b:"inf", l:"[", r:")", text:"obere Schranken", farbe:2, zeile:1 },
          { a:"-inf", b:0, l:"(", r:"]", text:"untere Schranken", farbe:3, zeile:1 }],
        cap:R`\(X=[0,1)\): Obere Schranken sind alle \(p\ge 1\), untere Schranken alle \(p\le 0\).` },
      ex:R`Gegeben: \(X=[0,1)\).<br>Obere Schranken: genau die Zahlen \(p\ge 1\), zum Beispiel \(1\), \(2\), \(5\).<br>Untere Schranken: genau die Zahlen \(p\le 0\), zum Beispiel \(0\), \(-3\).<br>\(\min X=0\), denn \(0\) ist untere Schranke und liegt in \(X\).<br>Kein Maximum: Alle oberen Schranken sind \(\ge 1\), und keine davon liegt in \(X\).` },

    { y:"def", n:R`Supremum und Infimum`, tk:["supinf"],
      b:R`Sei \(X\subseteq\mathbb R\) nichtleer. \(\sup X\) ist die <b>kleinste obere Schranke</b> von \(X\), \(\inf X\) die <b>größte untere Schranke</b>.<br>Ist \(X\) nach oben beschränkt, existiert \(\sup X\in\mathbb R\) immer; ist \(X\) nach unten beschränkt, existiert \(\inf X\in\mathbb R\) immer.<br>Ist \(X\) nicht nach oben beschränkt, setzt man \(\sup X=\infty\); nicht nach unten beschränkt: \(\inf X=-\infty\).`,
      w:R`\(\sup X\) ist die beste obere Schranke: Es ist selbst obere Schranke, und jede kleinere Zahl ist keine mehr. Es muss nicht in \(X\) liegen.`,
      viz:{ t:"strahl", x:[-0.5,1.5], ticks:[0,1],
        intervalle:[{ a:0, b:1, l:"[", r:")", text:"X", farbe:1 }],
        marken:[{ x:0, text:"inf X = 0", farbe:3 }, { x:1, text:"sup X = 1", farbe:2 }],
        cap:R`\(X=[0,1)\): \(\inf X=0\) gehört zu \(X\), \(\sup X=1\) gehört nicht dazu.` },
      ex:R`Gegeben: \(X=[0,1)\).<br>Obere Schranken sind genau die \(p\ge 1\). Die kleinste davon ist \(1\), also \(\sup X=1\) (liegt nicht in \(X\)).<br>Untere Schranken sind genau die \(p\le 0\). Die größte davon ist \(0\), also \(\inf X=0\) (liegt in \(X\)).<br>Unbeschränkt: \(X=[0,\infty)\) hat keine obere Schranke, also \(\sup X=\infty\).` },

    { y:"satz", n:R`Supremum erkennen`, tk:["supchar"],
      b:R`Sei \(X\subseteq\mathbb R\) nichtleer und \(s\in\mathbb R\). Dann ist \(s=\sup X\) genau dann, wenn<br>(i) \(x\le s\) für alle \(x\in X\) und<br>(ii) es zu jedem \(y < s\) ein \(x\in X\) mit \(y < x\) gibt.`,
      w:R`(i): \(s\) ist obere Schranke. (ii): Keine kleinere Zahl \(y\) ist obere Schranke. Gleichwertig zu (ii): Zu jedem \(\varepsilon>0\) gibt es \(x\in X\) mit \(x>s-\varepsilon\). Für das Infimum alles spiegeln (Baustein „Infimum erkennen“).`,
      viz:{ t:"strahl", x:[-0.25,1.25], ticks:[0,1],
        intervalle:[{ a:0, b:1, l:"[", r:")", text:"X", farbe:1 }],
        punkte:[{ x:0.5, text:"y = ½", farbe:3, pos:"unten" }, { x:0.75, text:"x = ¾", farbe:2, pos:"unten" }],
        marken:[{ x:1, text:"s = 1", farbe:4 }],
        cap:R`Zu \(y=\tfrac12\) links von \(s=1\) gibt es \(x=\tfrac34\) in \(X\) mit \(y < x\): \(y\) ist keine obere Schranke.` },
      ex:R`Gegeben: \(X=[0,1)\), Kandidat \(s=1\).<br>(i) Jedes \(x\in X\) erfüllt \(x < 1\), also \(x\le 1\). ✓<br>(ii) Sei \(y < 1\), zum Beispiel \(y=\tfrac12\): Dann liegt \(x=\tfrac34\) in \(X\) und \(y < x\). Allgemein passt \(x=\tfrac{y+1}{2}\) für \(0\le y < 1\) und \(x=0\) für \(y < 0\). ✓<br>Ergebnis: \(\sup X=1\).<br>Kein Supremum ist \(s=2\): (i) gilt, aber zu \(y=\tfrac32\) gibt es kein \(x\in X\) mit \(x>\tfrac32\).` },

    { y:"satz", n:R`Maximum und Supremum`, tk:["maxsup"],
      b:R`Eine nichtleere Menge \(X\subseteq\mathbb R\) hat genau dann ein Maximum, wenn \(\sup X\in X\); dann ist \(\max X=\sup X\).<br>Ebenso: \(\min X\) existiert genau dann, wenn \(\inf X\in X\); dann ist \(\min X=\inf X\).`,
      w:R`Erst das Supremum bestimmen, dann nachsehen, ob es in der Menge liegt. Wenn ja, ist es das Maximum — wenn nein, gibt es kein Maximum.`,
      viz:{ t:"tabelle",
        kopf:[R`Menge \(X\)`, R`\(\sup X\)`, R`\(\sup X\in X\)?`, R`\(\max X\)`],
        zeilen:[[R`\([0,1]\)`, R`\(1\)`, "ja", R`\(1\)`],
          [R`\([0,1)\)`, R`\(1\)`, "nein", "existiert nicht"],
          [R`\(\{1,2,3\}\)`, R`\(3\)`, "ja", R`\(3\)`]],
        hervor:[3],
        cap:R`Das Supremum ist jedes Mal vorhanden; ein Maximum gibt es nur, wenn das Supremum in \(X\) liegt.` },
      ex:R`\(X=[0,1)\): \(\sup X=1\), aber \(1\notin X\). Also hat \(X\) kein Maximum.<br>\(X=[0,1]\): \(\sup X=1\in X\). Also \(\max X=1\).<br>Unten genauso: \(X=(0,1]\) hat \(\inf X=0\notin X\), also kein Minimum.` },

    { y:"satz", n:R`Satz von Archimedes`, tk:["archimedes"],
      b:R`Zu jedem \(x\in\mathbb R\) gibt es ein \(n\in\mathbb N\) mit \(n>x\).<br>Folgerung: Zu jedem \(\varepsilon>0\) gibt es ein \(n\in\mathbb N^*\) mit \(\frac1n < \varepsilon\).`,
      w:R`Die natürlichen Zahlen sind nicht nach oben beschränkt. Deshalb wird \(\frac1n\) kleiner als jede positive Zahl — das Standardwerkzeug, um bei Mengen mit \(\frac1n\) das Infimum \(0\) nachzuweisen.`,
      viz:{ t:"folge", a:"1/n", n:[1,12], y:[-0.1,1.1],
        linien:[{ y:0.3, text:"ε = 0,3", farbe:4, strich:true }],
        ab:{ n:4, text:"ab n = 4" },
        achsen:["n","1/n"],
        cap:R`Die Punkte \(\frac1n\): Ab \(n=4\) liegen alle unter der Linie \(\varepsilon=0{,}3\).` },
      ex:R`\(x=3{,}7\): \(n=4\) erfüllt \(4>3{,}7\).<br>\(\varepsilon=0{,}3\): Gesucht ist \(n\) mit \(\frac1n < 0{,}3\), also \(n>\frac{1}{0{,}3}=3{,}33\ldots\) Wähle \(n=4\): \(\frac14=0{,}25 < 0{,}3\). ✓<br>\(\varepsilon=0{,}01\): \(n=101\) passt, denn \(\frac1{101} < \frac1{100}=0{,}01\).` },

    { y:"satz", n:R`Infimum erkennen`,
      b:R`Sei \(X\subseteq\mathbb R\) nichtleer und \(t\in\mathbb R\). Dann ist \(t=\inf X\) genau dann, wenn<br>(i) \(t\le x\) für alle \(x\in X\) und<br>(ii) es zu jedem \(y>t\) ein \(x\in X\) mit \(x < y\) gibt.`,
      w:R`Das Supremum-Kriterium mit gespiegelten Ungleichungen: \(t\) ist untere Schranke, und keine größere Zahl ist noch eine. Gleichwertig zu (ii): Zu jedem \(\varepsilon>0\) gibt es \(x\in X\) mit \(x < t+\varepsilon\).`,
      viz:{ t:"strahl", x:[-0.2,1.2], ticks:[0,1],
        punkte:[{ x:1, text:"" }, { x:0.5, text:"½" }, { x:0.3333, text:"⅓" }, { x:0.25, text:"¼" },
          { x:0.2, text:"" }, { x:0.1667, text:"" }, { x:0.1429, text:"" }, { x:0.125, text:"" }, { x:0.1111, text:"" }, { x:0.1, text:"" },
          { x:0, text:"inf X = 0", hohl:true, farbe:4 }],
        cap:R`Die Punkte \(1,\frac12,\frac13,\frac14,\ldots\) rücken beliebig nah an \(0\), erreichen \(0\) aber nie.` },
      ex:R`Gegeben: \(X=\{\frac1n : n\in\mathbb N^*\}=\{1,\frac12,\frac13,\ldots\}\), Kandidat \(t=0\).<br>(i) \(0\le\frac1n\) für alle \(n\in\mathbb N^*\). ✓<br>(ii) Sei \(y>0\). Nach Archimedes gibt es \(n\) mit \(\frac1n < y\); für \(y=0{,}3\) etwa \(n=4\). ✓<br>Ergebnis: \(\inf X=0\). Weil \(0\notin X\), hat \(X\) kein Minimum.` },

    { y:"rechnen", n:R`sup und inf einer Summenmenge`, tk:["supsumme"],
      b:R`Für nichtleere beschränkte \(A,B\subseteq\mathbb R\) und \(A+B=\{a+b : a\in A,\ b\in B\}\) gilt \[\sup(A+B)=\sup A+\sup B,\qquad \inf(A+B)=\inf A+\inf B.\]`,
      w:R`In \(A+B\) stehen alle Summen aus einem Element von \(A\) und einem Element von \(B\). Supremum und Infimum darf man für \(A\) und \(B\) einzeln bestimmen und dann addieren.`,
      viz:{ t:"strahl", x:[-0.5,6.5], ticks:[0,1,2,3,4,5,6],
        intervalle:[{ a:1, b:2, l:"[", r:")", text:"A", farbe:1, zeile:0 },
          { a:3, b:4, l:"[", r:")", text:"B", farbe:2, zeile:0 },
          { a:4, b:6, l:"[", r:")", text:"A + B", farbe:3, zeile:1 }],
        cap:R`Die Enden addieren sich: links \(1+3=4\), rechts \(2+4=6\).` },
      ex:R`Gegeben: \(A=[1,2)\), \(B=[3,4)\). Dann ist \(A+B=[4,6)\).<br>\(\sup(A+B)=6=2+4=\sup A+\sup B\).<br>\(\inf(A+B)=4=1+3=\inf A+\inf B\).<br>Endliche Mengen genauso: \(A=\{1,2\}\), \(B=\{10,20\}\) gibt \(A+B=\{11,12,21,22\}\) und \(\sup(A+B)=22=2+20\).` },

    { y:"rechnen", n:R`Teilmengen vergleichen`,
      b:R`Für nichtleere beschränkte \(A,B\subseteq\mathbb R\) mit \(A\subseteq B\) gilt \(\sup A\le\sup B\) und \(\inf A\ge\inf B\).`,
      w:R`Jede obere Schranke von \(B\) ist auch eine obere Schranke von \(A\). Die kleinere Menge kann deshalb kein größeres Supremum haben.`,
      viz:{ t:"strahl", x:[-0.5,5.5], ticks:[0,1,2,3,4,5],
        intervalle:[{ a:0, b:5, l:"[", r:"]", text:"B", farbe:1, zeile:0 },
          { a:3, b:4, l:"[", r:")", text:"A", farbe:2, zeile:1 }],
        cap:R`\(A=[3,4)\) liegt ganz in \(B=[0,5]\): Die Enden von \(A\) können nicht außerhalb von \(B\) liegen.` },
      ex:R`Gegeben: \(A=[3,4)\) und \(B=[0,5]\), also \(A\subseteq B\).<br>\(\sup A=4\le 5=\sup B\) und \(\inf A=3\ge 0=\inf B\).<br>Kein strenges Kleiner garantiert: \(A=[0,1)\) ist eine echte Teilmenge von \(B=[0,1]\), aber \(\sup A=1=\sup B\).` },

    { y:"technik", n:R`Rezept: sup, inf, max, min bestimmen`,
      b:R`1. <b>Kandidaten raten:</b> Werte einsetzen.<br>2. <b>Schranke nachweisen:</b> Der Kandidat ist obere bzw. untere Schranke.<br>3. <b>Bestmöglich zeigen:</b> Bedingung (ii) aus „Supremum erkennen“ bzw. „Infimum erkennen“, oft mit Archimedes.<br>4. <b>Liegt der Kandidat in der Menge?</b> Dann ist er Maximum bzw. Minimum, sonst gibt es keines.`,
      w:R`Schritt 2 und 3 sind genau die Bedingungen (i) und (ii). Liegt der Kandidat selbst in der Menge und ist Schranke, dann ist Schritt 3 automatisch erfüllt.`,
      viz:{ t:"kette", glieder:["1. raten","2. Schranke","3. bestmöglich","4. in M?"], pfeil:"→",
        oben:["","",""], unten:["Kandidat 0","0 ≤ x","x < ε","0 ∉ M"], farbe:1,
        cap:R`Die vier Schritte für das Infimum von \(M=\{\frac1n+\frac1m\}\): Kandidat \(0\), untere Schranke, bestmöglich, nicht in \(M\).` },
      ex:R`Gegeben: \(M=\{\frac1n+\frac1m : n,m\in\mathbb N^*\}\).<br><b>Oben:</b> Für \(n=m=1\) entsteht \(2\). Wegen \(\frac1n\le 1\) und \(\frac1m\le 1\) ist \(x\le 2\) für alle \(x\in M\). Weil \(2\in M\), gilt \(\sup M=\max M=2\).<br><b>Unten:</b> Kandidat \(0\). Alle Elemente sind \(>0\), also ist \(0\) untere Schranke. Zu \(\varepsilon>0\) gibt es nach Archimedes ein \(n\) mit \(\frac1n < \frac{\varepsilon}{2}\); dann ist \(\frac1n+\frac1n < \varepsilon\). Also \(\inf M=0\).<br>Kein Minimum, weil alle Elemente \(>0\) sind, also \(0\notin M\).` }
  ],
  fallen:[
    R`Supremum und Maximum nicht verwechseln: \(\sup(0,1)=1\), aber \((0,1)\) hat kein Maximum.`,
    R`„Obere Schranke“ allein reicht nicht — es muss die <i>kleinste</i> sein.`,
    R`Für das Infimum alle Ungleichungen spiegeln.`,
    R`\(A+B\) ist die Menge aller Summen \(a+b\), nicht die Vereinigung \(A\cup B\).`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["B5"] = {
  kern:R`Eine Intervallschachtelung zieht sich auf genau einen Punkt zusammen — so fängt man Zahlen wie \(\sqrt2\) ein, die kein Bruch sind. \(\mathbb Q\) hat also Lücken und liegt trotzdem dicht in \(\mathbb R\): Beliebig nah an jeder reellen Zahl gibt es eine rationale.`,
  items:[
    { y:"def", n:R`Intervalle`,
      b:R`Für \(a,b\in\mathbb R\) mit \(a\le b\): \[ [a,b]=\{x\in\mathbb R: a\le x\le b\},\qquad (a,b)=\{x\in\mathbb R: a < x < b\},\] dazu die halboffenen \([a,b)\) und \((a,b]\). <b>Kompakt</b> heißt hier: abgeschlossen und beschränkt, also \([a,b]\).`,
      w:R`Eckige Klammer: Der Randpunkt gehört dazu. Runde Klammer: Er gehört nicht dazu. Die Länge ist in allen vier Fällen \(b-a\).`,
      viz:{ t:"strahl", x:[-0.5,1.5], ticks:[0,1],
        intervalle:[{ a:0, b:1, l:"[", r:"]", text:"[0,1]", zeile:1 }, { a:0, b:1, l:"(", r:")", text:"(0,1)", zeile:2 }, { a:0, b:1, l:"[", r:")", text:"[0,1)", zeile:3 }, { a:0, b:1, l:"(", r:"]", text:"(0,1]", zeile:4 }],
        cap:R`Vier Intervalle mit den Randpunkten \(0\) und \(1\) — sie unterscheiden sich nur darin, ob \(0\) und \(1\) dazugehören.` },
      ex:R`Mit \(a=0\), \(b=1\): Die Zahl \(1\) liegt in \([0,1]\) und \((0,1]\), aber nicht in \((0,1)\) und \([0,1)\). Die Zahl \(0.5\) liegt in allen vier.<br>Kompakt ist von den vier nur \([0,1]\).` },

    { y:"def", n:R`Intervallschachtelung`, tk:["intervallsch"],
      b:R`Eine Folge von Intervallen \(I_n=[a_n,b_n]\) heißt <b>Intervallschachtelung</b>, wenn gilt:<br>(i) \(a_n\le b_n\) für alle \(n\),<br>(ii) \(I_{n+1}\subseteq I_n\) für alle \(n\) (jedes Intervall liegt im vorigen),<br>(iii) zu jedem \(\varepsilon > 0\) gibt es ein \(n\) mit \(b_n-a_n < \varepsilon\) (die Längen werden beliebig klein).`,
      w:R`Abgeschlossene Intervalle, die ineinander stecken und beliebig kurz werden. Dann liegt genau eine reelle Zahl in allen \(I_n\) (nächster Baustein).`,
      viz:{ t:"strahl", x:[-0.3,2.3], ticks:[0,2],
        intervalle:[{ a:0, b:2, l:"[", r:"]", text:"I₁", zeile:1 }, { a:0.5, b:1.5, l:"[", r:"]", text:"I₂", zeile:2 }, { a:0.75, b:1.25, l:"[", r:"]", text:"I₄", zeile:3 }],
        punkte:[{ x:1, text:"1", farbe:4, pos:"unten" }],
        cap:R`\(I_n=[1-\frac1n,\,1+\frac1n]\) für \(n=1,2,4\): Jedes Intervall steckt im vorigen, alle enthalten die \(1\).` },
      ex:R`\(I_n=[1-\frac1n,\,1+\frac1n]\) für \(n\ge1\), also \(I_1=[0,2]\), \(I_2=[\frac12,\frac32]\), \(I_4=[\frac34,\frac54]\).<br>(i) \(1-\frac1n\le1+\frac1n\). (ii) Die linken Enden wachsen, die rechten fallen, also \(I_{n+1}\subseteq I_n\). (iii) Die Länge ist \(\frac2n\); zu \(\varepsilon=0.1\) passt \(n=21\), denn \(\frac2{21} < 0.1\).<br><b>Keine</b> Intervallschachtelung: \([0,\,1+\frac1n]\). Die Längen \(1+\frac1n\) bleiben größer als \(1\), also scheitert (iii).` },

    { y:"satz", n:R`Intervallschachtelungsprinzip`,
      b:R`Zu jeder Intervallschachtelung \((I_n)\) mit \(I_n=[a_n,b_n]\) gibt es <b>genau eine</b> reelle Zahl \(x\), die in allen \(I_n\) liegt: \(a_n\le x\le b_n\) für alle \(n\).`,
      w:R`Die linken Enden wachsen, die rechten fallen, und beide laufen auf diesen einen Punkt zu.`,
      viz:{ t:"folge", folgen:[{ a:"1-1/n", text:"aₙ", farbe:1 }, { a:"1+1/n", text:"bₙ", farbe:2 }], n:[1,8], y:[-0.2,2.2],
        linien:[{ y:1, farbe:4, strich:true }], achsen:["n","Enden"],
        cap:R`Linke Enden \(a_n=1-\frac1n\) steigen, rechte Enden \(b_n=1+\frac1n\) fallen; dazwischen bleibt nur die gestrichelte Höhe \(1\).` },
      ex:R`\(I_n=[1-\frac1n,\,1+\frac1n]\): Die Zahl \(1\) liegt in jedem \(I_n\), denn \(1-\frac1n\le1\le1+\frac1n\).<br>Jede andere Zahl fällt irgendwann heraus: \(x=1.1\) liegt noch in \(I_{10}=[0.9,\,1.1]\), aber nicht mehr in \(I_{11}=[\frac{10}{11},\frac{12}{11}]\), denn \(\frac{12}{11}\approx1.09 < 1.1\).<br>In \(\mathbb Q\) allein gilt der Satz nicht: Eine Schachtelung mit rationalen Enden um \(\sqrt2\) hat dort keinen gemeinsamen Punkt.` },

    { y:"satz", n:R`Potenzen einer Schachtelung`,
      b:R`Sei \(k\in\mathbb N^*\). Ist \(([a_n,b_n])\) eine Intervallschachtelung mit \(0\le a_n < b_n\) für alle \(n\), dann ist auch \(([a_n^k,b_n^k])\) eine Intervallschachtelung.`,
      w:R`Potenzieren erhält bei nichtnegativen Zahlen die Reihenfolge. Liegt \(x\) in allen \([a_n,b_n]\), dann liegt \(x^k\) in allen \([a_n^k,b_n^k]\). Das braucht man, um Wurzeln einzufangen.`,
      viz:{ t:"tabelle", kopf:[R`\(n\)`, R`\([a_n,b_n]\)`, R`\([a_n^2,b_n^2]\)`, R`neue Länge`],
        zeilen:[[R`\(1\)`, R`\([0,\,2]\)`, R`\([0,\,4]\)`, R`\(4\)`], [R`\(2\)`, R`\([\tfrac12,\tfrac32]\)`, R`\([\tfrac14,\tfrac94]\)`, R`\(2\)`], [R`\(4\)`, R`\([\tfrac34,\tfrac54]\)`, R`\([\tfrac9{16},\tfrac{25}{16}]\)`, R`\(1\)`]],
        hervor:[2],
        cap:R`Die Schachtelung \([1-\frac1n,\,1+\frac1n]\) und ihre Quadrate: wieder ineinander, Länge \(\frac4n\).` },
      ex:R`\([a_n,b_n]=[1-\frac1n,\,1+\frac1n]\) und \(k=2\). Voraussetzung: \(0\le1-\frac1n < 1+\frac1n\) stimmt für \(n\ge1\).<br>Neue Intervalle: \([(1-\frac1n)^2,(1+\frac1n)^2]\), für \(n=1,2,4\) also \([0,4]\), \([\frac14,\frac94]\), \([\frac9{16},\frac{25}{16}]\).<br>Neue Länge: \((1+\frac1n)^2-(1-\frac1n)^2=\frac4n\), wird beliebig klein. Gemeinsamer Punkt: \(1^2=1\).<br>Ohne \(a_n\ge0\) geht es schief: Aus \([-2,0]\) würde \([4,0]\), und \(4\le0\) ist falsch.` },

    { y:"def", n:R`k-te Wurzel`, tk:["kwurzel"],
      b:R`Zu jedem \(a\ge0\) und \(k\in\mathbb N^*\) gibt es <b>genau eine</b> Zahl \(y\ge0\) mit \(y^k=a\). Sie heißt <b>k-te Wurzel</b> von \(a\): \(y=\sqrt[k]{a}\) (für \(k=2\) kurz \(\sqrt a\)). Für \(a > 0\) ist \(\sqrt[k]{a} > 0\).`,
      w:R`\(\sqrt[k]{a}\) ist die einzige nichtnegative Zahl, deren \(k\)-te Potenz \(a\) ergibt. Eine Wurzel ist also nie negativ.`,
      viz:{ t:"graph", x:[-0.5,3.5], y:[-1,7.5],
        kurven:[{ f:"pow(x,2)", text:"y²", farbe:1, von:0, bis:2.6 }],
        linien:[{ y:4, text:"a = 4", farbe:4, strich:true }],
        punkte:[{ x:2, y:4, text:"" }],
        texte:[{ x:2.8, y:3.2, text:"√4 = 2" }],
        achsen:["y","Höhe"],
        cap:R`Für \(y\ge0\) steigt \(y^2\) streng an und trifft die Höhe \(a=4\) genau einmal: bei \(y=\sqrt4=2\).` },
      ex:R`\(\sqrt[3]{8}=2\), denn \(2^3=8\) und \(2\ge0\).<br>\(\sqrt4=2\) und nicht \(-2\): Zwar ist \((-2)^2=4\), aber \(-2 < 0\).<br>\(\sqrt2\) einfangen: \(1^2=1\le2\le4=2^2\), dann \(1.4^2=1.96\le2\le2.25=1.5^2\), dann \(1.41^2=1.9881\le2\le2.0164=1.42^2\). Also liegt \(\sqrt2\) in \([1,2]\), \([1.4,\,1.5]\), \([1.41,\,1.42]\).` },

    { y:"satz", n:R`Die Wurzel ist monoton`,
      b:R`Für \(k\in\mathbb N^*\) gilt: \[0\le x < y\ \Longrightarrow\ \sqrt[k]{x} < \sqrt[k]{y}.\]`,
      w:R`Die größere Zahl hat die größere Wurzel. Bei nichtnegativen Zahlen darf man in einer Ungleichung also auf beiden Seiten die Wurzel ziehen.`,
      ex:R`\(4 < 9\), also \(\sqrt4=2 < 3=\sqrt9\).<br>Abschätzen ohne Rechner: \(1 < 2 < 4\), also \(1 < \sqrt2 < 2\). Genauer: \(1.96 < 2 < 2.25\), also \(1.4 < \sqrt2 < 1.5\).` },

    { y:"satz", n:R`√2 ist irrational: ℚ hat Lücken`, tk:["wurzel2"],
      b:R`\(\sqrt2\notin\mathbb Q\): Es gibt keine rationale Zahl \(q\) mit \(q^2=2\). In \(\mathbb R\) gibt es \(\sqrt2\) dagegen. Also ist \(\mathbb Q\subsetneq\mathbb R\); \(\mathbb Q\) ist geordnet, aber nicht vollständig.`,
      w:R`\(\mathbb Q\) hat Lücken: Genau an der Stelle \(\sqrt2\) liegt kein Bruch. Erst die reellen Zahlen füllen diese Lücken.`,
      viz:{ t:"strahl", x:[1.3,1.6], ticks:[1.4,1.5],
        punkte:[{ x:1.4, text:"7/5" }, { x:1.5, text:"3/2" }, { x:1.4142, text:"√2", hohl:true, farbe:4, hoch:1 }],
        cap:R`Die Brüche \(\frac75=1.4\) und \(\frac32=1.5\) liegen links und rechts von \(\sqrt2\approx1.414\); an der Stelle \(\sqrt2\) selbst liegt kein Bruch (hohler Punkt).` },
      ex:R`Brüche kommen nur nahe heran: \((\frac75)^2=\frac{49}{25}=1.96\), \((\frac{17}{12})^2=\frac{289}{144}\approx2.007\), \((\frac32)^2=\frac94=2.25\) — nie genau \(2\).<br><b>Warum nie?</b> Angenommen \(\sqrt2=\frac pq\) mit \(p,q\in\mathbb N^*\), vollständig gekürzt. Dann \(p^2=2q^2\), also ist \(p\) gerade: \(p=2r\). Einsetzen: \(4r^2=2q^2\), also \(q^2=2r^2\), also ist auch \(q\) gerade. Dann ließe sich \(\frac pq\) durch \(2\) kürzen — Widerspruch.` },

    { y:"def", n:R`Dicht in einer Menge`,
      b:R`Seien \(A,B\subseteq\mathbb R\). \(A\) heißt <b>dicht in \(B\)</b>, wenn es zu jedem \(x\in B\) und jedem \(\varepsilon > 0\) ein \(y\in A\) gibt mit \[x-\varepsilon\le y\le x+\varepsilon.\]`,
      w:R`Um jeden Punkt \(x\) von \(B\) enthält jedes noch so kleine Fenster \([x-\varepsilon,\,x+\varepsilon]\) einen Punkt von \(A\).`,
      viz:{ t:"strahl", x:[-0.5,1.5], ticks:[0,1],
        punkte:[{ x:0, text:"ℤ" }, { x:1, text:"ℤ" }, { x:0.5, text:"x = 0.5", farbe:2, pos:"unten" }],
        intervalle:[{ a:0.25, b:0.75, l:"[", r:"]", text:"[x − ε, x + ε]", farbe:4, zeile:1 }],
        cap:R`Im Fenster \([0.25,\,0.75]\) um \(x=0.5\) (also \(\varepsilon=0.25\)) liegt keine ganze Zahl: \(\mathbb Z\) ist nicht dicht in \(\mathbb R\).` },
      ex:R`<b>Nicht dicht:</b> \(\mathbb Z\) in \(\mathbb R\). Zu \(x=0.5\) und \(\varepsilon=0.25\) müsste es eine ganze Zahl \(y\) mit \(0.25\le y\le0.75\) geben — es gibt keine.<br><b>Dicht:</b> \(A=(0,1)\) in \(B=[0,1]\). Zu \(x=1\) und \(\varepsilon=0.1\) passt \(y=0.95\), denn \(0.9\le0.95\le1.1\); bei \(x=0\) geht es genauso. Für \(x\) mit \(0 < x < 1\) nimmt man einfach \(y=x\).` },

    { y:"satz", n:R`ℚ liegt dicht in ℝ`, tk:["dicht"],
      b:R`Zu jedem \(x\in\mathbb R\) und jedem \(\varepsilon > 0\) gibt es ein \(q\in\mathbb Q\) mit \[x-\varepsilon\le q\le x+\varepsilon.\] Dasselbe gilt für die irrationalen Zahlen: Auch \(\mathbb R\setminus\mathbb Q\) ist dicht in \(\mathbb R\).`,
      w:R`Obwohl \(\mathbb Q\) Lücken hat, kommt man mit Brüchen beliebig nah an jede reelle Zahl heran.`,
      viz:{ t:"strahl", x:[1.395,1.435], ticks:[1.4,1.41,1.42,1.43],
        punkte:[{ x:1.41, text:"q", farbe:2 }],
        marken:[{ x:1.4042, text:"√2 − ε" }, { x:1.4142, text:"√2", farbe:4 }, { x:1.4242, text:"√2 + ε" }],
        cap:R`Fenster um \(\sqrt2\) mit \(\varepsilon=0.01\): Die rationale Zahl \(q=1.41\) liegt darin.` },
      ex:R`\(x=\sqrt2\), \(\varepsilon=0.01\): \(q=1.41=\frac{141}{100}\) passt. Denn \(1.41^2=1.9881 < 2 < 2.0164=1.42^2\), also \(1.41 < \sqrt2 < 1.42\) und damit \(\sqrt2-0.01\le1.41\le\sqrt2+0.01\).<br>Kleineres Fenster \(\varepsilon=0.001\): \(q=1.414\) passt, denn \(1.414^2=1.999396 < 2 < 2.002225=1.415^2\).<br>Für die irrationalen Zahlen: siehe nächster Baustein.` },

    { y:"technik", n:R`Irrationale Zahlen liegen dicht: um √2 verschieben`,
      b:R`Ziel: Zu \(x\in\mathbb R\) und \(\varepsilon > 0\) ein <b>irrationales</b> \(y\) mit \(x-\varepsilon\le y\le x+\varepsilon\) finden.<br>1. Wähle \(q\in\mathbb Q\) mit \((x-\sqrt2)-\varepsilon\le q\le(x-\sqrt2)+\varepsilon\). Das geht, weil \(\mathbb Q\) dicht in \(\mathbb R\) liegt.<br>2. Setze \(y=q+\sqrt2\). Addiert man \(\sqrt2\) zur Ungleichung, folgt \(x-\varepsilon\le y\le x+\varepsilon\).<br>3. \(y\) ist irrational: Wäre \(y\) rational, dann auch \(\sqrt2=y-q\) — Widerspruch.`,
      w:R`Man sucht die rationale Zahl nicht bei \(x\), sondern bei \(x-\sqrt2\), und schiebt sie dann um \(\sqrt2\) zurück. Rational plus irrational ist irrational.`,
      viz:{ t:"strahl", x:[-1.9,0.9], ticks:[-1,0],
        punkte:[{ x:-1.4142, text:"x − √2", farbe:1 }, { x:-1, text:"q", farbe:2 }, { x:0, text:"x", farbe:1 }, { x:0.4142, text:"y = q + √2", farbe:2 }],
        cap:R`\(x=0\), \(\varepsilon=0.5\): \(q=-1\) liegt nahe bei \(x-\sqrt2\approx-1.41\). Um \(\sqrt2\) nach rechts verschoben liegt \(y=q+\sqrt2\approx0.41\) genauso nahe bei \(x\).` },
      ex:R`\(x=0\), \(\varepsilon=0.5\): Es ist \(x-\sqrt2\approx-1.414\). Die rationale Zahl \(q=-1\) passt, denn \(-1.914\le-1\le-0.914\).<br>\(y=-1+\sqrt2\approx0.414\) ist irrational und erfüllt \(-0.5\le y\le0.5\).` }
  ],
  fallen:[
    R`Die Intervalle müssen abgeschlossen sein: \(\bigcap_{n\ge1}(0,\frac1n)=\emptyset\), obwohl die Längen beliebig klein werden.`,
    R`Bedingung (iii) nicht vergessen — ohne „Länge wird beliebig klein“ bleibt mehr als ein Punkt übrig, etwa bei \([0,\,1+\frac1n]\) das ganze Intervall \([0,1]\).`,
    R`\(\sqrt{x}\) ist nach Definition \(\ge0\); deshalb \(\sqrt{x^2}=|x|\), zum Beispiel \(\sqrt{(-3)^2}=3\).`,
    R`Dicht heißt nicht lückenlos: \(\mathbb Q\) liegt dicht in \(\mathbb R\), und trotzdem ist \(\sqrt2\notin\mathbb Q\).`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["B6"] = {
  kern:R`Zwei Mengen sind gleich groß (gleich mächtig), wenn es eine Bijektion zwischen ihnen gibt. Abzählbar heißt: Die Elemente lassen sich als Liste \(x_0,x_1,x_2,\dots\) durchnummerieren. \(\mathbb N\), \(\mathbb Z\), \(\mathbb Q\) sind abzählbar, \(\mathbb R\) nicht.`,
  items:[
    { y:"def", n:R`Gleich mächtig`,
      b:R`Zwei Mengen \(A\) und \(B\) heißen <b>gleich mächtig</b>, wenn es eine bijektive Abbildung \(f:A\to B\) gibt.`,
      w:R`Bijektiv heißt: Jedes Element von \(B\) wird von genau einem Element von \(A\) getroffen. Die Elemente beider Mengen werden einander eins zu eins zugeordnet, nichts bleibt übrig.`,
      viz:{ t:"pfeile", spalten:[{ titel:"A", el:["1","2","3"] }, { titel:"B", el:["2","4","6"] }],
        pf:[[0,0],[1,1],[2,2]], namen:["f"],
        cap:R`\(f(x)=2x\) ordnet jedem Element von \(A=\{1,2,3\}\) genau ein Element von \(B=\{2,4,6\}\) zu, und jedes Element von \(B\) wird genau einmal getroffen.` },
      ex:R`\(A=\{1,2,3\}\), \(B=\{2,4,6\}\), \(f(x)=2x\): \(1\mapsto2,\ 2\mapsto4,\ 3\mapsto6\). Jedes Element von \(B\) wird genau einmal getroffen, also ist \(f\) bijektiv: \(A\) und \(B\) sind gleich mächtig.<br><b>Nicht gleich mächtig:</b> \(\{1,2,3\}\) und \(\{1,2\}\). Jede Abbildung \(\{1,2,3\}\to\{1,2\}\) trifft einen Wert doppelt, ist also nicht injektiv.` },

    { y:"def", n:R`Endliche Menge und Anzahl`,
      b:R`Eine Menge \(X\) heißt <b>endlich</b>, wenn es ein \(n\in\mathbb N\) und eine Bijektion von einer \(n\)-elementigen Standardmenge, etwa \(\{1,2,\dots,n\}\), auf \(X\) gibt. Man schreibt dann \(\#X=n\). Für \(n=0\) ist \(X=\emptyset\). Eine Menge, die nicht endlich ist, heißt <b>unendlich</b>.`,
      w:R`Abzählen ist eine Bijektion: erstes Element, zweites Element, …, \(n\)-tes Element. Die Zahl \(\#X\) ist die Anzahl der Elemente.`,
      ex:R`\(X=\{2,5,7\}\): \(1\mapsto2,\ 2\mapsto5,\ 3\mapsto7\) ist eine Bijektion \(\{1,2,3\}\to X\), also \(\#X=3\).<br>\(\#\emptyset=0\) und \(\#\{0\}=1\).<br><b>Nicht endlich:</b> \(\mathbb N\). Eine Abbildung \(\{1,\dots,n\}\to\mathbb N\) hat nur \(n\) Werte und lässt deshalb Zahlen aus. Zum Beispiel \(n=3\) mit den Werten \(4,9,2\): Die \(10\) wird nicht getroffen.` },

    { y:"def", n:R`Abzählbar`, tk:["abzaehlbar"],
      b:R`Eine Menge \(X\) heißt <b>abzählbar</b>, wenn es eine Bijektion \(\mathbb N\to X\) gibt. Das heißt: Man kann die Elemente als Liste \(x_0,x_1,x_2,\dots\) schreiben, in der jedes Element von \(X\) genau einmal vorkommt.`,
      w:R`In diesem Modul bedeutet „abzählbar“ immer: unendlich und durchnummerierbar. Endliche Mengen heißen hier nicht abzählbar. Steht schon fest, dass \(X\) unendlich ist, dann genügt eine Liste mit Wiederholungen (eine surjektive Abbildung \(\mathbb N\to X\)): Die Wiederholungen streicht man (Baustein „Kriterien für abzählbar“).`,
      viz:{ t:"pfeile", spalten:[{ titel:"ℕ", el:["0","1","2","3","…"] }, { titel:"2ℕ", el:["0","2","4","6","…"] }],
        pf:[[0,0],[1,1],[2,2],[3,3]], namen:["f"],
        cap:R`\(f(n)=2n\) nummeriert die geraden Zahlen durch: Die Nummer \(n\) gehört zur geraden Zahl \(2n\).` },
      ex:R`Gerade Zahlen \(2\mathbb N=\{0,2,4,6,\dots\}\): \(f(n)=2n\) ist eine Bijektion \(\mathbb N\to2\mathbb N\).<br>Liste: \(x_0=0,\ x_1=2,\ x_2=4,\ x_3=6,\ \dots\) Jede gerade Zahl \(2k\) steht genau einmal da, nämlich an der Stelle \(k\). Also ist \(2\mathbb N\) abzählbar.<br>\(\mathbb N\) selbst ist abzählbar: \(n\mapsto n\).<br><b>Nicht abzählbar:</b> \(\{1,2,3\}\). Die Menge ist endlich, also gibt es keine Bijektion \(\mathbb N\to\{1,2,3\}\).` },

    { y:"def", n:R`Überabzählbar`,
      b:R`Eine Menge heißt <b>überabzählbar</b>, wenn sie weder endlich noch abzählbar ist.`,
      w:R`Überabzählbar heißt: unendlich, und keine Liste \(x_0,x_1,x_2,\dots\) erfasst alle Elemente. Jede Menge gehört zu genau einer der drei Arten: endlich, abzählbar, überabzählbar.`,
      viz:{ t:"tabelle", kopf:["Art","Bedeutung","Beispiel"],
        zeilen:[
          ["endlich", R`Bijektion \(\{1,\dots,n\}\to X\)`, R`\(\{2,5,7\}\)`],
          ["abzählbar", R`Bijektion \(\mathbb N\to X\)`, R`\(\mathbb N,\ \mathbb Z,\ \mathbb Q\)`],
          ["überabzählbar", "weder endlich noch abzählbar", R`\(\mathbb R\)`]
        ],
        cap:R`Die drei Arten von Mengen, je mit Beispiel.` },
      ex:R`\(\{2,5,7\}\) ist endlich. \(\mathbb N\), \(\mathbb Z\), \(\mathbb Q\) sind abzählbar. \(\mathbb R\) ist überabzählbar: unendlich, aber keine Liste enthält alle reellen Zahlen.<br><b>Kein Beispiel für überabzählbar:</b> \(\mathbb Z\). Die Menge ist unendlich, aber abzählbar.` },

    { y:"satz", n:R`Kriterien für abzählbar`,
      b:R`Sei \(X\) <b>unendlich</b>. Dann ist \(X\) abzählbar, sobald eine der beiden Bedingungen gilt:<br>• Es gibt eine surjektive Abbildung \(\mathbb N^*\to X\).<br>• Es gibt eine injektive Abbildung \(X\to\mathbb N^*\).<br>Außerdem: Steht \(X\) in Bijektion zu einer abzählbaren Menge, dann ist \(X\) abzählbar.`,
      w:R`Man muss keine perfekte Liste bauen. Eine Liste mit Wiederholungen (surjektiv) oder eine Nummerierung mit Lücken (injektiv) genügt, wenn \(X\) unendlich ist. Ob die Nummern bei \(0\) oder bei \(1\) beginnen (\(\mathbb N\) oder \(\mathbb N^*\)), ist egal, denn \(n\mapsto n+1\) ist eine Bijektion \(\mathbb N\to\mathbb N^*\).`,
      ex:R`Quadratzahlen \(X=\{1,4,9,16,\dots\}\): \(X\) ist unendlich, denn \(n^2\) ist für jedes \(n\in\mathbb N^*\) eine andere Zahl. Die Abbildung \(X\to\mathbb N^*,\ x\mapsto x\) ist injektiv (nicht surjektiv: \(2\) wird nicht getroffen). Also ist \(X\) abzählbar.<br><b>Ohne „unendlich“ falsch:</b> \(\{1,2,3\}\to\mathbb N^*,\ x\mapsto x\) ist auch injektiv, aber \(\{1,2,3\}\) ist endlich und damit nicht abzählbar.` },

    { y:"satz", n:R`ℤ ist abzählbar`,
      b:R`\(\mathbb Z\) ist abzählbar. Eine Liste aller ganzen Zahlen ist \[0,\ 1,\ -1,\ 2,\ -2,\ 3,\ -3,\ \dots\]`,
      w:R`Die Liste springt von \(0\) aus abwechselnd nach rechts und nach links und entfernt sich dabei Schritt für Schritt von \(0\). So wird jede ganze Zahl genau einmal erreicht. Erst \(0,1,2,3,\dots\) und danach die negativen Zahlen aufzuzählen geht nicht: Die negativen Zahlen kämen nie dran.`,
      viz:{ t:"strahl", x:[-3,3], ticks:[-2,-1,0,1,2],
        punkte:[{ x:0, text:"x₀" }, { x:1, text:"x₁" }, { x:-1, text:"x₂" }, { x:2, text:"x₃" }, { x:-2, text:"x₄" }],
        cap:R`Die Liste \(x_0,x_1,x_2,\dots\) springt von \(0\) aus abwechselnd nach rechts und nach links und erreicht so jede ganze Zahl.` },
      ex:R`Als Formel: \[f:\mathbb N\to\mathbb Z,\qquad f(n)=\begin{cases}\frac{n+1}{2}&\text{für ungerades }n\\-\frac n2&\text{für gerades }n\end{cases}\]\(f(0)=0,\ f(1)=1,\ f(2)=-1,\ f(3)=2,\ f(4)=-2\).<br>Wo steht \(3\)? An der Stelle \(n=5\), denn \(f(5)=\frac{5+1}{2}=3\). Wo steht \(-3\)? An der Stelle \(n=6\), denn \(f(6)=-\frac62=-3\).` },

    { y:"satz", n:R`ℕ × ℕ ist abzählbar (Cantor)`, tk:["cantor"],
      b:R`\(\mathbb N\times\mathbb N\), die Menge aller Paare \((i,j)\) natürlicher Zahlen, ist abzählbar. Man zählt die Paare entlang der Diagonalen ab (Cantors Diagonalverfahren): erst alle Paare mit \(i+j=0\), dann alle mit \(i+j=1\), dann alle mit \(i+j=2\) und so weiter: \[(0,0),\ (0,1),\ (1,0),\ (0,2),\ (1,1),\ (2,0),\ \dots\]`,
      w:R`Zeile für Zeile abzählen klappt nicht, weil schon die erste Zeile unendlich lang ist. Jede Diagonale enthält aber nur endlich viele Paare. Deshalb kommt jedes Paar nach endlich vielen Schritten dran. In welcher Richtung man eine Diagonale durchläuft, ist egal.`,
      viz:{ t:"cantor",
        cap:R`Die Paare \((i,j)\) werden Diagonale für Diagonale durchnummeriert; jedes Paar bekommt genau eine Nummer.` },
      ex:R`Diagonale \(0\): \((0,0)\). Diagonale \(1\): \((0,1),(1,0)\). Diagonale \(2\): \((0,2),(1,1),(2,0)\). Die Diagonale \(s\) enthält genau \(s+1\) Paare.<br>Wann kommt \((1,1)\) dran? Es liegt auf der Diagonale \(1+1=2\). Davor stehen die Diagonalen \(0\) und \(1\) mit zusammen \(1+2=3\) Paaren, und auf der Diagonale \(2\) ist \((1,1)\) das zweite Paar. Also ist \((1,1)\) das fünfte Paar der Liste; zählt man ab \(0\), hat es die Nummer \(4\).` },

    { y:"satz", n:R`Surjektives Bild bleibt abzählbar`, tk:["surjbild"],
      b:R`Sei \(M\) abzählbar und \(h:M\to N\) surjektiv. Dann ist \(N\) endlich oder abzählbar. Ist \(N\) unendlich, dann ist \(N\) also abzählbar.`,
      w:R`Man schickt die Liste von \(M\) durch \(h\): \(h(m_0),h(m_1),h(m_2),\dots\) Weil \(h\) surjektiv ist, kommt jedes Element von \(N\) in dieser Liste vor. Wiederholungen streicht man.`,
      viz:{ t:"pfeile", spalten:[{ titel:"ℤ", el:["0","1","−1","2","−2"] }, { titel:"N", el:["0","1","4"] }],
        pf:[[0,0],[1,1],[2,1],[3,2],[4,2]], namen:["h"],
        cap:R`\(h(k)=k^2\): Jedes Element von \(N\) wird getroffen, manche doppelt. Die Liste von \(\mathbb Z\) liefert eine Liste von \(N\) mit Wiederholungen.` },
      ex:R`\(M=\mathbb Z\) mit der Liste \(0,1,-1,2,-2,3,-3,\dots\), \(h(k)=k^2\) und \(N=\{0,1,4,9,\dots\}\) (Quadrate ganzer Zahlen, mit \(0\)). \(h\) ist surjektiv auf \(N\).<br>Liste durchschicken: \(0,1,1,4,4,9,9,\dots\) Wiederholungen streichen: \(0,1,4,9,\dots\) \(N\) ist unendlich, also abzählbar.<br><b>Endlicher Fall:</b> \(h:\mathbb N\to\{0,1\}\) mit \(h(n)=0\) für gerades \(n\) und \(h(n)=1\) für ungerades \(n\) ist surjektiv. Das Bild \(\{0,1\}\) ist endlich, also nicht abzählbar.` },

    { y:"satz", n:R`Produkte und ℚ sind abzählbar`,
      b:R`Sind \(A\) und \(B\) abzählbar, dann ist auch \(A\times B\) abzählbar. Außerdem ist \(\mathbb Q\) abzählbar.`,
      w:R`Paare aus zwei abzählbaren Mengen lassen sich wie \(\mathbb N\times\mathbb N\) diagonal abzählen. Jede rationale Zahl ist ein Bruch \(\frac pq\) mit \(p\in\mathbb Z\) und \(q\in\mathbb N^*\), wird also durch ein Paar \((p,q)\) beschrieben.`,
      viz:{ t:"tabelle", kopf:["", R`\(p=1\)`, R`\(p=2\)`, R`\(p=3\)`],
        zeilen:[
          [R`\(q=1\)`, R`\(1\)`, R`\(2\)`, R`\(3\)`],
          [R`\(q=2\)`, R`\(\tfrac12\)`, R`\(\tfrac22=1\)`, R`\(\tfrac32\)`],
          [R`\(q=3\)`, R`\(\tfrac13\)`, R`\(\tfrac23\)`, R`\(\tfrac33=1\)`]
        ],
        cap:R`Jeder positive Bruch \(\frac pq\) steht in der Tabelle, wenn man sie nach rechts und nach unten unendlich fortsetzt. Manche Zahlen stehen mehrfach da, etwa \(1=\frac22=\frac33\).` },
      ex:R`\(\mathbb Z\) und \(\mathbb N^*\) sind abzählbar, also auch \(\mathbb Z\times\mathbb N^*\).<br>\(h:\mathbb Z\times\mathbb N^*\to\mathbb Q,\ h(p,q)=\frac pq\) ist surjektiv, denn jede rationale Zahl ist ein solcher Bruch. Wiederholungen kommen vor: \(h(1,2)=\frac12=\frac24=h(2,4)\).<br>\(\mathbb Q\) ist unendlich (enthält \(\mathbb N\)), also abzählbar als surjektives Bild einer abzählbaren Menge.` },

    { y:"satz", n:R`ℝ ist überabzählbar`,
      b:R`\(\mathbb R\) ist überabzählbar: Es gibt eine injektive, aber keine surjektive Abbildung \(\mathbb N\to\mathbb R\).`,
      w:R`Injektiv (etwa \(n\mapsto n\)) zeigt: \(\mathbb R\) ist unendlich. Keine surjektive Abbildung heißt: Jede Liste \(x_0,x_1,x_2,\dots\) reeller Zahlen lässt mindestens eine reelle Zahl aus. \(\mathbb R\) ist also nicht gleich mächtig zu \(\mathbb N\).`,
      viz:{ t:"strahl", x:[-0.1,1.1], ticks:[0,1],
        punkte:[{ x:0.5, text:"x₀ = 0,5", farbe:4, pos:"unten" }, { x:0.8, text:"x₁ = 0,8", farbe:4, pos:"unten" }],
        intervalle:[{ a:0.6, b:1, l:"[", r:"]", text:"I₀", farbe:1, zeile:1 }, { a:0.6, b:0.7, l:"[", r:"]", text:"I₁", farbe:2, zeile:2 }],
        cap:R`Beweisidee: \(I_0\) enthält \(x_0\) nicht, \(I_1\subseteq I_0\) enthält \(x_1\) nicht, und so weiter. Eine Zahl, die in allen Intervallen liegt, steht nicht in der Liste.` },
      ex:R`Beweisidee an Zahlen: Eine Liste beginne mit \(x_0=0{,}5\) und \(x_1=0{,}8\).<br>Wähle \(I_0=[0{,}6;\ 1]\): enthält \(x_0\) nicht. Wähle darin \(I_1=[0{,}6;\ 0{,}7]\): enthält \(x_1\) nicht. So geht es immer weiter: \(I_n\) ist ein abgeschlossenes Intervall in \(I_{n-1}\), das \(x_n\) nicht enthält.<br>Wegen der Vollständigkeit von \(\mathbb R\) gibt es eine Zahl \(x\), die in allen \(I_n\) liegt. Für jedes \(n\) gilt \(x\in I_n\), aber \(x_n\notin I_n\), also \(x\ne x_n\). Die Liste enthält \(x\) nicht.` },

    { y:"satz", n:R`Endliche Mengen in ℝ haben Maximum und Minimum`,
      b:R`Jede nichtleere endliche Teilmenge von \(\mathbb R\) hat ein Maximum und ein Minimum.`,
      w:R`Unter endlich vielen reellen Zahlen gibt es immer eine größte und eine kleinste, und beide gehören zur Menge. Bei unendlichen Mengen kann das schiefgehen.`,
      viz:{ t:"strahl", x:[-2,3], ticks:[-1,0,1,2],
        punkte:[{ x:-1, text:"min X" }, { x:0.5, text:"½" }, { x:2, text:"max X" }],
        cap:R`\(X=\{-1,\ \tfrac12,\ 2\}\): Der linke Punkt ist das Minimum, der rechte das Maximum.` },
      ex:R`\(X=\{-1,\ \tfrac12,\ 2\}\): \(\min X=-1\) und \(\max X=2\), beide liegen in \(X\).<br><b>Unendlich kann schiefgehen:</b> \(\{1,\tfrac12,\tfrac13,\dots\}\) hat das Maximum \(1\), aber kein Minimum: Zu jedem Element \(\frac1n\) ist \(\frac1{n+1}\) ein noch kleineres Element.` },

    { y:"technik", n:R`Rezept: Abzählbarkeit zeigen`,
      b:R`So zeigt man, dass eine Menge \(X\) abzählbar ist:<br>1. Zeige, dass \(X\) unendlich ist.<br>2. Gib eine surjektive Abbildung \(h:M\to X\) von einer bekannten abzählbaren Menge \(M\) an (\(\mathbb N\), \(\mathbb Z\), \(\mathbb N\times\mathbb N\), \(\mathbb Q\)) – oder eine injektive Abbildung \(X\to\mathbb N^*\).<br>3. Folgere mit dem passenden Baustein: \(X\) ist abzählbar.`,
      w:R`Meist beschreibt man die Elemente von \(X\) durch Paare natürlicher oder ganzer Zahlen. Dann liefert Cantor die Liste der Paare, und \(h\) überträgt sie auf \(X\).`,
      viz:{ t:"kette", glieder:["ℕ","ℕ × ℕ","X"], pfeil:"→", oben:["Cantor","h surjektiv"],
        cap:R`Die Nummerierung wandert von \(\mathbb N\) nach \(\mathbb N\times\mathbb N\) (Cantor) und von dort durch \(h\) nach \(X\).` },
      ex:R`\(X=\{\frac a{2^b}:a,b\in\mathbb N\}\), also alle Brüche \(\ge0\), deren Nenner eine Zweierpotenz ist.<br>1. \(X\) ist unendlich: \(\frac a{2^0}=a\), also \(\mathbb N\subseteq X\).<br>2. \(h:\mathbb N\times\mathbb N\to X,\ h(a,b)=\frac a{2^b}\) ist surjektiv, denn genau so ist \(X\) definiert. Wiederholungen stören nicht: \(h(1,1)=\frac12=\frac24=h(2,2)\).<br>3. \(\mathbb N\times\mathbb N\) ist abzählbar (Cantor). Also ist \(X\) als unendliches surjektives Bild abzählbar.` }
  ],
  fallen:[
    R`Eine echte Teilmenge kann gleich mächtig sein wie die ganze Menge (\(2\mathbb N\) und \(\mathbb N\)).`,
    R`Bei den Kriterien muss zusätzlich feststehen, dass \(X\) unendlich ist.`,
    R`„Unendlich“ heißt nicht „überabzählbar“: \(\mathbb Z\) und \(\mathbb Q\) sind unendlich, aber abzählbar.`,
    R`In diesem Modul sind endliche Mengen nicht abzählbar: „abzählbar“ schließt „unendlich“ ein.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["B7"] = {
  kern:R`\(\mathbb C=\mathbb R\times\mathbb R\) mit einer Multiplikation, bei der \(\mathrm i^2=-1\) gilt. Man rechnet wie gewohnt mit \(x+\mathrm iy\) und ersetzt \(\mathrm i^2\) durch \(-1\). \(\mathbb C\) ist ein Körper, aber nicht angeordnet — der Betrag ersetzt die Ordnung.`,
  items:[
    { y:"def", n:R`Komplexe Zahlen: Paare mit Summe und Produkt`, tk:["komplmult"],
      b:R`Eine komplexe Zahl ist ein Paar \((x,y)\) reeller Zahlen, \(\mathbb C=\mathbb R\times\mathbb R\). Man rechnet so:
\[(x,y)+(u,v):=(x+u,\,y+v),\qquad (x,y)\cdot(u,v):=(xu-yv,\,xv+yu).\]
Mit \(\mathrm i:=(0,1)\) und \(x\) statt \((x,0)\) schreibt man \(z=x+\mathrm iy\). Dann ist \(\mathrm i^2=-1\), und für \(x,y,u,v\in\mathbb R\) lautet das Produkt
\[(x+\mathrm iy)(u+\mathrm iv):=(xu-yv)+\mathrm i\,(xv+yu).\]
Real- und Imaginärteil des Produkts sind also reelle Ausdrücke in \(x,y,u,v\).`,
      w:R`Das Produkt ist genau das, was beim gewohnten Ausmultiplizieren herauskommt, wenn man \(\mathrm i^2\) durch \(-1\) ersetzt. In Beweisen (z. B. Assoziativität) rechnet man mit dieser Definition Real- und Imaginärteil getrennt nach.`,
      ex:R`<b>Gegeben:</b> \(z=1+2\mathrm i\), \(w=3+\mathrm i\), also \(x=1,\ y=2,\ u=3,\ v=1\).<br><b>Summe:</b> \(z+w=(1+3)+\mathrm i\,(2+1)=4+3\mathrm i\).<br><b>Produkt nach Definition:</b> \(zw=(1\cdot3-2\cdot1)+\mathrm i\,(1\cdot1+2\cdot3)=1+7\mathrm i\).<br><b>Probe durch Ausmultiplizieren:</b> \((1+2\mathrm i)(3+\mathrm i)=3+\mathrm i+6\mathrm i+2\mathrm i^2=3+7\mathrm i-2=1+7\mathrm i\).<br><b>Warum \(\mathrm i^2=-1\):</b> \((0,1)\cdot(0,1)=(0\cdot0-1\cdot1,\ 0\cdot1+1\cdot0)=(-1,0)\).` },

    { y:"def", n:R`Gaußsche Zahlenebene: Realteil und Imaginärteil`, tk:["gaussebene"],
      b:R`Für \(z=x+\mathrm iy\) mit \(x,y\in\mathbb R\) heißt \(\operatorname{Re}z:=x\) der Realteil und \(\operatorname{Im}z:=y\) der Imaginärteil. \(z\) ist der Punkt \((x,y)\) der Ebene: \(\operatorname{Re}z=x\) nach rechts, \(\operatorname{Im}z=y\) nach oben. Die reellen Zahlen liegen auf der waagrechten Achse.`,
      w:R`Eine komplexe Zahl ist ein Punkt der Ebene, Real- und Imaginärteil sind seine beiden Koordinaten. Zwei komplexe Zahlen sind genau dann gleich, wenn Realteil und Imaginärteil übereinstimmen.`,
      viz:{ t:"ebene", x:[-1,5], y:[-1,3],
        strecken:[{ von:[0,2], nach:[3,2], strich:true, text:"Re z = 3", farbe:2 }, { von:[3,0], nach:[3,2], strich:true, text:"Im z = 2", farbe:3 }],
        punkte:[{ x:3, y:2, text:"z = 3 + 2i", pos:"rechts" }],
        cap:R`Der Punkt \(z=3+2\mathrm i\): 3 nach rechts, 2 nach oben.` },
      ex:R`<b>Gegeben:</b> \(z=3+2\mathrm i\).<br><b>Ablesen:</b> \(\operatorname{Re}z=3\), \(\operatorname{Im}z=2\); \(z\) ist der Punkt \((3,2)\).<br><b>Achtung:</b> \(\operatorname{Im}z\) ist die reelle Zahl \(2\), nicht \(2\mathrm i\).<br><b>Weitere Punkte:</b> \(4=4+0\,\mathrm i\) ist der Punkt \((4,0)\); \(\ \mathrm i=0+1\,\mathrm i\) ist der Punkt \((0,1)\); \(\ -1-\mathrm i\) ist der Punkt \((-1,-1)\).` },

    { y:"def", n:R`Konjugierte und Betrag`, tk:["kompl"],
      b:R`Für \(z=x+\mathrm iy\) mit \(x,y\in\mathbb R\) (und \(\mathrm i^2=-1\)):
\[\bar z:=x-\mathrm iy,\qquad |z|:=\sqrt{x^2+y^2}.\]
Es gilt \(z\bar z=x^2+y^2=|z|^2\), also \(|z|=\sqrt{z\bar z}\). Für \(z\ne0\) folgt daraus \(z^{-1}=\dfrac{\bar z}{|z|^2}\).`,
      w:R`\(\bar z\) ist \(z\), an der reellen Achse gespiegelt. \(|z|\) ist der Abstand von \(z\) zum Nullpunkt. Das Produkt \(z\bar z\) ist immer reell und \(\ge0\) — damit wird man ein \(\mathrm i\) im Nenner los.`,
      viz:{ t:"ebene", x:[-1,6], y:[-4,4],
        strecken:[{ von:[0,0], nach:[4,3], text:"|z| = 5", farbe:1 }, { von:[4,3], nach:[4,-3], strich:true, farbe:2 }],
        punkte:[{ x:4, y:3, text:"z = 4 + 3i", pos:"rechts" }, { x:4, y:-3, text:"z̄ = 4 − 3i", pos:"rechts" }],
        cap:R`\(\bar z\) ist das Spiegelbild von \(z\) an der reellen Achse. Die Strecke von \(0\) nach \(z\) hat die Länge \(|z|=5\).` },
      ex:R`<b>Gegeben:</b> \(z=4+3\mathrm i\).<br><b>Konjugierte:</b> \(\bar z=4-3\mathrm i\).<br><b>Betrag:</b> \(|z|=\sqrt{4^2+3^2}=\sqrt{25}=5\).<br><b>Probe \(z\bar z=|z|^2\):</b> \((4+3\mathrm i)(4-3\mathrm i)=16-12\mathrm i+12\mathrm i-9\mathrm i^2=16+9=25\).<br><b>Kehrwert:</b> \(z^{-1}=\dfrac{4-3\mathrm i}{25}\).` },

    { y:"def", n:R`Abstand, Kreis und Kreisscheibe`, tk:["kreisc"],
      b:R`Für \(z,a\in\mathbb C\) ist \(|z-a|\) der Abstand von \(z\) zu \(a\). Für \(r > 0\) beschreibt<br>\(|z-a|=r\) den Kreis um \(a\) mit Radius \(r\),<br>\(|z-a|\le r\) die Kreisscheibe mit Rand,<br>\(|z-a|\ge r\) alles außerhalb des Kreises, mit Rand.`,
      w:R`Erst die Differenz \(z-a\) bilden, dann den Betrag nehmen: Das ist der Abstand der beiden Punkte in der Ebene. Eine Bedingung an \(|z-a|\) beschreibt deshalb einen Kreis, sein Inneres oder sein Äußeres.`,
      viz:{ t:"ebene", x:[-1,6], y:[-3,4],
        kreise:[{ x:2, y:1, r:2, voll:true, farbe:1 }],
        strecken:[{ von:[2,1], nach:[4,1], text:"r = 2", farbe:2 }],
        punkte:[{ x:2, y:1, text:"a", pos:"unten" }, { x:4, y:1, text:"4 + i", pos:"rechts" }, { x:2, y:2, text:"2 + 2i", pos:"rechts" }, { x:2, y:-2, text:"2 − 2i", pos:"rechts" }],
        texte:[{ x:1.1, y:0.35, text:"|z − a| ≤ 2" }],
        cap:R`Kreisscheibe \(|z-a|\le2\) um \(a=2+\mathrm i\): \(4+\mathrm i\) liegt auf dem Rand (Abstand 2), \(2+2\mathrm i\) innen (Abstand 1), \(2-2\mathrm i\) außerhalb (Abstand 3).` },
      ex:R`<b>Gegeben:</b> \(a=2+\mathrm i\), \(r=2\).<br><b>\(z=4+\mathrm i\):</b> \(|z-a|=|2|=2\) — auf dem Kreis.<br><b>\(z=2+2\mathrm i\):</b> \(|z-a|=|\mathrm i|=1\le2\) — in der Kreisscheibe.<br><b>\(z=2-2\mathrm i\):</b> \(|z-a|=|-3\mathrm i|=3\ge2\) — außerhalb.<br><b>Schräg liegende Punkte:</b> Abstand von \(5+5\mathrm i\) zu \(a\) ist \(|3+4\mathrm i|=\sqrt{9+16}=5\).` },

    { y:"def", n:R`Mittelsenkrechte und Halbebene`,
      b:R`Für \(a\ne b\) in \(\mathbb C\) ist \(\{z\in\mathbb C:\ |z-a|=|z-b|\}\) die Mittelsenkrechte von \(a\) und \(b\). Für \(c\in\mathbb R\) ist \(\{z\in\mathbb C:\ \operatorname{Re}z\ge c\}\) eine Halbebene: die senkrechte Gerade \(\operatorname{Re}z=c\) und alles rechts davon.`,
      w:R`\(|z-a|=|z-b|\) heißt: \(z\) ist von \(a\) und von \(b\) gleich weit entfernt. Zum Nachrechnen \(z=x+\mathrm iy\) einsetzen und beide Seiten quadrieren — \(x^2\) und \(y^2\) fallen weg, übrig bleibt eine Geradengleichung.`,
      viz:{ t:"ebene", x:[-1,5], y:[-1,4],
        flaechen:[{ x:[2,5], y:[-1,4], farbe:3 }],
        linien:[{ x:2, farbe:2 }],
        strecken:[{ von:[1,1], nach:[2,3], strich:true, text:"√5" }, { von:[3,1], nach:[2,3], strich:true, text:"√5" }],
        punkte:[{ x:1, y:1, text:"a = 1 + i", pos:"unten" }, { x:3, y:1, text:"b = 3 + i", pos:"unten" }, { x:2, y:3, text:"z = 2 + 3i", pos:"rechts" }],
        texte:[{ x:4.1, y:2, text:"Re z ≥ 2" }],
        cap:R`Die senkrechte Gerade \(\operatorname{Re}z=2\) ist die Mittelsenkrechte von \(a\) und \(b\): \(z=2+3\mathrm i\) liegt darauf und hat zu beiden den Abstand \(\sqrt5\). Getönt: die Halbebene \(\operatorname{Re}z\ge2\).` },
      ex:R`<b>Gegeben:</b> \(a=1+\mathrm i\), \(b=3+\mathrm i\). Gesucht: alle \(z=x+\mathrm iy\) mit \(|z-a|=|z-b|\).<br><b>Quadrieren:</b> \((x-1)^2+(y-1)^2=(x-3)^2+(y-1)^2\ \Leftrightarrow\ -2x+1=-6x+9\ \Leftrightarrow\ x=2\).<br><b>Ergebnis:</b> die senkrechte Gerade \(\operatorname{Re}z=2\), genau in der Mitte zwischen \(a\) und \(b\).<br><b>Probe mit \(z=2+3\mathrm i\):</b> \(|z-a|=|1+2\mathrm i|=\sqrt5\) und \(|z-b|=|-1+2\mathrm i|=\sqrt5\).<br><b>Halbebene:</b> \(\operatorname{Re}z\ge2\) enthält \(2+3\mathrm i\) und \(4\), aber nicht \(1+\mathrm i\) (Realteil \(1\)).` },

    { y:"rechnen", n:R`Rechenregeln der Konjugation`,
      b:R`Für \(z,w\in\mathbb C\):
\[\overline{z+w}=\bar z+\bar w,\qquad \overline{zw}=\bar z\,\bar w,\qquad z\bar z=|z|^2,\]
\[\operatorname{Re}z=\frac{z+\bar z}2,\qquad \operatorname{Im}z=\frac{z-\bar z}{2\mathrm i}.\]`,
      w:R`Konjugieren darf man in Summen und Produkten Stück für Stück. Mit \(z\) und \(\bar z\) lassen sich Real- und Imaginärteil ausdrücken, ohne \(z\) in \(x+\mathrm iy\) zu zerlegen.`,
      ex:R`<b>Gegeben:</b> \(z=1+2\mathrm i\), \(w=3+\mathrm i\), also \(zw=1+7\mathrm i\).<br><b>Produkt:</b> \(\overline{zw}=1-7\mathrm i\) und \(\bar z\,\bar w=(1-2\mathrm i)(3-\mathrm i)=3-\mathrm i-6\mathrm i+2\mathrm i^2=1-7\mathrm i\) — gleich.<br><b>Summe:</b> \(\overline{z+w}=\overline{4+3\mathrm i}=4-3\mathrm i=(1-2\mathrm i)+(3-\mathrm i)\).<br><b>Real- und Imaginärteil von \(z\):</b> \(\dfrac{z+\bar z}2=\dfrac22=1\) und \(\dfrac{z-\bar z}{2\mathrm i}=\dfrac{4\mathrm i}{2\mathrm i}=2\).` },

    { y:"rechnen", n:R`Dividieren`,
      b:R`Für \(z\ne0\) ist \(\dfrac1z=\dfrac{\bar z}{|z|^2}\). Einen Bruch rechnet man aus, indem man mit dem Konjugierten des Nenners erweitert:
\[\frac wz=\frac{w\,\bar z}{z\,\bar z}=\frac{w\,\bar z}{|z|^2}.\]`,
      w:R`Durch das Erweitern mit \(\bar z\) wird der Nenner zur reellen Zahl \(|z|^2\). Durch eine reelle Zahl teilt man dann Real- und Imaginärteil einzeln.`,
      ex:R`<b>Kehrwert:</b> \(\dfrac1{1+\mathrm i}=\dfrac{1-\mathrm i}{(1+\mathrm i)(1-\mathrm i)}=\dfrac{1-\mathrm i}{2}=\dfrac12-\dfrac12\,\mathrm i\).<br><b>Bruch:</b> \(\dfrac{2+3\mathrm i}{1+\mathrm i}=\dfrac{(2+3\mathrm i)(1-\mathrm i)}{2}=\dfrac{2-2\mathrm i+3\mathrm i-3\mathrm i^2}{2}=\dfrac{5+\mathrm i}{2}\).<br><b>Probe:</b> \(\dfrac{5+\mathrm i}2\cdot(1+\mathrm i)=\dfrac{5+5\mathrm i+\mathrm i+\mathrm i^2}{2}=\dfrac{4+6\mathrm i}{2}=2+3\mathrm i\).` },

    { y:"satz", n:R`Betragsregeln`, tk:["komplbetrag"],
      b:R`Für \(z,w\in\mathbb C\) und \(n\in\mathbb N\) gilt:<br><b>Produkt:</b> \(|zw|=|z|\,|w|\), also \(|z^n|=|z|^n\).<br><b>Dreiecksungleichung:</b> \(|z+w|\le|z|+|w|\) und \(\big||z|-|w|\big|\le|z-w|\).<br><b>Teile:</b> \(|\operatorname{Re}z|\le|z|\), \(\ |\operatorname{Im}z|\le|z|\), \(\ |\bar z|=|z|\).`,
      w:R`Mit dem Produkt verträgt sich der Betrag exakt, mit der Summe nur als Abschätzung nach oben. Weil \(\mathbb C\) nicht angeordnet ist, schätzt man komplexe Zahlen immer über ihre Beträge ab.`,
      viz:{ t:"ebene", x:[-1,5], y:[-1,4],
        strecken:[{ von:[0,0], nach:[3,1], pfeil:true, text:"z", farbe:1 }, { von:[3,1], nach:[4,3], pfeil:true, text:"w", farbe:2 }, { von:[0,0], nach:[4,3], pfeil:true, text:"z + w", farbe:4 }],
        punkte:[{ x:4, y:3, text:"4 + 3i", pos:"rechts" }],
        cap:R`Dreiecksungleichung mit \(z=3+\mathrm i\), \(w=1+2\mathrm i\): Die Seite \(z+w\) hat die Länge \(5\), die beiden anderen Seiten zusammen \(\sqrt{10}+\sqrt5\approx5{,}40\).` },
      ex:R`<b>Gegeben:</b> \(z=3+\mathrm i\), \(w=1+2\mathrm i\), also \(|z|=\sqrt{10}\), \(|w|=\sqrt5\).<br><b>Produkt:</b> \(zw=3+6\mathrm i+\mathrm i+2\mathrm i^2=1+7\mathrm i\) und \(|zw|=\sqrt{1+49}=\sqrt{50}=\sqrt{10}\cdot\sqrt5\).<br><b>Potenz:</b> \(|(1+\mathrm i)^4|=|1+\mathrm i|^4=(\sqrt2)^4=4\), ohne die Potenz auszurechnen. Probe: \((1+\mathrm i)^2=2\mathrm i\), \((2\mathrm i)^2=-4\).<br><b>Summe:</b> \(z+w=4+3\mathrm i\) und \(|z+w|=5\le\sqrt{10}+\sqrt5\approx3{,}16+2{,}24=5{,}40\).<br><b>Teile:</b> \(|\operatorname{Re}z|=3\le\sqrt{10}\approx3{,}16\) und \(|\operatorname{Im}z|=1\le\sqrt{10}\).` },

    { y:"rechnen", n:R`Quadratische Gleichungen: p-q-Formel in ℂ`, tk:["pq"],
      b:R`Gegeben \(z^2+pz+q=0\) mit \(p,q\in\mathbb R\). Setze \(D:=\big(\tfrac p2\big)^2-q\). Die Lösungen in \(\mathbb C\) sind<br>für \(D\ge0\): \(\ z=-\tfrac p2\pm\sqrt D\),<br>für \(D < 0\): \(\ z=-\tfrac p2\pm\mathrm i\sqrt{-D}\).<br>Grundlage: quadratische Ergänzung und \(w^2=c^2\Leftrightarrow w=\pm c\).`,
      w:R`In \(\mathbb C\) hat jede solche Gleichung Lösungen. Ist \(D\) negativ, zieht man die Wurzel aus der positiven Zahl \(-D\) und schreibt \(\mathrm i\) davor; die beiden Lösungen sind dann zueinander konjugiert.`,
      viz:{ t:"ebene", x:[-2,4], y:[-3,3],
        strecken:[{ von:[1,-2], nach:[1,2], strich:true, farbe:2 }],
        punkte:[{ x:1, y:2, text:"1 + 2i", pos:"rechts" }, { x:1, y:-2, text:"1 − 2i", pos:"rechts" }],
        cap:R`Die Lösungen \(1\pm2\mathrm i\) von \(z^2-2z+5=0\): beide über bzw. unter \(-\tfrac p2=1\), spiegelbildlich zur reellen Achse.` },
      ex:R`<b>Fall \(D < 0\):</b> \(z^2-2z+5=0\), also \(p=-2\), \(q=5\). \(D=(-1)^2-5=-4\). Lösungen: \(z=1\pm\mathrm i\sqrt4=1\pm2\mathrm i\).<br><b>Probe:</b> \((1+2\mathrm i)^2=1+4\mathrm i+4\mathrm i^2=-3+4\mathrm i\), also \((-3+4\mathrm i)-2(1+2\mathrm i)+5=-3+4\mathrm i-2-4\mathrm i+5=0\).<br><b>Fall \(D\ge0\):</b> \(z^2-2z-3=0\), also \(p=-2\), \(q=-3\). \(D=(-1)^2+3=4\). Lösungen: \(z=1\pm2\), also \(z=3\) oder \(z=-1\).` },

    { y:"rechnen", n:R`Faktor abspalten`, tk:["faktor"],
      b:R`Für alle \(z\in\mathbb C\) gilt
\[z^3-1=(z-1)(z^2+z+1)\qquad\text{und}\qquad z^3+1=(z+1)(z^2-z+1)\]
— die geometrische Summe rückwärts gelesen. Ein Produkt ist genau dann \(0\), wenn ein Faktor \(0\) ist: So zerfällt \(z^3=1\) bzw. \(z^3=-1\) in eine lineare und eine quadratische Gleichung.`,
      w:R`Kennt man eine Lösung (hier \(z=1\) bzw. \(z=-1\)), spaltet man den zugehörigen Linearfaktor ab. Übrig bleibt eine quadratische Gleichung für die p-q-Formel.`,
      viz:{ t:"ebene", x:[-1.8,1.8], y:[-1.5,1.5],
        kreise:[{ x:0, y:0, r:1, strich:true, farbe:2 }],
        punkte:[{ x:1, y:0 }, { x:-0.5, y:0.866 }, { x:-0.5, y:-0.866 }],
        texte:[{ x:1.25, y:0.18, text:"1" }, { x:-1.05, y:1.15, text:"−½ + ½√3·i" }, { x:-1.05, y:-1.15, text:"−½ − ½√3·i" }],
        cap:R`Die drei Lösungen von \(z^3=1\) liegen auf dem Einheitskreis \(|z|=1\).` },
      ex:R`<b>Nachrechnen:</b> \((z-1)(z^2+z+1)=z^3+z^2+z-z^2-z-1=z^3-1\).<br><b>Gleichung \(z^3=1\):</b> \((z-1)(z^2+z+1)=0\), also \(z=1\) oder \(z^2+z+1=0\).<br><b>p-q-Formel</b> mit \(p=q=1\): \(D=\tfrac14-1=-\tfrac34\), also \(z=-\tfrac12\pm\mathrm i\sqrt{\tfrac34}=-\tfrac12\pm\mathrm i\,\tfrac{\sqrt3}2\).<br><b>Ebenso \(z^3=-1\):</b> \((z+1)(z^2-z+1)=0\), also \(z=-1\) oder \(z=\tfrac12\pm\mathrm i\,\tfrac{\sqrt3}2\).` },

    { y:"technik", n:R`Substitution`, tk:["substitution"],
      b:R`Kommt \(z\) in einer Gleichung nur in Potenzen von \(z^k\) vor (z. B. nur \(z^4\) und \(z^2\)), dann:<br><b>1.</b> \(w:=z^k\) setzen,<br><b>2.</b> die einfachere Gleichung in \(w\) lösen,<br><b>3.</b> für <i>jede</i> Lösung \(w\) die Gleichung \(z^k=w\) zurückrechnen.`,
      w:R`Aus einer Gleichung hohen Grades werden zwei leichtere Schritte: erst eine quadratische Gleichung in \(w\), dann einfache Gleichungen \(z^k=w\).`,
      viz:{ t:"ebene", x:[-2,2], y:[-1.5,1.5],
        kreise:[{ x:0, y:0, r:1, strich:true }],
        strecken:[{ von:[1,0], nach:[0.5,0.866] }, { von:[0.5,0.866], nach:[-0.5,0.866] }, { von:[-0.5,0.866], nach:[-1,0] }, { von:[-1,0], nach:[-0.5,-0.866] }, { von:[-0.5,-0.866], nach:[0.5,-0.866] }, { von:[0.5,-0.866], nach:[1,0] }],
        punkte:[{ x:1, y:0, farbe:1 }, { x:-0.5, y:0.866, farbe:1 }, { x:-0.5, y:-0.866, farbe:1 }, { x:-1, y:0, farbe:2 }, { x:0.5, y:0.866, farbe:2 }, { x:0.5, y:-0.866, farbe:2 }],
        texte:[{ x:1.25, y:0.18, text:"1" }, { x:-1.3, y:0.18, text:"−1" }, { x:1.05, y:1.15, text:"½ + ½√3·i" }, { x:-1.05, y:1.15, text:"−½ + ½√3·i" }, { x:-1.05, y:-1.15, text:"−½ − ½√3·i" }, { x:1.05, y:-1.15, text:"½ − ½√3·i" }],
        cap:R`Die sechs Lösungen von \(z^6=1\) bilden ein regelmäßiges Sechseck auf dem Einheitskreis. Gleiche Farbe = gleicher Wert von \(w=z^3\): drei Ecken lösen \(z^3=1\), die anderen drei \(z^3=-1\).` },
      ex:R`<b>Gegeben:</b> \(z^4+3z^2-4=0\). Mit \(w:=z^2\) wird daraus \(w^2+3w-4=0\).<br><b>In \(w\) lösen</b> (p-q-Formel, \(D=\tfrac94+4=\tfrac{25}4\)): \(w=-\tfrac32\pm\tfrac52\), also \(w=1\) oder \(w=-4\).<br><b>Zurückrechnen:</b> \(z^2=1\Leftrightarrow z=\pm1\) und \(z^2=-4\Leftrightarrow z=\pm2\mathrm i\). Vier Lösungen: \(1,\ -1,\ 2\mathrm i,\ -2\mathrm i\).<br><b>Zweites Beispiel \(z^6=1\)</b> (Bild): Mit \(w=z^3\) ist \(w^2=1\), also \(z^3=1\) oder \(z^3=-1\). Faktor abspalten liefert die sechs Lösungen \(\pm1\) und \(\pm\tfrac12\pm\mathrm i\,\tfrac{\sqrt3}2\) — die Ecken eines regelmäßigen Sechsecks auf dem Einheitskreis.` }
  ],
  fallen:[
    R`In \(\mathbb C\) gibt es kein \( < \): nie \(z < w\) schreiben, nur Beträge vergleichen.`,
    R`\(|z|^2=z\bar z\), nicht \(z^2\): für \(z=\mathrm i\) ist \(|z|^2=1\), aber \(z^2=-1\).`,
    R`\(\sqrt{\ }\) ist nur für reelle Zahlen \(\ge0\) erklärt — \(\mathrm i\sqrt{-D}\) schreiben, nicht \(\sqrt D\) mit negativem \(D\).`,
    R`\(\operatorname{Im}z\) ist eine reelle Zahl: für \(z=3+2\mathrm i\) ist \(\operatorname{Im}z=2\), nicht \(2\mathrm i\).`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["C1"] = {
  kern:R`\(a_n\to a^*\) bedeutet: Egal wie klein die Toleranz \(\varepsilon\) ist, ab einem Index \(N_\varepsilon\) liegen <b>alle</b> Folgenglieder näher als \(\varepsilon\) am Grenzwert. Es zählt nur das Verhalten weit hinten; endlich viele Glieder sind egal.`,
  items:[
    { y:"def", n:R`Folge`,
      b:R`Eine Folge ist eine Abbildung \(\mathbb N\to\mathbb R\) bzw. \(\mathbb N\to\mathbb C\), \(n\mapsto a_n\). Man schreibt \((a_n)\). Die Folge darf auch erst ab einem Index \(n_0\) beginnen.`,
      w:R`Zu jedem Index \(n\) gehört genau eine Zahl \(a_n\), das \(n\)-te Folgenglied.`,
      viz:{ t:"folge", a:"1/n", n:[1,10], y:[-0.1,1.1], achsen:["n","aₙ"],
        cap:R`Über jedem Index \(n\) liegt ein Punkt in der Höhe \(a_n=\frac1n\): \(a_1=1\), \(a_2=\frac12\), \(a_3=\frac13\), …` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac1n\) für \(n\ge1\) (Start bei \(n_0=1\), weil \(\frac10\) nicht erklärt ist).<br><b>Glieder:</b> \(a_1=1,\ a_2=\frac12,\ a_3=\frac13,\ a_4=\frac14,\dots\)<br><b>Komplexe Folge:</b> \(a_n=i^n\) für \(n\ge0\): \(1,\ i,\ -1,\ -i,\ 1,\dots\)` },

    { y:"def", n:R`Beschränkte Folge`,
      b:R`Eine Folge \((a_n)\) heißt beschränkt, wenn es eine reelle Zahl \(C\) gibt mit \(|a_n|\le C\) für alle \(n\).`,
      w:R`Eine einzige Schranke \(C\) passt für alle Glieder gleichzeitig. Reelle Glieder liegen dann alle zwischen \(-C\) und \(C\).`,
      viz:{ t:"folge", a:"pow(-1,n)", n:[0,12], y:[-1.7,1.7],
        linien:[{ y:1, text:"C = 1", farbe:4, strich:true }, { y:-1, text:"−C = −1", farbe:4, strich:true }], achsen:["n","aₙ"],
        cap:R`Die Glieder von \(a_n=(-1)^n\) springen zwischen \(1\) und \(-1\). Keines liegt außerhalb der Linien \(\pm C\) mit \(C=1\).` },
      ex:R`<b>Gegeben:</b> \(a_n=(-1)^n\), also \(1,\ -1,\ 1,\ -1,\dots\)<br><b>Prüfung:</b> \(|a_n|=1\le1\) für alle \(n\).<br><b>Ergebnis:</b> beschränkt mit \(C=1\) (auch \(C=2\) wäre eine Schranke).<br><b>Nicht beschränkt:</b> \(a_n=n\). Zu jedem \(C\) gibt es ein \(n>C\), also \(|a_n|>C\).` },

    { y:"def", n:R`Konvergenz (ε-N)`, tk:["konvdef"],
      b:R`\[a_n\to a^*\ :\Leftrightarrow\ \forall\varepsilon>0\ \exists N_\varepsilon\in\mathbb N\ \forall n\ge N_\varepsilon:\ |a_n-a^*| < \varepsilon\]
      Dann heißt \(a^*\) Grenzwert der Folge, geschrieben \(\lim_{n\to\infty}a_n=a^*\). Divergent heißt: nicht konvergent.`,
      w:R`Egal wie klein die Toleranz \(\varepsilon\) ist: Ab einem Index \(N_\varepsilon\) liegen <b>alle</b> Glieder näher als \(\varepsilon\) an \(a^*\). Der Index \(N_\varepsilon\) darf von \(\varepsilon\) abhängen.`,
      viz:{ t:"folge", a:"1/n", n:[1,15], y:[-0.4,1.1], band:{ y:0, eps:0.3, text:"ε-Streifen, ε = 0,3" }, ab:{ n:4, text:"ab N = 4" }, achsen:["n","aₙ"],
        cap:R`Ab \(N=4\) liegen alle Punkte von \(a_n=\frac1n\) im Streifen von \(-0{,}3\) bis \(0{,}3\) um den Grenzwert \(0\). Nur \(a_1,a_2,a_3\) liegen nicht darin.` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac1n\), \(a^*=0\), \(\varepsilon=0{,}3\).<br><b>Prüfung:</b> \(\frac13\approx0{,}33\) ist noch zu groß, aber \(\frac14=0{,}25 < 0{,}3\). Für alle \(n\ge4\) gilt \(\big|\frac1n-0\big|=\frac1n\le\frac14 < 0{,}3\). Also passt \(N=4\).<br><b>Kleineres ε:</b> Für \(\varepsilon=0{,}01\) passt \(N=101\), denn \(\frac1n\le\frac1{101} < 0{,}01\) für \(n\ge101\).<br><b>Ergebnis:</b> Zu jedem \(\varepsilon\) findet man so ein \(N\) (allgemein im Baustein „Rezept: ε-N-Beweis“), also \(\frac1n\to0\).` },

    { y:"def", n:R`Nullfolge`,
      b:R`Eine Nullfolge ist eine Folge mit Grenzwert \(0\). Damit gilt: \(a_n\to a^*\) genau dann, wenn \((a_n-a^*)\) eine Nullfolge ist.`,
      w:R`Konvergenz gegen \(a^*\) heißt: Der Abstand \(|a_n-a^*|\) geht gegen \(0\). So wird jede Grenzwertfrage zu einer Frage über eine Nullfolge.`,
      viz:{ t:"folge", folgen:[{ a:"(n+1)/n", text:"aₙ = (n+1)/n", farbe:1 }, { a:"1/n", text:"aₙ − 1 = 1/n", farbe:2 }], n:[1,12], y:[-0.3,2.2],
        linien:[{ y:1, text:"a* = 1", farbe:4, strich:true }], achsen:["n","Wert"],
        cap:R`Die untere Punktreihe \((a_n-1)\) ist die obere, um \(1\) nach unten geschoben. Sie läuft gegen \(0\), also läuft die obere gegen \(1\).` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac{n+1}{n}\), Vermutung \(a^*=1\).<br><b>Rechnung:</b> \(a_n-1=\frac{n+1}{n}-\frac nn=\frac1n\), und \(\big(\frac1n\big)\) ist eine Nullfolge.<br><b>Ergebnis:</b> \(a_n\to1\). Zahlen: \(a_1=2,\ a_2=\frac32,\ a_3=\frac43\); die Abstände zu \(1\) sind \(1,\ \frac12,\ \frac13\).` },

    { y:"satz", n:R`Der Grenzwert ist eindeutig`,
      b:R`Eine Folge hat höchstens einen Grenzwert: Aus \(a_n\to a\) und \(a_n\to b\) folgt \(a=b\).`,
      w:R`Deshalb darf man von <i>dem</i> Grenzwert sprechen und \(\lim_{n\to\infty}a_n\) schreiben.`,
      ex:R`<b>Gegeben:</b> \(a_n=\frac1n\to0\). Kann auch \(2\) ein Grenzwert sein?<br><b>Prüfung:</b> Für alle \(n\ge1\) ist \(\frac1n\le1\), also \(\big|\frac1n-2\big|=2-\frac1n\ge1\).<br><b>Ergebnis:</b> Kein einziges Glied liegt näher als \(\varepsilon=1\) an \(2\). Also ist \(2\) kein Grenzwert.<br>Allgemein nimmt man als \(\varepsilon\) den halben Abstand der beiden Kandidaten (Baustein „ε geschickt wählen“).` },

    { y:"satz", n:R`Konvergent ⇒ beschränkt`, tk:["konvbeschr"],
      b:R`Jede konvergente Folge ist beschränkt. Umgekehrt gelesen: Eine unbeschränkte Folge divergiert.`,
      w:R`Ab einem Index liegen alle Glieder nahe am Grenzwert. Davor stehen nur endlich viele Glieder, und endlich viele Zahlen haben einen größten Betrag.`,
      viz:{ t:"folge", a:"5/(2*n)", n:[1,12], y:[-1.4,3], band:{ y:0, eps:1, text:"Streifen um 0, ε = 1" }, ab:{ n:3, text:"ab N = 3" },
        linien:[{ y:2.5, text:"C = 5/2", farbe:4, strich:true }], achsen:["n","aₙ"],
        cap:R`Ab \(N=3\) liegen alle Punkte von \(a_n=\frac{5}{2n}\) im Streifen um \(0\). Davor gibt es nur \(a_1\) und \(a_2\); das größte Glied \(a_1=\frac52\) liefert die Schranke \(C\).` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac{5}{2n}\to0\). Nimm \(\varepsilon=1\).<br><b>Prüfung:</b> Für \(n\ge3\) ist \(|a_n|=\frac{5}{2n}\le\frac56 < 1\). Davor stehen nur \(a_1=\frac52\) und \(a_2=\frac54\).<br><b>Ergebnis:</b> \(|a_n|\le C=\max\{\frac52,\frac54,1\}=\frac52\) für alle \(n\).<br><b>Umkehrung:</b> \(a_n=n\) ist unbeschränkt, also divergent.` },

    { y:"satz", n:R`Nur das Ende zählt`,
      b:R`\(a_n\to a^*\) gilt genau dann, wenn für jedes \(\varepsilon>0\) nur für endlich viele \(n\) gilt: \(|a_n-a^*|\ge\varepsilon\).`,
      w:R`Außerhalb jedes Streifens um \(a^*\) dürfen nur endlich viele Glieder liegen. Dass unendlich viele Glieder nahe bei \(a^*\) liegen, reicht nicht.`,
      viz:{ t:"folge", a:"pow(-1,n)", n:[0,12], y:[-1.7,1.9], band:{ y:1, eps:0.5, text:"Streifen um 1, ε = ½" },
        teil:[{ wenn:"n%2==1", text:"ungerade n: außerhalb", farbe:4 }], achsen:["n","aₙ"],
        cap:R`Bei \(a_n=(-1)^n\) liegt jeder zweite Punkt außerhalb des Streifens um \(1\). Das sind unendlich viele, also ist \(1\) kein Grenzwert.` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac1n\), \(a^*=0\), \(\varepsilon=0{,}3\).<br><b>Prüfung:</b> \(\frac1n\ge0{,}3\) gilt nur für \(n=1,2,3\). Drei Glieder liegen außerhalb, alle anderen im Streifen.<br><b>Kein Grenzwert:</b> \(a_n=(-1)^n\), Kandidat \(a^*=1\), \(\varepsilon=\frac12\). Für jedes ungerade \(n\) ist \(|a_n-1|=|-1-1|=2\ge\frac12\). Unendlich viele Glieder liegen außerhalb, also ist \(1\) kein Grenzwert.` },

    { y:"satz", n:R`Verschieben ändert den Grenzwert nicht`, tk:["indexshift"],
      b:R`\((a_n)\) und \((a_{n+1})\) haben dasselbe Konvergenzverhalten und denselben Grenzwert. Allgemein: Endlich viele Glieder wegzulassen oder abzuändern ändert weder die Konvergenz noch den Grenzwert.`,
      w:R`Für den Grenzwert zählt nur das Verhalten weit hinten. Wichtig bei rekursiven Folgen: Aus \(a_n\to a^*\) folgt auch \(a_{n+1}\to a^*\).`,
      viz:{ t:"folge", folgen:[{ a:"1/n", text:"aₙ = 1/n", farbe:1 }, { a:"1/(n+1)", text:"aₙ₊₁ = 1/(n+1)", farbe:2 }], n:[1,12], y:[-0.1,1.1], achsen:["n","Wert"],
        cap:R`Die Punkte von \((a_{n+1})\) sind die Punkte von \((a_n)\), um einen Index nach links gerückt. Beide Reihen laufen gegen \(0\).` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac1n\to0\) und die verschobene Folge \(b_n=a_{n+1}=\frac1{n+1}\), also \(\frac12,\ \frac13,\ \frac14,\dots\)<br><b>Prüfung</b> mit \(\varepsilon=0{,}3\): \(a_n\) liegt ab \(n=4\) im Streifen um \(0\), \(b_n\) schon ab \(n=3\) (denn \(b_3=a_4=\frac14\)).<br><b>Ergebnis:</b> auch \(b_n\to0\).` },

    { y:"satz", n:R`Geometrische Folge zⁿ`,
      b:R`Für \(z\in\mathbb C\) gilt: Ist \(|z| < 1\), dann \(z^n\to0\). Ist \(z=1\), dann \(z^n\to1\). In allen anderen Fällen divergiert \((z^n)\).`,
      w:R`Bei Betrag kleiner \(1\) schrumpfen die Potenzen gegen \(0\). Bei Betrag größer \(1\) ist die Folge unbeschränkt. Bei Betrag genau \(1\) konvergiert sie nur für \(z=1\).`,
      viz:{ t:"ebene", x:[-1.5,1.5], y:[-1.2,1.2],
        kreise:[{ x:0, y:0, r:1, voll:false, strich:true, text:"|z| = 1", farbe:2 }],
        punkte:[{ x:0.5, y:0.5, text:"z", pos:"rechts" }, { x:0, y:0.5, text:"z²", pos:"rechts" }, { x:-0.25, y:0.25, text:"z³", pos:"oben" }, { x:-0.25, y:0, text:"z⁴", pos:"oben" },
                { x:-0.125, y:-0.125, text:"" }, { x:0, y:-0.125, text:"" }],
        cap:R`Die Potenzen von \(z=\frac{1+i}{2}\) liegen innerhalb des Einheitskreises (gestrichelt) und laufen in einer Spirale auf \(0\) zu. Die beiden Punkte ohne Namen sind \(z^5\) und \(z^6\).` },
      ex:R`<b>Betrag kleiner 1:</b> \(z=\frac12\) gibt \(1,\ \frac12,\ \frac14,\ \frac18,\dots\to0\).<br><b>Komplex:</b> \(z=\frac{1+i}{2}\) hat \(|z|^2=\frac14+\frac14=\frac12\), also \(|z| < 1\). Es ist \(z^2=\frac i2\), \(z^4=-\frac14\), \(z^8=\frac1{16}\): \(z^n\to0\).<br><b>Divergent:</b> \(z=2\) gibt \(1,2,4,8,\dots\) (unbeschränkt). \(z=-1\) gibt \(1,-1,1,-1,\dots\) und \(z=i\) gibt \(1,i,-1,-i,1,\dots\) (Betrag \(1\), aber \(z\ne1\)).` },

    { y:"technik", n:R`Rezept: ε-N-Beweis`,
      b:R`<b>1.</b> \(|a_n-a^*|\) vereinfachen und nach oben durch etwas Einfaches abschätzen, z. B. \(\frac cn\).<br><b>2.</b> \(\frac cn < \varepsilon\) nach \(n\) auflösen: \(n>\frac c\varepsilon\).<br><b>3.</b> \(N_\varepsilon\) mit Archimedes wählen: eine natürliche Zahl \(N_\varepsilon>\frac c\varepsilon\).<br><b>4.</b> Aufschreiben: „Sei \(\varepsilon>0\). Wähle \(N_\varepsilon\) … Dann gilt für alle \(n\ge N_\varepsilon\) …“`,
      w:R`Erst rückwärts ausrechnen, wie groß \(n\) sein muss. Dann den Beweis vorwärts aufschreiben: erst \(\varepsilon\), dann \(N_\varepsilon\), dann die Abschätzung.`,
      ex:R`<b>Behauptung:</b> \(\frac1n\to0\).<br><b>Beweis:</b> Sei \(\varepsilon>0\). Nach Archimedes gibt es \(N\in\mathbb N^*\) mit \(N>\frac1\varepsilon\). Für \(n\ge N\) gilt \(\big|\frac1n-0\big|=\frac1n\le\frac1N < \varepsilon\).<br><b>Mit Abschätzen:</b> \(a_n=\frac{2n}{n+1}\), \(a^*=2\). Es ist \(|a_n-2|=\frac{2}{n+1} < \frac2n\), und \(\frac2n < \varepsilon\) gilt für \(n>\frac2\varepsilon\). Wähle also \(N>\frac2\varepsilon\).<br><b>Probe</b> mit \(\varepsilon=0{,}1\): \(N=21\) und \(|a_{21}-2|=\frac{2}{22}=\frac1{11}\approx0{,}09 < 0{,}1\).` },

    { y:"technik", n:R`ε geschickt wählen`, tk:["epswahl"],
      b:R`Die Konvergenz-Definition gilt für <b>jedes</b> \(\varepsilon>0\). Man darf also ein passendes einsetzen:<br><b>(a) Toleranz aufteilen:</b> Sind zwei Teile abzuschätzen, verlangt man für jeden Teil \(\frac\varepsilon2\); zusammen bleibt man unter \(\varepsilon\).<br><b>(b) ε festlegen:</b> passend zur Aufgabe, z. B. \(\varepsilon:=\frac{|a-b|}{2}\), der halbe Abstand zweier Punkte \(a\ne b\). Dann haben die ε-Umgebungen von \(a\) und \(b\) keinen gemeinsamen Punkt.`,
      w:R`Man sucht sich das \(\varepsilon\) aus, mit dem die Rechnung am Ende genau aufgeht.`,
      viz:{ t:"strahl", x:[-1.6,3.6], ticks:[-1,0,1,2,3],
        intervalle:[{ a:-1, b:1, l:"(", r:")", text:"ε-Umgebung von 0", farbe:1, zeile:0 }, { a:1, b:3, l:"(", r:")", text:"ε-Umgebung von 2", farbe:2, zeile:1 }],
        cap:R`Zu (b): Mit \(\varepsilon=1\), dem halben Abstand von \(0\) und \(2\), stoßen die Umgebungen \((-1,1)\) und \((1,3)\) bei \(1\) nur aneinander. Die \(1\) gehört zu keiner von beiden, es gibt keinen gemeinsamen Punkt.` },
      ex:R`<b>(a) Gegeben:</b> \(a_n\to a\), \(b_n\to b\). Ab \(N_1\) ist \(|a_n-a| < \frac\varepsilon2\), ab \(N_2\) ist \(|b_n-b| < \frac\varepsilon2\). Für \(n\ge\max\{N_1,N_2\}\): \[|(a_n+b_n)-(a+b)|\le|a_n-a|+|b_n-b| < \tfrac\varepsilon2+\tfrac\varepsilon2=\varepsilon\] Mit \(\varepsilon=0{,}1\): jeder Teil unter \(0{,}05\), zusammen unter \(0{,}1\).<br><b>(b) Gegeben:</b> \(a=0\), \(b=2\). Wähle \(\varepsilon:=\frac{|0-2|}{2}=1\). Die Umgebungen \((-1,1)\) und \((1,3)\) haben keinen gemeinsamen Punkt.<br><b>Ergebnis:</b> Kein Folgenglied liegt zugleich näher als \(1\) an \(0\) und näher als \(1\) an \(2\). Eine Folge kann also nicht gegen \(0\) und gegen \(2\) konvergieren.` },

    { y:"technik", n:R`Divergenz zeigen`,
      b:R`Drei Wege:<br><b>1.</b> Die Folge ist unbeschränkt.<br><b>2.</b> Zwei Teilfolgen haben verschiedene Grenzwerte.<br><b>3.</b> Man nimmt einen Grenzwert an und führt das zum Widerspruch.`,
      w:R`Divergent heißt: Keine Zahl \(a^*\) erfüllt die Konvergenz-Definition. Meist genügt einer der drei Wege.`,
      ex:R`<b>Weg 1:</b> \(a_n=n\) ist unbeschränkt, also divergent.<br><b>Weg 2:</b> \(a_n=(-1)^n\). Für gerade \(n\) ist \(a_n=1\), für ungerade \(n\) ist \(a_n=-1\). Die eine Teilfolge geht gegen \(1\), die andere gegen \(-1\), also divergent.<br><b>Weg 3:</b> Angenommen \((-1)^n\to a\). Zu \(\varepsilon=1\) gäbe es ein \(N\) mit \(|a_n-a| < 1\) für alle \(n\ge N\). Dann wäre \[2=|a_N-a_{N+1}|\le|a_N-a|+|a-a_{N+1}| < 1+1=2\] Widerspruch.` }
  ],
  fallen:[
    R`Erst \(\varepsilon\), dann \(N\): \(N\) darf von \(\varepsilon\) abhängen, aber nie von \(n\).`,
    R`„Kommt dem Wert immer wieder nahe“ reicht nicht — das beschreibt nur einen Häufungspunkt.`,
    R`Beschränkt heißt noch nicht konvergent: \(((-1)^n)\).`,
    R`Ein einzelnes \(\varepsilon\) zu prüfen (etwa \(\varepsilon=0{,}1\)) ist noch kein Beweis: Die Bedingung muss für <b>jedes</b> \(\varepsilon>0\) gelten.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["C2"] = {
  kern:R`Grenzwerte rechnet man selten direkt mit \(\varepsilon\) aus: Man zerlegt die Folge in bekannte Bausteine und benutzt die Rechenregeln — oder klemmt sie zwischen zwei Folgen mit demselben Grenzwert ein. Als Bausteine genügen wenige Standardgrenzwerte wie \(\frac1n\to0\) und \(q^n\to0\).`,
  items:[
    { y:"satz", n:R`Grenzwertsätze`, tk:["grenzwertsaetze"],
      b:R`Aus \(a_n\to a\) und \(b_n\to b\) folgt \[a_n+b_n\to a+b,\qquad a_nb_n\to ab,\qquad c\,a_n\to ca\] für jede feste Zahl \(c\). Ist zusätzlich \(b\ne0\), dann gilt auch \(\frac{a_n}{b_n}\to\frac ab\) (der Quotient ist ab einem Index definiert).`,
      w:R`Summe, Produkt, Vielfaches und Quotient darf man gliedweise in den Grenzwert ziehen — aber nur, wenn beide Einzelfolgen konvergieren.`,
      viz:{ t:"folge", folgen:[{ a:"1+1/n", text:"aₙ", farbe:1 }, { a:"2+1/n", text:"bₙ", farbe:2 }, { a:"3+2/n", text:"aₙ + bₙ", farbe:3 }], n:[2,16], y:[0.6,4.3],
        linien:[{ y:1, text:"1", farbe:1, strich:true }, { y:2, text:"2", farbe:2, strich:true }, { y:3, text:"1 + 2 = 3", farbe:3, strich:true }],
        achsen:["n","Wert"],
        cap:R`Die Punkte von \(a_n=1+\frac1n\) laufen gegen 1, die von \(b_n=2+\frac1n\) gegen 2. Die Summe \(a_n+b_n\) läuft gegen \(1+2=3\).` },
      ex:R`<b>Gegeben:</b> \(a_n=1+\frac1n\to1\) und \(b_n=2+\frac1n\to2\) (für \(n\ge1\)).<br><b>Summe:</b> \(a_n+b_n=3+\frac2n\to3=1+2\).<br><b>Produkt:</b> \(a_nb_n=2+\frac3n+\frac1{n^2}\to2=1\cdot2\).<br><b>Quotient:</b> \(\frac{a_n}{b_n}\to\frac12\) — erlaubt, weil \(b=2\ne0\).<br><b>Keine Umkehrung:</b> \(a_n=(-1)^n\) und \(b_n=(-1)^{n+1}\) divergieren beide, aber \(a_n+b_n=0\) konvergiert.` },
    { y:"satz", n:R`Nullfolge mal beschränkt`,
      b:R`Ist \((a_n)\) eine Nullfolge und \((b_n)\) beschränkt, dann ist \((a_nb_n)\) eine Nullfolge.`,
      w:R`\((b_n)\) muss nicht konvergieren — eine Schranke \(|b_n|\le S\) genügt. In diesem Fall hilft der Grenzwertsatz für Produkte nicht weiter, dieser Satz aber schon.`,
      viz:{ t:"folge", folgen:[{ a:"2+pow(-1,n)", text:"bₙ", farbe:2 }, { a:"(2+pow(-1,n))/n", text:"aₙ·bₙ", farbe:1 }], n:[2,17], y:[-0.3,3.4],
        linien:[{ y:0, text:"Grenzwert 0", farbe:4, strich:true }],
        achsen:["n","Wert"],
        cap:R`\(b_n=2+(-1)^n\) springt zwischen 1 und 3 und konvergiert nicht. Das Produkt mit \(a_n=\frac1n\) läuft trotzdem gegen 0.` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac1n\) (Nullfolge) und \(b_n=2+(-1)^n\), ab \(n=1\) also \(1,3,1,3,\dots\) — beschränkt durch \(|b_n|\le3\), aber nicht konvergent.<br><b>Produkt:</b> \(a_nb_n=\frac{2+(-1)^n}{n}\) hat für \(n=1,2,3,4\) die Werte \(1,\ \frac32,\ \frac13,\ \frac34\).<br><b>Prüfung:</b> \(|a_nb_n|\le\frac3n\to0\).<br><b>Ergebnis:</b> \(a_nb_n\to0\).<br><b>Ohne „beschränkt“ falsch:</b> \(a_n=\frac1n\) und \(b_n=n^2\) geben \(a_nb_n=n\) — keine Nullfolge.` },
    { y:"satz", n:R`Betrag`,
      b:R`Aus \(a_n\to a\) folgt \(|a_n|\to|a|\).`,
      w:R`Der Betrag darf in den Grenzwert gezogen werden. Rückwärts gilt das im Allgemeinen nicht — außer beim Grenzwert 0: \(|a_n|\to0\) genau dann, wenn \(a_n\to0\).`,
      viz:{ t:"folge", folgen:[{ a:"-2+1/n", text:"aₙ", farbe:1 }, { a:"2-1/n", text:"|aₙ|", farbe:2 }], n:[1,15], y:[-2.5,2.5],
        linien:[{ y:-2, text:"Grenzwert −2", farbe:1, strich:true }, { y:2, text:"Grenzwert 2", farbe:2, strich:true }],
        achsen:["n","Wert"],
        cap:R`\(|a_n|\) ist das Spiegelbild von \(a_n=-2+\frac1n\) an der \(n\)-Achse und läuft gegen das Spiegelbild des Grenzwerts: \(|-2|=2\).` },
      ex:R`<b>Gegeben:</b> \(a_n=-2+\frac1n\to-2\) (für \(n\ge1\)).<br><b>Rechnung:</b> Alle \(a_n\) sind negativ, also \(|a_n|=2-\frac1n\).<br><b>Ergebnis:</b> \(|a_n|\to2=|-2|\).<br><b>Keine Umkehrung:</b> \(a_n=(-1)^n\) hat \(|a_n|=1\to1\), aber \((a_n)\) selbst divergiert.` },
    { y:"satz", n:R`Grenzwert erhält ≤ (Vergleich)`, tk:["grenzmono"],
      b:R`Sind \((a_n)\) und \((b_n)\) konvergent mit \(a_n\le b_n\) für alle \(n\), dann gilt \(\lim a_n\le\lim b_n\). Aus \(a_n < b_n\) folgt ebenfalls nur \(\le\). Insbesondere bleiben Schranken erhalten: Aus \(c\le a_n\le d\) für alle \(n\) folgt \(c\le\lim a_n\le d\).`,
      w:R`Ungleichungen zwischen Folgen gelten auch für die Grenzwerte — aber aus „echt kleiner“ wird im Grenzwert nur „kleiner oder gleich“.`,
      viz:{ t:"folge", folgen:[{ a:"1-1/n", text:"aₙ", farbe:1 }, { a:"1+1/n", text:"bₙ", farbe:2 }], n:[1,15], y:[-0.2,2.2],
        linien:[{ y:1, text:"Grenzwert 1", farbe:4, strich:true }],
        achsen:["n","Wert"],
        cap:R`Für jedes \(n\) liegt \(a_n=1-\frac1n\) echt unter \(b_n=1+\frac1n\) — trotzdem haben beide Folgen denselben Grenzwert 1.` },
      ex:R`<b>Gegeben:</b> \(a_n=1-\frac1n\) und \(b_n=1+\frac1n\) (für \(n\ge1\)).<br><b>Prüfung:</b> \(a_n < b_n\) für alle \(n\), denn \(b_n-a_n=\frac2n>0\).<br><b>Ergebnis:</b> \(\lim a_n=1\) und \(\lim b_n=1\), also \(\lim a_n\le\lim b_n\) — mit Gleichheit, nicht mit \( < \).<br><b>Schranke:</b> \(\frac1n>0\) für alle \(n\ge1\), aber \(\lim\frac1n=0\) erfüllt nur \(\ge0\), nicht \(>0\).` },
    { y:"satz", n:R`Quetschlemma`, tk:["quetsch"],
      b:R`Gilt \(a_n\le b_n\le c_n\) für alle \(n\) und haben die beiden äußeren Folgen denselben Grenzwert, \(a_n\to L\) und \(c_n\to L\), dann konvergiert auch \((b_n)\), und zwar \(b_n\to L\).`,
      w:R`Über \((b_n)\) muss man vorher nichts wissen: Die Konvergenz von \((b_n)\) ist Teil der Aussage, keine Voraussetzung. Häufigste Form: Aus \(|b_n|\le c_n\) und \(c_n\to0\) folgt \(b_n\to0\).`,
      viz:{ t:"graph", x:[0,10.8], y:[-1.25,1.25],
        kurven:[{ f:"1/x", farbe:2, von:1, bis:10, strich:true }, { f:"-1/x", farbe:3, von:1, bis:10, strich:true }],
        punkte:[{ x:1, y:-1, text:"b₁ = −1", pos:"rechts" }, { x:2, y:0.5, text:"" }, { x:3, y:-0.3333, text:"" }, { x:4, y:0.25, text:"" }, { x:5, y:-0.2, text:"" }, { x:6, y:0.1667, text:"" }, { x:7, y:-0.1429, text:"" }, { x:8, y:0.125, text:"" }, { x:9, y:-0.1111, text:"" }, { x:10, y:0.1, text:"" }],
        texte:[{ x:4.5, y:0.7, text:"Rand 1/n" }, { x:4.5, y:-0.7, text:"Rand −1/n" }],
        achsen:["n","bₙ"],
        cap:R`Die Punkte \(b_n=\frac{(-1)^n}{n}\) liegen zwischen den gestrichelten Rändern \(-\frac1n\) und \(\frac1n\). Beide Ränder laufen gegen 0, also auch \(b_n\).` },
      ex:R`<b>Gegeben:</b> \(b_n=\frac{(-1)^n}{n}\) für \(n\ge1\), also \(-1,\ \frac12,\ -\frac13,\ \frac14,\dots\)<br><b>Einklemmen:</b> \(-\frac1n\le\frac{(-1)^n}{n}\le\frac1n\).<br><b>Ränder:</b> \(-\frac1n\to0\) und \(\frac1n\to0\).<br><b>Ergebnis:</b> \(\frac{(-1)^n}{n}\to0\).<br><b>Kein Einklemmen:</b> \(-1\le(-1)^n\le1\) hilft nicht — die Ränder haben verschiedene Grenzwerte \(-1\) und \(1\).` },
    { y:"satz", n:R`Standard-Nullfolgen: 1/n und qⁿ`,
      b:R`\(\frac1n\to0\). Für jedes feste \(q\) mit \(|q| < 1\) gilt \(q^n\to0\).`,
      w:R`Auf diese beiden Nullfolgen führt man fast alles zurück. Bei \(q^n\) zählt nur der Betrag: \(|q| < 1\) reicht, auch für negatives \(q\).`,
      viz:{ t:"folge", folgen:[{ a:"1/n", text:"1/n", farbe:1 }, { a:"pow(0.5,n)", text:"(½)ⁿ", farbe:2 }], n:[1,12], y:[-0.1,1.1],
        linien:[{ y:0, text:"Grenzwert 0", farbe:4, strich:true }],
        achsen:["n","Wert"],
        cap:R`Beide Folgen laufen gegen 0 — \(\left(\frac12\right)^n\) viel schneller als \(\frac1n\).` },
      ex:R`<b>\(\frac1n\):</b> für \(n=1,2,3,4\) die Werte \(1,\ \frac12,\ \frac13,\ \frac14,\dots\to0\).<br><b>\(q=\frac12\):</b> \(\frac12,\ \frac14,\ \frac18,\ \frac1{16},\dots\to0\).<br><b>\(q=-\frac12\):</b> \(-\frac12,\ \frac14,\ -\frac18,\ \frac1{16},\dots\to0\), denn \(|q|=\frac12 < 1\).<br><b>Keine Nullfolge:</b> \(q=1\) gibt konstant \(1\); \(q=-1\) springt zwischen \(-1\) und \(1\); \(q=2\) gibt \(2,4,8,\dots\) (unbeschränkt).` },
    { y:"satz", n:R`Standardgrenzwert: n-te Wurzeln`,
      b:R`\(\sqrt[n]{a}\to1\) für jedes feste \(a>0\), und \(\sqrt[n]{n}\to1\).`,
      w:R`Die \(n\)-te Wurzel einer festen positiven Zahl liegt für große \(n\) beliebig nah bei 1 — und das gilt sogar für die wachsende Zahl \(n\) selbst.`,
      viz:{ t:"folge", folgen:[{ a:"pow(n,1/n)", text:"ⁿ√n", farbe:1 }, { a:"pow(0.5,1/n)", text:"ⁿ√½", farbe:2 }], n:[2,24], y:[0.6,1.6],
        linien:[{ y:1, text:"Grenzwert 1", farbe:4, strich:true }],
        achsen:["n","Wert"],
        cap:R`\(\sqrt[n]{n}\) kommt von oben, \(\sqrt[n]{\frac12}\) von unten — beide nähern sich der Linie 1.` },
      ex:R`<b>\(a=\frac12\):</b> \(\sqrt[2]{\tfrac12}\approx0{,}707\), \(\sqrt[3]{\tfrac12}\approx0{,}794\), \(\sqrt[4]{\tfrac12}\approx0{,}841\) — steigt gegen 1.<br><b>\(a=2\):</b> \(\sqrt[2]{2}\approx1{,}414\), \(\sqrt[3]{2}\approx1{,}260\), \(\sqrt[4]{2}\approx1{,}189\) — fällt gegen 1.<br><b>\(\sqrt[n]{n}\):</b> \(\sqrt[2]{2}\approx1{,}414\), \(\sqrt[3]{3}\approx1{,}442\), \(\sqrt[10]{10}\approx1{,}259\), \(\sqrt[100]{100}\approx1{,}047\) — fällt ab \(n=3\) gegen 1.<br><b>Nicht verwechseln:</b> \(\left(\frac12\right)^n\to0\), aber \(\sqrt[n]{\frac12}\to1\).` },
    { y:"satz", n:R`Standardgrenzwert: aⁿ/n!`,
      b:R`Für jedes feste \(a\) gilt \(\frac{a^n}{n!}\to0\).`,
      w:R`Die Fakultät wächst schneller als jede Potenz \(a^n\): Von Schritt zu Schritt wird der Bruch mit \(\frac{a}{n+1}\) multipliziert, und dieser Faktor wird beliebig klein.`,
      viz:{ t:"folge", werte:[1,2,2,1.3333,0.6667,0.2667,0.0889,0.0254,0.0063,0.0014,0.0003], n:[0,10], y:[-0.2,2.3],
        linien:[{ y:0, text:"Grenzwert 0", farbe:4, strich:true }],
        achsen:["n","2ⁿ/n!"],
        cap:R`\(\frac{2^n}{n!}\) steigt zuerst von 1 auf 2 und fällt dann rasch gegen 0.` },
      ex:R`<b>Gegeben:</b> \(a=2\), also \(x_n=\frac{2^n}{n!}\).<br><b>Werte</b> für \(n=0,\dots,6\): \(1,\ 2,\ 2,\ \frac43,\ \frac23,\ \frac4{15},\ \frac4{45}\).<br><b>Warum:</b> \(x_{n+1}=x_n\cdot\frac{2}{n+1}\). Ab \(n=2\) ist der Faktor höchstens \(\frac23\), also \(0\le x_n\le2\cdot\left(\frac23\right)^{n-2}\to0\).<br><b>Ergebnis:</b> \(\frac{2^n}{n!}\to0\), obwohl der Zähler \(2^n\) unbeschränkt wächst.` },
    { y:"technik", n:R`Brüche aus Polynomen`,
      b:R`Bei einem Bruch aus zwei Polynomen in \(n\): Zähler und Nenner durch die höchste Potenz von \(n\) teilen, die im Nenner vorkommt. Ist der Zählergrad höchstens so groß wie der Nennergrad, stehen danach nur noch Konstanten und Nullfolgen da, und die Grenzwertsätze liefern den Grenzwert.`,
      w:R`Das Ergebnis hängt nur von den Graden ab: Zählergrad kleiner — Grenzwert 0. Grade gleich — Quotient der Koeffizienten vor den höchsten Potenzen. Zählergrad größer — unbeschränkt, also divergent.`,
      viz:{ t:"tabelle", kopf:["Folge","Zählergrad","Nennergrad","Ergebnis"],
        zeilen:[[R`\(\dfrac{2n+1}{n^2+1}\)`,"1","2",R`\(\to0\)`],[R`\(\dfrac{3n^2+2n}{n^2+1}\)`,"2","2",R`\(\to\frac31=3\)`],[R`\(\dfrac{n^2}{n+1}\)`,"2","1","divergent"]],
        hervor:[3],
        cap:R`Drei Fälle: Zählergrad kleiner, gleich oder größer als der Nennergrad. Die mittlere Zeile ist das durchgerechnete Beispiel.` },
      ex:R`<b>Gegeben:</b> \(a_n=\frac{3n^2+2n}{n^2+1}\). Höchste Potenz im Nenner: \(n^2\).<br><b>Teilen und Grenzwertsätze:</b> \[\frac{3n^2+2n}{n^2+1}=\frac{3+\frac2n}{1+\frac1{n^2}}\ \to\ \frac{3+0}{1+0}=3\]<b>Probe:</b> \(a_{10}=\frac{320}{101}\approx3{,}17\) und \(a_{100}=\frac{30200}{10001}\approx3{,}02\).` }
  ],
  fallen:[
    R`Die Grenzwertsätze gelten nur, wenn die Einzelfolgen konvergieren — „\(\infty-\infty\)“ oder „\(0\cdot\infty\)“ sind keine Rechnung.`,
    R`Beim Quotienten muss der Grenzwert des Nenners \(\ne0\) sein.`,
    R`\(\frac1n>0\) für alle \(n\), aber der Grenzwert ist \(0\) — „\( > \)“ überlebt den Grenzübergang nicht.`,
    R`Beim Quetschlemma müssen beide Ränder denselben Grenzwert haben: \(-1\le(-1)^n\le1\) beweist nichts.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["C3"] = {
  kern:R`Eine monotone Folge kann nicht hin- und herspringen: Ist sie zusätzlich beschränkt, muss sie konvergieren — gegen ihr Supremum bzw. Infimum. So zeigt man Konvergenz, ohne den Grenzwert vorher zu kennen.`,
  items:[
    { y:"def", n:R`Monotonie`,
      b:R`\((a_n)\) heißt <b>monoton wachsend</b>, wenn \(a_{n+1}\ge a_n\) für alle \(n\), und <b>streng wachsend</b>, wenn \(a_{n+1} > a_n\) für alle \(n\). <b>Monoton fallend</b> bzw. <b>streng fallend</b>: \(a_{n+1}\le a_n\) bzw. \(a_{n+1} < a_n\) für alle \(n\).`,
      w:R`Jedes Glied ist mindestens so groß (bzw. höchstens so groß) wie sein Vorgänger — die Folge läuft nur in eine Richtung.`,
      viz:{ t:"folge", a:"1/(n+1)", n:[0,15], y:[-0.1,1.15], achsen:["n","aₙ"], cap:R`Die Punkte von \(a_n=\frac1{n+1}\) gehen Schritt für Schritt nach unten.` },
      ex:R`Gegeben \(a_n=\frac1{n+1}\): \(1,\ \frac12,\ \frac13,\ \frac14,\dots\)<br>Prüfung: \(n+2 > n+1\), also \(\frac1{n+2} < \frac1{n+1}\), d. h. \(a_{n+1} < a_n\).<br>Ergebnis: streng fallend.<br>Keine monotone Folge: \(a_n=(-1)^n\), denn \(1,-1,1,-1,\dots\) geht abwechselnd hoch und runter.` },

    { y:"technik", n:R`Monotonie nachweisen`,
      b:R`<b>Differenz:</b> Ist \(a_{n+1}-a_n\ge0\) für alle \(n\), ist \((a_n)\) wachsend (bei \(\le0\) fallend).<br><b>Quotient</b> (nur wenn alle \(a_n > 0\)): Ist \(\frac{a_{n+1}}{a_n}\ge1\) für alle \(n\), ist \((a_n)\) wachsend (bei \(\le1\) fallend).<br>Gilt die Ungleichung erst ab einem Index \(n_0\), ist die Folge ab \(n_0\) monoton.`,
      w:R`Man vergleicht ein Glied mit seinem Nachfolger — per Differenz mit 0 oder per Quotient mit 1.`,
      viz:{ t:"folge", werte:[1,2,2,1.333,0.667,0.267,0.089,0.025], n:[0,7], y:[-0.1,2.3], ab:{ n:1, text:"fallend ab n = 1" }, achsen:["n","aₙ"], cap:R`\(a_n=\frac{2^n}{n!}\): erst steigt die Folge, ab \(n=1\) fällt sie.` },
      ex:R`Gegeben \(a_n=\frac{2^n}{n!}\) (alle Glieder positiv): \(1,\ 2,\ 2,\ \frac43,\ \frac23,\dots\)<br>Quotient: \(\frac{a_{n+1}}{a_n}=\frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n}=\frac2{n+1}\le1\) für \(n\ge1\).<br>Ergebnis: \((a_n)\) ist ab \(n=1\) monoton fallend (wegen \(a_0=1 < 2=a_1\) aber nicht von Anfang an).` },

    { y:"satz", n:R`Monotoniekriterium`, tk:["monokonv"],
      b:R`Eine monotone Folge konvergiert genau dann, wenn sie beschränkt ist. Genauer:<br>Ist \((a_n)\) monoton wachsend und nach oben beschränkt, dann gilt \(\lim a_n=\sup\{a_n: n\in\mathbb N\}\).<br>Ist \((a_n)\) monoton fallend und nach unten beschränkt, dann gilt \(\lim a_n=\inf\{a_n: n\in\mathbb N\}\).`,
      w:R`Monoton und beschränkt reicht für Konvergenz — den Grenzwert muss man vorher nicht kennen.`,
      viz:{ t:"folge", a:"n/(n+1)", n:[0,20], y:[-0.1,1.15], linien:[{ y:1, text:"sup = 1", farbe:4, strich:true }], achsen:["n","aₙ"], cap:R`\(a_n=\frac n{n+1}\) steigt und kommt der Schranke 1 beliebig nahe.` },
      ex:R`Gegeben \(a_n=\frac n{n+1}\): \(0,\ \frac12,\ \frac23,\ \frac34,\dots\)<br>Wachsend: \(a_{n+1}-a_n=\frac{n+1}{n+2}-\frac n{n+1}=\frac1{(n+1)(n+2)} > 0\).<br>Beschränkt: \(a_n=1-\frac1{n+1} < 1\); und \(1\) ist die kleinste obere Schranke.<br>Ergebnis: \(\lim a_n=\sup\{a_n\}=1\).<br>Fallend: \(b_n=\frac1{n+1}\) ist fallend, nach unten durch \(0\) beschränkt, \(\inf\{b_n\}=0\), also \(\lim b_n=0\).` },

    { y:"technik", n:R`Warum der Grenzwert das Supremum ist`,
      b:R`Sei \((a_n)\) wachsend, \(s=\sup\{a_n: n\in\mathbb N\}\) und \(\varepsilon > 0\). Da \(s-\varepsilon\) keine obere Schranke ist, gibt es ein \(N\) mit \(a_N > s-\varepsilon\). Für alle \(n\ge N\) folgt \[s-\varepsilon < a_N\le a_n\le s,\] also \(|a_n-s| < \varepsilon\).`,
      w:R`Ein Glied liegt schon nah am Supremum — und wegen der Monotonie bleiben alle späteren Glieder dazwischen hängen.`,
      viz:{ t:"folge", a:"n/(n+1)", n:[0,20], y:[-0.1,1.15], band:{ y:1, eps:0.1 }, linien:[{ y:1, text:"s = 1", farbe:4, strich:true }], ab:{ n:10, text:"ab N = 10" }, achsen:["n","aₙ"], cap:R`Ab \(N=10\) liegen alle Punkte im \(\varepsilon\)-Streifen um \(s=1\) (\(\varepsilon=0{,}1\)), wegen \(a_n\le s\) sogar in seiner unteren Hälfte.` },
      ex:R`Gegeben \(a_n=\frac n{n+1}\), \(s=1\), \(\varepsilon=0{,}1\).<br>Gesucht \(a_N > 0{,}9\): \(\frac n{n+1} > 0{,}9 \iff n > 9\), also \(N=10\) mit \(a_{10}=\frac{10}{11}\approx0{,}909\).<br>Ergebnis: Für \(n\ge10\) gilt \(0{,}9 < a_{10}\le a_n < 1\).` },

    { y:"satz", n:R`Unbeschränkt und monoton`,
      b:R`Eine unbeschränkte monotone Folge ist bestimmt divergent: wachsend und nach oben unbeschränkt \(\Rightarrow \lim a_n=\infty\); fallend und nach unten unbeschränkt \(\Rightarrow \lim a_n=-\infty\).`,
      w:R`Zu jedem \(K\) gibt es ein Glied \(a_N > K\) — und wegen der Monotonie liegen alle späteren Glieder auch über \(K\).`,
      viz:{ t:"folge", a:"sqrt(n)", n:[0,20], y:[-0.3,4.8], linien:[{ y:3, text:"K = 3", farbe:4, strich:true }], ab:{ n:10, text:"ab N = 10" }, achsen:["n","aₙ"], cap:R`\(a_n=\sqrt n\): ab \(N=10\) liegen alle Punkte über \(K=3\).` },
      ex:R`Gegeben \(a_n=\sqrt n\), wachsend und nach oben unbeschränkt.<br>Zu \(K=3\): \(a_{10}=\sqrt{10}\approx3{,}16 > 3\), und für \(n\ge10\) ist \(\sqrt n\ge\sqrt{10} > 3\).<br>Ergebnis: \(\lim\sqrt n=\infty\).<br>Ohne Monotonie falsch: \(a_n=(-1)^n n\) ist unbeschränkt, aber nicht bestimmt divergent.` },

    { y:"technik", n:R`Rezept: rekursive Folgen`,
      b:R`1. Schranke per Induktion zeigen.<br>2. Monotonie über \(a_{n+1}-a_n\) oder \(\frac{a_{n+1}}{a_n}\) zeigen.<br>3. Monotoniekriterium anwenden — der Grenzwert \(a\) existiert.<br>4. In der Rekursion \(n\to\infty\) gehen lassen, die Gleichung für \(a\) lösen und unpassende Lösungen ausschließen.`,
      w:R`Erst beweisen, dass es einen Grenzwert gibt — dann erst ausrechnen, welcher es ist.`,
      viz:{ t:"kette", glieder:["aₙ ≤ 2","aₙ wächst","a existiert","a = 2"], pfeil:"⇒", unten:["1. Schranke","2. Monotonie","3. Kriterium","4. Gleichung"], farbe:1, cap:R`Die vier Schritte am Beispiel \(a_0=0\), \(a_{n+1}=\sqrt{2+a_n}\).` },
      ex:R`Gegeben \(a_0=0\), \(a_{n+1}=\sqrt{2+a_n}\): \(0,\ \sqrt2\approx1{,}414,\ \approx1{,}848,\ \approx1{,}962,\dots\) (alle \(a_n\ge0\)).<br>1. \(a_0=0\le2\); aus \(a_n\le2\) folgt \(a_{n+1}\le\sqrt{4}=2\).<br>2. \(a_{n+1}^2-a_n^2=2+a_n-a_n^2=(2-a_n)(1+a_n)\ge0\), also \(a_{n+1}\ge a_n\).<br>3. Wachsend und beschränkt \(\Rightarrow\) \(a=\lim a_n\) existiert, \(a\ge0\).<br>4. Aus \(a_{n+1}^2=2+a_n\) folgt \(a^2=2+a\), also \((a-2)(a+1)=0\). Da \(a\ge0\), ist \(a=2\) (die Lösung \(-1\) fällt weg).` },

    { y:"satz", n:R`Heron-Verfahren`,
      b:R`Sei \(a > 0\), \(x_0 > 0\) und \(x_{n+1}=\frac12\big(x_n+\frac a{x_n}\big)\). Dann gilt \(\lim x_n=\sqrt a\).<br>Begründung: Das arithmetische Mittel ist mindestens das geometrische, also \(x_{n+1}\ge\sqrt{x_n\cdot\frac a{x_n}}=\sqrt a\). Für \(n\ge1\) ist deshalb \(x_{n+1}-x_n=\frac{a-x_n^2}{2x_n}\le0\). Die Folge ist (ab \(n=1\)) fallend und nach unten durch \(\sqrt a\) beschränkt, also konvergent; der Grenzwert \(x\ge\sqrt a\) erfüllt \(x=\frac12\big(x+\frac ax\big)\), also \(x^2=a\) und \(x=\sqrt a\).`,
      w:R`Das Verfahren nähert \(\sqrt a\) von oben an — ein Musterbeispiel für das Rezept.`,
      viz:{ t:"folge", werte:[2,1.5,1.4167,1.4142,1.4142,1.4142], n:[0,5], y:[1.3,2.1], linien:[{ y:1.4142, text:"√2", farbe:4, strich:true }], achsen:["n","xₙ"], cap:R`Für \(a=2\), \(x_0=2\) fallen die Punkte sehr schnell auf \(\sqrt2\).` },
      ex:R`Gegeben \(a=2\), \(x_0=2\).<br>\(x_1=\frac12(2+1)=1{,}5\)<br>\(x_2=\frac12\big(1{,}5+\frac2{1{,}5}\big)\approx\frac12(1{,}5+1{,}3333)\approx1{,}41667\)<br>\(x_3\approx\frac12(1{,}41667+1{,}41176)\approx1{,}414216\)<br>Ergebnis: fallend, alle \(\ge\sqrt2\approx1{,}414214\), Grenzwert \(\sqrt2\).` },

    { y:"satz", n:R`Intervallschachtelung als Folgen`,
      b:R`Bei einer Intervallschachtelung \([a_n,b_n]\) ist \((a_n)\) wachsend, \((b_n)\) fallend, und \(b_n-a_n\to0\). Beide Folgen konvergieren gegen denselben Punkt — den einzigen Punkt, der in allen Intervallen liegt.`,
      w:R`Linke Ränder wandern nach rechts, rechte Ränder nach links — und beide treffen sich im selben Punkt.`,
      viz:{ t:"strahl", x:[0.9,2.1], ticks:[1,1.5,2], marken:[{ x:1.4142, text:"√2", farbe:4, pos:"unten" }],
            intervalle:[{ a:1, b:2, l:"[", r:"]", text:"n = 0", zeile:0 }, { a:1, b:1.5, l:"[", r:"]", text:"n = 1", zeile:1 }, { a:1.25, b:1.5, l:"[", r:"]", text:"n = 2", zeile:2 }, { a:1.375, b:1.5, l:"[", r:"]", text:"n = 3", zeile:3 }],
            cap:R`Halbieren: jedes Intervall liegt im vorigen und enthält \(\sqrt2\).` },
      ex:R`Halbierung für \(\sqrt2\): \([1,2]\), \([1;1{,}5]\), \([1{,}25;1{,}5]\), \([1{,}375;1{,}5]\), …<br>(denn \(1{,}5^2=2{,}25 > 2\), \(1{,}25^2=1{,}5625 < 2\), \(1{,}375^2=1{,}890625 < 2\)).<br>\(a_n\): \(1,\ 1,\ 1{,}25,\ 1{,}375\) wächst; \(b_n\): \(2,\ 1{,}5,\ 1{,}5,\ 1{,}5\) fällt; Länge \(b_n-a_n=2^{-n}\to0\).<br>Ergebnis: \(\lim a_n=\lim b_n=\sqrt2\).` },

    { y:"satz", n:R`Supremum als Grenzwert`,
      b:R`Ist \(A\subseteq\mathbb R\) nichtleer und nach oben beschränkt, gibt es eine monoton wachsende Folge in \(A\) mit Grenzwert \(\sup A\).<br>Umgekehrt: Ist \(s\) obere Schranke von \(A\) und Grenzwert einer Folge aus \(A\), dann ist \(s=\sup A\).`,
      w:R`Das Supremum ist genau die obere Schranke, die man von innen mit einer Folge erreichen kann.`,
      viz:{ t:"strahl", x:[-0.2,1.3], ticks:[0,1], intervalle:[{ a:0, b:1, l:"[", r:")", text:"A" }],
            punkte:[{ x:0, text:"a₀", pos:"unten" }, { x:0.5, text:"a₁", pos:"unten" }, { x:0.667, text:"a₂", pos:"unten" }, { x:0.75 }],
            marken:[{ x:1, text:"sup A", farbe:4 }], cap:R`Die Glieder \(a_n=1-\frac1{n+1}\) liegen in \(A=[0,1)\) und rücken an \(1\) heran.` },
      ex:R`Gegeben \(A=[0,1)\), \(a_n=1-\frac1{n+1}\): \(0,\ \frac12,\ \frac23,\ \frac34,\dots\), alle in \(A\).<br>Prüfung: \(1\) ist obere Schranke von \(A\), und \(a_n\to1\).<br>Ergebnis: \(\sup A=1\) (obwohl \(1\notin A\)).` }
  ],
  fallen:[
    R`Die Gleichung für den Grenzwert erst lösen, <i>nachdem</i> die Konvergenz feststeht — sonst rechnet man mit einer Zahl, die es nicht gibt.`,
    R`Beschränkt allein genügt nicht (\(a_n=(-1)^n\)), monoton allein auch nicht (\(a_n=n\)).`,
    R`Monotonie darf erst ab einem Index gelten — für die Konvergenz reicht das.`,
    R`Der Quotiententest \(\frac{a_{n+1}}{a_n}\ge1\) zeigt Wachstum nur, wenn alle Glieder positiv sind.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["C4"] = {
  kern:R`Eine Teilfolge entsteht durch Weglassen von Gliedern: unendlich viele bleiben, die Reihenfolge bleibt. Ein Häufungspunkt ist ein Punkt, dem die Folge immer wieder beliebig nahe kommt — das sind genau die Grenzwerte konvergenter Teilfolgen.`,
  items:[
    { y:"def", n:R`Teilfolge`, tk:["teilfolge"],
      b:R`Ist \((a_n)_{n\in\mathbb N}\) eine Folge und \(n_0 < n_1 < n_2 < \dots\) eine streng wachsende Folge natürlicher Zahlen, so heißt \((a_{n_k})_{k\in\mathbb N}\) Teilfolge von \((a_n)\). Dabei gilt stets \(n_k\ge k\).`,
      w:R`Man streicht Glieder weg, behält aber unendlich viele und vertauscht nichts.`,
      viz:{ t:"folge", a:"1/(n+1)", n:[0,12], y:[-0.1,1.1], teil:[{ wenn:"n%2==0", text:"nₖ = 2k", farbe:2 }], achsen:["n","aₙ"],
            cap:R`Die Folge \(a_n=\frac1{n+1}\); farbig die Teilfolge mit den geraden Indizes \(n_k=2k\).` },
      ex:R`Gegeben \(a_n=\frac1{n+1}\) und \(n_k=2k\).<br>Dann \(a_{n_k}=a_{2k}=\frac1{2k+1}\): \(a_0=1,\ a_2=\frac13,\ a_4=\frac15,\ \dots\)<br>Keine Teilfolge: \((a_2,a_0,a_4,\dots)\), denn die Indizes \(2,0,4\) wachsen nicht.` },

    { y:"satz", n:R`Konvergenz und Teilfolgen`,
      b:R`\(a_n\to a^*\) gilt genau dann, wenn jede Teilfolge von \((a_n)\) gegen \(a^*\) konvergiert.`,
      w:R`Divergenztest: Findet man zwei Teilfolgen mit verschiedenen Grenzwerten, so divergiert die Folge.`,
      viz:{ t:"folge", a:"pow(-1,n)", n:[0,12], y:[-1.5,1.5], teil:[{ wenn:"n%2==0", text:"a₂ₖ = 1", farbe:2 }], achsen:["n","aₙ"],
            cap:R`\(a_n=(-1)^n\): die geraden Glieder bleiben bei \(1\), die ungeraden bei \(-1\).` },
      ex:R`Gegeben \(a_n=(-1)^n\).<br>\(a_{2k}=1\to1\) und \(a_{2k+1}=-1\to-1\).<br>Zwei verschiedene Teilfolgen-Grenzwerte, also divergiert \((a_n)\).` },

    { y:"def", n:R`Häufungspunkt`, tk:["hp"],
      b:R`\(a^*\) heißt Häufungspunkt von \((a_n)\), wenn für jedes \(\varepsilon>0\) die Menge \(\{n: |a_n-a^*| < \varepsilon\}\) unendlich ist.`,
      w:R`In jedem noch so schmalen Streifen um \(a^*\) liegen unendlich viele Folgenglieder — die übrigen dürfen woanders sein.`,
      viz:{ t:"folge", a:"pow(-1,n)*(1+1/(n+1))", n:[0,16], y:[-2.2,2.2], band:{ y:1, eps:0.25, text:"1 ± ε" }, linien:[{ y:-1, text:"−1", farbe:2, strich:true }], achsen:["n","aₙ"],
            cap:R`\(a_n=(-1)^n\big(1+\frac1{n+1}\big)\): im Streifen um \(1\) liegen unendlich viele Glieder (alle geraden ab einer Stelle), ebenso um \(-1\).` },
      ex:R`Gegeben \(a_n=(-1)^n\big(1+\frac1{n+1}\big)\).<br>\(1\) ist Häufungspunkt: Für gerade \(n\) ist \(|a_n-1|=\frac1{n+1}\), und das ist \(< \varepsilon\) für alle geraden \(n\) mit \(n+1>\frac1\varepsilon\) — unendlich viele.<br>Kein Häufungspunkt: \(\frac12\), denn \(|a_n|>1\), also \(|a_n-\frac12|>\frac12\) für alle \(n\); mit \(\varepsilon=\frac14\) liegt kein Glied im Streifen.` },

    { y:"satz", n:R`Häufungspunkte sind Teilfolgen-Grenzwerte`,
      b:R`\(a^*\) ist genau dann Häufungspunkt von \((a_n)\), wenn es eine Teilfolge mit \(a_{n_k}\to a^*\) gibt.`,
      w:R`Statt mit unendlich vielen Indizes zu argumentieren, darf man eine passende Teilfolge vorzeigen — und umgekehrt.`,
      ex:R`Gegeben \(a_n=(-1)^n\big(1+\frac1{n+1}\big)\).<br>\(a_{2k}=1+\frac1{2k+1}\to1\), also ist \(1\) Häufungspunkt.<br>Gegeben \(a_n=\frac1{n+1}\): die Folge selbst geht gegen \(0\), also ist \(0\) Häufungspunkt — obwohl kein \(a_n\) gleich \(0\) ist.` },

    { y:"satz", n:R`Konvergent ⇒ genau ein Häufungspunkt`,
      b:R`Eine konvergente Folge hat genau einen Häufungspunkt, ihren Grenzwert. Umgekehrt gilt: Eine <b>beschränkte</b> Folge mit genau einem Häufungspunkt konvergiert. Ohne Beschränktheit ist diese Umkehrung falsch.`,
      w:R`Ein einziger Häufungspunkt reicht für Konvergenz nur, wenn die Folge nicht nach außen wegläuft.`,
      viz:{ t:"folge", a:"n*(1+pow(-1,n))/2", n:[0,10], y:[-1,10.5], teil:[{ wenn:"n%2==0", text:"gerade n: aₙ = n", farbe:4 }], linien:[{ y:0, text:"HP 0", farbe:2, strich:true }], achsen:["n","aₙ"],
            cap:R`Die ungeraden Glieder sind \(0\), die geraden wachsen über alle Grenzen: nur ein Häufungspunkt, aber keine Konvergenz.` },
      ex:R`Gegeben \(a_n=\frac1{n+1}\): konvergent gegen \(0\), einziger Häufungspunkt \(0\).<br>Gegenbeispiel zur Umkehrung ohne Beschränktheit: \(a_n=n\) für gerade \(n\), \(a_n=0\) für ungerade \(n\): \(0,0,2,0,4,0,\dots\)<br>Einziger Häufungspunkt ist \(0\), aber die Folge ist unbeschränkt und divergiert.` },

    { y:"satz", n:R`Bolzano–Weierstraß`, tk:["bw"],
      b:R`Jede beschränkte reelle Folge besitzt eine konvergente Teilfolge, also mindestens einen Häufungspunkt. (Hilfssatz dazu: Jede reelle Folge besitzt eine monotone Teilfolge.)`,
      w:R`Beschränkt reicht schon, um wenigstens einen Häufungspunkt zu garantieren — welcher es ist, sagt der Satz nicht.`,
      viz:{ t:"folge", a:"pow(-1,n)+1/(n+1)", n:[0,14], y:[-2.3,2.3], linien:[{ y:2, text:"Schranke 2", farbe:4, strich:true }, { y:-2, text:"−2", farbe:4, strich:true }], teil:[{ wenn:"n%2==0", text:"a₂ₖ → 1", farbe:2 }], achsen:["n","aₙ"],
            cap:R`Alle Glieder liegen zwischen \(-2\) und \(2\); die farbige Teilfolge konvergiert gegen \(1\).` },
      ex:R`Gegeben \(a_n=(-1)^n+\frac1{n+1}\): \(a_0=2,\ a_1=-\frac12,\ a_2=\frac43,\ a_3=-\frac34\).<br>Beschränkt: \(|a_n|\le1+1=2\).<br>Konvergente Teilfolge: \(a_{2k}=1+\frac1{2k+1}\to1\).<br>Ohne Beschränktheit falsch: \(a_n=n\) hat keine konvergente Teilfolge.` },

    { y:"technik", n:R`Teilfolge rekursiv bauen`, tk:["rekkonstr"],
      b:R`Man wählt \(n_0\) und setzt \(n_{k+1}:=\min\{n>n_k:\ \dots\}\) mit der gewünschten Bedingung. Das Minimum existiert, sobald diese Menge natürlicher Zahlen nichtleer ist (z. B. weil unendlich viele \(n\) die Bedingung erfüllen); \(n_{k+1}>n_k\) macht daraus eine Teilfolge.`,
      w:R`So beweist man „Häufungspunkt ⇒ konvergente Teilfolge“: Schritt für Schritt den nächsten Index nehmen, der nah genug liegt.`,
      viz:{ t:"kette", glieder:["n₀ = 2","n₁ = 4","n₂ = 6","…"], pfeil:"→", oben:["nächstes n","nächstes n",""], unten:["a₂ = 4/3","a₄ = 6/5","a₆ = 8/7",""], farbe:1,
            cap:R`Die Indizes für \(a_n=(-1)^n\big(1+\frac1{n+1}\big)\) und \(a^*=1\): jeder ist der kleinste größere Index, der nah genug an \(1\) liegt.` },
      ex:R`Gegeben \(a_n=(-1)^n\big(1+\frac1{n+1}\big)\), Häufungspunkt \(1\). Setze \(n_k:=\min\{n>n_{k-1}: |a_n-1| < \frac1{k+1}\}\) (für \(k=0\) ohne die Bedingung \(n>n_{-1}\)).<br>\(n_0=2\): \(|a_0-1|=1\) ist nicht \(< 1\), \(a_1 < 0\), aber \(|a_2-1|=\frac13 < 1\).<br>\(n_1=4\): \(a_3 < 0\), \(|a_4-1|=\frac15 < \frac12\). \(n_2=6\): \(a_5 < 0\), \(|a_6-1|=\frac17 < \frac13\).<br>Wegen \(|a_{n_k}-1| < \frac1{k+1}\) gilt \(a_{n_k}\to1\).` },

    { y:"technik", n:R`Rezept: Häufungspunkte bestimmen`,
      b:R`Die Folge in endlich viele Teilfolgen zerlegen, die zusammen alle Indizes abdecken (gerade/ungerade, Reste beim Teilen durch \(m\)), und deren Grenzwerte ausrechnen. Konvergieren alle, sind diese Grenzwerte genau die Häufungspunkte.`,
      w:R`Wenige Teilfolgen, die jeden Index erwischen, liefern die vollständige Liste — kein Häufungspunkt geht verloren.`,
      viz:{ t:"ebene", x:[-1.6,1.6], y:[-1.6,1.6], punkte:[{ x:1, y:0, text:"1" }, { x:0, y:1, text:"i" }, { x:-1, y:0, text:"−1" }, { x:0, y:-1, text:"−i" }],
            cap:R`\(a_n=\mathrm i^n\) springt nur zwischen diesen vier Punkten — das sind die vier Häufungspunkte.` },
      ex:R`Gegeben \(a_n=(-1)^n\big(1+\frac1{n+1}\big)\).<br>Gerade/ungerade: \(a_{2k}=1+\frac1{2k+1}\to1\), \(a_{2k+1}=-\big(1+\frac1{2k+2}\big)\to-1\).<br>Ergebnis: Häufungspunkte genau \(1\) und \(-1\); die Folge divergiert.<br>Gegeben \(a_n=\mathrm i^n\): Reste beim Teilen durch \(4\): \(a_{4k}=1,\ a_{4k+1}=\mathrm i,\ a_{4k+2}=-1,\ a_{4k+3}=-\mathrm i\). Häufungspunkte genau \(1,\mathrm i,-1,-\mathrm i\).` }
  ],
  fallen:[
    R`Häufungspunkt \(\ne\) Grenzwert: \((-1)^n\) hat zwei Häufungspunkte, aber keinen Grenzwert.`,
    R`Ein Häufungspunkt muss kein Folgenglied sein: \(\frac1{n+1}\) hat den Häufungspunkt \(0\).`,
    R`Unbeschränkte Folgen können gar keinen Häufungspunkt haben (\(a_n=n\)).`,
    R`Bei einer Teilfolge müssen die Indizes streng wachsen — Umsortieren oder Wiederholen ist nicht erlaubt.`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["C5"] = {
  kern:R`Bestimmt divergent heißt: Die Folge wächst über jede Schranke (\(\lim a_n=\infty\)) bzw. fällt unter jede Schranke (\(\lim a_n=-\infty\)). \(\limsup\) und \(\liminf\) gibt es für jede reelle Folge (als Zahl oder \(\pm\infty\)): Sie sagen, wo sich die Folge auf Dauer höchstens bzw. mindestens aufhält — bei beschränkten Folgen sind es der größte und der kleinste Häufungspunkt.`,
  items:[
    { y:"def", n:R`Bestimmte Divergenz`, tk:["bestdiv"],
      b:R`\(\lim a_n=\infty\), wenn es zu jedem \(K\in\mathbb R\) ein \(N_K\) gibt mit \(a_n>K\) für alle \(n\ge N_K\). Entsprechend \(\lim a_n=-\infty\): zu jedem \(K\) ein \(N_K\) mit \(a_n < K\) für alle \(n\ge N_K\).`,
      w:R`Egal wie hoch man die Schranke \(K\) legt: Ab einem Index liegen <b>alle</b> Folgenglieder darüber. Die Folge bleibt trotzdem divergent — \(\lim a_n=\infty\) ist nur eine Schreibweise.`,
      viz:{ t:"folge", a:"2*n", n:[0,12], y:[-1,26], linien:[{ y:10, text:"K = 10", farbe:4, strich:true }], ab:{ n:6, text:"ab N = 6" }, achsen:["n","aₙ"],
        cap:R`Ab \(n=6\) liegen alle Punkte von \(a_n=2n\) oberhalb der Linie \(K=10\).` },
      ex:R`Gegeben \(a_n=2n\), Schranke \(K=10\).<br>Prüfung: \(2n>10\iff n>5\). Also \(N_K=6\): \(a_6=12>10\), und für \(n\ge6\) erst recht. (Bei \(n=5\): \(a_5=10\), nicht \(>10\).)<br>Allgemein: \(N_K\) = eine natürliche Zahl \(>K/2\). Ergebnis: \(\lim 2n=\infty\).<br>Kein Beispiel: \(0,1,0,2,0,3,\dots\) ist unbeschränkt, aber für \(K=0\) sind unendlich viele Glieder gleich \(0\), also nicht \(>K\) — nicht bestimmt divergent.` },

    { y:"rechnen", n:R`Rechenregeln für ±∞`,
      b:R`Für reelle Folgen gilt:<br>
      • \(a_n\to\infty\Rightarrow\frac1{a_n}\to0\) und \(-a_n\to-\infty\).<br>
      • \(a_n\to0\), \(a_n\ne0\) für alle \(n\) \(\Rightarrow\frac1{|a_n|}\to\infty\).<br>
      • \(a_n\to\infty\) und \((b_n)\) beschränkt \(\Rightarrow a_n+b_n\to\infty\).<br>
      • \(a_n\le b_n\) für alle \(n\) und \(a_n\to\infty\Rightarrow b_n\to\infty\).<br>
      • Jede Teilfolge einer gegen \(\infty\) strebenden Folge strebt gegen \(\infty\).`,
      w:R`Damit zeigt man bestimmte Divergenz meist ohne \(\varepsilon\)-\(N\)-Arbeit: auf bekannte Folgen zurückführen. Aber „\(\infty-\infty\)“ ist keine Regel.`,
      ex:R`\(a_n=n+(-1)^n\): \(n\to\infty\), \((-1)^n\) beschränkt \(\Rightarrow a_n\to\infty\).<br>
      \(a_n=\frac1{n+1}\to0\), alle \(a_n\ne0\) \(\Rightarrow\frac1{|a_n|}=n+1\to\infty\).<br>
      \(n^2\ge n\) für alle \(n\) und \(n\to\infty\) \(\Rightarrow n^2\to\infty\).<br>
      Kein Schluss möglich: \(a_n=n\to\infty\), \(b_n=-n\to-\infty\), aber \(a_n+b_n=0\to0\).` },

    { y:"satz", n:R`Monotone Folgen`,
      b:R`Jede monotone reelle Folge ist konvergent oder bestimmt divergent.`,
      w:R`Monoton wachsend und beschränkt \(\Rightarrow\) konvergent; monoton wachsend und unbeschränkt \(\Rightarrow\) Grenzwert \(\infty\) (fallend entsprechend mit \(-\infty\)).`,
      viz:{ t:"folge", a:"1-1/(n+1)", n:[0,15], y:[-0.1,1.2], linien:[{ y:1, text:"Grenzwert 1", farbe:4, strich:true }], achsen:["n","aₙ"],
        cap:R`\(a_n=1-\frac1{n+1}\) wächst monoton und bleibt unter \(1\) — also konvergiert sie (gegen \(1\)).` },
      ex:R`\(a_n=1-\frac1{n+1}\): \(0,\ \frac12,\ \frac23,\ \frac34,\dots\) wachsend, alle \(\le1\) \(\Rightarrow\) konvergent, Grenzwert \(1\).<br>
      \(b_n=n^2\): \(0,1,4,9,\dots\) wachsend, unbeschränkt \(\Rightarrow\lim b_n=\infty\).<br>
      Nicht monoton: \((-1)^n\) ist weder konvergent noch bestimmt divergent.` },

    { y:"def", n:R`Limes superior und Limes inferior`, tk:["limsup"],
      b:R`\[\limsup_{n\to\infty}a_n=\lim_{n\to\infty}\sup\{a_k: k\ge n\},\qquad \liminf_{n\to\infty}a_n=\lim_{n\to\infty}\inf\{a_k: k\ge n\}\]
      Ist die Folge nicht nach oben beschränkt, setzt man \(\limsup a_n=\infty\); ist sie nicht nach unten beschränkt, \(\liminf a_n=-\infty\).`,
      w:R`Man schneidet vorne immer mehr Glieder ab und schaut, wie hoch (bzw. tief) der Rest noch reicht. Bei beschränkten Folgen: größter bzw. kleinster Häufungspunkt.`,
      viz:{ t:"folge", a:"pow(-1,n)", n:[0,15], y:[-1.6,1.6], linien:[{ y:1, text:"limsup = 1", farbe:2, strich:true }, { y:-1, text:"liminf = −1", farbe:3, strich:true }], achsen:["n","aₙ"],
        cap:R`\(a_n=(-1)^n\) springt zwischen \(1\) und \(-1\): oben bleibt immer \(1\), unten immer \(-1\).` },
      ex:R`\(a_n=(-1)^n\): Für jedes \(n\) ist \(\sup\{a_k:k\ge n\}=1\) und \(\inf\{a_k:k\ge n\}=-1\). Also \(\limsup a_n=1\), \(\liminf a_n=-1\).<br>
      \(a_n=n\): nicht nach oben beschränkt, also \(\limsup=\infty\); \(\inf\{k:k\ge n\}=n\to\infty\), also auch \(\liminf=\infty\).<br>
      \(a_n=(-1)^n n\): \(\limsup=\infty\), \(\liminf=-\infty\) — unbeschränkt, aber nicht bestimmt divergent.` },

    { y:"satz", n:R`Warum der Grenzwert existiert`,
      b:R`\(s_n=\sup\{a_k: k\ge n\}\) ist monoton fallend in \(n\), \(i_n=\inf\{a_k: k\ge n\}\) ist monoton wachsend. Ist \((a_n)\) nach oben beschränkt, ist \((s_n)\) also konvergent oder strebt gegen \(-\infty\); entsprechend für \((i_n)\).`,
      w:R`Das Supremum wird über immer weniger Glieder gebildet, kann also nur kleiner werden — deshalb existiert \(\limsup\) immer (als Zahl oder \(\pm\infty\)).`,
      viz:{ t:"folge", folgen:[{ a:"pow(-1,n)+1/(n+1)", text:"aₙ", farbe:1 }, { a:"1+1/(2*ceil(n/2)+1)", text:"sup{aₖ : k ≥ n}", farbe:2 }], n:[0,16], y:[-1.3,2.2],
        linien:[{ y:1, text:"limsup = 1", farbe:2, strich:true }, { y:-1, text:"liminf = −1", farbe:3, strich:true }], achsen:["n","aₙ"],
        cap:R`Die Suprema \(s_n=\sup\{a_k: k\ge n\}\) der Endstücke fallen treppenartig auf \(1\) zu; bei geraden \(n\) ist \(s_n=a_n\), dort liegen die Punkte aufeinander.` },
      ex:R`\(a_n=(-1)^n+\frac1{n+1}\): \(a_0=2,\ a_1=-\frac12,\ a_2=\frac43,\ a_3=-\frac34,\ a_4=\frac65,\dots\)<br>
      \(s_0=2,\ s_1=s_2=\frac43,\ s_3=s_4=\frac65,\dots\to1\), also \(\limsup a_n=1\).<br>
      Die ungeraden Glieder \(-1+\frac1{n+1}\) fallen gegen \(-1\), daher \(i_n=-1\) für alle \(n\) und \(\liminf a_n=-1\).<br>
      \(\limsup=-\infty\) ist möglich: \(a_n=-n\), \(s_n=-n\to-\infty\).` },

    { y:"satz", n:R`Vergleich`,
      b:R`\(\liminf a_n\le\limsup a_n\). Aus \(a_n\le b_n\) für alle \(n\) folgt \(\liminf a_n\le\liminf b_n\) und \(\limsup a_n\le\limsup b_n\).`,
      w:R`Unten liegt nie über oben, und eine kleinere Folge hat auch kleinere \(\liminf\) und \(\limsup\).`,
      ex:R`\(a_n=(-1)^n\), \(b_n=(-1)^n+1\) (also \(2,0,2,0,\dots\)); \(a_n\le b_n\) gilt.<br>
      \(\liminf a_n=-1\le0=\liminf b_n\) und \(\limsup a_n=1\le2=\limsup b_n\).` },

    { y:"satz", n:R`Zusammenhang mit Teilfolgen`,
      b:R`Für jede konvergente oder bestimmt divergente Teilfolge \((a_{n_k})\) gilt \(\liminf a_n\le\lim_{k\to\infty} a_{n_k}\le\limsup a_n\), und beide Werte \(\liminf a_n\), \(\limsup a_n\) werden als Grenzwert einer Teilfolge erreicht.`,
      w:R`Für beschränkte Folgen: \(\limsup\) = größter, \(\liminf\) = kleinster Häufungspunkt.`,
      viz:{ t:"folge", a:"n%3", n:[0,17], y:[-0.5,2.6], teil:[{ wenn:"n%3==2", text:"Teilfolge → 2", farbe:2 }],
        linien:[{ y:2, text:"limsup = 2", farbe:2, strich:true }, { y:0, text:"liminf = 0", farbe:3, strich:true }], achsen:["n","aₙ"],
        cap:R`Die Folge \(0,1,2,0,1,2,\dots\) hat die Häufungspunkte \(0,1,2\); der größte ist \(\limsup\), der kleinste \(\liminf\).` },
      ex:R`\(a_n\) = Rest von \(n\) bei Division durch \(3\): \(0,1,2,0,1,2,\dots\)<br>
      Teilfolgen: \(a_{3k}=0\to0\), \(a_{3k+1}=1\to1\), \(a_{3k+2}=2\to2\). Häufungspunkte \(0,1,2\).<br>
      \(\sup\{a_k:k\ge n\}=2\), \(\inf\{a_k:k\ge n\}=0\) für alle \(n\) \(\Rightarrow\limsup a_n=2\), \(\liminf a_n=0\); der Teilfolgen-Grenzwert \(1\) liegt dazwischen.` },

    { y:"satz", n:R`Konvergenztest mit lim sup und lim inf`,
      b:R`\(a_n\to a\in\mathbb R\) genau dann, wenn \(\liminf a_n=\limsup a_n=a\).`,
      w:R`Stimmen oben und unten überein und ist der Wert eine reelle Zahl, gibt es nur einen Häufungspunkt — die Folge konvergiert. Sind sie verschieden, divergiert sie. (Bei \(\liminf=\limsup=\infty\) ist die Folge bestimmt divergent.)`,
      viz:{ t:"folge", a:"pow(-1,n)/(n+1)", n:[0,20], y:[-0.6,1.1], linien:[{ y:0, text:"liminf = limsup = 0", farbe:4, strich:true }], achsen:["n","aₙ"],
        cap:R`Obere und untere Glieder von \(a_n=\frac{(-1)^n}{n+1}\) laufen auf dieselbe Höhe \(0\) zu.` },
      ex:R`\(a_n=\frac{(-1)^n}{n+1}\): \(1,\ -\frac12,\ \frac13,\ -\frac14,\dots\)<br>
      \(\sup\{a_k:k\ge n\}=\frac1{m+1}\) mit \(m\) = kleinste gerade Zahl \(\ge n\) (z. B. \(n=3\): \(\frac15\)) \(\to0\); ebenso \(\inf\{a_k:k\ge n\}\to0\).<br>
      Also \(\liminf=\limsup=0\) und \(a_n\to0\).<br>
      Kein Beispiel: \((-1)^n\) hat \(\liminf=-1\ne1=\limsup\), ist also divergent.` }
  ],
  fallen:[
    R`Unbeschränkt heißt nicht bestimmt divergent: \(0,1,0,2,0,3,\dots\) ist unbeschränkt, kommt aber immer wieder auf \(0\) zurück.`,
    R`Mit \(\infty\) nicht wie mit Zahlen rechnen; „\(\infty-\infty\)“ ist unbestimmt.`,
    R`\(\lim a_n=\infty\) ist eine Schreibweise — die Folge bleibt divergent.`,
    R`\(\limsup\) ist nicht dasselbe wie \(\sup\): Bei \(a_n=(-1)^n+\frac1{n+1}\) ist \(\sup a_n=2\), aber \(\limsup a_n=1\).`
  ]
};
})();

(function(){ const R = String.raw; window.STOFF = window.STOFF || {};
window.STOFF["C6"] = {
  kern:R`Bei einer Cauchy-Folge rücken die Glieder <i>untereinander</i> beliebig nahe zusammen. Der Vorteil: Man muss den Grenzwert nicht kennen. In \(\mathbb R\) und \(\mathbb C\) sind Cauchy-Folgen genau die konvergenten Folgen — eine weitere Form der Vollständigkeit.`,
  items:[
    { y:"def", n:R`Cauchy-Folge`, tk:["cauchy"],
      b:R`Eine Folge \((a_n)\) in \(\mathbb R\) oder \(\mathbb C\) heißt <b>Cauchy-Folge</b>, wenn \[\forall\varepsilon > 0\ \exists N\in\mathbb N\ \forall n,m\ge N:\ |a_n-a_m| < \varepsilon.\]`,
      w:R`Ab einem Index \(N\) liegen <i>je zwei</i> Glieder näher als \(\varepsilon\) beieinander — ein Grenzwert kommt in der Definition nicht vor.`,
      viz:{ t:"folge", a:"1/n", n:[1,20], y:[-0.1,1.1], band:{ y:0.05, eps:0.05, text:"Breite 0.1" }, ab:{ n:11, text:"ab N = 11" }, achsen:["n","aₙ"],
        cap:R`Ab \(n = 11\) liegen alle Glieder von \(a_n=\frac1n\) in einem Streifen der Breite \(0{,}1\), also je zwei näher als \(0{,}1\) beieinander.` },
      ex:R`Gegeben: \(a_n=\frac1n\) (\(n\ge1\)), \(\varepsilon=0{,}1\).<br>Wähle \(N=11\). Für \(n,m\ge 11\) liegen \(a_n,a_m\) in \((0,\tfrac1{11}]\), also \(|a_n-a_m| < \tfrac1{11} < 0{,}1\) (für \(n=m\) ist der Abstand \(0\)).<br>Ergebnis: Für \(\varepsilon=0{,}1\) passt \(N=11\); allgemein passt jedes \(N > \frac1\varepsilon\).` },
    { y:"satz", n:R`Nachbarn nah reicht nicht`,
      b:R`Aus \(|a_{n+1}-a_n|\to0\) folgt <b>nicht</b>, dass \((a_n)\) eine Cauchy-Folge ist. In der Definition müssen \(n\) und \(m\) unabhängig voneinander beliebig \(\ge N\) sein dürfen.`,
      w:R`Viele kleine Schritte können sich zu einem großen Abstand aufsummieren.`,
      viz:{ t:"folge", werte:[1,1.5,1.8333,2.0833,2.2833,2.45,2.5929,2.7179,2.829,2.929,3.0199,3.1032,3.1801,3.2516,3.3182,3.3807], n:[1,16], y:[0,4],
        linien:[{ y:2.0833, text:"a₄", farbe:2, strich:true }, { y:2.7179, text:"a₈", farbe:4, strich:true }], achsen:["n","aₙ"],
        cap:R`Die Schritte von \(a_n=\sum_{k=1}^n\frac1k\) werden immer kleiner, trotzdem ist \(a_8-a_4\) größer als \(\frac12\).` },
      ex:R`Gegeben: \(a_n=\sum_{k=1}^{n}\frac1k\). Die Schritte \(a_{n+1}-a_n=\frac1{n+1}\) gehen gegen \(0\).<br>Aber: \(a_{2n}-a_n=\frac1{n+1}+\dots+\frac1{2n}\ge n\cdot\frac1{2n}=\frac12\). Konkret \(n=4\): \(a_8-a_4=\frac15+\frac16+\frac17+\frac18=\frac{533}{840}\approx0{,}63\ge\frac12\).<br>Ergebnis: Für \(\varepsilon=\frac12\) gibt es kein passendes \(N\) — keine Cauchy-Folge, also (nach dem Cauchy-Kriterium) divergent.` },
    { y:"satz", n:R`Konvergent ⇒ Cauchy`,
      b:R`Jede konvergente Folge ist eine Cauchy-Folge: Gilt \(a_n\to a^*\) und ist \(N\) so gewählt, dass \(|a_n-a^*| < \frac\varepsilon2\) für alle \(n\ge N\), dann gilt für \(n,m\ge N\) \[|a_n-a_m|\le|a_n-a^*|+|a^*-a_m| < \tfrac\varepsilon2+\tfrac\varepsilon2=\varepsilon.\]`,
      w:R`Wenn zwei Glieder beide nah am Grenzwert liegen, liegen sie auch nah beieinander (Dreiecksungleichung).`,
      viz:{ t:"strahl", x:[-0.1,0.1], ticks:[-0.05,0,0.05], beschr:{"-0.05":"a*−ε/2","0":"a*","0.05":"a*+ε/2"},
        intervalle:[{ a:-0.05, b:0.05, l:"(", r:")", farbe:1 }],
        punkte:[{ x:-0.03, text:"aₙ", farbe:2, pos:"unten", hoch:1 }, { x:0.04, text:"aₘ", farbe:2, pos:"unten", hoch:1 }],
        spannen:[{ a:-0.03, b:0.04, text:"< ε" }],
        cap:R`Liegen \(a_n\) und \(a_m\) beide in der \(\frac\varepsilon2\)-Umgebung von \(a^*\), ist ihr Abstand kleiner als \(\varepsilon\).` },
      ex:R`Gegeben: \(a_n=\frac1n\to0\), \(\varepsilon=0{,}1\).<br>Für \(n\ge21\) ist \(|a_n-0|\le\frac1{21} < 0{,}05=\frac\varepsilon2\).<br>Also für \(n,m\ge21\): \(|a_n-a_m|\le\frac1n+\frac1m < 0{,}05+0{,}05=0{,}1\).` },
    { y:"satz", n:R`Cauchy ⇒ beschränkt`,
      b:R`Jede Cauchy-Folge ist beschränkt. Beweisidee: Zu \(\varepsilon=1\) gibt es \(N\) mit \(|a_n-a_N| < 1\) für \(n\ge N\); dann ist \[|a_n|\le\max\{|a_0|,\dots,|a_{N-1}|,\ |a_N|+1\}\quad\text{für alle } n.\]`,
      w:R`Ab \(N\) bleibt die Folge in der 1-Umgebung von \(a_N\); davor gibt es nur endlich viele Glieder.`,
      viz:{ t:"folge", a:"2+pow(-1,n)/n", n:[1,15], y:[0,4], band:{ y:2.5, eps:1, text:"a₂ ± 1" }, ab:{ n:2, text:"ab N = 2" }, achsen:["n","aₙ"],
        cap:R`Ab \(n=2\) liegen alle Glieder im Streifen \(a_2\pm1=(1{,}5;\,3{,}5)\); dazu kommt nur noch \(a_1=1\).` },
      ex:R`Gegeben: \(a_n=2+\frac{(-1)^n}{n}\) (\(n\ge1\)), \(\varepsilon=1\).<br>Für \(n,m\ge2\): \(|a_n-a_m|\le\frac12+\frac13=\frac56 < 1\), also passt \(N=2\), \(a_2=2{,}5\).<br>Schranke: \(|a_n|\le\max\{|a_1|,\ |a_2|+1\}=\max\{1;\ 3{,}5\}=3{,}5\).` },
    { y:"satz", n:R`Cauchy-Kriterium`,
      b:R`In \(\mathbb R\) und \(\mathbb C\) gilt: Eine Folge konvergiert genau dann, wenn sie eine Cauchy-Folge ist.`,
      w:R`Man kann Konvergenz zeigen, ohne den Grenzwert zu kennen. Beweisidee für „⇐“: Cauchy ⇒ beschränkt ⇒ (Bolzano–Weierstraß) es gibt eine konvergente Teilfolge; eine Cauchy-Folge mit konvergenter Teilfolge konvergiert insgesamt gegen denselben Grenzwert.`,
      viz:{ t:"kette", glieder:["Cauchy","beschränkt","konv. Teilfolge","konvergent"], pfeil:"⇒", oben:["","B–W","Cauchy"], farbe:1,
        cap:R`Beweisplan für „Cauchy ⇒ konvergent“ in \(\mathbb R\) und \(\mathbb C\).` },
      ex:R`Gegeben: \(a_n=\sum_{k=1}^{n}\frac1{k^2}\). Für \(k\ge2\) ist \(\frac1{k^2}\le\frac1{(k-1)k}=\frac1{k-1}-\frac1k\).<br>Für \(m > n\ge1\): \(a_m-a_n=\sum_{k=n+1}^{m}\frac1{k^2}\le\frac1n-\frac1m < \frac1n\). Also passt jedes \(N > \frac1\varepsilon\).<br>Ergebnis: Cauchy-Folge, also konvergent — ohne dass man den Grenzwert kennen muss.` },
    { y:"satz", n:R`In ℚ gilt das Kriterium nicht`,
      b:R`Es gibt Cauchy-Folgen aus rationalen Zahlen, die in \(\mathbb Q\) keinen Grenzwert haben. „Cauchy ⇒ konvergent“ braucht die Vollständigkeit von \(\mathbb R\).`,
      w:R`Die Glieder rücken zusammen, aber die Stelle, auf die sie zulaufen, fehlt in \(\mathbb Q\).`,
      ex:R`Gegeben: \(d_n\) = \(\sqrt2\) auf \(n\) Nachkommastellen abgeschnitten: \(d_0=1,\ d_1=1{,}4,\ d_2=1{,}41,\ d_3=1{,}414\).<br>Für \(n,m\ge N\) liegen \(d_n,d_m\) in \([d_N,\ d_N+10^{-N})\), also \(|d_n-d_m| < 10^{-N}\): Cauchy-Folge in \(\mathbb Q\).<br>Ihr Grenzwert \(\sqrt2\) ist aber nicht rational.` },
    { y:"technik", n:R`Rezept: Cauchy nachweisen`, tk:["kontraktion"],
      b:R`Für \(m > n\) die Differenz als Teleskopsumme schreiben, \[|a_m-a_n|\le\sum_{k=n}^{m-1}|a_{k+1}-a_k|,\] und die Schritte z. B. mit der geometrischen Summe abschätzen. Wichtigster Fall: Gilt \(|a_{k+1}-a_k|\le q\,|a_k-a_{k-1}|\) für alle \(k\ge1\) mit festem \(q\), \(0\le q < 1\), dann zeigt man zuerst per Induktion \(|a_{k+1}-a_k|\le q^k\,|a_1-a_0|\) für alle \(k\in\mathbb N\) und erhält \[|a_m-a_n|\le|a_1-a_0|\sum_{k=n}^{m-1}q^k\le\frac{q^n}{1-q}\,|a_1-a_0|\quad\text{für } m > n.\] Wegen \(q^n\to0\) ist \((a_n)\) dann eine Cauchy-Folge.`,
      w:R`Kann man die einzelnen Schritte durch eine geometrische Folge abschätzen, ist auch ihre Summe klein.`,
      ex:R`Gegeben: \(|a_{k+1}-a_k|\le\left(\frac12\right)^k\) für alle \(k\) (z. B. \(a_n=\sum_{k=0}^{n-1}\frac{(-1)^k}{2^k}\)).<br>Für \(m > n\): \(|a_m-a_n|\le\sum_{k=n}^{m-1}\left(\frac12\right)^k < \left(\frac12\right)^n\cdot\frac1{1-\frac12}=\left(\frac12\right)^{n-1}\).<br>Zu \(\varepsilon=0{,}01\): \(2^7=128\ge100\), also passt \(N=8\): \(|a_m-a_n| < \frac1{128} < 0{,}01\) für \(m > n\ge8\).` }
  ],
  fallen:[
    R`\(|a_{n+1}-a_n|\to0\) reicht nicht — \(n\) und \(m\) müssen unabhängig voneinander \(\ge N\) sein dürfen.`,
    R`In \(\mathbb Q\) gilt das Kriterium nicht: Rationale Näherungen von \(\sqrt2\) bilden eine Cauchy-Folge ohne Grenzwert in \(\mathbb Q\).`,
    R`Das \(N\) muss für <i>alle</i> Paare \(n,m\ge N\) gleichzeitig passen — es darf nicht von \(m\) abhängen.`
  ]
};
})();

/* =========================================================================
   TEIL D — REIHEN (dazugekommen mit Hausübung 8; Stoff für Testat 3)
   Neue Werkzeuge + Zuordnung + Themenseiten D1, D2. Gleiche Regeln und gleiches Schema wie oben.
   ========================================================================= */
(function(){ const R = String.raw; window.STOFF = window.STOFF || {};

Object.assign(window.TOOLS_PLUS, {
  reihe:{ typ:"def", n:R`Reihe & Partialsummen`,
    d:R`\(s_n=\sum_{k=0}^{n}a_k\) heißt \(n\)-te Partialsumme. Die Reihe \(\sum_{k=0}^{\infty}a_k\) konvergiert, wenn die Folge \((s_n)\) konvergiert; ihr Wert ist \(\lim_{n\to\infty}s_n\).` },
  geomreihe:{ typ:"satz", n:R`Geometrische Reihe`,
    d:R`Für \(|q| < 1\) gilt \(\sum_{k=0}^{\infty}q^k=\frac1{1-q}\). Für \(|q|\ge1\) divergiert die Reihe.` },
  teleskop:{ typ:"technik", n:R`Teleskopsumme`,
    d:R`\(\sum_{k=m}^{n}(b_{k+1}-b_k)=b_{n+1}-b_m\): Alle mittleren Glieder heben sich auf, es bleiben das letzte und das erste.` },
  nullfolgenkrit:{ typ:"satz", n:R`Notwendig: Glieder → 0`,
    d:R`Konvergiert \(\sum a_k\), dann gilt \(a_k\to0\). Die Umkehrung ist falsch (harmonische Reihe). Also: \(a_k\not\to0\) ⇒ die Reihe divergiert.` },
  cauchyreihe:{ typ:"satz", n:R`Cauchy-Kriterium für Reihen`,
    d:R`\(\sum a_k\) konvergiert genau dann, wenn es zu jedem \(\varepsilon>0\) ein \(N\) gibt mit \(\big|\sum_{k=m+1}^{n}a_k\big| < \varepsilon\) für alle \(n>m\ge N\).` },
  monoreihe:{ typ:"satz", n:R`Glieder ≥ 0: konvergent ⇔ beschränkt`,
    d:R`Sind alle \(a_k\ge0\), dann wachsen die Partialsummen monoton. Die Reihe konvergiert genau dann, wenn die Partialsummen nach oben beschränkt sind.` },
  majorante:{ typ:"satz", n:R`Majorantenkriterium`,
    d:R`Gilt \(|a_k|\le b_k\) für alle \(k\ge k_0\) und konvergiert \(\sum b_k\), dann konvergiert auch \(\sum a_k\).` },
  minorante:{ typ:"satz", n:R`Minorantenkriterium`,
    d:R`Gilt \(a_k\ge b_k\ge0\) für alle \(k\ge k_0\) und divergiert \(\sum b_k\), dann divergiert auch \(\sum a_k\).` },
  harmonisch:{ typ:"satz", n:R`Harmonische Reihe divergiert`,
    d:R`\(\sum_{k=1}^{\infty}\frac1k\) divergiert, obwohl \(\frac1k\to0\): Für die Partialsummen gilt \(s_{2n}-s_n\ge\frac12\) für alle \(n\ge1\).` },
  reihek2:{ typ:"satz", n:R`Σ 1/k² konvergiert`,
    d:R`\(\sum_{k=1}^{\infty}\frac1{k^2}\) konvergiert: Für \(k\ge2\) ist \(\frac1{k^2}\le\frac1{k-1}-\frac1k\), also sind alle Partialsummen kleiner als \(2\).` },
  kontraktion:{ typ:"satz", n:R`Schritte schrumpfen mit festem Faktor`,
    d:R`Gilt \(|a_{n+1}-a_n|\le q\,|a_n-a_{n-1}|\) für alle \(n\ge1\) mit einem festen \(q\), \(0\le q < 1\), dann ist \((a_n)\) eine Cauchy-Folge: \(|a_m-a_n|\le\frac{q^n}{1-q}\,|a_1-a_0|\) für \(m>n\).` }
});

Object.assign(window.TOOL_SEC, {
  kontraktion:"C6",
  reihe:"D1", geomreihe:"D1", teleskop:"D1", nullfolgenkrit:"D1", cauchyreihe:"D1", monoreihe:"D1",
  majorante:"D2", minorante:"D2", harmonisch:"D2", reihek2:"D2"
});

window.STOFF["D1"] = {
  kern:R`Eine Reihe ist nichts anderes als die Folge ihrer Partialsummen. Alles, was über Folgen bekannt ist — Grenzwertsätze, „monoton und beschränkt“, Cauchy-Kriterium —, lässt sich deshalb direkt auf Reihen übertragen. Neu ist nur die Blickrichtung: Man kennt die Glieder \(a_k\) und fragt nach dem Verhalten der Summen.`,
  items:[
    { y:"def", n:R`Reihe, Partialsumme, Wert`, tk:["reihe"],
      b:R`Zu einer Folge \((a_k)\) heißt \[s_n:=\sum_{k=0}^{n}a_k\] die \(n\)-te <b>Partialsumme</b>. Die Reihe \(\sum_{k=0}^{\infty}a_k\) heißt <b>konvergent</b>, wenn die Folge \((s_n)\) konvergiert. Dann schreibt man \[\sum_{k=0}^{\infty}a_k:=\lim_{n\to\infty}s_n\] für ihren <b>Wert</b>. Andernfalls heißt die Reihe divergent. Beginnt die Summation bei einem anderen Index \(k_0\) (oft \(k_0=1\)), dann ist \(s_n=\sum_{k=k_0}^{n}a_k\) für \(n\ge k_0\). Statt „Wert“ sagt man auch „Summe“ oder „Grenzwert“ der Reihe.`,
      w:R`Das Zeichen \(\sum_{k=0}^{\infty}a_k\) steht für zwei Dinge: für die Folge der Partialsummen und — falls sie konvergiert — für deren Grenzwert.`,
      viz:{ t:"folge", werte:[1,1.5,1.75,1.875,1.9375,1.96875,1.984375,1.9921875], n:[0,7], y:[0,2.3],
        linien:[{ y:2, text:"Wert 2", farbe:2, strich:true }], achsen:["n","sₙ"],
        cap:R`Partialsummen von \(\sum\left(\frac12\right)^k\): Sie wachsen und nähern sich dem Wert \(2\).` },
      ex:R`Gegeben: \(a_k=\left(\frac12\right)^k\).<br>Partialsummen: \(s_0=1,\ s_1=1{,}5,\ s_2=1{,}75,\ s_3=1{,}875\); allgemein \(s_n=2-\left(\frac12\right)^n\) (geometrische Summe).<br>Ergebnis: \(s_n\to2\), also \(\sum_{k=0}^{\infty}\left(\frac12\right)^k=2\).` },
    { y:"satz", n:R`Geometrische Reihe`, tk:["geomreihe"],
      b:R`Für \(q\in\mathbb C\) mit \(|q| < 1\) gilt \[\sum_{k=0}^{\infty}q^k=\frac1{1-q},\] denn \(s_n=\frac{1-q^{n+1}}{1-q}\) und \(q^{n+1}\to0\). Für \(|q|\ge1\) divergiert die Reihe, weil ihre Glieder keine Nullfolge bilden.`,
      w:R`Die wichtigste Vergleichsreihe: Jede Reihe, deren Glieder mindestens so schnell fallen wie \(q^k\) mit festem \(|q| < 1\), konvergiert.`,
      ex:R`Gegeben: \(q=\frac13\).<br>\(\sum_{k=0}^{\infty}\left(\frac13\right)^k=\frac1{1-\frac13}=\frac32\).<br>Start bei \(k=1\): Das Glied zu \(k=0\) fehlt, also \(\sum_{k=1}^{\infty}\left(\frac13\right)^k=\frac32-1=\frac12\).` },
    { y:"technik", n:R`Teleskopsumme`, tk:["teleskop"],
      b:R`Lässt sich \(a_k\) als Differenz \(a_k=b_k-b_{k+1}\) schreiben, dann heben sich in der Partialsumme alle mittleren Glieder auf: \[\sum_{k=1}^{n}(b_k-b_{k+1})=b_1-b_{n+1}.\] Die Reihe konvergiert genau dann, wenn \((b_n)\) konvergiert; ihr Wert ist dann \(b_1-\lim_{n\to\infty}b_n\). Steht die Differenz andersherum, \(a_k=b_{k+1}-b_k\), dann ist entsprechend \(s_n=b_{n+1}-b_1\) — auf das Vorzeichen achten.`,
      w:R`Erst die Partialsumme als geschlossenen Ausdruck hinschreiben, dann den Grenzwert bilden — in dieser Reihenfolge.`,
      ex:R`Gegeben: \(\sum_{k=1}^{\infty}\frac1{k(k+1)}\).<br>Zerlegen: \(\frac1{k(k+1)}=\frac1k-\frac1{k+1}\). Partialsumme: \(s_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1n-\frac1{n+1}\right)=1-\frac1{n+1}\).<br>Ergebnis: \(s_n\to1\), also hat die Reihe den Wert \(1\).` },
    { y:"satz", n:R`Notwendige Bedingung: die Glieder gehen gegen 0`, tk:["nullfolgenkrit"],
      b:R`Konvergiert \(\sum a_k\), dann ist \((a_k)\) eine Nullfolge — denn mit \(s:=\lim_{n\to\infty}s_n\) gilt \(a_n=s_n-s_{n-1}\to s-s=0\). Umgekehrt gelesen: Ist \((a_k)\) <b>keine</b> Nullfolge, dann divergiert die Reihe.`,
      w:R`Ein schneller Test für Divergenz. Für Konvergenz taugt er nicht: Die Glieder der harmonischen Reihe gehen gegen \(0\), und sie divergiert trotzdem.`,
      ex:R`Gegeben: \(\sum_{k=1}^{\infty}\frac{k}{k+1}\).<br>Die Glieder \(\frac{k}{k+1}=1-\frac1{k+1}\) gehen gegen \(1\ne0\).<br>Ergebnis: Die Reihe divergiert.` },
    { y:"satz", n:R`Cauchy-Kriterium für Reihen`, tk:["cauchyreihe"],
      b:R`Die Reihe \(\sum a_k\) konvergiert genau dann, wenn \[\forall\varepsilon>0\ \exists N\in\mathbb N\ \forall n>m\ge N:\ \Big|\sum_{k=m+1}^{n}a_k\Big| < \varepsilon.\] Das ist das Cauchy-Kriterium für die Folge \((s_n)\), denn \(s_n-s_m=\sum_{k=m+1}^{n}a_k\).`,
      w:R`Ab einem Index \(N\) ist jedes noch so lange Stück der Reihe klein. Den Wert der Reihe braucht man dafür nicht zu kennen.`,
      ex:R`Gegeben: \(a_k=\left(\frac12\right)^k\), \(\varepsilon=0{,}01\).<br>Für \(n>m\): \(\sum_{k=m+1}^{n}\left(\frac12\right)^k=\left(\frac12\right)^m\Big(1-\left(\frac12\right)^{n-m}\Big) < \left(\frac12\right)^m\).<br>Ergebnis: Wegen \(\left(\frac12\right)^7=\frac1{128} < 0{,}01\) passt \(N=7\).` },
    { y:"satz", n:R`Glieder ≥ 0: konvergent genau dann, wenn die Partialsummen beschränkt sind`, tk:["monoreihe"],
      b:R`Sind alle \(a_k\ge0\), dann ist \((s_n)\) monoton wachsend, denn \(s_{n+1}-s_n=a_{n+1}\ge0\). Nach dem Satz über monotone beschränkte Folgen konvergiert die Reihe genau dann, wenn es ein \(C\) gibt mit \(s_n\le C\) für alle \(n\).`,
      w:R`Bei nichtnegativen Gliedern gibt es nur zwei Möglichkeiten: Die Partialsummen bleiben beschränkt (konvergent) oder sie wachsen über jede Schranke.`,
      ex:R`Gegeben: \(\sum_{k=0}^{\infty}\frac1{k!}\).<br>Für \(k\ge1\) ist \(k!\ge2^{k-1}\), also \(\frac1{k!}\le\left(\frac12\right)^{k-1}\). Damit \(s_n\le1+\sum_{k=1}^{n}\left(\frac12\right)^{k-1} < 1+2=3\).<br>Ergebnis: Partialsummen beschränkt, Glieder \(\ge0\) — die Reihe konvergiert.` },
    { y:"rechnen", n:R`Rechenregeln für konvergente Reihen`,
      b:R`Sind \(\sum a_k\) und \(\sum b_k\) konvergent und \(c\in\mathbb C\), dann gilt \[\sum_{k=0}^{\infty}(a_k+b_k)=\sum_{k=0}^{\infty}a_k+\sum_{k=0}^{\infty}b_k,\qquad\sum_{k=0}^{\infty}c\,a_k=c\sum_{k=0}^{\infty}a_k.\] Endlich viele Glieder zu ändern oder wegzulassen ändert nichts an Konvergenz oder Divergenz — wohl aber am Wert.`,
      w:R`Das sind die Grenzwertsätze, angewendet auf die Partialsummen.`,
      ex:R`Gegeben: \(\sum_{k=0}^{\infty}\Big(3\cdot\left(\frac12\right)^k+\left(\frac13\right)^k\Big)\).<br>Beide Teile sind geometrische Reihen: \(3\cdot2+\frac32\).<br>Ergebnis: Die Reihe hat den Wert \(7{,}5\).` }
  ],
  fallen:[
    R`\(a_k\to0\) reicht <b>nicht</b> für Konvergenz — die harmonische Reihe ist das Gegenbeispiel. Als Test taugt nur die Kontraposition von „konvergent ⇒ Nullfolge“: Glieder keine Nullfolge ⇒ divergent.`,
    R`Teleskop: zuerst die Partialsumme \(s_n\) ausrechnen, dann \(n\to\infty\). Wer in der unendlichen Summe „alles wegkürzt“, übersieht das Restglied \(b_{n+1}\) — und das entscheidet über Konvergenz.`,
    R`Der Wert hängt vom Startindex ab: Für \(|q| < 1\) ist \(\sum_{k=0}^{\infty}q^k=\frac1{1-q}\), aber \(\sum_{k=1}^{\infty}q^k=\frac q{1-q}\).`,
    R`„Ist die Reihe konvergent? Wenn ja, Grenzwert bestimmen“ sind zwei Fragen: Auch bei Divergenz gehört ein Beweis dazu (z. B. Partialsummen unbeschränkt).`,
    R`Die Summenregel setzt voraus, dass <b>beide</b> Reihen konvergieren: \(\sum_{k=1}^{\infty}\big(\frac1k-\frac1{k+1}\big)=1\), aber \(\sum\frac1k\) und \(\sum\frac1{k+1}\) divergieren — hier darf man die Reihe nicht in zwei Einzelreihen zerlegen.`
  ]
};

window.STOFF["D2"] = {
  kern:R`Man vergleicht die Glieder mit einer Reihe, deren Verhalten man kennt. Wer <i>betragsmäßig</i> gliedweise unter einer konvergenten Reihe bleibt (\(|a_k|\le b_k\)), konvergiert; wer gliedweise über einer divergenten Reihe mit nichtnegativen Gliedern liegt, divergiert. Die Kunst liegt im Abschätzen: den Bruch gezielt vergrößern oder verkleinern, bis eine bekannte Reihe dasteht.`,
  items:[
    { y:"satz", n:R`Majorantenkriterium`, tk:["majorante"],
      b:R`Gilt \(|a_k|\le b_k\) für alle \(k\ge k_0\) und ist \(\sum b_k\) konvergent, dann konvergiert auch \(\sum a_k\). Beweisidee mit dem Cauchy-Kriterium: Für \(n>m\ge k_0\) ist \[\Big|\sum_{k=m+1}^{n}a_k\Big|\le\sum_{k=m+1}^{n}|a_k|\le\sum_{k=m+1}^{n}b_k,\] und die rechte Seite wird für große \(m\) beliebig klein.`,
      w:R`Die konvergente Reihe \(\sum b_k\) heißt Majorante: Sie liegt gliedweise über den Beträgen \(|a_k|\) und „deckelt“ deren Partialsummen.`,
      ex:R`Gegeben: \(\sum_{k=1}^{\infty}\frac1{k^2+3}\).<br>Für alle \(k\ge1\) ist \(k^2+3\ge k^2\), also \(0\le\frac1{k^2+3}\le\frac1{k^2}\). Die Reihe \(\sum\frac1{k^2}\) konvergiert.<br>Ergebnis: Nach dem Majorantenkriterium konvergiert die Reihe.` },
    { y:"satz", n:R`Minorantenkriterium`, tk:["minorante"],
      b:R`Gilt \(a_k\ge b_k\ge0\) für alle \(k\ge k_0\) und ist \(\sum b_k\) divergent, dann divergiert auch \(\sum a_k\). Das ist das Majorantenkriterium, umgekehrt gelesen: Wäre \(\sum a_k\) konvergent, dann wäre sie eine konvergente Majorante für \(\sum b_k\).`,
      w:R`Die divergente Reihe \(\sum b_k\) heißt Minorante: Sie liegt gliedweise darunter und treibt die Partialsummen über jede Schranke.`,
      ex:R`Gegeben: \(\sum_{k=1}^{\infty}\frac1{\sqrt k}\).<br>Für \(k\ge1\) ist \(\sqrt k\le k\), also \(\frac1{\sqrt k}\ge\frac1k\ge0\). Die harmonische Reihe \(\sum\frac1k\) divergiert.<br>Ergebnis: Nach dem Minorantenkriterium divergiert die Reihe.` },
    { y:"satz", n:R`Die harmonische Reihe divergiert`, tk:["harmonisch"],
      b:R`\(\sum_{k=1}^{\infty}\frac1k\) ist divergent. Für die Partialsummen gilt nämlich für jedes \(n\ge1\) \[s_{2n}-s_n=\frac1{n+1}+\dots+\frac1{2n}\ge n\cdot\frac1{2n}=\frac12,\] also ist \((s_n)\) keine Cauchy-Folge.`,
      w:R`Die Standard-Minorante. Die Glieder gehen gegen \(0\), aber zu langsam: Jede Verdopplung der Gliederzahl bringt mindestens \(\frac12\) dazu.`,
      viz:{ t:"folge", werte:[1,1.5,1.8333,2.0833,2.2833,2.45,2.5929,2.7179,2.829,2.929,3.0199,3.1032,3.1801,3.2516,3.3182,3.3807], n:[1,16], y:[0,4],
        linien:[{ y:2.0833, text:"s₄", farbe:2, strich:true }, { y:2.7179, text:"s₈", farbe:4, strich:true }], achsen:["n","sₙ"],
        cap:R`Partialsummen der harmonischen Reihe: Von \(s_4\) bis \(s_8\) kommt mehr als \(\frac12\) dazu — und bei jeder Verdopplung des Index mindestens \(\frac12\).` },
      ex:R`Partialsummen: \(s_1=1,\ s_2=1{,}5,\ s_4=\frac{25}{12}\approx2{,}08,\ s_8=\frac{761}{280}\approx2{,}72\).<br>Zuwächse: \(s_2-s_1=0{,}5\), \(s_4-s_2\approx0{,}58\), \(s_8-s_4\approx0{,}63\) — jedes Mal mindestens \(\frac12\).<br>Ergebnis: \(s_{2^m}\ge1+\frac m2\), die Partialsummen sind unbeschränkt.` },
    { y:"satz", n:R`Σ 1/k² konvergiert`, tk:["reihek2"],
      b:R`\(\sum_{k=1}^{\infty}\frac1{k^2}\) ist konvergent. Für \(k\ge2\) gilt \[\frac1{k^2}\le\frac1{(k-1)k}=\frac1{k-1}-\frac1k,\] also \(s_n\le1+\sum_{k=2}^{n}\Big(\frac1{k-1}-\frac1k\Big)=2-\frac1n < 2\). Die Partialsummen wachsen und sind beschränkt. Erst recht konvergiert \(\sum\frac1{k^p}\) für jedes \(p\in\mathbb N\) mit \(p\ge2\).`,
      w:R`Die Standard-Majorante neben der geometrischen Reihe. Merke das Paar: \(\sum\frac1k\) divergiert, \(\sum\frac1{k^2}\) konvergiert.`,
      ex:R`Partialsummen: \(s_1=1,\ s_2=1{,}25,\ s_3\approx1{,}361,\ s_4\approx1{,}424\).<br>Schranke: \(s_4\le2-\frac14=1{,}75\) ✓.<br>Ergebnis: Alle Partialsummen liegen unter \(2\); die Reihe konvergiert.` },
    { y:"technik", n:R`Rezept: die passende Vergleichsreihe finden`,
      b:R`<b>1.</b> Größenordnung der Glieder für große \(k\) ablesen (höchste Potenzen in Zähler und Nenner). <b>2.</b> Vermutung: verhält sich wie \(\frac1{k^2}\) oder \(q^k\) (konvergent) oder wie \(\frac1k\) (divergent). <b>3.</b> Für Konvergenz den Bruch <b>vergrößern</b> — Zähler größer, Nenner kleiner machen —, bis ein Vielfaches einer bekannten konvergenten Reihe dasteht. Für Divergenz den Bruch <b>verkleinern</b>, bis \(\frac ck\) mit \(c>0\) dasteht. <b>4.</b> Dazuschreiben, für welche \(k\) die Abschätzung gilt, und das Kriterium beim Namen nennen.`,
      w:R`Die Abschätzung muss in die richtige Richtung zeigen: „kleiner als eine divergente Reihe“ oder „größer als eine konvergente“ sagt nichts.`,
      ex:R`Gegeben: \(\sum_{k=1}^{\infty}\frac{k+1}{k^3+2}\). Größenordnung: \(\frac{k}{k^3}=\frac1{k^2}\) — Vermutung: konvergent.<br>Vergrößern: Für \(k\ge1\) ist \(k+1\le2k\) und \(k^3+2\ge k^3\), also \(0\le\frac{k+1}{k^3+2}\le\frac{2k}{k^3}=\frac2{k^2}\).<br>Ergebnis: \(\sum\frac2{k^2}\) konvergiert, nach dem Majorantenkriterium also auch die gegebene Reihe.` }
  ],
  fallen:[
    R`Richtung prüfen: Die Majorante muss <b>größer</b> sein und konvergieren, die Minorante <b>kleiner</b> sein und divergieren. Aus \(a_k\le\frac1k\) folgt gar nichts.`,
    R`Beim Majorantenkriterium den Betrag nicht vergessen (\(|a_k|\le b_k\)); beim Minorantenkriterium müssen die Glieder nichtnegativ sein.`,
    R`Das Kriterium liefert nur Konvergenz, nicht den Wert der Reihe.`,
    R`Angeben, ab welchem Index die Abschätzung gilt — „für alle \(k\ge1\)“ oder „für alle \(k\ge k_0\)“. Endlich viele Glieder am Anfang spielen für die Konvergenz keine Rolle.`
  ]
};
})();
