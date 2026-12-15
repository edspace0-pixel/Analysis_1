/* =========================================================================
   LÖSUNGEN HAUSÜBUNG 8–11 (Stoff für Testat 3) — je Aufgabe ein Block window.HU_SOL[id]; index.html setzt sie in die Aufgaben ein.
   Format wie hu47.js. Felder: tools, kern, ergebnis?, fallen; je Teil (Schlüssel = k): t, pz, idee, schritte[{h, tag?, w?, b}], fazit?, merk.
   Schreibregeln: R`…` ohne Backtick und ohne Dollar-Klammer; in Formeln nach < ein Leerzeichen.
   Stand: Hausübung 8 (Aufgaben 1–4). Hausübung 9–11 kommen dazu, sobald die Blätter da sind.
   ========================================================================= */

/* ---------- Hausübung 8, Aufgabe 1 und 2 ---------- */
(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};

window.HU_SOL["h8a1"] = {
  tools:["reihe","majorante","reihek2","teleskop","summenregeln","monoreihe","minorante","harmonisch","induktionN0","potmono","kwurzel","ukette"],
  kern:R`Beide Reihen haben positive Glieder; entschieden wird durch den Vergleich mit einer bekannten Reihe. In (a) sind die Glieder kleiner als \(\frac1{k^2}\) — eine konvergente Majorante.
    In (b) liefert der Hinweis \(n!\le n^n\) die Abschätzung \(\frac1{\sqrt[n]{n!}}\ge\frac1n\): Die harmonische Reihe ist eine divergente Minorante.`,
  ergebnis:R`(a) konvergent (Majorante \(\sum\frac1{k^2}\)) · (b) divergent (Minorante \(\sum\frac1n\))`,
  fallen:[
    R`Die Aufgabe heißt „Majorantenkriterium“, aber (b) <b>divergiert</b>. Der Hinweis \(n!\le n^n\) schätzt die Glieder nach <b>unten</b> ab; gebraucht wird das Minorantenkriterium (das Majorantenkriterium rückwärts gelesen). Eine konvergente Majorante kann es für (b) nicht geben.`,
    R`Die Richtung muss zum Ziel passen: Konvergenz zeigt man mit <b>Beträgen</b> \(|a_k|\le b_k\) und einer <b>konvergenten</b> Reihe \(\sum b_k\), Divergenz mit Gliedern \(\ge\) einer <b>divergenten</b> Reihe mit Gliedern \(\ge0\). (Ohne Betrag wäre die erste Regel falsch: \(-1\le\frac1{k^2}\), aber \(\sum(-1)\) divergiert.) In (a) ist \(\frac1{k\sqrt{k^2+1}}\le\frac1k\) richtig, aber wertlos — eine divergente Majorante sagt nichts.`,
    R`Der Kehrwert dreht die Ungleichung nur um, wenn beide Seiten dasselbe Vorzeichen haben — hier sind beide positiv: Aus \(0 < x\le y\) folgt \(\frac1x\ge\frac1y\). Dass \(k\sqrt{k^2+1}>0\) bzw. \(\sqrt[n]{n!}>0\) ist, gehört hingeschrieben.`,
    R`Das Kriterium nicht nur nennen, sondern beide Voraussetzungen zeigen: die Abschätzung für <b>alle</b> \(k\) (oder alle ab einem \(k_0\)) und das Verhalten der Vergleichsreihe. „Die Glieder gehen gegen \(0\)“ ist kein Konvergenzbeweis — \(\frac1n\to0\), und \(\sum\frac1n\) divergiert trotzdem.`
  ],
  teile:{
    "(a)":{ t:"Konvergente Majorante 1/k²", pz:["kwurzel","potmono","ukette","teleskop","summenregeln","reihe","monoreihe","reihek2","majorante"],
      idee:R`Im Nenner steht ungefähr \(k\cdot k=k^2\). Genauer ist \(\sqrt{k^2+1}>k\), also sind die Glieder kleiner als \(\frac1{k^2}\).
        Die Reihe \(\sum\frac1{k^2}\) konvergiert (Teleskop-Abschätzung hält ihre Partialsummen unter \(2\)), und das Majorantenkriterium überträgt die Konvergenz.`,
      schritte:[
        { h:"Behauptung",
          b:R`Die Reihe \(\sum_{k=1}^{\infty}a_k\) mit \(a_k:=\dfrac1{k\sqrt{k^2+1}}\) konvergiert.<br>
            Für jedes \(k\in\mathbb N^*\) ist \(k^2+1>0\), die Wurzel also definiert und positiv; mit \(k>0\) ist der Nenner positiv und \(a_k>0\).` },
        { h:R`\(\sqrt{k^2+1}>k\)`, w:["kwurzel","potmono"],
          b:R`Sei \(k\in\mathbb N^*\). Wäre \(0 < \sqrt{k^2+1}\le k\), so folgte aus der Monotonie der Potenz (Quadrieren nichtnegativer Zahlen erhält \(\le\))
            \(k^2+1=\big(\sqrt{k^2+1}\big)^2\le k^2\) — Widerspruch zu \(k^2+1>k^2\). Also gilt \(\sqrt{k^2+1}>k\).` },
        { h:"Glieder abschätzen", w:["ukette"],
          b:R`Multiplizieren mit \(k>0\) gibt \(k\sqrt{k^2+1}>k\cdot k=k^2>0\). Beide Seiten sind positiv, also dreht der Kehrwert die Ungleichung um:
            \[{0 < a_k=\frac1{k\sqrt{k^2+1}} < \frac1{k^2}\quad\text{für alle }k\in\mathbb N^*.}\]` },
        { h:R`Vergleichsreihe: \(\frac1{k^2}\) abschätzen`, w:["teleskop"],
          b:R`Jetzt wird gezeigt, dass \(\sum_{k=1}^{\infty}\frac1{k^2}\) konvergiert. Für \(k\ge2\) ist \(k-1\ge1>0\), und aus \(k\ge k-1\) folgt nach Multiplizieren mit \(k>0\): \(k^2\ge k\,(k-1)>0\). Kehrwert bilden (beide Seiten positiv) und den Bruch als Differenz schreiben:
            \[\frac1{k^2}\le\frac1{k\,(k-1)}=\frac{k-(k-1)}{k\,(k-1)}=\frac1{k-1}-\frac1k\]` },
        { h:R`Partialsummen \(t_n < 2\)`, w:["reihe","teleskop","summenregeln"],
          b:R`Sei \(t_n:=\sum_{k=1}^{n}\frac1{k^2}\) die \(n\)-te Partialsumme der Vergleichsreihe. Für \(n\ge2\): den ersten Summanden abspalten, jeden weiteren wie eben abschätzen,
            dann in der ersten Summe den Index verschieben \(\Big(\sum_{k=2}^{n}\frac1{k-1}=\sum_{k=1}^{n-1}\frac1k\Big)\):
            \[t_n=1+\sum_{k=2}^{n}\frac1{k^2}\le1+\sum_{k=2}^{n}\Big(\frac1{k-1}-\frac1k\Big)=1+\sum_{k=1}^{n-1}\frac1k-\sum_{k=2}^{n}\frac1k=1+1-\frac1n < 2\]
            In den beiden letzten Summen heben sich die Summanden zu \(k=2,\dots,n-1\) weg; übrig bleiben \(\frac11\) aus der ersten und \(-\frac1n\) aus der zweiten Summe.
            Außerdem ist \(t_1=1 < 2\). Also gilt \(t_n < 2\) für alle \(n\in\mathbb N^*\).` },
        { h:R`\(\sum\frac1{k^2}\) konvergiert`, w:["monoreihe","reihek2"],
          b:R`Die Glieder \(\frac1{k^2}\) sind positiv, also ist \((t_n)\) monoton wachsend: \(t_{n+1}=t_n+\frac1{(n+1)^2}>t_n\). Nach dem vorigen Schritt ist \((t_n)\) durch \(2\) nach oben beschränkt.
            Monoton wachsend und nach oben beschränkt heißt konvergent (Monotoniekriterium). Die Folge der Partialsummen konvergiert — also konvergiert die Reihe \(\sum_{k=1}^{\infty}\frac1{k^2}\).` },
        { h:"Majorantenkriterium", w:["majorante"],
          b:R`Beide Voraussetzungen liegen vor: <b>(1)</b> \(|a_k|=a_k\le\frac1{k^2}\) für alle \(k\in\mathbb N^*\) (Schritt „Glieder abschätzen“); <b>(2)</b> die Vergleichsreihe \(\sum_{k=1}^{\infty}\frac1{k^2}\) konvergiert.
            Nach dem Majorantenkriterium konvergiert \(\sum_{k=1}^{\infty}a_k\), sogar absolut.<br>
            Kontrolle ohne Kriterium: \(s_n:=\sum_{k=1}^{n}a_k\) ist monoton wachsend (\(a_k>0\)) und erfüllt \(s_n\le t_n < 2\) — also konvergent, mit einem Wert von höchstens \(2\). Nach dem genauen Wert ist nicht gefragt.` }
      ],
      fazit:R`Also konvergiert die Reihe \(\displaystyle\sum_{k=1}^{\infty}\frac1{k\sqrt{k^2+1}}\). \(\square\)`,
      merk:R`\(\sqrt{k^2+1}>k\) ⇒ \(0 < a_k < \frac1{k^2}\). \(\sum\frac1{k^2}\) konvergiert, weil \(\frac1{k^2}\le\frac1{k-1}-\frac1k\) (\(k\ge2\)) die wachsenden Partialsummen unter \(2\) hält. Majorantenkriterium ⇒ konvergent.` },

    "(b)":{ t:"Divergente Minorante 1/n", pz:["induktionN0","potmono","ukette","kwurzel","harmonisch","minorante"],
      idee:R`Der Hinweis \(n!\le n^n\) wird nach dem Ziehen der \(n\)-ten Wurzel zu \(\sqrt[n]{n!}\le n\). Der Nenner ist also höchstens \(n\), die Glieder sind mindestens \(\frac1n\) —
        und die harmonische Reihe divergiert. Aus einer Abschätzung nach unten gegen eine divergente Reihe folgt Divergenz (Minorantenkriterium).`,
      schritte:[
        { h:"Behauptung",
          b:R`Die Reihe \(\sum_{n=1}^{\infty}b_n\) mit \(b_n:=\dfrac1{\sqrt[n]{n!}}\) divergiert.<br>
            Für jedes \(n\in\mathbb N^*\) ist \(n!\ge1>0\), also \(\sqrt[n]{n!}>0\) und \(b_n\) definiert.` },
        { h:R`Hinweis als Aussage \(A(n)\)`, w:["induktionN0"],
          b:R`Zuerst der Hinweis. Für \(n\in\mathbb N^*\) sei \(A(n)\) die Aussage \(\ n!\le n^n\). Behauptung: \(A(n)\) gilt für alle \(n\in\mathbb N^*\).
            Beweis durch vollständige Induktion nach \(n\), Start bei \(n=1\).` },
        { h:R`\(n=1\)`, tag:"IA", w:["induktionN0"],
          b:R`\(1!=1\) und \(1^1=1\), also \(1!\le1^1\). ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein beliebiges festes \(n\in\mathbb N^*\) gelte \(n!\le n^n\).` },
        { h:R`\(n\to n+1\)`, tag:"IS", w:["potmono","ukette"],
          b:R`Zu zeigen ist \(A(n+1)\), also \((n+1)!\le(n+1)^{n+1}\).
            \[(n+1)!=(n+1)\cdot n!\overset{\text{IV}}{\le}(n+1)\cdot n^n\le(n+1)\cdot(n+1)^n=(n+1)^{n+1}\]
            Erste Abschätzung: die IV, multipliziert mit \(n+1>0\). Zweite Abschätzung: Aus \(0\le n < n+1\) folgt \(n^n < (n+1)^n\) (Monotonie der Potenz, Exponent \(n\ge1\)), wieder multipliziert mit \(n+1>0\).<br>
            Nach dem Induktionsprinzip gilt \(n!\le n^n\) für alle \(n\in\mathbb N^*\).` },
        { h:R`Wurzel ziehen: \(\sqrt[n]{n!}\le n\)`, w:["kwurzel","potmono"],
          b:R`Sei \(n\in\mathbb N^*\). Die \(n\)-te Wurzel ist monoton: Aus \(0\le x\le y\) folgt \(\sqrt[n]{x}\le\sqrt[n]{y}\). Denn wäre \(\sqrt[n]{x}>\sqrt[n]{y}\ge0\), so gäbe die Monotonie der Potenz
            \(x=\big(\sqrt[n]{x}\big)^n>\big(\sqrt[n]{y}\big)^n=y\) — Widerspruch zu \(x\le y\). Angewandt auf \(0 < n!\le n^n\):
            \[{0 < \sqrt[n]{n!}\le\sqrt[n]{n^n}=n.}\]
            Dabei ist \(\sqrt[n]{n^n}=n\), weil \(n\ge0\) die Gleichung \(y^n=n^n\) löst und die \(n\)-te Wurzel die einzige solche Zahl \(y\ge0\) ist.` },
        { h:"Glieder nach unten abschätzen", w:["ukette"],
          b:R`Beide Seiten von \(\sqrt[n]{n!}\le n\) sind positiv, also dreht der Kehrwert die Ungleichung um:
            \[{b_n=\frac1{\sqrt[n]{n!}}\ge\frac1n>0\quad\text{für alle }n\in\mathbb N^*.}\]
            Probe: \(b_1=1\ge1\), \(\ b_2=\frac1{\sqrt2}\approx0{,}71\ge\frac12\), \(\ b_3=\frac1{\sqrt[3]{6}}\approx0{,}55\ge\frac13\). ✓` },
        { h:"Minorantenkriterium", w:["harmonisch","minorante"],
          b:R`Die harmonische Reihe \(\sum_{n=1}^{\infty}\frac1n\) divergiert (bekannter Satz. Zum Nachrechnen: Für \(h_n:=\sum_{k=1}^{n}\frac1k\) und jedes \(n\in\mathbb N^*\) ist \(h_{2n}-h_n=\sum_{k=n+1}^{2n}\frac1k\ge n\cdot\frac1{2n}=\frac12\), denn jeder der \(n\) Summanden ist mindestens \(\frac1{2n}\). Zu \(\varepsilon=\frac12\) gibt es also kein \(N\) mit \(|h_m-h_n| < \varepsilon\) für alle \(m,n\ge N\): \((h_n)\) ist keine Cauchy-Folge und damit nicht konvergent). Wegen \(b_n\ge\frac1n\ge0\) für alle \(n\in\mathbb N^*\) ist sie eine divergente Minorante,
            und nach dem Minorantenkriterium divergiert \(\sum_{n=1}^{\infty}b_n\).<br>
            Ausführlich: Wäre \(\sum_{n=1}^{\infty}b_n\) konvergent, so wäre sie wegen \(\big|\frac1n\big|=\frac1n\le b_n\) eine konvergente Majorante der harmonischen Reihe;
            nach dem Majorantenkriterium müsste dann \(\sum_{n=1}^{\infty}\frac1n\) konvergieren — Widerspruch.` }
      ],
      fazit:R`Also divergiert die Reihe \(\displaystyle\sum_{n=1}^{\infty}\frac1{\sqrt[n]{n!}}\). \(\square\)`,
      merk:R`Induktion: \(n!\le n^n\) ⇒ Wurzel monoton: \(\sqrt[n]{n!}\le n\) ⇒ Kehrwert: \(\frac1{\sqrt[n]{n!}}\ge\frac1n\) ⇒ harmonische Reihe ist divergente Minorante ⇒ divergent.` }
  }
};

window.HU_SOL["h8a2"] = {
  tools:["reihe","teleskop","summenregeln","archimedes","potmono","bestdiv","konvbeschr","induktionN0","abspalten","indexshift","grenzwertsaetze"],
  kern:R`In beiden Reihen ist das Glied eine Differenz benachbarter Werte: \(\sqrt k-\sqrt{k-1}\) bzw. \(\frac1{k^2}-\frac1{(k+1)^2}\). In der <b>endlichen</b> Partialsumme \(s_n\) heben sich deshalb alle mittleren Terme weg (Teleskopsumme), und es bleibt eine geschlossene Formel.
    Die Reihe ist die Folge \((s_n)\): Deren Grenzwert entscheidet über Konvergenz und Wert. Die Formel für \(s_n\) beweist man durch Indexverschiebung (wie in (a)) oder durch Induktion (wie in (b)) — beides geht bei beiden Reihen.`,
  ergebnis:R`(a) \(s_n=\sqrt n\to\infty\): divergent, kein Grenzwert · (b) \(s_n=1-\dfrac1{(n+1)^2}\to1\): konvergent mit Wert \(1\)`,
  fallen:[
    R`(a): Die Glieder gehen gegen \(0\), denn \(\sqrt k-\sqrt{k-1}=\dfrac1{\sqrt k+\sqrt{k-1}}\le\dfrac1{\sqrt k}\to0\) — und trotzdem divergiert die Reihe. „Glieder \(\to0\)“ ist nur notwendig: Damit beweist man Divergenz (wenn es <b>nicht</b> gilt), aber nie Konvergenz.`,
    R`Aufteilen und Wegheben nur in der endlichen Summe \(s_n\), erst danach \(n\to\infty\). Die unendliche Reihe in \(\sum\sqrt k-\sum\sqrt{k-1}\) zu zerlegen ergibt „\(\infty-\infty\)“ und ist nicht erlaubt: Die Summenregel für Reihen setzt voraus, dass beide Reihen konvergieren.`,
    R`Die Randterme sind die Fehlerquelle: In (a) bleibt \(\sqrt n-\sqrt0\), in (b) bleibt \(\frac1{1^2}-\frac1{(n+1)^2}\) — nicht \(\frac1{n^2}\). Die Formel für \(s_n\) herleiten (Indexverschiebung oder Induktion), nicht nur behaupten, und mit \(n=1\) und \(n=2\) gegenprüfen.`,
    R`Die Antwort vollständig geben: in (b) „konvergent“ <b>und</b> der Wert \(1\); in (a) „divergent“ mit Begründung (\(s_n=\sqrt n\) ist unbeschränkt). „\(=\infty\)“ ist kein Grenzwert in \(\mathbb R\) — die Frage nach dem Grenzwert entfällt dann.`
  ],
  teile:{
    "(a)":{ t:"Partialsumme √n: divergent", pz:["reihe","teleskop","summenregeln","archimedes","potmono","bestdiv","konvbeschr"],
      idee:R`Die Reihe ist die Folge ihrer Partialsummen \(s_n\). In \(s_n\) hebt sich jedes \(\sqrt k\) gegen das \(-\sqrt k\) des nächsten Summanden weg; übrig bleibt \(s_n=\sqrt n\).
        Diese Folge wächst über jede Schranke — also divergiert die Reihe.`,
      schritte:[
        { h:"Partialsummen hinschreiben", w:["reihe"],
          b:R`Die Reihe konvergiert genau dann, wenn die Folge ihrer Partialsummen
            \[{s_n:=\sum_{k=1}^{n}\big(\sqrt k-\sqrt{k-1}\big)\qquad(n\in\mathbb N^*)}\]
            konvergiert. Behauptung: \(s_n=\sqrt n\) für alle \(n\in\mathbb N^*\), und deshalb ist die Reihe divergent.` },
        { h:"Summe aufteilen, Index verschieben", w:["summenregeln"],
          b:R`Sei \(n\in\mathbb N^*\). Die <b>endliche</b> Summe darf man aufteilen; in der zweiten Summe den Index um eins verschieben (\(j=k-1\)):
            \[s_n=\sum_{k=1}^{n}\sqrt k-\sum_{k=1}^{n}\sqrt{k-1}=\sum_{k=1}^{n}\sqrt k-\sum_{j=0}^{n-1}\sqrt j\]` },
        { h:"Teleskop: Mitte hebt sich weg", w:["teleskop"],
          b:R`Aus der ersten Summe den letzten Summanden (\(k=n\)) herausziehen, aus der zweiten den ersten (\(j=0\)). Die Restsummen sind gleich und heben sich weg:
            \[s_n=\Big(\sqrt n+\sum_{k=1}^{n-1}\sqrt k\Big)-\Big(\sqrt0+\sum_{j=1}^{n-1}\sqrt j\Big)=\sqrt n-\sqrt0=\sqrt n\]
            (Für \(n=1\) sind beide Restsummen leer, also \(0\).) Probe: \(s_1=\sqrt1-\sqrt0=1=\sqrt1\) ✓, \(\ s_2=1+\big(\sqrt2-1\big)=\sqrt2\) ✓` },
        { h:R`\(s_n=\sqrt n\) wächst über jede Schranke`, w:["archimedes","potmono","bestdiv"],
          b:R`Sei \(K\in\mathbb R\) beliebig. Nach dem Satz von Archimedes gibt es \(N\in\mathbb N\) mit \(N>K^2\); wegen \(K^2\ge0\) ist \(N\ge1\). Sei \(n\ge N\), also \(n>K^2\).
            Wäre \(\sqrt n\le|K|\), so folgte durch Quadrieren (beide Seiten \(\ge0\), Monotonie der Potenz) \(n\le|K|^2=K^2\) — Widerspruch. Also
            \[{s_n=\sqrt n>|K|\ge K\quad\text{für alle }n\ge N.}\]
            Zu jedem \(K\) gibt es somit ein \(N\) mit \(s_n>K\) für alle \(n\ge N\). Das ist die Definition von \(\lim_{n\to\infty}s_n=\infty\).` },
        { h:"Divergenz folgern", w:["konvbeschr","bestdiv"],
          b:R`Jede konvergente Folge ist beschränkt. \((s_n)\) ist nach oben unbeschränkt (nach dem vorigen Schritt ist kein \(K\in\mathbb R\) eine obere Schranke), also nicht konvergent.
            Die Folge der Partialsummen konvergiert nicht — damit ist die Reihe divergent, genauer: bestimmt divergent gegen \(\infty\).
            Einen Grenzwert in \(\mathbb R\) hat sie nicht — die Frage nach dem Wert entfällt.` }
      ],
      fazit:R`Also ist \(\displaystyle\sum_{k=1}^{\infty}\big(\sqrt k-\sqrt{k-1}\big)\) nicht konvergent (bestimmt divergent gegen \(\infty\)). \(\square\)`,
      merk:R`Teleskop in der endlichen Summe: \(s_n=\sum_{k=1}^{n}\big(\sqrt k-\sqrt{k-1}\big)=\sqrt n-\sqrt0=\sqrt n\). Für \(n>K^2\) ist \(\sqrt n>K\) ⇒ \(s_n\to\infty\) ⇒ unbeschränkt ⇒ divergent.` },

    "(b)":{ t:"Teleskop mit Wert 1", pz:["teleskop","reihe","induktionN0","abspalten","indexshift","grenzwertsaetze"],
      idee:R`Der Zähler \(2k+1\) ist genau \((k+1)^2-k^2\). Damit zerfällt das Glied in \(\frac1{k^2}-\frac1{(k+1)^2}\), und in der Partialsumme bleibt nur der erste und der letzte Term: \(s_n=1-\frac1{(n+1)^2}\).
        Diese Formel wird per Induktion bewiesen; ihr Grenzwert \(1\) ist der Wert der Reihe.`,
      schritte:[
        { h:"Glied als Differenz schreiben", w:["teleskop"],
          b:R`Sei \(k\in\mathbb N^*\); der Nenner \(k^2(k+1)^2\) ist positiv. Wegen \((k+1)^2-k^2=k^2+2k+1-k^2=2k+1\) gilt
            \[\frac{2k+1}{k^2(k+1)^2}=\frac{(k+1)^2-k^2}{k^2(k+1)^2}=\frac{(k+1)^2}{k^2(k+1)^2}-\frac{k^2}{k^2(k+1)^2}=\frac1{k^2}-\frac1{(k+1)^2}\]` },
        { h:"Partialsumme: Vermutung", w:["reihe"],
          b:R`Partialsummen: \(s_n:=\displaystyle\sum_{k=1}^{n}\frac{2k+1}{k^2(k+1)^2}\) für \(n\in\mathbb N^*\). Mit dem vorigen Schritt ausgeschrieben heben sich Nachbarn weg, zum Beispiel
            \[{s_3=\Big(\frac11-\frac14\Big)+\Big(\frac14-\frac19\Big)+\Big(\frac19-\frac1{16}\Big)=1-\frac1{16}.}\]
            Für \(n\in\mathbb N^*\) sei \(A(n)\) die Aussage \(\ s_n=1-\dfrac1{(n+1)^2}\). Behauptung: \(A(n)\) gilt für alle \(n\in\mathbb N^*\). Beweis durch vollständige Induktion nach \(n\), Start bei \(n=1\).` },
        { h:R`\(n=1\)`, tag:"IA", w:["induktionN0"],
          b:R`\(s_1=\dfrac{2\cdot1+1}{1^2\cdot2^2}=\dfrac34\) und \(1-\dfrac1{(1+1)^2}=1-\dfrac14=\dfrac34\). ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein beliebiges festes \(n\in\mathbb N^*\) gelte \(s_n=1-\dfrac1{(n+1)^2}\).` },
        { h:R`\(n\to n+1\)`, tag:"IS", w:["abspalten","teleskop"],
          b:R`Zu zeigen ist \(A(n+1)\), also \(s_{n+1}=1-\dfrac1{(n+2)^2}\). Den letzten Summanden (\(k=n+1\)) abspalten, für \(s_n\) die IV einsetzen, dann den Summanden nach dem ersten Schritt (mit \(k=n+1\)) als Differenz schreiben:
            \[s_{n+1}=s_n+\frac{2(n+1)+1}{(n+1)^2(n+2)^2}\overset{\text{IV}}{=}1-\frac1{(n+1)^2}+\frac{2(n+1)+1}{(n+1)^2(n+2)^2}=1-\frac1{(n+1)^2}+\Big(\frac1{(n+1)^2}-\frac1{(n+2)^2}\Big)=1-\frac1{(n+2)^2}\]
            Im letzten Schritt heben sich \(-\frac1{(n+1)^2}\) und \(+\frac1{(n+1)^2}\) weg; das Ergebnis ist \(A(n+1)\).<br>
            Nach dem Induktionsprinzip gilt \(s_n=1-\dfrac1{(n+1)^2}\) für alle \(n\in\mathbb N^*\). Probe: \(s_2=\frac34+\frac5{36}=\frac{32}{36}=\frac89=1-\frac19\) ✓` },
        { h:"Grenzwert der Partialsummen", w:["indexshift","grenzwertsaetze"],
          b:R`Es gilt \(\frac1n\to0\), also auch \(\frac1{n+1}\to0\) (dieselbe Folge, um einen Index verschoben). Grenzwertsatz für Produkte: \(\frac1{(n+1)^2}=\frac1{n+1}\cdot\frac1{n+1}\to0\cdot0=0\).
            Grenzwertsatz für Summen:
            \[\lim_{n\to\infty}s_n=\lim_{n\to\infty}\Big(1-\frac1{(n+1)^2}\Big)=1-0=1\]` },
        { h:"Konvergenz und Wert", w:["reihe"],
          b:R`Die Folge der Partialsummen konvergiert, also ist die Reihe konvergent. Ihr Wert ist nach Definition der Grenzwert der Partialsummen, also \(1\).` }
      ],
      fazit:R`Also ist die Reihe konvergent und \(\displaystyle\sum_{k=1}^{\infty}\frac{2k+1}{k^2(k+1)^2}=1\). \(\square\)`,
      merk:R`\(2k+1=(k+1)^2-k^2\) ⇒ Glied \(=\frac1{k^2}-\frac1{(k+1)^2}\) ⇒ \(s_n=1-\frac1{(n+1)^2}\) (Induktion oder Indexverschiebung) ⇒ \(s_n\to1\): konvergent mit Wert \(1\).` }
  }
};

})();

/* ---------- Hausübung 8, Aufgabe 3 und 4 ---------- */
(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h8a3"] = {
  tools:["kontraktion","induktion","ukette","teleskop","betrag","summenregeln","geosumme","bernoulli","archimedes","cauchy",
         "umformen","konvdef","grenzwertsaetze","potmono","bestdiv","konvbeschr","gegenbeispiel","harmonisch"],
  kern:R`Ist jeder Schritt höchstens das \(q\)-Fache des vorigen — mit <b>einem festen</b> \(q < 1\) —, dann sind die Schritte durch die geometrische Folge \(q^n\,|a_1-a_0|\) beschränkt.
    Beliebig viele aufeinanderfolgende Schritte summieren sich deshalb zu höchstens \(\frac{q^n}{1-q}\,|a_1-a_0|\): Das ist die Cauchy-Eigenschaft, und in \(\mathbb R\) folgt daraus die Konvergenz.
    Teil (b) zeigt die Grenzen: Ohne ein festes \(q < 1\) folgt die Konvergenz nicht (\(b_n\)), und notwendig für die Konvergenz ist die Bedingung auch nicht (\(a_n\)).`,
  ergebnis:R`(a) \(|a_m-a_n|\le\dfrac{q^n}{1-q}\,|a_1-a_0|\) für alle \(m > n\) ⇒ Cauchy-Folge ⇒ konvergent ·
    (b) \(a_n=\dfrac1{n+1}\) (konvergent, Quotient \(\frac{n}{n+2}\to1\)) und \(b_n=\sqrt n\) (divergent, Schritte streng fallend)`,
  fallen:[
    R`(a): Nur \(|a_{n+1}-a_n|\to0\) zu zeigen reicht nicht. Cauchy verlangt \(|a_m-a_n| < \varepsilon\) für <b>alle</b> \(m,n\ge N\), auch für weit auseinanderliegende Indizes — deshalb Teleskopsumme und geometrische Summe. Die Schranke \(\frac{q^n}{1-q}\,|a_1-a_0|\) darf nicht von \(m\) abhängen.`,
    R`(a): „Für großes \(n\) ist \(q^n\) klein“ ist keine Begründung. Entweder \(q^n\to0\) als bekannten Grenzwert beim Namen zitieren oder — wie hier — mit Bernoulli und Archimedes ein konkretes \(N\) angeben.`,
    R`(a): Die Voraussetzung gilt erst ab \(n=1\) (für \(n=0\) stünde dort \(a_{-1}\)). Im Induktionsschritt wird sie mit dem Index \(n+1\ge1\) benutzt — das gehört hingeschrieben, ebenso die Stelle, an der die IV eingeht.`,
    R`(b): Ein Beispiel nur anzugeben bringt kaum Punkte. Konvergenz bzw. Divergenz beweisen, den Quotienten ausrechnen und auf die Indexmenge achten: Bei \(a_n=\frac1n\) gibt es kein \(a_0\), und der Nenner \(|a_n-a_{n-1}|\) darf nie \(0\) sein. Für \(b_n\) ist ein strenges \( < \) für <b>jedes</b> \(n\) verlangt — \(b_n=(-1)^n\) scheitert, dort sind alle Schritte gleich \(2\).`
  ],
  teile:{
    "(a)":{ t:"Geometrisch kleine Schritte ⇒ Cauchy", pz:["kontraktion","induktion","ukette","teleskop","betrag","summenregeln","geosumme","bernoulli","archimedes","cauchy"],
      idee:R`Per Induktion: \(|a_{n+1}-a_n|\le q^n\,|a_1-a_0|\). Für \(m > n\) schreibt man \(a_m-a_n\) als Teleskopsumme der Schritte und schätzt mit Dreiecksungleichung und geometrischer Summe ab:
        \(|a_m-a_n|\le\frac{q^n}{1-q}\,|a_1-a_0|\). Weil \(q^n\) beliebig klein wird, findet man zu jedem \(\varepsilon\) ein \(N\).`,
      schritte:[
        { h:"Voraussetzung & Ziel", w:["cauchy"],
          b:R`Die Folge sei \((a_n)_{n\in\mathbb N}\). Für \(n=0\) käme in der Voraussetzung \(a_{-1}\) vor; gemeint ist also
            \[{|a_{n+1}-a_n|\le q\,|a_n-a_{n-1}|\quad\text{für alle }n\in\mathbb N^*.}\]
            Abkürzung: \(d:=|a_1-a_0|\ge0\).<br>
            <b>Zu zeigen:</b> \(\ \forall\varepsilon>0\ \ \exists N\in\mathbb N\ \ \forall n,m\ge N:\ \ |a_n-a_m| < \varepsilon\).` },
        { h:"Aussage für die Schritte", w:["kontraktion","induktion"],
          b:R`Behauptung \(A(n)\): \(\ |a_{n+1}-a_n|\le q^n\,d\). Sie wird durch vollständige Induktion für alle \(n\in\mathbb N\) bewiesen.` },
        { h:R`\(n=0\)`, tag:"IA", w:["induktion"],
          b:R`\(|a_1-a_0|=d=q^0\,d\). Also gilt \(A(0)\), sogar mit Gleichheit. ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein beliebiges, festes \(n\in\mathbb N\) gelte \(|a_{n+1}-a_n|\le q^n\,d\).` },
        { h:R`\(n\to n+1\)`, tag:"IS", w:["ukette"],
          b:R`Zu zeigen: \(|a_{n+2}-a_{n+1}|\le q^{n+1}\,d\). Wegen \(n+1\ge1\) darf die Voraussetzung mit dem Index \(n+1\) benutzt werden, danach die IV:
            \[|a_{n+2}-a_{n+1}|\le q\,|a_{n+1}-a_n|\overset{\text{IV}}{\le}q\cdot q^n\,d=q^{n+1}\,d\]
            Beim zweiten Schritt wird die IV mit \(q>0\) multipliziert; das erhält die Richtung. Damit gilt \(A(n)\) für alle \(n\in\mathbb N\).` },
        { h:"Teleskopsumme", w:["teleskop","betrag"],
          b:R`Seien \(n,m\in\mathbb N\) mit \(m > n\). In der Summe der Schritte von \(a_n\) bis \(a_m\) heben sich alle Zwischenglieder weg:
            \[\sum_{k=n}^{m-1}\big(a_{k+1}-a_k\big)=\sum_{k=n+1}^{m}a_k-\sum_{k=n}^{m-1}a_k=a_m-a_n\]
            Dreiecksungleichung (für endlich viele Summanden), danach \(A(k)\) für jeden Summanden:
            \[|a_m-a_n|=\Big|\sum_{k=n}^{m-1}\big(a_{k+1}-a_k\big)\Big|\le\sum_{k=n}^{m-1}|a_{k+1}-a_k|\le\sum_{k=n}^{m-1}q^k\,d\]` },
        { h:"Geometrische Summe", w:["summenregeln","geosumme"],
          b:R`\(q^n\) ausklammern (neuer Index \(j=k-n\)) und die Formel für die geometrische Summe benutzen (\(q\ne1\)):
            \[\sum_{k=n}^{m-1}q^k=q^n\sum_{j=0}^{m-n-1}q^j=q^n\cdot\frac{1-q^{m-n}}{1-q}\le\frac{q^n}{1-q}\]
            Das \(\le\) gilt, weil \(q^{m-n}>0\), also \(1-q^{m-n} < 1\) ist, und weil \(q^n>0\) und \(1-q>0\) sind. Mit \(d\ge0\) multipliziert und mit dem vorigen Schritt zusammengesetzt:
            \[{|a_m-a_n|\le C\,q^n\quad\text{für alle }m > n,\qquad\text{mit }C:=\frac{d}{1-q}\ge0.}\]
            Die rechte Seite hängt nicht von \(m\) ab — darauf kommt es an.` },
        { h:R`\(q^n\) wird beliebig klein`, w:["bernoulli"],
          b:R`Setze \(h:=\frac1q-1\). Aus \(0 < q < 1\) folgt \(\frac1q>1\), also \(h>0\) und \(\frac1q=1+h\). Bernoulli-Ungleichung (erlaubt, da \(h>-1\)): Für alle \(n\in\mathbb N^*\) gilt
            \[\frac1{q^n}=\Big(\frac1q\Big)^n=(1+h)^n\ge1+n\,h>n\,h\]
            Wegen \(n\,h>0\) sind beide Seiten positiv; beim Kehrwert dreht sich die Richtung um: \(\ q^n < \dfrac1{n\,h}\) für alle \(n\in\mathbb N^*\).` },
        { h:R`\(N\) zu \(\varepsilon\) finden`, w:["archimedes","ukette"],
          b:R`Sei \(\varepsilon>0\). Nach dem Satz von Archimedes gibt es \(N\in\mathbb N\) mit \(N>\dfrac{C}{h\,\varepsilon}\). Wegen \(\frac{C}{h\,\varepsilon}\ge0\) ist \(N\ge1\), und Umstellen gibt \(\dfrac{C}{N\,h} < \varepsilon\). Für alle \(m > n\ge N\) folgt
            \[|a_m-a_n|\le C\,q^n\le\frac{C}{n\,h}\le\frac{C}{N\,h} < \varepsilon\]
            Zweites \(\le\): voriger Schritt und \(C\ge0\). Drittes \(\le\): \(n\ge N\).<br>
            Sonderfall \(a_1=a_0\): Dann ist \(d=0\), also \(C=0\) und \(|a_m-a_n|\le0\) — die Folge ist konstant, und die Kette gilt erst recht.` },
        { h:"Alle Paare erfassen", w:["cauchy"],
          b:R`Seien \(n,m\ge N\) beliebig. Für \(m > n\) ist \(|a_n-a_m|=|a_m-a_n| < \varepsilon\) gezeigt; für \(n > m\) genauso mit vertauschten Rollen; für \(n=m\) ist \(|a_n-a_m|=0 < \varepsilon\).
            Also ist \((a_n)\) eine Cauchy-Folge.` },
        { h:"Konvergenz folgern", w:["cauchy"],
          b:R`\(\mathbb R\) ist vollständig: Jede reelle Cauchy-Folge konvergiert (Cauchy-Kriterium). Also existiert \(\lim_{n\to\infty}a_n\in\mathbb R\).` }
      ],
      fazit:R`Also ist \((a_n)\) eine Cauchy-Folge und damit konvergent. \(\square\)`,
      merk:R`Induktion: \(|a_{n+1}-a_n|\le q^n\,|a_1-a_0|\) ⇒ Teleskop + Dreiecksungleichung + geometrische Summe: \(|a_m-a_n|\le\frac{q^n}{1-q}\,|a_1-a_0|\) für \(m > n\) ⇒ Bernoulli (\(h=\frac1q-1\)) und Archimedes: \(q^n < \frac1{n\,h}\) liefert \(N\) ⇒ Cauchy ⇒ konvergent (\(\mathbb R\) vollständig).` },

    "(b)":{ t:"Zwei Beispiele mit Nachweis", pz:["umformen","konvdef","archimedes","grenzwertsaetze","potmono","bestdiv","konvbeschr","gegenbeispiel","harmonisch","kontraktion"],
      idee:R`Für \(a_n\) eine Folge nehmen, die langsam (nicht geometrisch) konvergiert: \(a_n=\frac1{n+1}\). Für \(b_n\) eine Folge, die mit immer kleineren Schritten über alle Grenzen wächst: \(b_n=\sqrt n\).
        Beide Beispiele werden vollständig nachgerechnet — Konvergenz bzw. Divergenz gehören zum Nachweis dazu.`,
      schritte:[
        { h:R`Beispiel \(a_n\) angeben`,
          b:R`Setze \(a_n:=\dfrac1{n+1}\) für \(n\in\mathbb N\). Alle Glieder sind definiert (Nenner \(n+1\ge1\)). Im Quotienten kommt \(a_{n-1}\) vor; er wird also — wie die Bedingung in (a) — für \(n\ge1\) betrachtet. Dasselbe gilt unten für die Ungleichung bei \(b_n\).` },
        { h:R`\(a_n\) konvergiert`, w:["konvdef","archimedes"],
          b:R`Behauptung: \(a_n\to0\). Sei \(\varepsilon>0\). Nach dem Satz von Archimedes gibt es \(N\in\mathbb N^*\) mit \(N>\frac1\varepsilon\). Für alle \(n\ge N\) gilt
            \[|a_n-0|=\frac1{n+1} < \frac1n\le\frac1N < \varepsilon\]` },
        { h:"Schritte ausrechnen", w:["umformen"],
          b:R`Für \(n\ge1\), jeweils auf den Hauptnenner gebracht:
            \[a_{n+1}-a_n=\frac1{n+2}-\frac1{n+1}=\frac{(n+1)-(n+2)}{(n+1)(n+2)}=-\frac1{(n+1)(n+2)}\]
            \[a_n-a_{n-1}=\frac1{n+1}-\frac1n=\frac{n-(n+1)}{n\,(n+1)}=-\frac1{n\,(n+1)}\]
            Insbesondere ist \(|a_n-a_{n-1}|=\dfrac1{n\,(n+1)}>0\): Der Nenner des Quotienten ist nie \(0\).` },
        { h:"Quotient hat Grenzwert 1", w:["grenzwertsaetze"],
          b:R`Für \(n\ge1\) (mit dem Kehrwert des Nenners multiplizieren, \(n+1\) kürzen, dann Zähler und Nenner durch \(n\) teilen):
            \[\frac{|a_{n+1}-a_n|}{|a_n-a_{n-1}|}=\frac{1}{(n+1)(n+2)}\cdot n\,(n+1)=\frac{n}{n+2}=\frac{1}{1+\frac2n}\]
            Es gilt \(\frac2n=2\cdot\frac1n\to0\), also \(1+\frac2n\to1\ne0\), und \(1+\frac2n\ne0\) für alle \(n\ge1\). Grenzwertsatz für Quotienten:
            \[{\lim_{n\to\infty}\frac{|a_{n+1}-a_n|}{|a_n-a_{n-1}|}=\frac11=1.}\]` },
        { h:R`Beispiel \(b_n\) angeben`, w:["umformen"],
          b:R`Setze \(b_n:=\sqrt n\) für \(n\in\mathbb N\). Sei \(n\ge1\). Erweitern mit \(\sqrt{n+1}+\sqrt n>0\) und die dritte binomische Formel
            \(\big(\sqrt{n+1}-\sqrt n\big)\big(\sqrt{n+1}+\sqrt n\big)=(n+1)-n\) geben
            \[b_{n+1}-b_n=\sqrt{n+1}-\sqrt n=\frac{(n+1)-n}{\sqrt{n+1}+\sqrt n}=\frac1{\sqrt{n+1}+\sqrt n}\]
            Genauso \(b_n-b_{n-1}=\dfrac1{\sqrt n+\sqrt{n-1}}\); dabei ist \(\sqrt n+\sqrt{n-1}\ge1>0\) wegen \(n\ge1\). Beide Differenzen sind positiv, die Betragsstriche fallen also weg.` },
        { h:"Schritte werden streng kleiner", w:["potmono","ukette"],
          b:R`Die Wurzel ist streng monoton wachsend: Aus \(0\le x < y\) folgt \(\sqrt x < \sqrt y\) (wäre \(\sqrt x\ge\sqrt y\ge0\), so gäbe Quadrieren \(x\ge y\)).
            Wegen \(n+1>n-1\ge0\) ist also \(\sqrt{n+1}>\sqrt{n-1}\) und damit
            \[{\sqrt{n+1}+\sqrt n>\sqrt n+\sqrt{n-1}>0.}\]
            Der größere positive Nenner gibt den kleineren Bruch. Für alle \(n\ge1\):
            \[|b_{n+1}-b_n|=\frac1{\sqrt{n+1}+\sqrt n} < \frac1{\sqrt n+\sqrt{n-1}}=|b_n-b_{n-1}|\]` },
        { h:R`\(b_n\) divergiert`, w:["archimedes","bestdiv","konvbeschr"],
          b:R`Sei \(K\in\mathbb R\). Nach dem Satz von Archimedes gibt es \(N\in\mathbb N\) mit \(N>K^2\). Für alle \(n\ge N\) gilt mit der Monotonie der Wurzel
            \[b_n=\sqrt n\ge\sqrt N>\sqrt{K^2}=|K|\ge K\]
            Also ist \(\lim_{n\to\infty}b_n=\infty\). Insbesondere ist \((b_n)\) unbeschränkt und damit nicht konvergent, denn jede konvergente Folge ist beschränkt.` },
        { h:"Was das Paar zeigt", w:["kontraktion","gegenbeispiel","harmonisch"],
          b:R`<b>Zu \(a_n\):</b> Jeder Quotient \(\frac{n}{n+2}\) ist kleiner als \(1\), aber es gibt kein festes \(q < 1\) mit \(\frac{n}{n+2}\le q\) für alle \(n\ge1\) — sonst wäre auch der Grenzwert \(1\le q\), im Widerspruch zu \(q < 1\).
            Teil (a) ist also nicht anwendbar, und die Folge konvergiert trotzdem: Die Bedingung aus (a) ist hinreichend, aber nicht notwendig.<br>
            <b>Zu \(b_n\):</b> Jeder Schritt ist echt kleiner als der vorige, trotzdem divergiert die Folge. Ein gemeinsames \(q < 1\) kann es hier nicht geben — sonst wäre \((b_n)\) nach (a) konvergent.<br>
            <b>Ebenso geeignet:</b> \(b_n=\sum_{k=1}^{n}\frac1k\) mit \(b_0=0\). Für \(n\ge1\) fallen die Schritte streng, \(b_{n+1}-b_n=\frac1{n+1} < \frac1n=b_n-b_{n-1}\), und die harmonische Reihe divergiert.` }
      ],
      fazit:R`Also leisten \(a_n=\dfrac1{n+1}\) und \(b_n=\sqrt n\) das Verlangte. \(\square\)`,
      merk:R`\(a_n=\frac1{n+1}\to0\) mit Quotient \(\frac{n}{n+2}\to1\); \(\ b_n=\sqrt n\to\infty\) mit Schritten \(\frac1{\sqrt{n+1}+\sqrt n} < \frac1{\sqrt n+\sqrt{n-1}}\). Lehre: „Schritte werden kleiner“ reicht nicht (\(b_n\) divergiert) — der Schluss aus (a) braucht ein festes \(q < 1\). Notwendig für Konvergenz ist das feste \(q\) aber nicht (\(a_n\) konvergiert ohne).` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h8a4"] = {
  tools:["reihe","cauchyreihe","fallunterscheidung","ukette","epswahl","konvdef","gegenbeispiel","reihek2","teleskop","monoreihe","teilfolge"],
  kern:R`Eine konvergente Reihe hat beliebig kleine Abschnitte \(\sum_{j=k+1}^{n}a_j\) (Cauchy-Kriterium für Reihen). Weil die Glieder fallen, ist jeder Summand der „oberen Hälfte“ von \(k+1\) bis \(n\) mindestens so groß wie \(a_n\) —
    deshalb ist \(n\cdot a_n\) höchstens das Doppelte eines solchen Abschnitts. Ohne die Monotonie ist die Aussage falsch.`,
  ergebnis:R`\(n\cdot a_n\le2\displaystyle\sum_{j=k+1}^{n}a_j\) für \(n=2k\) und \(n=2k+1\), also \(\displaystyle\lim_{n\to\infty}n\cdot a_n=0\).
    Ohne „monoton fallend“ gilt das nicht — Gegenbeispiel: \(a_n=\frac1n\) für Quadratzahlen \(n\ge1\), sonst \(a_n=0\).`,
  fallen:[
    R`„\(a_n\to0\), also \(n\cdot a_n\to0\)“ ist falsch: \((n)\) divergiert, die Grenzwertsätze greifen nicht. Aus der Konvergenz der Reihe allein folgt nur \(a_n\to0\); für \(n\cdot a_n\to0\) braucht man zusätzlich die Monotonie.`,
    R`Summanden richtig zählen: Von \(j=k+1\) bis \(2k\) sind es \(k\) Stück, von \(k+1\) bis \(2k+1\) sind es \(k+1\). Und die Richtung der Monotonie: Für \(j\le n\) ist \(a_j\ge a_n\) — die Summe wird nach <b>unten</b> durch ihr letztes Glied abgeschätzt.`,
    R`Im \(\varepsilon\)-Argument muss die <b>untere</b> Summengrenze jenseits von \(N\) liegen: Gebraucht wird \(k\ge N\), nicht nur \(n\ge N\). Deshalb \(n\ge2N+1\) verlangen — und das Cauchy-Kriterium gleich mit \(\frac\varepsilon2\) aufrufen, weil der Faktor \(2\) dazukommt.`,
    R`Gegenbeispiel vollständig prüfen: \(a_n\ge0\), die Reihe <b>konvergiert</b> (nachweisen!), und \(n\cdot a_n\) geht nicht gegen \(0\). Die Folge \(a_n=\frac1n\) taugt nicht — dort divergiert die Reihe. Außerdem \(a_0\) eigens festlegen (\(\frac10\) gibt es nicht).`
  ],
  teile:{
    "":{ t:"Abschnitte der Reihe abschätzen", pz:["reihe","cauchyreihe","fallunterscheidung","ukette","epswahl","konvdef","gegenbeispiel","reihek2","teleskop","monoreihe","teilfolge"],
      idee:R`Für \(n=2k\) oder \(n=2k+1\) den Abschnitt \(\sum_{j=k+1}^{n}a_j\) betrachten: Er hat etwa \(\frac n2\) Summanden, und jeder ist \(\ge a_n\). Also \(n\cdot a_n\le2\sum_{j=k+1}^{n}a_j\), und die rechte Seite wird nach dem Cauchy-Kriterium beliebig klein.
        Für die zweite Frage ein Gegenbeispiel bauen, bei dem nur an den Quadratzahlen etwas steht.`,
      schritte:[
        { h:"Voraussetzungen & Ziel", w:["reihe","konvdef"],
          b:R`Gegeben: \(a_n\ge0\) für alle \(n\in\mathbb N\); \((a_n)\) ist monoton fallend, d. h. aus \(j\le n\) folgt \(a_j\ge a_n\); die Folge der Partialsummen \(s_n:=\sum_{k=0}^{n}a_k\) konvergiert.<br>
            <b>Zu zeigen:</b> \(\ \forall\varepsilon>0\ \ \exists N'\in\mathbb N\ \ \forall n\ge N':\ \ |n\cdot a_n-0| < \varepsilon\). Wegen \(n\cdot a_n\ge0\) ist dabei \(|n\cdot a_n-0|=n\cdot a_n\).` },
        { h:"Cauchy-Kriterium für Reihen", w:["cauchyreihe"],
          b:R`\((s_n)\) konvergiert, ist also eine Cauchy-Folge (jede konvergente Folge ist eine Cauchy-Folge). Für \(m > p\) ist \(s_m-s_p=\sum_{j=p+1}^{m}a_j\ge0\), also \(|s_m-s_p|=\sum_{j=p+1}^{m}a_j\).
            Die Cauchy-Bedingung für \((s_n)\) lautet damit — das ist das Cauchy-Kriterium für Reihen:
            \[{\forall\varepsilon>0\ \ \exists N\in\mathbb N\ \ \forall m > p\ge N:\quad\sum_{j=p+1}^{m}a_j < \varepsilon.}\]
            In Worten: Hinreichend späte Abschnitte der Reihe sind beliebig klein — egal, wie lang sie sind.` },
        { h:R`Gerades \(n=2k\)`, w:["fallunterscheidung","ukette"],
          b:R`Sei \(k\in\mathbb N^*\) und \(n=2k\). Für jedes \(j\) mit \(k+1\le j\le2k\) ist \(j\le2k\), also \(a_j\ge a_{2k}\) (Monotonie). Die Summe von \(j=k+1\) bis \(2k\) hat \(2k-(k+1)+1=k\) Summanden:
            \[{\sum_{j=k+1}^{2k}a_j\ge\sum_{j=k+1}^{2k}a_{2k}=k\cdot a_{2k}.}\]
            Mit \(2\) multiplizieren:
            \[{n\cdot a_n=2k\cdot a_{2k}\le2\sum_{j=k+1}^{2k}a_j.}\]` },
        { h:R`Ungerades \(n=2k+1\)`, w:["fallunterscheidung","ukette"],
          b:R`Sei \(k\in\mathbb N\) und \(n=2k+1\). Für jedes \(j\) mit \(k+1\le j\le2k+1\) ist \(a_j\ge a_{2k+1}\) (Monotonie). Die Summe hat jetzt \((2k+1)-(k+1)+1=k+1\) Summanden:
            \[{\sum_{j=k+1}^{2k+1}a_j\ge\sum_{j=k+1}^{2k+1}a_{2k+1}=(k+1)\cdot a_{2k+1}.}\]
            Wegen \(a_{2k+1}\ge0\) darf man den Faktor \(2k+1\) zu \(2k+2\) vergrößern:
            \[n\cdot a_n=(2k+1)\,a_{2k+1}\le(2k+2)\,a_{2k+1}=2\,(k+1)\,a_{2k+1}\le2\sum_{j=k+1}^{2k+1}a_j\]
            In beiden Fällen gilt also \(\ n\cdot a_n\le2\displaystyle\sum_{j=k+1}^{n}a_j\).` },
        { h:R`\(N'\) zu \(\varepsilon\) wählen`, w:["epswahl","cauchyreihe"],
          b:R`Sei \(\varepsilon>0\). Nach dem Cauchy-Kriterium (mit \(\frac\varepsilon2\) statt \(\varepsilon\)) gibt es \(N\in\mathbb N\) mit \(\sum_{j=p+1}^{m}a_j < \frac\varepsilon2\) für alle \(m > p\ge N\).
            Setze \(N':=2N+1\) und sei \(n\ge N'\).<br>
            <b>Fall \(n=2k\):</b> Aus \(2k\ge2N+1\) folgt \(k > N\), also \(k\ge N\) und \(k\ge1\), somit \(2k > k\). Das Kriterium gilt für \(p=k\), \(m=2k\).<br>
            <b>Fall \(n=2k+1\):</b> Aus \(2k+1\ge2N+1\) folgt \(k\ge N\); außerdem ist \(2k+1 > k\). Das Kriterium gilt für \(p=k\), \(m=2k+1\).` },
        { h:"Abschätzung zusammensetzen", w:["konvdef","ukette"],
          b:R`In beiden Fällen ist \(p=k\ge N\) und \(m=n > k\) — beide Summengrenzen liegen jenseits von \(N\). Für alle \(n\ge N'\) folgt
            \[0\le n\cdot a_n\le2\sum_{j=k+1}^{n}a_j < 2\cdot\frac\varepsilon2=\varepsilon\]
            Also \(|n\cdot a_n-0| < \varepsilon\) für alle \(n\ge N'\), d. h. \(\lim_{n\to\infty}n\cdot a_n=0\).` },
        { h:"Zweite Frage: Gegenbeispiel", w:["gegenbeispiel"],
          b:R`Nein, ohne die Monotonie ist die Aussage falsch. Setze für \(n\in\mathbb N\)
            \[a_n:=\begin{cases}\dfrac1n,&\text{falls }n=m^2\text{ für ein }m\in\mathbb N^*,\\[4pt]0,&\text{sonst.}\end{cases}\]
            Also \(a_0=0,\ a_1=1,\ a_2=a_3=0,\ a_4=\frac14,\ a_5=\dots=a_8=0,\ a_9=\frac19,\ \dots\) Es gilt \(a_n\ge0\) für alle \(n\). Die Folge ist nicht monoton fallend: \(a_3=0 < \frac14=a_4\).` },
        { h:"Die Reihe konvergiert", w:["reihek2","teleskop","monoreihe"],
          b:R`In \(s_n=\sum_{k=0}^{n}a_k\) sind nur die Summanden mit \(k=m^2\), \(m\in\mathbb N^*\), \(m^2\le n\) von \(0\) verschieden, und \(a_{m^2}=\frac1{m^2}\). Aus \(m^2\le n\) folgt \(m\le m^2\le n\); es kommen also höchstens die Zahlen \(m=1,\dots,n\) vor.
            Außerdem ist \(\frac1{m^2}\le\frac1{(m-1)\,m}=\frac1{m-1}-\frac1m\) für \(m\ge2\). Für \(n\ge1\) also (im vorletzten Schritt: Teleskopsumme):
            \[s_n=\sum_{m\ge1,\ m^2\le n}\frac1{m^2}\le\sum_{m=1}^{n}\frac1{m^2}\le1+\sum_{m=2}^{n}\Big(\frac1{m-1}-\frac1m\Big)=1+1-\frac1n < 2\]
            Die Partialsummen sind somit durch \(2\) beschränkt (auch \(s_0=0\)) und wegen \(a_k\ge0\) monoton wachsend. Eine Reihe mit Gliedern \(\ge0\) und beschränkten Partialsummen konvergiert: \(\sum_{k=0}^{\infty}a_k\) ist konvergent.` },
        { h:R`\(n\cdot a_n\) geht nicht gegen \(0\)`, w:["teilfolge"],
          b:R`Für \(n=m^2\) mit \(m\in\mathbb N^*\) ist \(n\cdot a_n=m^2\cdot\frac1{m^2}=1\). Die Teilfolge \(\big(m^2\cdot a_{m^2}\big)_{m\ge1}\) ist also konstant \(1\) und konvergiert gegen \(1\).
            Wäre \(\lim_{n\to\infty}n\cdot a_n=0\), so müsste auch jede Teilfolge gegen \(0\) konvergieren — Widerspruch zu \(1\ne0\).<br>
            Zusatz: Für \(n=m^2+1\) (keine Quadratzahl, denn \(m^2 < m^2+1 < (m+1)^2\) für \(m\ge1\)) ist \(n\cdot a_n=0\). Die Folge \((n\cdot a_n)\) hat also die Häufungspunkte \(0\) und \(1\) und divergiert.` }
      ],
      fazit:R`Also gilt \(\displaystyle\lim_{n\to\infty}n\cdot a_n=0\), wenn \((a_n)\) monoton fallend ist — ohne diese Voraussetzung im Allgemeinen nicht. \(\square\)`,
      merk:R`Cauchy-Kriterium: \(\sum_{j=k+1}^{n}a_j < \frac\varepsilon2\) für \(n > k\ge N\). Monotonie: jeder der \(k\) bzw. \(k+1\) Summanden ist \(\ge a_n\) ⇒ \(n\cdot a_n\le2\sum_{j=k+1}^{n}a_j < \varepsilon\) für \(n\ge2N+1\). Gegenbeispiel ohne Monotonie: \(a_{m^2}=\frac1{m^2}\), sonst \(a_n=0\).` }
  }
};
})();
