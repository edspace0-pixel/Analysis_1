/* =========================================================================
   STOFF — Inhalte der Themenseiten (#/stoff/<id>) + weitere Werkzeuge + Zuordnung Werkzeug → Thema.
   Eigene Gliederung und eigene Formulierungen; der Inhalt orientiert sich am Modul Analysis 1 (Uni Stuttgart).
   Erweitern: neues Thema = Abschnitt in SKRIPT (index.html) + Eintrag hier. Neues Werkzeug = Eintrag in TOOLS_PLUS + TOOL_SEC.
   Regeln wie in index.html: R`…`-Texte ohne Backtick und ohne Dollar-Klammer; in Formeln nach < immer ein Leerzeichen.
   Schema Thema:  kern (Kernidee) · items:[{ y:"def|satz|technik|rechnen", n:Name, b:Aussage, w?:in Worten }] · bsp:[{ t, b }] · fallen:[…]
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
    d:R`\(z^3-1=(z-1)(z^2+z+1)\) und \(z^3+1=(z+1)(z^2-z+1)\) — die geometrische Summe rückwärts gelesen.` }
};

/* ---------- Werkzeug → Thema (für Themenseiten, Popover, Suche). Auch die Werkzeuge aus index.html stehen hier. ---------- */
window.TOOL_SEC = {
  wahrheit:"A1", quantoren:"A1", demorgan:"A1", widerspruch:"A1", eindeutig:"A1", ringschluss:"A1", gegenbeispiel:"A1", fallunterscheidung:"A1", entwederoder:"A1", testen:"A1",
  mengenops:"A2", mengengleich:"A2",
  abbildung:"A3", bildurbild:"A3", umkehr:"A3", verkettung:"A3",
  induktion:"A4", induktionN0:"A4", induktion2:"A4",
  summe:"A5", summenregeln:"A5", abspalten:"A5", ausklammern:"A5", geosumme:"A5", binom:"A5", pascal:"A5", binomsatz:"A5",
  koerper:"B1", bem23:"B1",
  ordnung:"B2", betrag:"B2", bernoulli:"B2", potmono:"B2", ukette:"B2", umformen:"B2", quaderg:"B2", mittel:"B2",
  ninduktiv:"B3", nminus1:"B3", wohlordnung:"B3",
  supinf:"B4", supchar:"B4", maxsup:"B4", supsumme:"B4", archimedes:"B4",
  intervallsch:"B5", dicht:"B5", wurzel2:"B5",
  abzaehlbar:"B6", cantor:"B6", surjbild:"B6",
  kompl:"B7", komplbetrag:"B7", pq:"B7", faktor:"B7",
  konvdef:"C1", konvbeschr:"C1", indexshift:"C1", epswahl:"C1",
  grenzwertsaetze:"C2", quetsch:"C2", grenzmono:"C2",
  monokonv:"C3",
  teilfolge:"C4", hp:"C4", bw:"C4", rekkonstr:"C4",
  limsup:"C5", bestdiv:"C5",
  cauchy:"C6"
};

/* ---------- Themenseiten ---------- */
window.STOFF = {

/* ===================== Teil A — Sprache und Werkzeuge ===================== */
A1:{
  kern:R`Eine Aussage ist entweder wahr oder falsch. Mit <i>nicht, und, oder, folgt</i> baut man neue Aussagen, mit \(\forall\) und \(\exists\) spricht man über alle bzw. über mindestens ein Element. Fast jeder Beweis folgt einer von wenigen Standardformen.`,
  items:[
    { y:"def", n:R`Verknüpfungen`, b:R`\(\neg A\) (nicht), \(A\land B\) (und), \(A\lor B\) (oder), \(A\Rightarrow B\) (aus A folgt B), \(A\Leftrightarrow B\) (genau dann, wenn).`,
      w:R`Das mathematische „oder“ schließt „beides“ ein. \(A\Rightarrow B\) ist nur dann falsch, wenn \(A\) wahr und \(B\) falsch ist — über die Wahrheit von \(A\) sagt es nichts.` },
    { y:"rechnen", n:R`De Morgan`, b:R`\[\neg(A\land B)\Leftrightarrow(\neg A)\lor(\neg B),\qquad \neg(A\lor B)\Leftrightarrow(\neg A)\land(\neg B)\]`,
      w:R`Beim Verneinen tauschen „und“ und „oder“ die Rollen. Nachweis: Wahrheitstafel.` },
    { y:"def", n:R`Quantoren`, b:R`\(\forall x\in X: A(x)\) — für alle \(x\) gilt \(A(x)\). \(\ \exists x\in X: A(x)\) — es gibt mindestens ein \(x\). \(\ \exists!\,x\in X: A(x)\) — es gibt genau ein \(x\).` },
    { y:"rechnen", n:R`Quantoren negieren`, b:R`\[\neg\big(\forall x: A(x)\big)\Leftrightarrow\exists x:\neg A(x),\qquad \neg\big(\exists x: A(x)\big)\Leftrightarrow\forall x:\neg A(x)\]`,
      w:R`Bei mehreren Quantoren von außen nach innen jeden umdrehen und die Aussage ganz innen verneinen.` },
    { y:"technik", n:R`Direkt · Kontraposition · Widerspruch`, b:R`Um \(A\Rightarrow B\) zu zeigen: <b>direkt</b> (von \(A\) nach \(B\) rechnen), per <b>Kontraposition</b> (\(\neg B\Rightarrow\neg A\) zeigen — das ist dieselbe Aussage) oder per <b>Widerspruch</b> (\(A\) und \(\neg B\) annehmen und etwas Falsches herleiten).` },
    { y:"technik", n:R`Äquivalenz · genau ein · Gegenbeispiel`, b:R`„\(\Leftrightarrow\)“ heißt zwei Richtungen zeigen. „Es gibt genau ein“ heißt Existenz <i>und</i> Eindeutigkeit zeigen. Eine „für alle“-Aussage widerlegt man mit einem einzigen Gegenbeispiel.` }
  ],
  bsp:[
    { t:R`Konvergenz verneinen`, b:R`„\(\forall\varepsilon>0\ \exists N\ \forall n\ge N:\ |a_n-a| < \varepsilon\)“ wird verneint zu „\(\exists\varepsilon>0\ \forall N\ \exists n\ge N:\ |a_n-a|\ge\varepsilon\)“ — es gibt eine Toleranz, die immer wieder verletzt wird.` },
    { t:R`Reihenfolge der Quantoren`, b:R`\(\forall x\in\mathbb N\ \exists y\in\mathbb N: y>x\) ist wahr (nimm \(y=x+1\)). \(\ \exists y\in\mathbb N\ \forall x\in\mathbb N: y>x\) ist falsch (es gäbe eine größte natürliche Zahl).` }
  ],
  fallen:[
    R`\(\forall\exists\) und \(\exists\forall\) sind verschiedene Aussagen — die Reihenfolge der Quantoren nie vertauschen.`,
    R`Beispiele beweisen keine „für alle“-Aussage; sie helfen nur beim Vermuten.`,
    R`Im Widerspruchsbeweis die Verneinung sauber bilden — dort passieren die meisten Fehler.`
  ]
},

A2:{
  kern:R`Eine Menge fasst Elemente zusammen. Aussagen über Mengen beweist man fast immer <b>elementweise</b>: ein beliebiges \(x\) nehmen und \(\cup,\cap,\setminus\) in <i>oder, und, nicht</i> übersetzen.`,
  items:[
    { y:"def", n:R`Teilmenge und Gleichheit`, b:R`\(A\subseteq B:\Leftrightarrow\forall x\in A: x\in B\). \(\ A=B\Leftrightarrow A\subseteq B\) und \(B\subseteq A\).`,
      w:R`Mengengleichheit zeigt man in zwei Richtungen — oder mit einer Kette von Äquivalenzen.` },
    { y:"def", n:R`Vereinigung, Schnitt, Differenz`, b:R`\(A\cup B=\{x: x\in A\lor x\in B\}\), \(\ A\cap B=\{x: x\in A\land x\in B\}\), \(\ A\setminus B=\{x: x\in A\land x\notin B\}\).` },
    { y:"rechnen", n:R`De Morgan für Mengen`, b:R`\[X\setminus(A\cup B)=(X\setminus A)\cap(X\setminus B),\qquad X\setminus(A\cap B)=(X\setminus A)\cup(X\setminus B)\]` },
    { y:"rechnen", n:R`Distributivgesetze`, b:R`\[A\cap(B\cup C)=(A\cap B)\cup(A\cap C),\qquad A\cup(B\cap C)=(A\cup B)\cap(A\cup C)\]` },
    { y:"def", n:R`Produktmenge`, b:R`\(A\times B=\{(a,b): a\in A,\ b\in B\}\) — die Menge aller geordneten Paare.` },
    { y:"def", n:R`Schnitt beliebig vieler Mengen`, b:R`Für eine Familie \(\mathcal M\) von Mengen ist \(\bigcap_{X\in\mathcal M}X=\{x:\ x\in X\text{ für alle }X\in\mathcal M\}\).`,
      w:R`So entsteht \(\mathbb N\): als Schnitt aller induktiven Teilmengen von \(\mathbb R\).` }
  ],
  bsp:[
    { t:R`Elementweise rechnen`, b:R`\[x\in A\setminus(B\cup C)\ \Leftrightarrow\ x\in A\land\neg(x\in B\lor x\in C)\ \Leftrightarrow\ x\in A\land x\notin B\land x\notin C\ \Leftrightarrow\ x\in(A\setminus B)\cap(A\setminus C)\]` }
  ],
  fallen:[
    R`Ein Venn-Diagramm ist eine Skizze, kein Beweis.`,
    R`\(\in\) und \(\subseteq\) nicht verwechseln: \(1\in\{1,2\}\), aber \(\{1\}\subseteq\{1,2\}\).`,
    R`Die leere Menge ist Teilmenge jeder Menge.`
  ]
},

A3:{
  kern:R`Eine Abbildung \(f:A\to B\) ordnet jedem \(a\in A\) genau ein \(f(a)\in B\) zu. <b>Injektiv</b>: kein Wert wird doppelt getroffen. <b>Surjektiv</b>: jeder Wert wird getroffen. <b>Bijektiv</b>: beides — dann lässt sich \(f\) umkehren.`,
  items:[
    { y:"def", n:R`Injektiv`, b:R`\(f(a_1)=f(a_2)\Rightarrow a_1=a_2\) für alle \(a_1,a_2\in A\).`, w:R`Jedes \(b\in B\) hat höchstens ein Urbild.` },
    { y:"def", n:R`Surjektiv`, b:R`\(\forall b\in B\ \exists a\in A: f(a)=b\).`, w:R`Jedes \(b\) hat mindestens ein Urbild. Rezept: \(b\) vorgeben, \(f(a)=b\) nach \(a\) auflösen, prüfen, dass \(a\in A\).` },
    { y:"def", n:R`Bijektiv und Umkehrabbildung`, b:R`Bijektiv = injektiv und surjektiv. Dann gibt es \(f^{-1}:B\to A\) mit \(f^{-1}(f(a))=a\) und \(f(f^{-1}(b))=b\).` },
    { y:"def", n:R`Bild und Urbild`, b:R`\(f(A')=\{f(a): a\in A'\}\subseteq B\), \(\ f^{-1}(B')=\{a\in A: f(a)\in B'\}\subseteq A\).` },
    { y:"satz", n:R`Verkettung`, b:R`\((f\circ g)(a)=f(g(a))\). Sind \(f\) und \(g\) injektiv (surjektiv, bijektiv), so ist es auch \(f\circ g\).` },
    { y:"technik", n:R`Widerlegen`, b:R`<b>Nicht injektiv</b>: zwei verschiedene Stellen mit gleichem Wert angeben. <b>Nicht surjektiv</b>: ein \(b\) angeben, das nie getroffen wird.` }
  ],
  bsp:[
    { t:R`Die Zielmenge entscheidet`, b:R`\(f(x)=\frac1x\) auf \(\mathbb R\setminus\{0\}\) ist injektiv. Als Abbildung nach \(\mathbb R\) ist \(f\) nicht surjektiv (die \(0\) wird nie getroffen), als Abbildung nach \(\mathbb R\setminus\{0\}\) ist \(f\) bijektiv mit \(f^{-1}=f\).` }
  ],
  fallen:[
    R`Definitions- und Zielmenge gehören zur Abbildung — ohne sie ist „surjektiv“ sinnlos.`,
    R`Das Urbild \(f^{-1}(B')\) gibt es immer, auch wenn \(f\) keine Umkehrabbildung hat.`,
    R`Wohldefiniertheit prüfen: Landet \(f(a)\) wirklich für jedes \(a\) in der Zielmenge?`
  ]
},

A4:{
  kern:R`Um \(A(n)\) für alle natürlichen \(n\) zu zeigen, genügen zwei Dinge: der Start und der Schritt von \(n\) auf \(n+1\). Rekursive Definitionen arbeiten genauso: ein Startwert und eine Vorschrift für den Nachfolger.`,
  items:[
    { y:"satz", n:R`Induktionsprinzip`, b:R`Gilt \(A(0)\) und für alle \(n\in\mathbb N\) die Folgerung \(A(n)\Rightarrow A(n+1)\), dann gilt \(A(n)\) für alle \(n\in\mathbb N\).`,
      w:R`Aufschreiben in drei Zeilen: <b>IA</b> (Start nachrechnen), <b>IV</b> (\(A(n)\) annehmen), <b>IS</b> (\(A(n+1)\) herleiten und dabei die IV benutzen).` },
    { y:"satz", n:R`Induktion ab n₀`, b:R`Gilt \(A(n_0)\) und \(A(n)\Rightarrow A(n+1)\) für alle \(n\ge n_0\), dann gilt \(A(n)\) für alle \(n\ge n_0\).` },
    { y:"satz", n:R`Mehrere Vorgänger`, b:R`Im Schritt dürfen alle bisherigen Aussagen \(A(n_0),\dots,A(n)\) benutzt werden.`,
      w:R`Nötig, wenn \(A(n+1)\) auf mehr als einen Vorgänger zurückgreift — dann entsprechend viele Startwerte prüfen.` },
    { y:"satz", n:R`Kleinstes Element`, b:R`Jede nichtleere Teilmenge von \(\mathbb N\) hat ein Minimum.`,
      w:R`Gäbe es ein Gegenbeispiel, dann auch ein kleinstes — daraus baut man Widersprüche und rekursive Konstruktionen.` },
    { y:"def", n:R`Rekursive Definition`, b:R`Startwert \(x_0\) und Vorschrift \(x_{n+1}=F(n,x_n)\). Beispiele: \(x^0=1,\ x^{n+1}=x^n\cdot x\) und \(0!=1,\ (n+1)!=(n+1)\cdot n!\).` },
    { y:"technik", n:R`Aussage sauber festlegen`, b:R`Vor dem Start klären: Über welche Variable läuft die Induktion? Was ist fest? Was steht mit „für alle“ <i>in</i> der Aussage \(A(n)\)?` }
  ],
  bsp:[
    { t:R`Summe der Quadrate`, b:R`Behauptung: \(\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}6\). IA \(n=0\): \(0=0\). IS:
      \[\sum_{i=1}^{n+1}i^2=\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{n+1}6\big(2n^2+7n+6\big)=\frac{(n+1)(n+2)(2n+3)}6\]` }
  ],
  fallen:[
    R`Den Induktionsanfang nicht vergessen — ohne ihn ist der Schritt wertlos.`,
    R`Im Schritt muss die Induktionsvoraussetzung wirklich benutzt werden; die Stelle markieren.`,
    R`Nicht die Behauptung umformen, bis „wahr“ dasteht — von der linken Seite zur rechten rechnen.`
  ]
},

A5:{
  kern:R`\(\sum\) und \(\prod\) sind rekursiv definierte Kurzschreibweisen. Mit wenigen Regeln — aufteilen, Faktor hineinziehen, Index verschieben — formt man die meisten Summen ohne neue Induktion um.`,
  items:[
    { y:"def", n:R`Summe und Produkt`, b:R`\(\sum_{i=m}^{n}a_i:=0\) für \(n < m\), sonst \(\sum_{i=m}^{n+1}a_i=\sum_{i=m}^{n}a_i+a_{n+1}\). Entsprechend \(\prod\) mit leerem Produkt \(1\).` },
    { y:"rechnen", n:R`Rechenregeln`, b:R`\[c\sum_{i=m}^{n}a_i=\sum_{i=m}^{n}c\,a_i,\qquad \sum_{i=m}^{n}(a_i+b_i)=\sum_{i=m}^{n}a_i+\sum_{i=m}^{n}b_i,\qquad \sum_{i=m}^{n}a_i=\sum_{i=m}^{k}a_i+\sum_{i=k+1}^{n}a_i\ \ (m\le k\le n)\]
      Indexverschiebung: \(\sum_{i=m}^{n}a_{i+1}=\sum_{i=m+1}^{n+1}a_i\).` },
    { y:"satz", n:R`Bekannte Summen`, b:R`\[\sum_{i=1}^{n}i=\frac{n(n+1)}2,\qquad \sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}6,\qquad \sum_{i=1}^{n}i^3=\Big(\frac{n(n+1)}2\Big)^2\]` },
    { y:"satz", n:R`Geometrische Summe`, b:R`Für \(x\ne1\): \(\ \sum_{j=0}^{n}x^j=\dfrac{1-x^{n+1}}{1-x}\).` },
    { y:"def", n:R`Fakultät und Binomialkoeffizient`, b:R`\(n!=\prod_{j=1}^{n}j\) (also \(0!=1\)) und \(\binom nk=\frac{n!}{k!\,(n-k)!}\) für \(k\le n\), sonst \(0\).`,
      w:R`\(\binom nk\) ist die Anzahl der \(k\)-elementigen Teilmengen einer \(n\)-elementigen Menge.` },
    { y:"satz", n:R`Pascal-Identität`, b:R`\(\binom{n+1}{k}=\binom nk+\binom n{k-1}\) für \(k\ge1\).` },
    { y:"satz", n:R`Binomischer Lehrsatz`, b:R`\((x+y)^n=\sum_{k=0}^{n}\binom nk x^k y^{n-k}\). Mit \(x=y=1\): \(\sum_{k=0}^{n}\binom nk=2^n\) — eine \(n\)-elementige Menge hat \(2^n\) Teilmengen.` }
  ],
  bsp:[
    { t:R`Geometrische Summe als Teleskop`, b:R`\[(1-x)\sum_{j=0}^{n}x^j=\sum_{j=0}^{n}x^j-\sum_{j=1}^{n+1}x^j=1-x^{n+1}\]` }
  ],
  fallen:[
    R`Leere Summe \(=0\), leeres Produkt \(=1\) (darum \(0!=1\)).`,
    R`Bei der Indexverschiebung Grenzen <i>und</i> Summand gleichzeitig anpassen.`,
    R`Die Formel für die geometrische Summe gilt nur für \(x\ne1\); für \(x=1\) ist die Summe \(n+1\).`
  ]
},

/* ===================== Teil B — Zahlen ===================== */
B1:{
  kern:R`Ein Körper ist eine Menge mit \(+\) und \(\cdot\), in der die gewohnten Rechengesetze gelten. Alles Weitere — \(a\cdot0=0\), Vorzeichenregeln, Bruchrechnung — ist nicht geschenkt, sondern folgt aus den Axiomen.`,
  items:[
    { y:"def", n:R`Körper`, b:R`(i) kommutativ: \(a+b=b+a\), \(ab=ba\). (ii) assoziativ. (iii) neutrale Elemente \(0\ne1\) mit \(a+0=a\), \(a\cdot1=a\). (iv) Inverse: zu jedem \(a\) ein \(-a\) mit \(a+(-a)=0\); zu jedem \(a\ne0\) ein \(a^{-1}\) mit \(a\cdot a^{-1}=1\). (v) distributiv: \(a(b+c)=ab+ac\).`,
      w:R`Beispiele: \(\mathbb Q\), \(\mathbb R\), \(\mathbb C\). Keine Körper: \(\mathbb N\) und \(\mathbb Z\) (Inverse fehlen).` },
    { y:"satz", n:R`Eindeutigkeit`, b:R`\(0\), \(1\), \(-a\) und \(a^{-1}\) sind eindeutig bestimmt.`,
      w:R`Praktisch: Um \(x=-a\) zu zeigen, genügt es, \(a+x=0\) nachzurechnen.` },
    { y:"rechnen", n:R`Rechenregeln`, b:R`\(a\cdot0=0\), \(\ -(-a)=a\), \(\ (-1)\cdot a=-a\), \(\ a(-b)=-(ab)\), \(\ (-a)(-b)=ab\), und für \(a,b\ne0\): \(\ (a^{-1})^{-1}=a\), \(\ (ab)^{-1}=a^{-1}b^{-1}\).` },
    { y:"satz", n:R`Nullteilerfreiheit`, b:R`Aus \(ab=0\) folgt \(a=0\) oder \(b=0\).` },
    { y:"def", n:R`Schreibweisen`, b:R`\(a-b:=a+(-b)\) und \(\frac ab:=a\cdot b^{-1}\) für \(b\ne0\). Daraus: \(\frac ac+\frac bd=\frac{ad+bc}{cd}\).` }
  ],
  bsp:[
    { t:R`\(a(-b)=-(ab)\)`, b:R`\(ab+a(-b)=a\big(b+(-b)\big)=a\cdot0=0\). Also löst \(a(-b)\) die Gleichung \(ab+x=0\); deren Lösung ist eindeutig \(-(ab)\).` }
  ],
  fallen:[
    R`Jeder Umformungsschritt braucht ein Axiom oder eine schon bewiesene Regel — dazuschreiben, welche.`,
    R`\(a\cdot0=0\) ist kein Axiom, sondern eine Folgerung.`,
    R`Die \(0\) hat kein multiplikatives Inverses (\(0\cdot x=0\ne1\)) — Teilen durch \(0\) gibt es nicht.`
  ]
},

B2:{
  kern:R`In einem geordneten Körper gibt es positive Elemente; daraus entstehen \( < \), \(\le\) und alle Regeln für Ungleichungen. Der Betrag misst Abstände: \(|x-a| < \varepsilon\) heißt, \(x\) liegt näher als \(\varepsilon\) an \(a\).`,
  items:[
    { y:"def", n:R`Geordneter Körper`, b:R`Es gibt \(K^+\subseteq K\) mit: (i) für jedes \(a\) gilt genau eines von \(a\in K^+\), \(a=0\), \(-a\in K^+\); (ii) aus \(a,b\in K^+\) folgt \(a+b\in K^+\) und \(ab\in K^+\). Man setzt \(a < b:\Leftrightarrow b-a\in K^+\).` },
    { y:"rechnen", n:R`Rechnen mit Ungleichungen`, b:R`\(a < b,\ b < c\Rightarrow a < c\). \(\ a < b\Rightarrow a+c < b+c\). \(\ a < b,\ c>0\Rightarrow ac < bc\). \(\ a < b,\ c < 0\Rightarrow ac>bc\). \(\ a^2>0\) für \(a\ne0\), insbesondere \(1>0\). \(\ ab>0\Leftrightarrow\) \(a,b\) haben dasselbe Vorzeichen. \(\ 0 < a < b\Rightarrow\frac1b < \frac1a\).` },
    { y:"satz", n:R`Monotonie der Potenz`, b:R`\(0\le a < b\Rightarrow a^k < b^k\) für alle \(k\in\mathbb N^*\).` },
    { y:"def", n:R`Betrag`, b:R`\(|x|=x\) für \(x\ge0\) und \(|x|=-x\) für \(x < 0\); also \(|x|=\max\{x,-x\}\). \(\ |x-y|\) ist der Abstand von \(x\) und \(y\).` },
    { y:"satz", n:R`Betragsregeln`, b:R`\(|xy|=|x|\,|y|\), \(\ |x+y|\le|x|+|y|\) (Dreiecksungleichung), \(\ \big||x|-|y|\big|\le|x-y|\), \(\ |x|\le c\Leftrightarrow-c\le x\le c\).` },
    { y:"satz", n:R`Bernoulli-Ungleichung`, b:R`\((1+a)^n\ge1+na\) für \(a>-1\) und \(n\in\mathbb N\).`,
      w:R`Macht aus einer Potenz einen linearen Ausdruck — das Standardwerkzeug, um zu zeigen, dass \(q^n\) beliebig groß (\(q>1\)) oder beliebig klein (\(0 < q < 1\)) wird.` },
    { y:"satz", n:R`Arithmetisches und geometrisches Mittel`, b:R`Für \(a_1,\dots,a_n\ge0\) gilt \(\ a_1\cdot a_2\cdots a_n\le\Big(\dfrac{a_1+\dots+a_n}n\Big)^n\).` }
  ],
  bsp:[
    { t:R`Betragsungleichung auflösen`, b:R`\(|x-3| < 2\Leftrightarrow-2 < x-3 < 2\Leftrightarrow1 < x < 5\).` },
    { t:R`Bernoulli anwenden`, b:R`\(2^n=(1+1)^n\ge1+n>n\) — also wächst \(2^n\) über jede Schranke.` }
  ],
  fallen:[
    R`Multiplizieren mit einer negativen Zahl dreht das Ungleichungszeichen um.`,
    R`Quadrieren erhält eine Ungleichung nur, wenn beide Seiten \(\ge0\) sind.`,
    R`\(\mathbb C\) ist nicht angeordnet: Ungleichungen gibt es dort nur zwischen Beträgen.`
  ]
},

B3:{
  kern:R`\(\mathbb N\), \(\mathbb Z\) und \(\mathbb Q\) werden als Teilmengen von \(\mathbb R\) erklärt. \(\mathbb N\) ist die kleinste Menge, die \(0\) enthält und mit \(n\) auch \(n+1\) — genau deshalb funktioniert Induktion.`,
  items:[
    { y:"def", n:R`Induktive Menge`, b:R`\(M\subseteq\mathbb R\) heißt induktiv, wenn \(0\in M\) und aus \(x\in M\) stets \(x+1\in M\) folgt.` },
    { y:"def", n:R`Natürliche Zahlen`, b:R`\(\mathbb N\) ist der Schnitt aller induktiven Teilmengen von \(\mathbb R\); \(\ \mathbb N^*=\mathbb N\setminus\{0\}\).`,
      w:R`\(\mathbb N=\{0,1,2,\dots\}\) ist selbst induktiv, und jede induktive Teilmenge von \(\mathbb N\) ist schon ganz \(\mathbb N\).` },
    { y:"satz", n:R`Eigenschaften von ℕ`, b:R`Für \(n,m\in\mathbb N\): \(n\ge0\); \(\ n+m\in\mathbb N\) und \(nm\in\mathbb N\); für \(n\ne0\) ist \(n-1\in\mathbb N\); für \(n\ge m\) ist \(n-m\in\mathbb N\). Jedes \(n\) ist entweder gerade (\(n=2k\)) oder ungerade (\(n=2k+1\)).` },
    { y:"satz", n:R`Kleinstes Element`, b:R`Jede nichtleere Teilmenge von \(\mathbb N\) hat ein Minimum.` },
    { y:"def", n:R`Ganze Zahlen`, b:R`\(\mathbb Z=\mathbb N\cup\{x\in\mathbb R: -x\in\mathbb N\}\). Summe, Differenz und Produkt ganzer Zahlen sind ganz; für \(a\in\mathbb Z\) gibt es keine ganze Zahl \(m\) mit \(a < m < a+1\).` },
    { y:"def", n:R`Rationale Zahlen`, b:R`\(\mathbb Q=\{\frac pq: p\in\mathbb Z,\ q\in\mathbb N^*\}\) ist ein geordneter Körper.`,
      w:R`\(\mathbb Q\) hat aber Lücken, z. B. fehlt \(\sqrt2\) — das behebt erst die Vollständigkeit von \(\mathbb R\).` }
  ],
  bsp:[
    { t:R`\(\mathbb N\) ist unter + abgeschlossen`, b:R`\(m\) festhalten, Induktion über \(n\): \(m+0=m\in\mathbb N\). Ist \(m+n\in\mathbb N\), dann auch \(m+(n+1)=(m+n)+1\in\mathbb N\), weil \(\mathbb N\) induktiv ist.` }
  ],
  fallen:[
    R`In diesem Modul gehört die \(0\) zu \(\mathbb N\); ohne Null schreibt man \(\mathbb N^*\).`,
    R`Auch „offensichtliche“ Eigenschaften von \(\mathbb N\) werden per Induktion bewiesen.`
  ]
},

B4:{
  kern:R`\(\mathbb R\) hat keine Lücken: Jede nichtleere, nach oben beschränkte Menge hat eine <b>kleinste</b> obere Schranke, das Supremum. Es ist der bestmögliche Deckel — und muss nicht selbst zur Menge gehören.`,
  items:[
    { y:"def", n:R`Vollständigkeit`, b:R`Sind \(A,B\subseteq\mathbb R\) nichtleer mit \(a\le b\) für alle \(a\in A\), \(b\in B\), dann gibt es ein \(x\in\mathbb R\) mit \(a\le x\le b\) für alle \(a\in A\), \(b\in B\).`,
      w:R`Zwischen eine „linke“ und eine „rechte“ Menge passt immer eine reelle Zahl.` },
    { y:"def", n:R`Schranken, Maximum, Minimum`, b:R`\(p\) ist obere Schranke von \(X\), wenn \(x\le p\) für alle \(x\in X\). \(\ \max X\) ist eine obere Schranke, die in \(X\) liegt; \(\min X\) entsprechend. Beschränkt = nach oben <i>und</i> unten beschränkt.` },
    { y:"def", n:R`Supremum und Infimum`, b:R`\(\sup X\) = kleinste obere Schranke, \(\inf X\) = größte untere Schranke (für nichtleeres, entsprechend beschränktes \(X\) existieren sie immer). Ist \(X\) nicht nach oben beschränkt, setzt man \(\sup X=\infty\); nicht nach unten beschränkt: \(\inf X=-\infty\).` },
    { y:"satz", n:R`Supremum erkennen`, b:R`\(s=\sup X\) genau dann, wenn (i) \(x\le s\) für alle \(x\in X\) und (ii) es zu jedem \(y < s\) ein \(x\in X\) mit \(y < x\) gibt.`,
      w:R`(ii) heißt: Kein kleinerer Deckel passt. Gleichwertig: Zu jedem \(\varepsilon>0\) gibt es \(x\in X\) mit \(x>s-\varepsilon\).` },
    { y:"satz", n:R`Maximum und Supremum`, b:R`\(\max X\) existiert genau dann, wenn \(\sup X\in X\); dann sind beide gleich. Ebenso für \(\min\) und \(\inf\).` },
    { y:"satz", n:R`Satz von Archimedes`, b:R`Zu jedem \(x\in\mathbb R\) gibt es \(n\in\mathbb N\) mit \(n>x\). Folgerung: Zu jedem \(\varepsilon>0\) gibt es \(n\in\mathbb N^*\) mit \(\frac1n < \varepsilon\).` },
    { y:"rechnen", n:R`Rechnen mit sup und inf`, b:R`Für nichtleere beschränkte \(A,B\): \(\sup(A+B)=\sup A+\sup B\), \(\ \inf(A+B)=\inf A+\inf B\); aus \(A\subseteq B\) folgt \(\sup A\le\sup B\).` },
    { y:"technik", n:R`Rezept: sup, inf, max, min bestimmen`, b:R`1. Kandidaten raten (Werte einsetzen). 2. Schranke nachweisen. 3. „Bestmöglich“ zeigen (Kriterium oben, oft mit Archimedes). 4. Gehört der Kandidat zur Menge? Dann ist er max bzw. min, sonst gibt es keines.` }
  ],
  bsp:[
    { t:R`\(M=\{\frac1n+\frac1m: n,m\in\mathbb N^*\}\)`, b:R`\(\sup M=\max M=2\) (für \(n=m=1\)). \(\ \inf M=0\): \(0\) ist untere Schranke, und nach Archimedes werden die Elemente beliebig klein. Kein Minimum, weil alle Elemente \(>0\) sind.` }
  ],
  fallen:[
    R`Supremum und Maximum nicht verwechseln: \(\sup(0,1)=1\), aber \((0,1)\) hat kein Maximum.`,
    R`„Obere Schranke“ allein reicht nicht — es muss die <i>kleinste</i> sein.`,
    R`Für das Infimum alle Ungleichungen spiegeln.`
  ]
},

B5:{
  kern:R`Eine Intervallschachtelung zieht sich auf genau einen Punkt zusammen — so fängt man Zahlen wie \(\sqrt2\) ein, die sich nicht direkt hinschreiben lassen. Trotz solcher Lücken liegt \(\mathbb Q\) dicht in \(\mathbb R\): beliebig nah an jeder reellen Zahl gibt es eine rationale.`,
  items:[
    { y:"def", n:R`Intervalle`, b:R`\([a,b]=\{x: a\le x\le b\}\), \((a,b)=\{x: a < x < b\}\), dazu die halboffenen \([a,b)\), \((a,b]\). Kompakt heißt hier: abgeschlossen und beschränkt, also \([a,b]\).` },
    { y:"def", n:R`Intervallschachtelung`, b:R`Eine Folge \(I_n=[a_n,b_n]\) mit (i) \(a_n\le b_n\), (ii) \(I_{n+1}\subseteq I_n\), (iii) zu jedem \(\varepsilon>0\) gibt es \(n\) mit \(b_n-a_n < \varepsilon\).` },
    { y:"satz", n:R`Intervallschachtelungsprinzip`, b:R`Zu jeder Intervallschachtelung gibt es genau eine reelle Zahl, die in allen \(I_n\) liegt.`,
      w:R`Die linken Enden wachsen, die rechten fallen, und beide laufen auf diesen Punkt zu.` },
    { y:"satz", n:R`k-te Wurzel`, b:R`Zu \(x\ge0\) und \(k\in\mathbb N^*\) gibt es genau ein \(y\ge0\) mit \(y^k=x\); man schreibt \(y=\sqrt[k]{x}\). Die Wurzel ist monoton: \(0\le x < y\Rightarrow\sqrt[k]{x} < \sqrt[k]{y}\).` },
    { y:"satz", n:R`Potenzen einer Schachtelung`, b:R`Ist \(([a_n,b_n])\) eine Intervallschachtelung mit \(0\le a_n < b_n\), dann auch \(([a_n^k,b_n^k])\).` },
    { y:"satz", n:R`ℚ hat Lücken`, b:R`\(\sqrt2\notin\mathbb Q\), also \(\mathbb Q\subsetneq\mathbb R\). \(\mathbb Q\) ist geordnet, aber nicht vollständig.` },
    { y:"satz", n:R`Dichtheit`, b:R`\(A\) heißt dicht in \(B\), wenn es zu jedem \(x\in B\) und \(\varepsilon>0\) ein \(y\in A\) mit \(x-\varepsilon\le y\le x+\varepsilon\) gibt. \(\mathbb Q\) ist dicht in \(\mathbb R\), ebenso \(\mathbb R\setminus\mathbb Q\).` }
  ],
  bsp:[
    { t:R`Irrationale Zahlen liegen dicht`, b:R`Zu \(x\) und \(\varepsilon\) ein rationales \(q\) mit \((x-\sqrt2)-\varepsilon\le q\le(x-\sqrt2)+\varepsilon\) wählen. Dann ist \(y=q+\sqrt2\) irrational und erfüllt \(x-\varepsilon\le y\le x+\varepsilon\).` }
  ],
  fallen:[
    R`Die Intervalle müssen abgeschlossen sein: \(\bigcap_{n\ge1}(0,\frac1n)=\emptyset\).`,
    R`Bedingung (iii) nicht vergessen — ohne „Länge wird beliebig klein“ bleibt mehr als ein Punkt übrig.`,
    R`\(\sqrt{x}\) ist nach Definition \(\ge0\); deshalb \(\sqrt{x^2}=|x|\).`
  ]
},

B6:{
  kern:R`Zwei Mengen sind gleich groß, wenn es eine Bijektion zwischen ihnen gibt. Abzählbar heißt: Die Elemente lassen sich als Liste \(x_0,x_1,x_2,\dots\) durchnummerieren. \(\mathbb N\), \(\mathbb Z\), \(\mathbb Q\) sind abzählbar, \(\mathbb R\) nicht.`,
  items:[
    { y:"def", n:R`Endlich, abzählbar, überabzählbar`, b:R`<b>Endlich</b>: Es gibt ein \(n\in\mathbb N\) und eine Bijektion von einer \(n\)-elementigen Standardmenge auf \(X\); man schreibt \(\#X=n\). <b>Abzählbar</b>: Es gibt eine Bijektion \(\mathbb N\to X\). <b>Überabzählbar</b>: weder endlich noch abzählbar.`,
      w:R`In diesem Modul bedeutet „abzählbar“ also immer: unendlich und durchnummerierbar.` },
    { y:"satz", n:R`Kriterien`, b:R`Sei \(X\) unendlich. Gibt es eine surjektive Abbildung \(\mathbb N^*\to X\) oder eine injektive Abbildung \(X\to\mathbb N^*\), dann ist \(X\) abzählbar. Außerdem: Steht \(X\) in Bijektion zu einer abzählbaren Menge, ist \(X\) abzählbar.` },
    { y:"satz", n:R`ℕ × ℕ ist abzählbar`, b:R`Man zählt die Paare entlang der Diagonalen ab (Cantors Diagonalverfahren).` },
    { y:"satz", n:R`Folgerungen`, b:R`\(\mathbb Z\) ist abzählbar. Sind \(A,B\) abzählbar, dann auch \(A\times B\). \(\mathbb Q\) ist abzählbar.` },
    { y:"satz", n:R`ℝ ist überabzählbar`, b:R`Es gibt eine injektive, aber keine surjektive Abbildung \(\mathbb N\to\mathbb R\).` },
    { y:"satz", n:R`Endliche Mengen in ℝ`, b:R`Jede nichtleere endliche Teilmenge von \(\mathbb R\) hat ein Maximum und ein Minimum.` }
  ],
  bsp:[
    { t:R`Listen angeben`, b:R`Gerade Zahlen: \(n\mapsto2n\) ist eine Bijektion \(\mathbb N\to2\mathbb N\). Ganze Zahlen: \(0,1,-1,2,-2,3,-3,\dots\)` }
  ],
  fallen:[
    R`Eine echte Teilmenge kann gleich mächtig sein wie die ganze Menge (\(2\mathbb N\) und \(\mathbb N\)).`,
    R`Bei den Kriterien muss zusätzlich feststehen, dass \(X\) unendlich ist.`,
    R`„Unendlich“ heißt nicht „überabzählbar“.`
  ]
},

B7:{
  kern:R`\(\mathbb C=\mathbb R\times\mathbb R\) mit einer Multiplikation, bei der \(\mathrm i^2=-1\) gilt. Man rechnet wie gewohnt mit \(x+\mathrm iy\) und ersetzt \(\mathrm i^2\) durch \(-1\). \(\mathbb C\) ist ein Körper, aber nicht angeordnet — der Betrag ersetzt die Ordnung.`,
  items:[
    { y:"def", n:R`Komplexe Zahlen`, b:R`\((x,y)+(u,v)=(x+u,\,y+v)\), \(\ (x,y)\cdot(u,v)=(xu-yv,\,xv+yu)\). Mit \(\mathrm i=(0,1)\) schreibt man \(z=x+\mathrm iy\).` },
    { y:"def", n:R`Realteil, Imaginärteil, Konjugation, Betrag`, b:R`\(\operatorname{Re}z=x\), \(\operatorname{Im}z=y\), \(\bar z=x-\mathrm iy\), \(|z|=\sqrt{x^2+y^2}=\sqrt{z\bar z}\).` },
    { y:"rechnen", n:R`Konjugation`, b:R`\(\overline{z+w}=\bar z+\bar w\), \(\ \overline{zw}=\bar z\,\bar w\), \(\ z\bar z=|z|^2\), \(\ \operatorname{Re}z=\frac{z+\bar z}2\), \(\ \operatorname{Im}z=\frac{z-\bar z}{2\mathrm i}\).` },
    { y:"rechnen", n:R`Dividieren`, b:R`\(\dfrac1z=\dfrac{\bar z}{|z|^2}\) für \(z\ne0\) — mit dem Konjugierten des Nenners erweitern.` },
    { y:"satz", n:R`Betragsregeln`, b:R`\(|zw|=|z|\,|w|\), \(\ |z+w|\le|z|+|w|\), \(\ \big||z|-|w|\big|\le|z-w|\), \(\ |\operatorname{Re}z|\le|z|\), \(|\operatorname{Im}z|\le|z|\), \(\ |\bar z|=|z|\).` },
    { y:"rechnen", n:R`Quadratische Gleichungen`, b:R`\(z^2+pz+q=0\) mit \(p,q\in\mathbb R\), \(D=(\frac p2)^2-q\): für \(D\ge0\) ist \(z=-\frac p2\pm\sqrt D\), für \(D < 0\) ist \(z=-\frac p2\pm\mathrm i\sqrt{-D}\). Grundlage: \(w^2=c^2\Leftrightarrow w=\pm c\).` },
    { y:"def", n:R`Mengen in der Ebene`, b:R`\(|z-z_0|=r\): Kreis um \(z_0\) mit Radius \(r\). \(\ |z-z_0|\le r\): Kreisscheibe. \(\ |z-a|=|z-b|\) mit \(a\ne b\): Mittelsenkrechte von \(a\) und \(b\). \(\ \operatorname{Re}z\ge c\): Halbebene.` }
  ],
  bsp:[
    { t:R`\(z^6=1\)`, b:R`Mit \(w=z^3\) ist \(w^2=1\), also \(z^3=1\) oder \(z^3=-1\). Aus \(z^3-1=(z-1)(z^2+z+1)\) und \(z^3+1=(z+1)(z^2-z+1)\) folgen die sechs Lösungen \(\pm1\) und \(\pm\frac12\pm\mathrm i\frac{\sqrt3}2\) — die Ecken eines regelmäßigen Sechsecks auf dem Einheitskreis.` }
  ],
  fallen:[
    R`In \(\mathbb C\) gibt es kein \( < \): nie \(z < w\) schreiben, nur Beträge vergleichen.`,
    R`\(|z|^2=z\bar z\), nicht \(z^2\).`,
    R`\(\sqrt{\ }\) ist nur für reelle Zahlen \(\ge0\) erklärt — \(\mathrm i\sqrt{-D}\) schreiben, nicht \(\sqrt D\) mit negativem \(D\).`
  ]
},

/* ===================== Teil C — Folgen ===================== */
C1:{
  kern:R`\(a_n\to a^*\) bedeutet: Egal wie klein die Toleranz \(\varepsilon\) ist, ab einem Index \(N_\varepsilon\) liegen <b>alle</b> Folgenglieder näher als \(\varepsilon\) am Grenzwert. Es zählt nur das Verhalten weit hinten; endlich viele Glieder sind egal.`,
  items:[
    { y:"def", n:R`Folge, beschränkt`, b:R`Eine Folge ist eine Abbildung \(\mathbb N\to\mathbb R\) bzw. \(\mathbb C\), \(n\mapsto a_n\) (auch erst ab einem \(n_0\)). Sie heißt beschränkt, wenn es \(C\) gibt mit \(|a_n|\le C\) für alle \(n\).` },
    { y:"def", n:R`Konvergenz`, b:R`\[a_n\to a^*\ :\Leftrightarrow\ \forall\varepsilon>0\ \exists N_\varepsilon\in\mathbb N\ \forall n\ge N_\varepsilon:\ |a_n-a^*| < \varepsilon\]
      Nullfolge = Folge mit Grenzwert \(0\). Divergent = nicht konvergent.` },
    { y:"satz", n:R`Grundeigenschaften`, b:R`Der Grenzwert ist eindeutig. Jede konvergente Folge ist beschränkt. \(\ a_n\to a^*\) genau dann, wenn \((a_n-a^*)\) eine Nullfolge ist.` },
    { y:"satz", n:R`Nur das Ende zählt`, b:R`\(a_n\to a^*\) genau dann, wenn für jedes \(\varepsilon>0\) nur endlich viele Glieder \(|a_n-a^*|\ge\varepsilon\) erfüllen. Weglassen oder Verschieben (\(a_{n+1}\) statt \(a_n\)) ändert Grenzwert und Konvergenz nicht.` },
    { y:"technik", n:R`Rezept: ε-N-Beweis`, b:R`1. \(|a_n-a^*|\) vereinfachen und nach oben durch etwas Einfaches abschätzen, z. B. \(\frac cn\). 2. \(\frac cn < \varepsilon\) nach \(n\) auflösen. 3. \(N_\varepsilon\) mit Archimedes wählen. 4. Aufschreiben: „Sei \(\varepsilon>0\). Wähle \(N_\varepsilon\) … Dann gilt für alle \(n\ge N_\varepsilon\) …“` },
    { y:"technik", n:R`Divergenz zeigen`, b:R`Die Folge ist unbeschränkt — oder zwei Teilfolgen haben verschiedene Grenzwerte — oder man nimmt einen Grenzwert an und führt das zum Widerspruch.` }
  ],
  bsp:[
    { t:R`\(\frac1n\to0\)`, b:R`Sei \(\varepsilon>0\). Nach Archimedes gibt es \(N\in\mathbb N^*\) mit \(N>\frac1\varepsilon\). Für \(n\ge N\) gilt \(\big|\frac1n-0\big|=\frac1n\le\frac1N < \varepsilon\).` },
    { t:R`\(z^n\) für \(z\in\mathbb C\)`, b:R`\(|z| < 1\): \(z^n\to0\). \(\ z=1\): \(z^n\to1\). In allen anderen Fällen divergiert \((z^n)\).` }
  ],
  fallen:[
    R`Erst \(\varepsilon\), dann \(N\): \(N\) darf von \(\varepsilon\) abhängen, aber nie von \(n\).`,
    R`„Kommt dem Wert immer wieder nahe“ reicht nicht — das beschreibt nur einen Häufungspunkt.`,
    R`Beschränkt heißt noch nicht konvergent: \(((-1)^n)\).`
  ]
},

C2:{
  kern:R`Grenzwerte rechnet man selten direkt mit \(\varepsilon\) aus: Man zerlegt die Folge in bekannte Bausteine und benutzt die Rechenregeln — oder klemmt sie zwischen zwei Folgen mit demselben Grenzwert ein.`,
  items:[
    { y:"satz", n:R`Grenzwertsätze`, b:R`Aus \(a_n\to a\) und \(b_n\to b\) folgt \(a_n+b_n\to a+b\), \(\ a_nb_n\to ab\), \(\ c\,a_n\to ca\) und, falls \(b\ne0\), \(\ \frac{a_n}{b_n}\to\frac ab\) (der Quotient ist ab einem Index definiert).` },
    { y:"satz", n:R`Nullfolge mal beschränkt`, b:R`Ist \((a_n)\) eine Nullfolge und \((b_n)\) beschränkt, dann ist \((a_nb_n)\) eine Nullfolge.` },
    { y:"satz", n:R`Vergleich`, b:R`Aus \(a_n\le b_n\) für alle \(n\) folgt \(\lim a_n\le\lim b_n\) (beide Folgen konvergent).`, w:R`Strikte Ungleichungen werden im Grenzwert zu \(\le\).` },
    { y:"satz", n:R`Quetschlemma`, b:R`Aus \(a_n\le b_n\le c_n\) und \(a_n\to L\), \(c_n\to L\) folgt \(b_n\to L\).` },
    { y:"satz", n:R`Betrag`, b:R`Aus \(a_n\to a\) folgt \(|a_n|\to|a|\).` },
    { y:"satz", n:R`Standardgrenzwerte`, b:R`\(\frac1n\to0\), \(\quad q^n\to0\) für \(|q| < 1\), \(\quad\sqrt[n]{a}\to1\) für \(a>0\), \(\quad\sqrt[n]{n}\to1\), \(\quad\frac{a^n}{n!}\to0\).` },
    { y:"technik", n:R`Brüche aus Polynomen`, b:R`Zähler und Nenner durch die höchste Potenz von \(n\) teilen; dann stehen nur noch Konstanten und Nullfolgen da.` }
  ],
  bsp:[
    { t:R`Höchste Potenz kürzen`, b:R`\[\frac{3n^2+2n}{n^2+1}=\frac{3+\frac2n}{1+\frac1{n^2}}\ \to\ \frac{3+0}{1+0}=3\]` },
    { t:R`Einklemmen`, b:R`\(-\frac1n\le\frac{(-1)^n}n\le\frac1n\), beide Ränder gehen gegen \(0\), also \(\frac{(-1)^n}n\to0\).` }
  ],
  fallen:[
    R`Die Grenzwertsätze gelten nur, wenn die Einzelfolgen konvergieren — „\(\infty-\infty\)“ oder „\(0\cdot\infty\)“ sind keine Rechnung.`,
    R`Beim Quotienten muss der Grenzwert des Nenners \(\ne0\) sein.`,
    R`\(\frac1n>0\) für alle \(n\), aber der Grenzwert ist \(0\) — „\( > \)“ überlebt den Grenzübergang nicht.`
  ]
},

C3:{
  kern:R`Eine monotone Folge kann nicht hin- und herspringen: Ist sie zusätzlich beschränkt, muss sie konvergieren — gegen ihr Supremum bzw. Infimum. So zeigt man Konvergenz, ohne den Grenzwert vorher zu kennen.`,
  items:[
    { y:"def", n:R`Monotonie`, b:R`Monoton wachsend: \(a_{n+1}\ge a_n\) für alle \(n\); streng wachsend: \(a_{n+1}>a_n\). Fallend entsprechend.` },
    { y:"satz", n:R`Monotoniekriterium`, b:R`Eine monotone Folge konvergiert genau dann, wenn sie beschränkt ist. Wachsend und nach oben beschränkt: \(\lim a_n=\sup\{a_n: n\in\mathbb N\}\). Fallend und nach unten beschränkt: \(\lim a_n=\inf\{a_n: n\in\mathbb N\}\).` },
    { y:"satz", n:R`Unbeschränkt und monoton`, b:R`Eine unbeschränkte monotone Folge ist bestimmt divergent (gegen \(\infty\) bzw. \(-\infty\)).` },
    { y:"technik", n:R`Rezept: rekursive Folgen`, b:R`1. Schranke per Induktion zeigen. 2. Monotonie über \(a_{n+1}-a_n\) oder \(\frac{a_{n+1}}{a_n}\). 3. Kriterium anwenden — der Grenzwert \(a\) existiert. 4. In der Rekursion \(n\to\infty\) gehen lassen, die Gleichung für \(a\) lösen und unpassende Lösungen ausschließen.` },
    { y:"satz", n:R`Intervallschachtelung als Folgen`, b:R`Bei einer Intervallschachtelung \([a_n,b_n]\) wächst \((a_n)\), fällt \((b_n)\), und \(b_n-a_n\to0\); beide Folgen konvergieren gegen den gemeinsamen Punkt.` },
    { y:"satz", n:R`Supremum als Grenzwert`, b:R`Ist \(A\subseteq\mathbb R\) nichtleer und beschränkt, gibt es eine monoton wachsende Folge in \(A\) mit Grenzwert \(\sup A\). Umgekehrt: Ist \(s\) obere Schranke von \(A\) und Grenzwert einer Folge aus \(A\), dann ist \(s=\sup A\).` }
  ],
  bsp:[
    { t:R`Heron-Verfahren für \(\sqrt a\)`, b:R`\(x_0>0\), \(x_{n+1}=\frac12\big(x_n+\frac a{x_n}\big)\) mit \(a>0\). Das arithmetische Mittel ist mindestens das geometrische: \(x_{n+1}\ge\sqrt{x_n\cdot\frac a{x_n}}=\sqrt a\). Für \(n\ge1\) ist deshalb \(x_{n+1}-x_n=\frac{a-x_n^2}{2x_n}\le0\). Fallend und nach unten beschränkt, also konvergent; der Grenzwert \(x\ge\sqrt a\) erfüllt \(x=\frac12(x+\frac ax)\), also \(x^2=a\) und \(x=\sqrt a\).` }
  ],
  fallen:[
    R`Die Gleichung für den Grenzwert erst lösen, <i>nachdem</i> die Konvergenz feststeht — sonst rechnet man mit einer Zahl, die es nicht gibt.`,
    R`Beschränkt allein genügt nicht, monoton allein auch nicht.`,
    R`Monotonie darf erst ab einem Index gelten — für die Konvergenz reicht das.`
  ]
},

C4:{
  kern:R`Eine Teilfolge entsteht durch Weglassen von Gliedern (unendlich viele bleiben, die Reihenfolge bleibt). Ein Häufungspunkt ist ein Punkt, dem die Folge immer wieder beliebig nahe kommt — das sind genau die Grenzwerte konvergenter Teilfolgen.`,
  items:[
    { y:"def", n:R`Teilfolge`, b:R`\((a_{n_k})_{k\in\mathbb N}\) mit streng wachsenden Indizes \(n_0 < n_1 < n_2 < \dots\) Dabei ist stets \(n_k\ge k\).` },
    { y:"satz", n:R`Konvergenz und Teilfolgen`, b:R`\(a_n\to a^*\) genau dann, wenn jede Teilfolge gegen \(a^*\) konvergiert.`, w:R`Divergenztest: Zwei Teilfolgen mit verschiedenen Grenzwerten — die Folge divergiert.` },
    { y:"def", n:R`Häufungspunkt`, b:R`\(a^*\) heißt Häufungspunkt von \((a_n)\), wenn für jedes \(\varepsilon>0\) die Menge \(\{n: |a_n-a^*| < \varepsilon\}\) unendlich ist.` },
    { y:"satz", n:R`Häufungspunkte sind Teilfolgen-Grenzwerte`, b:R`\(a^*\) ist genau dann Häufungspunkt, wenn es eine Teilfolge mit \(a_{n_k}\to a^*\) gibt.` },
    { y:"satz", n:R`Konvergent ⇒ genau ein Häufungspunkt`, b:R`Eine konvergente Folge hat genau einen Häufungspunkt, ihren Grenzwert. Die Umkehrung gilt nur für beschränkte Folgen.` },
    { y:"satz", n:R`Bolzano–Weierstraß`, b:R`Jede beschränkte reelle Folge besitzt eine konvergente Teilfolge. (Hilfssatz dazu: Jede reelle Folge besitzt eine monotone Teilfolge.)` },
    { y:"technik", n:R`Rezept: Häufungspunkte bestimmen`, b:R`Die Folge in endlich viele Teilfolgen zerlegen, die zusammen alle Indizes abdecken (gerade/ungerade, Reste beim Teilen durch \(k\)), und deren Grenzwerte ausrechnen. Konvergieren alle, sind diese Grenzwerte genau die Häufungspunkte.` }
  ],
  bsp:[
    { t:R`Zwei Häufungspunkte`, b:R`\(a_n=(-1)^n\big(1+\frac1{n+1}\big)\): \(a_{2k}\to1\), \(a_{2k+1}\to-1\). Häufungspunkte sind \(1\) und \(-1\); die Folge divergiert.` },
    { t:R`Vier Häufungspunkte`, b:R`\(a_n=\mathrm i^n\) durchläuft \(1,\mathrm i,-1,-\mathrm i\) — genau diese vier Zahlen sind die Häufungspunkte.` }
  ],
  fallen:[
    R`Häufungspunkt \(\ne\) Grenzwert.`,
    R`Ein Häufungspunkt muss kein Folgenglied sein: \(\frac1n\) hat den Häufungspunkt \(0\).`,
    R`Unbeschränkte Folgen können gar keinen Häufungspunkt haben (\(a_n=n\)).`
  ]
},

C5:{
  kern:R`\(\limsup\) und \(\liminf\) gibt es für jede reelle Folge (als Zahl oder \(\pm\infty\)). Sie beschreiben, wo sich die Folge auf Dauer höchstens bzw. mindestens aufhält — bei beschränkten Folgen sind es der größte und der kleinste Häufungspunkt. Bestimmt divergent heißt: Die Folge wächst über jede Schranke.`,
  items:[
    { y:"def", n:R`Bestimmte Divergenz`, b:R`\(\lim a_n=\infty\), wenn es zu jedem \(K\in\mathbb R\) ein \(N_K\) gibt mit \(a_n>K\) für alle \(n\ge N_K\). Entsprechend \(\lim a_n=-\infty\) mit \(a_n < K\).` },
    { y:"rechnen", n:R`Regeln für ±∞`, b:R`\(a_n\to\infty\Rightarrow\frac1{a_n}\to0\) und \(-a_n\to-\infty\). \(\ a_n\to0,\ a_n\ne0\Rightarrow\frac1{|a_n|}\to\infty\). \(\ a_n\to\infty\), \((b_n)\) beschränkt \(\Rightarrow a_n+b_n\to\infty\). \(\ a_n\le b_n\), \(a_n\to\infty\Rightarrow b_n\to\infty\). Jede Teilfolge einer gegen \(\infty\) strebenden Folge strebt gegen \(\infty\).` },
    { y:"satz", n:R`Monotone Folgen`, b:R`Jede monotone reelle Folge ist konvergent oder bestimmt divergent.` },
    { y:"def", n:R`Limes superior und inferior`, b:R`\[\limsup_{n\to\infty}a_n=\lim_{n\to\infty}\sup\{a_k: k\ge n\},\qquad \liminf_{n\to\infty}a_n=\lim_{n\to\infty}\inf\{a_k: k\ge n\}\]
      Ist die Folge nicht nach oben beschränkt, setzt man \(\limsup a_n=\infty\); nicht nach unten beschränkt: \(\liminf a_n=-\infty\).`,
      w:R`\(\sup\{a_k: k\ge n\}\) fällt monoton in \(n\) (das Supremum wird über immer weniger Glieder gebildet) — deshalb existiert der Grenzwert.` },
    { y:"satz", n:R`Vergleich`, b:R`\(\liminf a_n\le\limsup a_n\). Aus \(a_n\le b_n\) folgt \(\liminf a_n\le\liminf b_n\) und \(\limsup a_n\le\limsup b_n\).` },
    { y:"satz", n:R`Zusammenhang mit Teilfolgen`, b:R`Für jede konvergente oder bestimmt divergente Teilfolge gilt \(\liminf a_n\le\lim a_{n_k}\le\limsup a_n\), und beide Werte werden von Teilfolgen erreicht.`,
      w:R`Für beschränkte Folgen: \(\limsup\) = größter, \(\liminf\) = kleinster Häufungspunkt.` },
    { y:"satz", n:R`Konvergenztest`, b:R`\(a_n\to a\in\mathbb R\) genau dann, wenn \(\liminf a_n=\limsup a_n=a\).` }
  ],
  bsp:[
    { t:R`Drei typische Folgen`, b:R`\(a_n=(-1)^n\): \(\liminf=-1\), \(\limsup=1\). \(\ a_n=n\): beide \(\infty\). \(\ a_n=(-1)^nn\): \(\limsup=\infty\), \(\liminf=-\infty\) — unbeschränkt, aber nicht bestimmt divergent.` }
  ],
  fallen:[
    R`Unbeschränkt heißt nicht bestimmt divergent: \(0,1,0,2,0,3,\dots\)`,
    R`Mit \(\infty\) nicht wie mit Zahlen rechnen; „\(\infty-\infty\)“ ist unbestimmt.`,
    R`\(\lim a_n=\infty\) ist eine Schreibweise — die Folge bleibt divergent.`
  ]
},

C6:{
  kern:R`Bei einer Cauchy-Folge rücken die Glieder <i>untereinander</i> beliebig nahe zusammen. Der Vorteil: Man muss den Grenzwert nicht kennen. In \(\mathbb R\) und \(\mathbb C\) sind Cauchy-Folgen genau die konvergenten Folgen — eine weitere Form der Vollständigkeit.`,
  items:[
    { y:"def", n:R`Cauchy-Folge`, b:R`\[\forall\varepsilon>0\ \exists N\in\mathbb N\ \forall n,m\ge N:\ |a_n-a_m| < \varepsilon\]` },
    { y:"satz", n:R`Konvergent ⇒ Cauchy`, b:R`Liegen \(a_n\) und \(a_m\) näher als \(\frac\varepsilon2\) am Grenzwert, dann liegen sie näher als \(\varepsilon\) beieinander (Dreiecksungleichung).` },
    { y:"satz", n:R`Cauchy ⇒ beschränkt`, b:R`Jede Cauchy-Folge ist beschränkt.` },
    { y:"satz", n:R`Cauchy-Kriterium`, b:R`In \(\mathbb R\) und \(\mathbb C\) gilt: Eine Folge konvergiert genau dann, wenn sie eine Cauchy-Folge ist.`,
      w:R`Beweisidee: beschränkt, also gibt es nach Bolzano–Weierstraß eine konvergente Teilfolge; eine Cauchy-Folge mit konvergenter Teilfolge konvergiert insgesamt gegen denselben Grenzwert.` },
    { y:"technik", n:R`Rezept: Cauchy nachweisen`, b:R`Für \(m>n\) die Differenz als Teleskopsumme schreiben, \(|a_m-a_n|\le\sum_{k=n}^{m-1}|a_{k+1}-a_k|\), und z. B. mit der geometrischen Summe abschätzen.` }
  ],
  bsp:[
    { t:R`Keine Cauchy-Folge`, b:R`\(a_n=\sum_{k=1}^{n}\frac1k\): \(a_{2n}-a_n=\frac1{n+1}+\dots+\frac1{2n}\ge n\cdot\frac1{2n}=\frac12\). Also keine Cauchy-Folge und damit divergent — obwohl \(a_{n+1}-a_n=\frac1{n+1}\to0\).` }
  ],
  fallen:[
    R`\(|a_{n+1}-a_n|\to0\) reicht nicht — \(n\) und \(m\) müssen unabhängig voneinander \(\ge N\) sein dürfen.`,
    R`In \(\mathbb Q\) gilt das Kriterium nicht: Rationale Näherungen von \(\sqrt2\) bilden eine Cauchy-Folge ohne Grenzwert in \(\mathbb Q\).`
  ]
}
};
})();
