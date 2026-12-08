/* =========================================================================
   VORTRAGSÜBUNGEN — kompakte Ausarbeitung (#/vu/<n>). Die Dateien (Aufgabenblatt, Lösung, Tafelbilder) kommen aus material.js.
   Gleiches Aufgaben-Schema wie bei den Testaten (index.html), nur ohne Punkte und ohne Kuchen-Thema:
     { id:"v<VÜ>a<Nr>", nr, t, u?, sec:<Thema aus SKRIPT>, tools:[…], geg?, teile:[{ k, t, auf, idee, schritte:[{ h, tag?, w?, b }], merk? }], ergebnis?, fallen? }
   k muss je Aufgabe verschiedene BUCHSTABEN haben ("(a)", "(b)", "(a)(i)") — daraus entstehen die Sprungmarken.
   Aufgaben stehen sinngemäß wie auf dem Blatt; die Lösungswege folgen der Musterlösung der Modulbetreuenden, gekürzt auf Plan + Schlüsselschritte.
   Neue Vortragsübung = Eintrag anhängen (+ Themen in VT_INFO, Dateien per material_scan.py).
   Regeln: R`…`-Texte ohne Backtick/Dollar-Klammer; nach < ein Leerzeichen; Mengenklammern in abgesetzten Formeln mit {…} umschließen.
   ========================================================================= */
(function(){
const R = String.raw;
window.VU_BLAETTER = [

/* ============================== VÜ 1 ============================== */
{ n:1, aufgaben:[
  { id:"v1a1", nr:1, t:"Formale Logik", u:"Wahrheitstafel und Quantoren", sec:"A1", tools:["wahrheit","demorgan","quantoren"],
    teile:[
      { k:"(a)", t:"Wahrheitstafel und De Morgan",
        auf:R`Füllen Sie die Wahrheitstafel für \(\neg(A\land B)\), \((\neg A)\land(\neg B)\), \(\neg(A\lor B)\) und \((\neg A)\lor(\neg B)\) aus. Welche Aussagen sind äquivalent?`,
        idee:R`Alle vier Kombinationen von wahr/falsch durchgehen. Äquivalent sind genau die Aussagen mit gleicher Spalte.`,
        schritte:[
          { h:"Bausteine", b:R`\(\neg A\) dreht den Wahrheitswert um. \(A\land B\) ist nur wahr, wenn beide wahr sind. \(A\lor B\) ist nur falsch, wenn beide falsch sind.` },
          { h:"Tafel ausfüllen", w:["wahrheit"], b:R`<table class="wt"><tr><th>\(A\)</th><th>\(B\)</th><th>\(\neg(A\land B)\)</th><th>\((\neg A)\land(\neg B)\)</th><th>\(\neg(A\lor B)\)</th><th>\((\neg A)\lor(\neg B)\)</th></tr>
            <tr><td>w</td><td>w</td><td>f</td><td>f</td><td>f</td><td>f</td></tr>
            <tr><td>w</td><td>f</td><td>w</td><td>f</td><td>f</td><td>w</td></tr>
            <tr><td>f</td><td>w</td><td>w</td><td>f</td><td>f</td><td>w</td></tr>
            <tr><td>f</td><td>f</td><td>w</td><td>w</td><td>w</td><td>w</td></tr></table>` },
          { h:"Ablesen", w:["demorgan"], b:R`Die 1. und 4. Spalte stimmen überein, ebenso die 2. und 3.:
            \[\neg(A\land B)\Leftrightarrow(\neg A)\lor(\neg B)\qquad \neg(A\lor B)\Leftrightarrow(\neg A)\land(\neg B)\]` }
        ],
        merk:R`De Morgan: Beim Verneinen wird aus „und“ ein „oder“ und umgekehrt. Beispiel: nicht (pünktlich und im richtigen Raum) = nicht pünktlich oder nicht im richtigen Raum.` },
      { k:"(b)", t:"Quantoren verneinen",
        auf:R`Sei \(E(x,y)\) eine Eigenschaft von Elementen aus \(X\times Y\). Finden Sie jeweils zwei Beispiele für \(X,Y,E\), die folgende Äquivalenzen veranschaulichen:<br>
          (i) \(\neg\big(\forall x\in X:(\exists y\in Y:E(x,y))\big)\Leftrightarrow\exists x\in X:(\forall y\in Y:\neg E(x,y))\);<br>
          (ii) \(\neg\big(\exists x\in X:(\forall y\in Y:E(x,y))\big)\Leftrightarrow\forall x\in X:(\exists y\in Y:\neg E(x,y))\).`,
        idee:R`Die Verneinung wandert von außen nach innen und dreht dabei jeden Quantor um.`,
        schritte:[
          { h:"Grundregel", w:["quantoren"], b:R`\[\neg\big(\forall x:A(x)\big)\Leftrightarrow\exists x:\neg A(x)\qquad \neg\big(\exists x:A(x)\big)\Leftrightarrow\forall x:\neg A(x)\]` },
          { h:"(i) im Alltag", b:R`\(X\) = Studierende, \(Y\) = Sätze der Vorlesung, \(E(x,y)\): „\(x\) findet Satz \(y\) nicht trivial“. Links: Es stimmt nicht, dass jede*r mindestens einen Satz nicht trivial findet. Rechts: Es gibt jemanden, der alle Sätze trivial findet.` },
          { h:"(i) in der Mathematik", b:R`\(X=Y=\mathbb N\), \(E(x,y)\): \(y>x\). Links: Es stimmt nicht, dass es zu jedem \(x\) ein größeres \(y\) gibt. Rechts: Es gibt ein \(x\), das von keinem \(y\) übertroffen wird — eine größte natürliche Zahl. Beide Seiten sind falsch, also gleichwertig.` },
          { h:"(ii) im Alltag", b:R`\(X\) = Studierende, \(Y\) = Vorlesungen, \(E(x,y)\): „\(x\) besucht \(y\)“. Links: Es gibt niemanden, der jede Vorlesung besucht. Rechts: Jede*r lässt mindestens eine Vorlesung aus.` },
          { h:"(ii) in der Mathematik", b:R`\(X=Y=\mathbb N\), \(E(x,y)\): \(x\le y\). Links: Es gibt kein kleinstes Element. Rechts: Zu jedem \(x\) gibt es ein \(y\) mit \(x>y\). Beide Seiten sind falsch (die \(0\) ist das kleinste Element), also gleichwertig.` }
        ],
        merk:R`Jeden Quantor umdrehen, die Aussage ganz innen verneinen — die Reihenfolge der Quantoren bleibt.` }
    ],
    fallen:[R`Eine Äquivalenz „veranschaulichen“ heißt nicht, dass beide Seiten wahr sind — sie müssen nur denselben Wahrheitswert haben.`] },

  { id:"v1a2", nr:2, t:"Rechnen in Körpern", u:"Rechenregeln aus den Axiomen herleiten", sec:"B1", tools:["koerper","bem23","eindeutig","ordnung"],
    geg:R`Es seien \(a,b,c,d\in K\) Elemente eines geordneten Körpers.`,
    teile:[
      { k:"(a)", t:"Rechenregeln aus den Körperaxiomen",
        auf:R`Zeigen Sie anhand der Körperaxiome (vgl. Def. 2.1): (i) \(a(-b)=-(ab)\); (ii) \(ab=0\) impliziert \(a=0\) oder \(b=0\); (iii) \(\frac ac+\frac bd=\frac{ad+bc}{cd}\) für \(c,d\ne0\).`,
        idee:R`Inverse sind eindeutig. Um zu zeigen, dass ein Ausdruck „das“ Inverse ist, genügt es, die definierende Gleichung nachzurechnen.`,
        schritte:[
          { h:"(i) a(−b) = −(ab)", w:["koerper","bem23","eindeutig"], b:R`\[ab+a(-b)=a\big(b+(-b)\big)=a\cdot0=0\]
            (Distributivgesetz, Definition von \(-b\), \(a\cdot0=0\)). Also löst \(a(-b)\) die Gleichung \(ab+x=0\) — und deren einzige Lösung ist \(-(ab)\).` },
          { h:"(ii) Nullteilerfreiheit", w:["widerspruch"], b:R`Angenommen \(ab=0\), aber \(a\ne0\) und \(b\ne0\). Dann existieren \(a^{-1}\) und \(b^{-1}\), und
            \[0=a^{-1}b^{-1}\cdot0=a^{-1}b^{-1}(ab)=(a^{-1}a)(b^{-1}b)=1\cdot1=1\]
            Das widerspricht \(1\ne0\).` },
          { h:"(iii) Brüche addieren", b:R`Vorab: \((cd)^{-1}=c^{-1}d^{-1}\), denn \(c^{-1}d^{-1}\) löst \(cd\cdot x=1\) und die Lösung ist eindeutig. Damit
            \[\frac{ad+bc}{cd}=c^{-1}d^{-1}(ad+bc)=c^{-1}d^{-1}ad+c^{-1}d^{-1}bc=c^{-1}a+d^{-1}b=\frac ac+\frac bd\]` }
        ],
        merk:R`Muster: „\(x\) ist das Inverse von \(y\)“ zeigt man, indem man \(y+x=0\) bzw. \(y\cdot x=1\) nachrechnet und die Eindeutigkeit zitiert.` },
      { k:"(b)", t:"Rechenregeln aus den Ordnungsaxiomen",
        auf:R`Zeigen Sie anhand der Ordnungsaxiome (vgl. Def. 2.6): (i) \(ab>0\Leftrightarrow\) (\(a>0\) und \(b>0\)) oder (\(a < 0\) und \(b < 0\)); (ii) \(a < b\) und \(b < c\Rightarrow a < c\); (iii) \(a < b\) und \(c>0\Rightarrow ac < bc\).`,
        idee:R`Jede Ungleichung in die Sprache der positiven Elemente übersetzen: \(a < b\) heißt \(b-a\in K^+\). Dann genügen die beiden Axiome: Summen und Produkte positiver Elemente sind positiv.`,
        schritte:[
          { h:"(i) Rückrichtung", w:["ordnung"], b:R`Sind \(a,b>0\), dann ist \(ab>0\) nach Axiom. Sind \(a,b < 0\), dann sind \(-a,-b>0\), also \(ab=(-a)(-b)>0\).` },
          { h:"(i) Hinrichtung", w:["fallunterscheidung"], b:R`Sei \(ab>0\). Wäre \(a=0\) oder \(b=0\), dann wäre \(ab=0\). Wäre \(a>0\) und \(b < 0\), dann \(-b>0\) und \(-(ab)=a(-b)>0\), also \(ab < 0\). Der Fall \(a < 0\), \(b>0\) geht genauso. Alles widerspricht \(ab>0\) — übrig bleiben nur gleiche Vorzeichen.` },
          { h:"(ii) Transitivität", b:R`\(b-a\in K^+\) und \(c-b\in K^+\), also \((b-a)+(c-b)=c-a\in K^+\), d. h. \(a < c\).` },
          { h:"(iii) Multiplikation mit c > 0", b:R`\(b-a\in K^+\) und \(c\in K^+\), also \((b-a)c=bc-ac\in K^+\), d. h. \(ac < bc\).` }
        ],
        merk:R`\(a < b\) immer als „\(b-a\) ist positiv“ lesen — dann sind Ordnungsbeweise reine Rechnungen mit zwei Axiomen.` }
    ],
    fallen:[R`Nur Axiome und schon bewiesene Regeln benutzen — „klar aus der Schule“ zählt nicht.`,
            R`Bei „oder“-Behauptungen wie in (a)(ii) ist der Widerspruchsbeweis der bequemste Weg: beide Alternativen verneinen.`] }
]},

/* ============================== VÜ 2 ============================== */
{ n:2, aufgaben:[
  { id:"v2a1", nr:1, t:"Vollständige Induktion II", u:"Induktion ab n₀ beweisen", sec:"A4", tools:["induktion","induktionN0"],
    teile:[
      { k:"", t:"Beweis",
        auf:R`Beweisen Sie Satz 2.20 aus der Vorlesung: Sei \(n_0\in\mathbb N\). Zu jedem \(n\in\mathbb N\) mit \(n\ge n_0\) sei eine Aussage \(A(n)\) gegeben, sodass gilt: (i) \(A(n_0)\) ist richtig; (ii) für alle \(n\ge n_0\), für die \(A(n)\) richtig ist, ist auch \(A(n+1)\) richtig. Dann ist \(A(n)\) für alle \(n\ge n_0\) richtig.`,
        idee:R`Auf die gewöhnliche Induktion (Start bei \(0\)) zurückführen, indem man die Zählung verschiebt: \(B(m):\Leftrightarrow A(n_0+m)\).`,
        schritte:[
          { h:"Verschieben", b:R`Für \(m\in\mathbb N\) setze \(B(m):\Leftrightarrow A(n_0+m)\). Zu zeigen: \(B(m)\) gilt für alle \(m\in\mathbb N\).` },
          { h:"m = 0", tag:"IA", b:R`\(B(0)\Leftrightarrow A(n_0)\), und das gilt nach (i).` },
          { h:"m → m + 1", tag:"IS", w:["induktion"], b:R`Gilt \(B(m)\), also \(A(n_0+m)\), dann gilt wegen \(n_0+m\ge n_0\) nach (ii) auch \(A(n_0+m+1)\), also \(B(m+1)\).` },
          { h:"Zurückübersetzen", b:R`Sei \(n\ge n_0\). Dann ist \(m:=n-n_0\in\mathbb N\) und \(A(n)\Leftrightarrow A(n_0+m)\Leftrightarrow B(m)\) — wahr nach den Schritten davor.` }
        ],
        merk:R`Neue Induktionsvarianten beweist man nicht von vorn: umbenennen und auf die Grundform zurückführen.` }
    ] },

  { id:"v2a2", nr:2, t:"Summe der Quadrate", sec:"A4", tools:["induktion","abspalten","ausklammern"],
    teile:[
      { k:"", t:"Induktionsbeweis",
        auf:R`Nutzen Sie die vollständige Induktion, um zu beweisen: Für alle \(n\in\mathbb N\) gilt \[\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}6.\]`,
        idee:R`Letzten Summanden abspalten, Induktionsvoraussetzung einsetzen, den gemeinsamen Faktor \(\frac{n+1}6\) ausklammern — und die Zielformel auf dieselbe Form bringen.`,
        schritte:[
          { h:"n = 0", tag:"IA", b:R`Die leere Summe ist \(0\), und \(\frac{0\cdot1\cdot1}6=0\).` },
          { h:"Ziel hinschreiben", b:R`Zu zeigen ist \(\sum_{i=1}^{n+1}i^2=\frac{(n+1)(n+2)(2n+3)}6\). Die rechte Seite ist
            \[\frac{n+1}6\,(n+2)(2n+3)=\frac{n+1}6\big(2n^2+7n+6\big)\]` },
          { h:"Rechnen", tag:"IS", w:["abspalten","ausklammern"], b:R`\[\sum_{i=1}^{n+1}i^2=\sum_{i=1}^{n}i^2+(n+1)^2=\frac{n(n+1)(2n+1)}6+(n+1)^2=\frac{n+1}6\big(n(2n+1)+6(n+1)\big)=\frac{n+1}6\big(2n^2+7n+6\big)\]
            Das ist genau die Zielform.` }
        ],
        merk:R`Summenformeln: abspalten → IV einsetzen → gemeinsamen Faktor ausklammern. Nicht alles ausmultiplizieren.` }
    ] },

  { id:"v2a3", nr:3, t:"Rechnen mit Summen", sec:"A5", tools:["summe","induktionN0","fallunterscheidung","abspalten"],
    geg:R`Beweisen Sie mit vollständiger Induktion folgende Rechenregeln für Summen (vgl. Bem. 2.26). Dabei seien \(x,y\in\mathbb R\) und \(a_i\in\mathbb R\) für alle \(i\in\mathbb N\).`,
    teile:[
      { k:"(a)", t:"Faktor in die Summe ziehen",
        auf:R`Für \(m,n\in\mathbb N\) gilt \[(x+y)\sum_{i=m}^{n}a_i=\sum_{i=m}^{n}\big((x+y)a_i\big)=\sum_{i=m}^{n}(xa_i)+\sum_{i=m}^{n}(ya_i).\]`,
        idee:R`\(x,y,m\) und die \(a_i\) festhalten, Induktion über \(n\). Für \(n < m\) sind alle Summen leer.`,
        schritte:[
          { h:"Aussage festlegen", b:R`\(A(n)\): die behauptete Gleichungskette für dieses \(n\) — bei festem \(x,y,m\) und festen \(a_i\).` },
          { h:"Fall n < m", w:["summe"], b:R`Alle drei Summen sind leer; die Behauptung lautet \(0=0=0+0\).` },
          { h:"n = m", tag:"IA", b:R`Jede Summe besteht nur aus dem Glied \(i=m\): \((x+y)a_m=xa_m+ya_m\) (Distributivgesetz).` },
          { h:"n → n + 1", tag:"IS", w:["abspalten"], b:R`\[(x+y)\sum_{i=m}^{n+1}a_i=(x+y)\sum_{i=m}^{n}a_i+(x+y)a_{n+1}=\sum_{i=m}^{n}\big((x+y)a_i\big)+(x+y)a_{n+1}=\sum_{i=m}^{n+1}\big((x+y)a_i\big)\]
            Die zweite Gleichheit geht genauso: \((x+y)a_{n+1}=xa_{n+1}+ya_{n+1}\) schreiben und die IV in der Form \(\sum(xa_i)+\sum(ya_i)\) einsetzen.` }
        ] },
      { k:"(b)", t:"Summe aufteilen",
        auf:R`Für \(m,n,k\in\mathbb N\) mit \(m\le k\le n\) gilt \[\sum_{i=m}^{n}a_i=\sum_{i=m}^{k}a_i+\sum_{i=k+1}^{n}a_i.\]`,
        idee:R`Induktion über \(n\) (ab \(m\)). Das „für alle \(k\) mit \(m\le k\le n\)“ gehört in die Aussage \(A(n)\) hinein.`,
        schritte:[
          { h:"Aussage festlegen", b:R`\(A(n)\): Für alle \(k\) mit \(m\le k\le n\) gilt die Gleichung.` },
          { h:"n = m", tag:"IA", b:R`Dann ist \(k=m=n\), und die zweite Summe \(\sum_{i=n+1}^{n}a_i\) ist leer.` },
          { h:"Fall k = n + 1", tag:"IS", w:["fallunterscheidung"], b:R`Die zweite Summe \(\sum_{i=n+2}^{n+1}a_i\) ist leer — die Gleichung stimmt.` },
          { h:"Fall k ≤ n", tag:"IS", b:R`\[\sum_{i=m}^{n+1}a_i=\sum_{i=m}^{n}a_i+a_{n+1}=\sum_{i=m}^{k}a_i+\sum_{i=k+1}^{n}a_i+a_{n+1}=\sum_{i=m}^{k}a_i+\sum_{i=k+1}^{n+1}a_i\]` }
        ],
        merk:R`Bei mehreren Variablen zuerst festlegen: Worüber läuft die Induktion, was ist fest, was steht mit „für alle“ in der Aussage?` }
    ] },

  { id:"v2a4", nr:4, t:"Geometrische Summe", u:"ohne Induktion", sec:"A5", tools:["summenregeln","geosumme"],
    teile:[
      { k:"", t:"Teleskop-Rechnung",
        auf:R`Beweisen Sie Lemma 2.29 ohne explizite vollständige Induktion: Zeigen Sie mit den Rechenregeln aus Aufgabe 3, dass für alle \(x\in\mathbb R\setminus\{1\}\) und \(n\in\mathbb N\) gilt \[(1-x)\sum_{j=0}^{n}x^j=1-x^{n+1}.\]`,
        idee:R`Ausmultiplizieren und in der zweiten Summe den Index verschieben — dann heben sich fast alle Terme weg.`,
        schritte:[
          { h:"Ausmultiplizieren", w:["summenregeln"], b:R`\[(1-x)\sum_{j=0}^{n}x^j=\sum_{j=0}^{n}x^j-\sum_{j=0}^{n}x^{j+1}=\sum_{j=0}^{n}x^j-\sum_{j=1}^{n+1}x^j\]` },
          { h:"Ränder abspalten", b:R`\[\sum_{j=0}^{n}x^j-\sum_{j=1}^{n+1}x^j=x^0+\sum_{j=1}^{n}x^j-\sum_{j=1}^{n}x^j-x^{n+1}=1-x^{n+1}\]` },
          { h:"Formel", w:["geosumme"], b:R`Für \(x\ne1\) durch \(1-x\) teilen: \(\sum_{j=0}^{n}x^j=\frac{1-x^{n+1}}{1-x}\).` }
        ],
        merk:R`Teleskop-Trick: Index verschieben, bis beide Summen dieselben Glieder haben — übrig bleiben nur der erste und der letzte Term.` }
    ] }
]},

/* ============================== VÜ 3 ============================== */
{ n:3, aufgaben:[
  { id:"v3a1", nr:1, t:"Binomialkoeffizienten", u:"Pascalsches Dreieck", sec:"A5", tools:["binom","pascal","induktion"],
    geg:R`Für \(n,k\in\mathbb N\) ist \(\binom nk:=\frac{n!}{k!\,(n-k)!}\), falls \(n\ge k\), und \(\binom nk:=0\) sonst.`,
    teile:[
      { k:"(a)", t:"Pascal-Identität",
        auf:R`Es seien \(n,k\in\mathbb N\) und \(k\ge1\). Zeigen Sie \(\binom{n+1}{k}=\binom nk+\binom n{k-1}\).`,
        idee:R`Beide Brüche auf den gemeinsamen Nenner \(k!\,(n-k+1)!\) bringen.`,
        schritte:[
          { h:"Erweitern (Fall 1 ≤ k ≤ n)", w:["binom"], b:R`\[\binom nk+\binom n{k-1}=\frac{n!}{k!\,(n-k)!}+\frac{n!}{(k-1)!\,(n-k+1)!}=\frac{n!\,(n-k+1)}{k!\,(n-k+1)!}+\frac{n!\,k}{k!\,(n-k+1)!}\]` },
          { h:"Zusammenfassen", b:R`\[\frac{n!\,\big((n-k+1)+k\big)}{k!\,(n-k+1)!}=\frac{(n+1)!}{k!\,(n+1-k)!}=\binom{n+1}{k}\]` },
          { h:"Randfälle", b:R`\(k=n+1\): \(\binom{n+1}{n+1}=1=0+1=\binom n{n+1}+\binom nn\). \(\ k>n+1\): beide Seiten sind \(0\).` }
        ] },
      { k:"(b)", t:"Binomialkoeffizienten sind natürliche Zahlen",
        auf:R`Folgern Sie, dass \(\binom nk\in\mathbb N\) für alle \(n,k\in\mathbb N\).`,
        idee:R`Induktion über \(n\) mit der Aussage „für alle \(k\)“ — die Pascal-Identität liefert den Schritt.`,
        schritte:[
          { h:"n = 0", tag:"IA", b:R`\(\binom00=1\) und \(\binom0k=0\) für \(k>0\).` },
          { h:"k = 0", tag:"IS", b:R`\(\binom{n+1}0=1\in\mathbb N\).` },
          { h:"k ≥ 1", tag:"IS", w:["pascal"], b:R`\(\binom{n+1}k=\binom nk+\binom n{k-1}\) ist nach IV die Summe zweier natürlicher Zahlen, also natürlich.` }
        ] },
      { k:"(c)", t:"Teilmengen zählen", pz:["binom","pascal"],
        auf:R`Überzeugen Sie sich davon, dass \(\binom nk\) die Anzahl der \(k\)-elementigen Teilmengen einer \(n\)-elementigen Menge beschreibt.`,
        idee:R`Die Anzahl der Teilmengen erfüllt dieselbe Rekursion wie das Pascalsche Dreieck — mit denselben Startwerten.`,
        schritte:[
          { h:"Aufteilen", b:R`Eine \(k\)-elementige Teilmenge von \(\{1,\dots,n+1\}\) enthält \(n+1\) entweder nicht — dann ist sie eine \(k\)-elementige Teilmenge von \(\{1,\dots,n\}\) — oder doch — dann wählt man die übrigen \(k-1\) Elemente aus \(\{1,\dots,n\}\).` },
          { h:"Vergleichen", b:R`Die Anzahlen erfüllen also dieselbe Gleichung wie in (a). Die Startwerte passen: Jede Menge hat genau eine \(0\)-elementige Teilmenge (die leere), und die leere Menge hat keine Teilmenge mit \(k\ge1\) Elementen.` }
        ],
        merk:R`Pascal-Identität in Worten: „Das Element \(n+1\) ist dabei oder nicht.“` }
    ] },

  { id:"v3a2", nr:2, t:"Binomischer Lehrsatz", sec:"A5", tools:["binomsatz","binom"],
    teile:[
      { k:"(a)", t:"Zeilensumme im Pascalschen Dreieck",
        auf:R`Es sei \(n\ge0\). Zeigen Sie \(\sum_{k=0}^{n}\binom nk=2^n\).`,
        idee:R`Im binomischen Lehrsatz \(x=y=1\) einsetzen.`,
        schritte:[
          { h:"Einsetzen", w:["binomsatz"], b:R`\[2^n=(1+1)^n=\sum_{k=0}^{n}\binom nk1^k\,1^{n-k}=\sum_{k=0}^{n}\binom nk\]` }
        ] },
      { k:"(b)", t:"Deutung", pz:["binom","binomsatz"],
        auf:R`Überlegen Sie sich, wie dies im Zusammenhang zu Aufgabe 1 (c) steht.`,
        idee:R`Beide Seiten zählen dasselbe: alle Teilmengen einer \(n\)-elementigen Menge.`,
        schritte:[
          { h:"Linke Seite", b:R`\(\binom nk\) zählt die \(k\)-elementigen Teilmengen; die Summe über alle \(k\) zählt alle Teilmengen.` },
          { h:"Rechte Seite", b:R`Für jedes der \(n\) Elemente gibt es zwei Möglichkeiten — drin oder nicht —, zusammen \(2\cdot2\cdots2=2^n\).` }
        ],
        merk:R`Geschickt einsetzen: Aus dem binomischen Lehrsatz fallen mit speziellen \(x,y\) viele Identitäten heraus.` }
    ] },

  { id:"v3a3", nr:3, t:"Verknüpfung von Abbildungen", u:"injektiv · surjektiv · bijektiv", sec:"A3", tools:["abbildung","verkettung"],
    geg:R`Es seien \(A,B,C\) Mengen und \(g:A\to B\), \(f:B\to C\) Abbildungen; die Verknüpfung ist \((f\circ g)(a):=f(g(a))\). Zeigen Sie:`,
    teile:[
      { k:"(a)", t:"surjektiv",
        auf:R`Wenn \(f\) und \(g\) surjektiv sind, dann ist auch \(f\circ g\) surjektiv.`,
        idee:R`Von hinten nach vorn Urbilder suchen: erst unter \(f\), dann unter \(g\).`,
        schritte:[
          { h:"Urbild konstruieren", w:["abbildung"], b:R`Sei \(c\in C\). Weil \(f\) surjektiv ist, gibt es \(b\in B\) mit \(f(b)=c\). Weil \(g\) surjektiv ist, gibt es \(a\in A\) mit \(g(a)=b\). Also \((f\circ g)(a)=f(g(a))=f(b)=c\).` }
        ] },
      { k:"(b)", t:"injektiv", pz:["abbildung"],
        auf:R`Wenn \(f\) und \(g\) injektiv sind, dann ist auch \(f\circ g\) injektiv.`,
        idee:R`Von außen nach innen schälen: erst \(f\) weg, dann \(g\).`,
        schritte:[
          { h:"Schälen", b:R`Sei \(f(g(a_1))=f(g(a_2))\). Weil \(f\) injektiv ist, folgt \(g(a_1)=g(a_2)\). Weil \(g\) injektiv ist, folgt \(a_1=a_2\).` }
        ] },
      { k:"(c)", t:"bijektiv",
        auf:R`Wenn \(f\) und \(g\) bijektiv sind, dann ist auch \(f\circ g\) bijektiv.`,
        idee:R`Bijektiv = injektiv + surjektiv; beides ist schon gezeigt.`,
        schritte:[
          { h:"Zusammensetzen", w:["verkettung"], b:R`\(f\) und \(g\) sind injektiv und surjektiv. Nach (a) und (b) ist \(f\circ g\) surjektiv und injektiv, also bijektiv.` }
        ],
        merk:R`Surjektiv: zu einem beliebigen Zielelement ein Urbild konstruieren. Injektiv: aus gleichen Bildern gleiche Urbilder folgern.` }
    ],
    fallen:[R`Reihenfolge beachten: \(f\circ g\) heißt „erst \(g\), dann \(f\)“.`] }
]},

/* ============================== VÜ 4 ============================== */
{ n:4, aufgaben:[
  { id:"v4a1", nr:1, t:"Charakterisierung von Suprema", sec:"B4", tools:["supinf","supchar","maxsup"],
    teile:[
      { k:"(a)", t:"Kriterium für das Supremum",
        auf:R`Beweisen Sie Lemma 2.68: Sei \(X\subseteq\mathbb R\) und \(s\in\mathbb R\). Dann ist \(s=\sup X\) genau dann, wenn (i) für alle \(x\in X\) gilt \(x\le s\); (ii) für alle \(y < s\) gibt es \(x\in X\), sodass \(y < x\).`,
        idee:R`\(\sup X\) ist die kleinste obere Schranke. (ii) sagt genau: Keine kleinere Zahl ist obere Schranke.`,
        schritte:[
          { h:"„⇒“ (i)", w:["supinf"], b:R`\(s=\sup X\) ist nach Definition eine obere Schranke.` },
          { h:"„⇒“ (ii)", w:["widerspruch"], b:R`Sei \(y < s\). Gäbe es kein \(x\in X\) mit \(y < x\), wäre \(y\) eine obere Schranke — kleiner als die kleinste obere Schranke \(s\). Widerspruch.` },
          { h:"„⇐“ sup X ≤ s", b:R`Nach (i) ist \(s\) obere Schranke; die kleinste obere Schranke ist höchstens so groß: \(\sup X\le s\).` },
          { h:"„⇐“ sup X ≥ s", w:["widerspruch"], b:R`Wäre \(\sup X < s\), gäbe es nach (ii) mit \(y:=\sup X\) ein \(x\in X\) mit \(\sup X < x\) — aber \(x\le\sup X\). Widerspruch. Also \(\sup X=s\).` }
        ] },
      { k:"(b)", t:"Maximum und Supremum",
        auf:R`Zeigen Sie, dass für eine nichtleere Teilmenge \(X\subseteq\mathbb R\) gilt: \(\max X\) existiert \(\Leftrightarrow\sup X\in X\).`,
        idee:R`Das Maximum ist eine obere Schranke, die zur Menge gehört — das Kriterium aus (a) erledigt den Rest.`,
        schritte:[
          { h:"„⇒“", w:["supchar"], b:R`Sei \(s:=\max X\in X\). (i) gilt nach Definition des Maximums. (ii): Zu \(y < s\) leistet \(x:=s\) das Verlangte. Nach (a) ist \(s=\sup X\), also \(\sup X\in X\).` },
          { h:"„⇐“", b:R`Ist \(\sup X\in X\), dann ist \(\sup X\) eine obere Schranke, die in \(X\) liegt — also das Maximum.` }
        ] },
      { k:"(c)", t:"Infimum",
        auf:R`Überlegen Sie sich, wie die entsprechenden Aussagen für das Infimum lauten.`,
        idee:R`Alle Ungleichungen spiegeln.`,
        schritte:[
          { h:"Kriterium", b:R`\(s=\inf X\) genau dann, wenn (i) \(x\ge s\) für alle \(x\in X\) und (ii) es zu jedem \(y>s\) ein \(x\in X\) mit \(x < y\) gibt.` },
          { h:"Minimum", w:["maxsup"], b:R`\(\min X\) existiert \(\Leftrightarrow\inf X\in X\).` }
        ],
        merk:R`Supremum nachweisen = zwei Dinge: obere Schranke, und nichts Kleineres ist obere Schranke.` }
    ] },

  { id:"v4a2", nr:2, t:"Suprema und Infima bei Addition von Mengen", sec:"B4", tools:["supchar","supsumme","epswahl"],
    teile:[
      { k:"(a)", t:"Supremum einer Summe",
        auf:R`Seien \(A,B\subseteq\mathbb R\) nichtleere beschränkte Teilmengen und \(A+B=\{a+b:\ a\in A,\ b\in B\}\). Zeigen Sie \(\sup(A+B)=\sup A+\sup B\).`,
        idee:R`Das Kriterium aus Aufgabe 1 für \(s:=\sup A+\sup B\) prüfen. Für (ii) den Abstand \(\varepsilon\) zu \(s\) je zur Hälfte auf \(A\) und \(B\) verteilen.`,
        schritte:[
          { h:"(i) obere Schranke", b:R`Für \(a\in A\), \(b\in B\) gilt \(a\le\sup A\) und \(b\le\sup B\), also \(a+b\le\sup A+\sup B\).` },
          { h:"(ii) ε aufteilen", w:["epswahl"], b:R`Sei \(y < \sup A+\sup B\) und \(\varepsilon:=\sup A+\sup B-y>0\). Setze \(y_A:=\sup A-\frac\varepsilon2\) und \(y_B:=\sup B-\frac\varepsilon2\); dann ist \(y=y_A+y_B\).` },
          { h:"(ii) Elemente finden", w:["supchar"], b:R`Wegen \(y_A < \sup A\) gibt es \(a\in A\) mit \(y_A < a\); ebenso \(b\in B\) mit \(y_B < b\). Also \(y=y_A+y_B < a+b\in A+B\).` }
        ] },
      { k:"(b)", t:"Infimum einer Summe",
        auf:R`Überlegen Sie sich, wie die entsprechende Aussage für das Infimum lautet.`,
        idee:R`Spiegeln.`,
        schritte:[
          { h:"Aussage", w:["supsumme"], b:R`\(\inf(A+B)=\inf A+\inf B\); der Beweis läuft genauso mit dem Infimum-Kriterium.` }
        ],
        merk:R`Der \(\frac\varepsilon2\)-Trick: eine Toleranz auf zwei Bausteine verteilen.` }
    ] },

  { id:"v4a3", nr:3, t:"Schrankenanalyse einer Menge", sec:"B4", tools:["supsumme","maxsup","archimedes"],
    teile:[
      { k:"", t:"inf, sup, min, max bestimmen",
        auf:R`Bestimmen Sie inf und sup und — falls vorhanden — min und max der Menge \(M:=\big\{\frac1n+\frac1m:\ n,m\in\mathbb N^*\big\}\).`,
        idee:R`\(M=N+N\) mit \(N:=\{\frac1n:\ n\in\mathbb N^*\}\). Es reicht also, \(N\) zu untersuchen und Aufgabe 2 anzuwenden.`,
        schritte:[
          { h:"Zerlegen", w:["supsumme"], b:R`\(\sup M=2\sup N\) und \(\inf M=2\inf N\).` },
          { h:"sup N", w:["maxsup"], b:R`\(\frac1n\le1=\frac11\in N\) für alle \(n\). Also \(\max N=1=\sup N\).` },
          { h:"inf N", w:["archimedes","widerspruch"], b:R`\(0\) ist untere Schranke, also \(\inf N\ge0\). Wäre \(\inf N>0\), gäbe es nach Archimedes \(m\in\mathbb N^*\) mit \(m>\frac1{\inf N}\), also \(\frac1m < \inf N\) — aber \(\frac1m\in N\). Widerspruch; also \(\inf N=0\).` },
          { h:"max und min von M", b:R`\(\sup M=2=\frac11+\frac11\in M\), also \(\max M=2\). \(\ \inf M=0\notin M\), weil alle Elemente \(>0\) sind — \(M\) hat kein Minimum.` }
        ],
        merk:R`Komplizierte Mengen in einfache Bausteine zerlegen und die Rechenregeln für sup/inf benutzen.` }
    ],
    ergebnis:R`\(\sup M=\max M=2\), \(\ \inf M=0\), kein Minimum.` },

  { id:"v4a4", nr:4, t:"Potenzen und Intervallschachtelung", sec:"B5", tools:["intervallsch","potmono","geosumme"],
    teile:[
      { k:"", t:"Beweis",
        auf:R`Beweisen Sie Lemma 2.79: Sei \((I_n)\) mit \(I_n=[a_n,b_n]\) eine Intervallschachtelung mit \(0\le a_n < b_n\) für alle \(n\in\mathbb N\). Für \(k\in\mathbb N^*\) sei \(I_n':=[a_n^k,b_n^k]\). Dann ist auch \((I_n')\) eine Intervallschachtelung, und es gilt \(0\le a_n^k < b_n^k\) für alle \(n\).`,
        idee:R`Die drei Bedingungen einzeln prüfen. Schwierig ist nur die Länge: \(b_n^k-a_n^k\) durch „Konstante mal \((b_n-a_n)\)“ abschätzen.`,
        schritte:[
          { h:"(i) Intervalle", w:["potmono"], b:R`Aus \(0\le a_n < b_n\) folgt \(0\le a_n^k < b_n^k\) (Monotonie der Potenz).` },
          { h:"(ii) geschachtelt", w:["intervallsch"], b:R`Aus \(I_{n+1}\subseteq I_n\) folgt \(a_n\le a_{n+1}\) und \(b_{n+1}\le b_n\). Potenzieren erhält das: \(a_n^k\le a_{n+1}^k\) und \(b_{n+1}^k\le b_n^k\).` },
          { h:"(iii) Länge abschätzen", w:["geosumme"], b:R`Mit \(q:=\frac{a_n}{b_n}\in[0,1)\) ist \(1-q^k=(1-q)\sum_{j=0}^{k-1}q^j\le k(1-q)\). Daher
            \[b_n^k-a_n^k=b_n^k\big(1-q^k\big)\le b_n^k\cdot k\Big(1-\frac{a_n}{b_n}\Big)=k\,b_n^{k-1}(b_n-a_n)\le k\,b_0^{k-1}(b_n-a_n)\]` },
          { h:"ε wählen", w:["epswahl"], b:R`Sei \(\varepsilon>0\). Weil \((I_n)\) eine Intervallschachtelung ist, gibt es \(n\) mit \(b_n-a_n < \frac{\varepsilon}{k\,b_0^{k-1}}\). Dann ist \(b_n^k-a_n^k < \varepsilon\).` }
        ],
        merk:R`Neue Länge ≤ Konstante × alte Länge — dann das \(\varepsilon\) um diese Konstante kleiner wählen.` }
    ] }
]},

/* ============================== VÜ 5 ============================== */
{ n:5, aufgaben:[
  { id:"v5a1", nr:1, t:"Dichtheit", sec:"B5", tools:["dicht","wurzel2","widerspruch"],
    geg:R`Es seien \(A,B\subseteq\mathbb R\). \(A\) heißt dicht in \(B\), wenn für alle \(\varepsilon>0\) und alle \(x\in B\) ein \(y\in A\) existiert, sodass \(x-\varepsilon\le y\le x+\varepsilon\).`,
    teile:[
      { k:"(a)", t:"Irrationale Zahlen liegen dicht",
        auf:R`Beweisen Sie Bemerkung 2.84: Die Menge \(\mathbb R\setminus\mathbb Q\) ist dicht in \(\mathbb R\).`,
        idee:R`Die Dichtheit von \(\mathbb Q\) benutzen und die rationale Näherung um \(\sqrt2\) verschieben.`,
        schritte:[
          { h:"Verschieben", w:["dicht"], b:R`Sei \(\varepsilon>0\) und \(x\in\mathbb R\). Zu \(\tilde x:=x-\sqrt2\) gibt es \(q\in\mathbb Q\) mit \(\tilde x-\varepsilon\le q\le\tilde x+\varepsilon\).` },
          { h:"Kandidat", b:R`Setze \(y:=q+\sqrt2\). Addieren von \(\sqrt2\) liefert \(x-\varepsilon\le y\le x+\varepsilon\).` },
          { h:"y ist irrational", w:["wurzel2","widerspruch"], b:R`Wäre \(y\in\mathbb Q\), dann auch \(\sqrt2=y-q\in\mathbb Q\). Widerspruch.` }
        ] },
      { k:"(b)", t:"ℚ ist nicht vollständig",
        auf:R`Beweisen Sie Satz 2.85: \(\mathbb Q\) ist geordnet, aber nicht ordnungsvollständig.`,
        idee:R`\(\mathbb Q\) an der Lücke \(\sqrt2\) in einen linken und einen rechten Teil zerschneiden — ein rationales Trennelement kann es nicht geben.`,
        schritte:[
          { h:"Geordnet", b:R`Aus der Vorlesung bekannt; positiv sind die Brüche \(\frac nm\) mit \(n,m\in\mathbb N^*\).` },
          { h:"Zwei Mengen", b:R`\(A:=\{a\in\mathbb Q:\ a\le\sqrt2\}\) und \(B:=\{b\in\mathbb Q:\ \sqrt2\le b\}\). Beide sind nichtleer, und \(a\le b\) für alle \(a\in A\), \(b\in B\).` },
          { h:"Annahme", w:["widerspruch"], b:R`Es gebe \(q\in\mathbb Q\) mit \(a\le q\le b\) für alle \(a\in A\), \(b\in B\). Der Fall \(q=\sqrt2\) ist unmöglich, weil \(\sqrt2\notin\mathbb Q\).` },
          { h:"Fall q < √2", w:["dicht"], b:R`Mit \(z:=\frac{q+\sqrt2}2\) und \(\varepsilon:=\frac{\sqrt2-q}4\) gibt es \(a\in\mathbb Q\) mit \(z-\varepsilon\le a\le z+\varepsilon\). Dann ist \(q < a < \sqrt2\): also \(a\in A\), aber \(a>q\). Widerspruch.` },
          { h:"Fall q > √2", b:R`Genauso mit einem rationalen \(b\) zwischen \(\sqrt2\) und \(q\): \(b\in B\), aber \(b < q\). Widerspruch.` }
        ],
        merk:R`Dichtheit liefert immer noch ein Element „dazwischen“ — damit zerstört man jedes vermeintliche Trennelement.` }
    ] },

  { id:"v5a2", nr:2, t:"Komplexe Zahlen, p-q-Formel", sec:"B7", tools:["quaderg","pq","kompl","faktor"],
    teile:[
      { k:"(a)", t:"p-q-Formel",
        auf:R`Es seien \(p,q\in\mathbb R\). Zeigen Sie, dass die Gleichung \(z^2+pz+q=0\) folgende komplexe Lösungen hat: Falls \((\frac p2)^2-q\ge0\): \(z_{1,2}=-\frac p2\pm\sqrt{(\frac p2)^2-q}\). Falls \((\frac p2)^2-q < 0\): \(z_{1,2}=-\frac p2\pm\mathrm i\sqrt{q-(\frac p2)^2}\).`,
        idee:R`Quadratische Ergänzung macht aus der Gleichung \(w^2=D\). Die „Wurzel aus einer negativen Zahl“ wird zu \(\mathrm i\) mal einer reellen Wurzel.`,
        schritte:[
          { h:"Quadratisch ergänzen", w:["quaderg"], b:R`\[z^2+pz+q=\Big(z+\frac p2\Big)^2-\Big(\Big(\frac p2\Big)^2-q\Big)\]
            Mit \(w:=z+\frac p2\) und \(D:=(\frac p2)^2-q\) lautet die Gleichung \(w^2=D\).` },
          { h:"Fall D ≥ 0", b:R`\(w=\pm\sqrt D\).` },
          { h:"Fall D < 0", w:["kompl"], b:R`\(w=\pm\mathrm i\sqrt{-D}\), denn \(\big(\mathrm i\sqrt{-D}\big)^2=\mathrm i^2\cdot(-D)=D\).` },
          { h:"Zurück zu z", w:["pq"], b:R`\(z=-\frac p2+w\) — das sind genau die behaupteten Formeln.` }
        ] },
      { k:"(b)", t:"Sechste Einheitswurzeln",
        auf:R`Bestimmen Sie die komplexen Lösungen der Gleichung \(z^6=1\). Skizzieren Sie die Position der Lösungen in der komplexen Ebene.`,
        idee:R`Mit \(w=z^3\) wird daraus \(w^2=1\). Die beiden kubischen Gleichungen zerfallen jeweils in einen Linearfaktor und eine quadratische Gleichung für (a).`,
        schritte:[
          { h:"Substituieren", b:R`\(w:=z^3\) erfüllt \(w^2=1\), also \(w=1\) oder \(w=-1\).` },
          { h:"z³ = 1", w:["faktor","pq"], b:R`\(z^3-1=(z-1)(z^2+z+1)\). Also \(z=1\), oder mit \(p=q=1\), \(D=-\frac34\): \(z=-\frac12\pm\mathrm i\frac{\sqrt3}2\).` },
          { h:"z³ = −1", b:R`\(z^3+1=(z+1)(z^2-z+1)\). Also \(z=-1\), oder mit \(p=-1\), \(q=1\), \(D=-\frac34\): \(z=\frac12\pm\mathrm i\frac{\sqrt3}2\).` },
          { h:"Skizze", b:R`<svg class="vfig" viewBox="0 0 320 190" width="320" height="190" role="img" aria-label="Die sechs Lösungen auf dem Einheitskreis">
              <line x1="55" y1="95" x2="270" y2="95" stroke="currentColor" stroke-opacity=".45"/><line x1="160" y1="12" x2="160" y2="178" stroke="currentColor" stroke-opacity=".45"/>
              <circle cx="160" cy="95" r="70" fill="none" stroke="currentColor" stroke-opacity=".45"/>
              <polygon points="230,95 195,34.4 125,34.4 90,95 125,155.6 195,155.6" fill="none" stroke="var(--accent)" stroke-dasharray="4 3"/>
              <g fill="var(--accent)"><circle cx="230" cy="95" r="4.5"/><circle cx="195" cy="34.4" r="4.5"/><circle cx="125" cy="34.4" r="4.5"/><circle cx="90" cy="95" r="4.5"/><circle cx="125" cy="155.6" r="4.5"/><circle cx="195" cy="155.6" r="4.5"/></g>
              <g fill="currentColor" font-size="11.5"><text x="238" y="90">1</text><text x="66" y="90">−1</text><text x="203" y="30">½ + i·√3/2</text><text x="42" y="30">−½ + i·√3/2</text><text x="203" y="170">½ − i·√3/2</text><text x="42" y="170">−½ − i·√3/2</text><text x="274" y="99">Re</text><text x="165" y="20">Im</text></g></svg>
            <br>Alle sechs Lösungen haben Betrag \(1\) und bilden ein regelmäßiges Sechseck auf dem Einheitskreis.` }
        ],
        merk:R`Hohe Potenzen durch Substitution und Abspalten bekannter Nullstellen auf quadratische Gleichungen zurückführen.` }
    ],
    ergebnis:R`\(z^6=1\) hat genau die Lösungen \(1,\ -1,\ \frac12\pm\mathrm i\frac{\sqrt3}2,\ -\frac12\pm\mathrm i\frac{\sqrt3}2\).`,
    fallen:[R`\(\sqrt{\ }\) ist nur für reelle Zahlen \(\ge0\) erklärt — im Fall \(D < 0\) deshalb \(\mathrm i\sqrt{-D}\) schreiben.`] }
]},

/* ============================== VÜ 6 ============================== */
{ n:6, aufgaben:[
  { id:"v6a1", nr:1, t:"Konvergenz und Divergenz von Folgen", u:"die Folge zⁿ", sec:"C1", tools:["konvdef","bernoulli","archimedes","konvbeschr","komplbetrag","indexshift","grenzwertsaetze"],
    geg:R`Zu \(z\in\mathbb C\) definieren wir die Folge \((a_n)_{n\in\mathbb N}\) durch \(a_n:=z^n\). Für welche \(z\in\mathbb C\) ist \((a_n)\) konvergent, für welche divergent? — Drei Fälle nach der Größe von \(|z|\):`,
    teile:[
      { k:"(a)", t:"Fall |z| > 1: divergent",
        auf:R`Behauptung: Für \(|z|>1\) divergiert \((z^n)\).`,
        idee:R`Konvergente Folgen sind beschränkt — also zeigen, dass \(|z^n|\) über jede Schranke wächst.`,
        schritte:[
          { h:"Bernoulli", w:["bernoulli","komplbetrag"], b:R`\[|z^n|=|z|^n=\big(1+(|z|-1)\big)^n\ge1+n(|z|-1)>n(|z|-1)\]` },
          { h:"Unbeschränkt", w:["archimedes"], b:R`Zu jedem \(x\in\mathbb R\) gibt es \(n\in\mathbb N\) mit \(n\ge\frac{x}{|z|-1}\); dann ist \(|z^n|>x\). Die Folge ist also unbeschränkt.` },
          { h:"Schluss", w:["konvbeschr"], b:R`Jede konvergente Folge ist beschränkt — also divergiert \((z^n)\).` }
        ],
        merk:R`Unbeschränkt ⇒ divergent.` },
      { k:"(b)", t:"Fall |z| < 1: Nullfolge",
        auf:R`Behauptung: Für \(|z| < 1\) gilt \(z^n\to0\).`,
        idee:R`Den Kehrwert betrachten: \(\frac1{|z|}>1\), also wächst \(\big(\frac1{|z|}\big)^n\) wie in (a) — und \(|z|^n\) wird beliebig klein.`,
        schritte:[
          { h:"Sonderfall z = 0", b:R`\(z^n=0\) für alle \(n\ge1\), also \(z^n\to0\).` },
          { h:"Abschätzen", w:["bernoulli"], b:R`Für \(0 < |z| < 1\) liefert die Rechnung aus (a) mit \(\frac1{|z|}\) statt \(|z|\): \(\big(\frac1{|z|}\big)^n>n\big(\frac1{|z|}-1\big)=n\,\frac{1-|z|}{|z|}\). Kehrwerte bilden — für \(n\ge1\):
            \[{|z^n-0|=|z|^n < \frac{|z|}{n\,(1-|z|)}}\]` },
          { h:"N wählen", w:["konvdef","archimedes"], b:R`Sei \(\varepsilon>0\). Wähle \(N_\varepsilon\in\mathbb N\) mit \(N_\varepsilon>\frac{|z|}{\varepsilon(1-|z|)}\). Für alle \(n\ge N_\varepsilon\) ist dann \(\frac{|z|}{n(1-|z|)} < \varepsilon\), also \(|z^n-0| < \varepsilon\).` }
        ],
        merk:R`ε-N-Beweis: erst abschätzen, dann nach \(n\) auflösen, dann \(N\) wählen.` },
      { k:"(c)", t:"Fall |z| = 1: nur z = 1 konvergiert",
        auf:R`Behauptung: Für \(|z|=1\) konvergiert \((z^n)\) genau dann, wenn \(z=1\).`,
        idee:R`Annehmen, es gäbe einen Grenzwert \(a^*\), und die Folge mit ihrer Verschiebung \(z^{n+1}=z\cdot z^n\) vergleichen.`,
        schritte:[
          { h:"Grenzwertgleichung", w:["indexshift","grenzwertsaetze"], b:R`Gilt \(z^n\to a^*\), dann auch \(z^{n+1}\to a^*\). Andererseits \(z^{n+1}=z\cdot z^n\to z\,a^*\). Der Grenzwert ist eindeutig, also \(a^*=z\,a^*\).` },
          { h:"a* ≠ 0", w:["widerspruch"], b:R`Es ist \(|z^n|=|z|^n=1\) für alle \(n\). Wäre \(a^*=0\), gäbe es zu \(\varepsilon=1\) ein \(N\) mit \(|z^n| < 1\) für alle \(n\ge N\). Widerspruch.` },
          { h:"Schluss", b:R`Aus \(a^*=z\,a^*\) und \(a^*\ne0\) folgt \(z=1\). Für \(z=1\) ist die Folge konstant \(1\) und konvergiert; für \(|z|=1\), \(z\ne1\) divergiert sie.` }
        ],
        merk:R`Folge und verschobene Folge haben denselben Grenzwert — das liefert eine Gleichung für den Grenzwert.` }
    ],
    ergebnis:R`\((z^n)\) konvergiert genau für \(|z| < 1\) (Grenzwert \(0\)) und für \(z=1\) (Grenzwert \(1\)). In allen anderen Fällen divergiert die Folge.`,
    fallen:[R`Divergenz heißt: Es gibt <i>keinen</i> Grenzwert. Das zeigt man indirekt (unbeschränkt oder Widerspruch), nicht durch Probieren eines Kandidaten.`,
            R`Für \(|z|=1\) ist die Folge beschränkt und trotzdem (außer bei \(z=1\)) divergent.`] }
]},

/* ============================== VÜ 7 ============================== */
{ n:7, aufgaben:[
  { id:"v7a1", nr:1, t:"Häufungspunkte und Teilfolgen", sec:"C4", tools:["hp","teilfolge","rekkonstr","wohlordnung"],
    geg:R`Beweisen Sie Lemma 3.25: Ein Punkt \(a^*\) ist genau dann ein Häufungspunkt der Folge \((a_n)_{n\in\mathbb N}\), wenn es eine Teilfolge \((a_{n_k})_{k\in\mathbb N}\) gibt, die gegen \(a^*\) konvergiert.`,
    teile:[
      { k:"(a)", t:"„⇒“: Teilfolge konstruieren",
        auf:R`Ist \(a^*\) ein Häufungspunkt, so gibt es eine Teilfolge mit \(a_{n_k}\to a^*\).`,
        idee:R`Die Indizes nacheinander auswählen: Der \(k\)-te Index soll ein Glied treffen, das näher als \(\frac1k\) an \(a^*\) liegt.`,
        schritte:[
          { h:"Konstruktion", w:["rekkonstr"], b:R`\(n_0:=0\) und rekursiv
            \[{n_{k+1}:=\min\big\{n>n_k:\ |a_n-a^*| < \tfrac1{k+1}\big\}}\]` },
          { h:"Wohldefiniert", w:["hp","wohlordnung"], b:R`Die Menge \(\{n:\ |a_n-a^*| < \frac1{k+1}\}\) ist unendlich (Häufungspunkt), enthält also Indizes \(>n_k\). Eine nichtleere Teilmenge von \(\mathbb N\) hat ein Minimum.` },
          { h:"Teilfolge", w:["teilfolge"], b:R`Nach Konstruktion ist \(n_{k+1}>n_k\), und \(|a_{n_k}-a^*| < \frac1k\) für alle \(k\ge1\).` },
          { h:"Konvergenz", w:["archimedes","konvdef"], b:R`Sei \(\varepsilon>0\) und \(k_\varepsilon>\frac1\varepsilon\). Für \(k\ge k_\varepsilon\) gilt \(|a_{n_k}-a^*| < \frac1k\le\frac1{k_\varepsilon} < \varepsilon\).` }
        ] },
      { k:"(b)", t:"„⇐“: Teilfolge liefert Häufungspunkt",
        auf:R`Gibt es eine Teilfolge mit \(a_{n_k}\to a^*\), so ist \(a^*\) ein Häufungspunkt.`,
        idee:R`Fast alle Glieder der Teilfolge liegen in der \(\varepsilon\)-Umgebung — das sind unendlich viele Indizes.`,
        schritte:[
          { h:"Teilfolge liegt nah", w:["konvdef"], b:R`Sei \(\varepsilon>0\). Es gibt \(k_\varepsilon\) mit \(|a_{n_k}-a^*| < \varepsilon\) für alle \(k\ge k_\varepsilon\). Also \(\{n_k:\ k\ge k_\varepsilon\}\subseteq\{n:\ |a_n-a^*| < \varepsilon\}\).` },
          { h:"Unendlich viele", b:R`Die Indizes \(n_k\) sind paarweise verschieden (streng wachsend); die linke Menge ist also unendlich — und damit auch die rechte.` }
        ],
        merk:R`Häufungspunkt ⇔ Grenzwert einer Teilfolge. Teilfolgen baut man rekursiv: „kleinster Index nach dem vorigen, der die Bedingung erfüllt“.` }
    ] },

  { id:"v7a2", nr:2, t:"Charakterisierung des Supremums über Folgen", sec:"C3", tools:["supchar","quetsch","grenzmono"],
    geg:R`Beweisen Sie Lemma 3.42: Sei \(A\subseteq\mathbb R\) nichtleer und beschränkt. Dann gilt:`,
    teile:[
      { k:"(a)(i)", t:"Folge zum Supremum",
        auf:R`Es gibt eine monoton wachsende Folge \((a_n)\subseteq A\), die gegen \(\sup A\) konvergiert.`,
        idee:R`\(\sup A-\frac1n\) ist keine obere Schranke — also liegt ein Element von \(A\) darüber. Monotonie erzwingt man mit dem Maximum der bisher gewählten Elemente.`,
        schritte:[
          { h:"Elemente wählen", w:["supchar"], b:R`Für \(n\ge1\) gibt es \(x_n\in A\) mit \(\sup A-\frac1n < x_n\le\sup A\).` },
          { h:"Monoton machen", b:R`\(a_n:=\max\{x_1,\dots,x_n\}\in A\). Dann ist \(a_n\le a_{n+1}\) und \(\sup A-\frac1n < a_n\le\sup A\).` },
          { h:"Einklemmen", w:["quetsch"], b:R`Beide Ränder konvergieren gegen \(\sup A\), also \(a_n\to\sup A\).` }
        ] },
      { k:"(a)(ii)", t:"Schranke + Folge = Supremum",
        auf:R`Falls \(s\in\mathbb R\) eine obere Schranke von \(A\) ist und eine Folge \((a_n)\subseteq A\) existiert, die gegen \(s\) konvergiert, dann gilt \(s=\sup A\).`,
        idee:R`Zwei Ungleichungen: \(\sup A\le s\) (kleinste Schranke) und \(s\le\sup A\) (Grenzwerte erhalten \(\le\)).`,
        schritte:[
          { h:"sup A ≤ s", b:R`\(s\) ist eine obere Schranke, \(\sup A\) die kleinste.` },
          { h:"s ≤ sup A", w:["grenzmono"], b:R`\(a_n\le\sup A\) für alle \(n\), also \(s=\lim a_n\le\sup A\).` }
        ] },
      { k:"(b)", t:"Infimum", pz:["supchar","grenzmono"],
        auf:R`Überlegen Sie sich, wie die entsprechenden Aussagen für inf lauten.`,
        idee:R`Spiegeln.`,
        schritte:[
          { h:"Aussagen", b:R`Es gibt eine monoton fallende Folge in \(A\) mit Grenzwert \(\inf A\). Ist \(s\) eine untere Schranke von \(A\) und Grenzwert einer Folge aus \(A\), dann ist \(s=\inf A\).` }
        ],
        merk:R`\(s=\sup A\) ⇔ \(s\) ist obere Schranke und Grenzwert einer Folge aus \(A\).` }
    ] },

  { id:"v7a3", nr:3, t:"Häufungspunkte, Liminf und Limsup", sec:"C5", tools:["limsup","hp","rekkonstr","quetsch","epswahl"],
    geg:R`Es sei \((a_n)_{n\in\mathbb N}\) eine beschränkte reelle Folge und \(s:=\limsup_{n\to\infty}a_n\).`,
    teile:[
      { k:"(a)", t:"lim sup ist ein Häufungspunkt",
        auf:R`Zeigen Sie, dass \(s\) ein Häufungspunkt ist.`,
        idee:R`Eine Teilfolge bauen, die gegen \(s\) konvergiert: Jedes neue Glied soll fast so groß sein wie das Supremum des restlichen Folgenstücks.`,
        schritte:[
          { h:"Bezeichnung", w:["limsup"], b:R`\(s_n:=\sup\{a_k:\ k>n\}\). Die Folge \((s_n)\) konvergiert gegen \(s\).` },
          { h:"Konstruktion", w:["rekkonstr"], b:R`\(n_0:=0\) und \(n_{k+1}:=\min\{n>n_k:\ a_n\ge s_{n_k}-\frac1{k+1}\}\). Die Menge ist nichtleer, weil \(s_{n_k}-\frac1{k+1}\) keine obere Schranke von \(\{a_n:\ n>n_k\}\) ist.` },
          { h:"Einklemmen", w:["quetsch"], b:R`\(s_{n_k}-\frac1{k+1}\le a_{n_{k+1}}\le s_{n_k}\). Beide Ränder konvergieren gegen \(s\) (Teilfolge von \((s_n)\), und \(\frac1{k+1}\to0\)), also \(a_{n_k}\to s\).` },
          { h:"Schluss", w:["hp"], b:R`\(s\) ist Grenzwert einer Teilfolge, also Häufungspunkt (Aufgabe 1).` }
        ] },
      { k:"(b)", t:"Kein Häufungspunkt ist größer",
        auf:R`Zeigen Sie, dass \(s\) das Maximum in der Menge der Häufungspunkte von \((a_n)\) ist.`,
        idee:R`Ein Punkt \(a>s\) hat einen Sicherheitsabstand: Ab einem Index bleiben alle Glieder unter \(s+\varepsilon\) und damit weg von \(a\).`,
        schritte:[
          { h:"ε wählen", w:["epswahl"], b:R`Sei \(a>s\) und \(\varepsilon:=\frac{a-s}2\).` },
          { h:"Folge bleibt darunter", b:R`Wegen \(\sup\{a_k:\ k\ge n\}\to s\) gibt es \(n_\varepsilon\) mit \(\sup\{a_k:\ k\ge n_\varepsilon\} < s+\varepsilon=a-\varepsilon\). Für \(n\ge n_\varepsilon\) ist also \(a_n < a-\varepsilon\), d. h. \(|a_n-a|>\varepsilon\).` },
          { h:"Schluss", b:R`\(\{n:\ |a_n-a| < \varepsilon\}\) enthält nur Indizes \( < n_\varepsilon\), ist also endlich: \(a\) ist kein Häufungspunkt. Zusammen mit (a) ist \(s\) der größte Häufungspunkt.` }
        ],
        merk:R`Für beschränkte Folgen: \(\limsup\) = größter Häufungspunkt, \(\liminf\) = kleinster.` }
    ] },

  { id:"v7a4", nr:4, t:"Bestimmt divergente Folgen", sec:"C5", tools:["bestdiv","konvdef"],
    geg:R`Seien \((a_n)_{n\in\mathbb N}\), \((b_n)_{n\in\mathbb N}\) reelle Folgen. Zeigen Sie (vgl. Lemma 3.46):`,
    teile:[
      { k:"(a)", t:"Kehrwert",
        auf:R`Gilt \(\lim_{n\to\infty}a_n=\infty\), so folgt \(\lim_{n\to\infty}\frac1{a_n}=0\).`,
        idee:R`Die Schranke \(K\) passend zum \(\varepsilon\) wählen: \(K=\frac1\varepsilon\).`,
        schritte:[
          { h:"Wohldefiniert", w:["bestdiv"], b:R`Zu \(K=1\) gibt es einen Index, ab dem \(a_n>1>0\) ist — ab dort ist \(\frac1{a_n}\) erklärt.` },
          { h:"ε-Beweis", w:["konvdef"], b:R`Sei \(\varepsilon>0\). Zu \(K:=\frac1\varepsilon\) gibt es \(N\) mit \(a_n>\frac1\varepsilon\) für alle \(n\ge N\). Dann ist \(\big|\frac1{a_n}-0\big|=\frac1{a_n} < \varepsilon\).` }
        ] },
      { k:"(b)", t:"Vergleich",
        auf:R`Gilt \(a_n\le b_n\) für alle \(n\in\mathbb N\), so folgt: Falls \(\lim_{n\to\infty}a_n=\infty\), dann gilt \(\lim_{n\to\infty}b_n=\infty\).`,
        idee:R`Was über jede Schranke wächst, reißt alles Größere mit.`,
        schritte:[
          { h:"K gegeben", w:["bestdiv"], b:R`Sei \(K\in\mathbb R\). Es gibt \(N\) mit \(a_n>K\) für alle \(n\ge N\). Dann ist \(b_n\ge a_n>K\) für alle \(n\ge N\).` }
        ],
        merk:R`Bei bestimmter Divergenz übernimmt \(K\) die Rolle von \(\varepsilon\): „Sei \(K\) gegeben, finde \(N\).“` }
    ] }
]}
];
})();
