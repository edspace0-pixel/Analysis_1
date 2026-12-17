/* =========================================================================
   LÖSUNGEN HAUSÜBUNG 4–7 — je Aufgabe ein Block window.HU_SOL[id]; index.html setzt sie in die Aufgaben ein (Schlüssel der Teile = k).
   Felder: tools, kern, ergebnis?, fallen; je Teil: t, pz (Puzzleteile), idee, schritte[{h, tag?, w?, b}], fazit?, merk.
   Gleiche Schreibregeln wie in index.html (R`…` ohne Backtick, nach < ein Leerzeichen). Neue Blätter: Block anhängen.
   ========================================================================= */

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h4a1"] = {
  tools:["induktion","ordnung","amgm","fallunterscheidung","umformen","ukette","ausklammern","induktionN0","archimedes","bernoulli","mengengleich","intervallsch","widerspruch","potmono"],
  kern:R`\(x_{n+1}=\frac12\big(x_n+y_{n+1}\big)\) ist das arithmetische Mittel der zwei positiven Zahlen \(x_n\) und \(y_{n+1}=\frac a{x_n}\), deren Produkt \(a\) ist.
    Deshalb liegt \(\sqrt a\) immer zwischen \(y_n\) und \(x_n\), und der Abstand \(x_n-y_n\) halbiert sich mindestens in jedem Schritt:
    Die Intervalle \([y_n,x_n]\) ziehen sich auf den einen Punkt \(\sqrt a\) zusammen.`,
  ergebnis:R`Allgemein: \(y_n\le y_{n+1}\le\sqrt a\le x_{n+1}\le x_n\) und \(x_n-y_n\le\dfrac1{2^n}\Big(x_0-\dfrac a{x_0}\Big)\) für alle \(n\in\mathbb N^*\).<br>
    Für \(a=x_0=2\):
    <table class="vt">
      <tr><th>\(n\)</th><th>\(y_n\)</th><th>\(x_n\)</th><th>\(x_n-y_n\)</th></tr>
      <tr><th>1</th><td>\(1\)</td><td>\(\frac32=1{,}5\)</td><td>\(\frac12\)</td></tr>
      <tr><th>2</th><td>\(\frac43\approx1{,}3333\)</td><td>\(\frac{17}{12}\approx1{,}4167\)</td><td>\(\frac1{12}\)</td></tr>
      <tr><th>3</th><td>\(\frac{24}{17}\approx1{,}4118\)</td><td>\(\frac{577}{408}\approx1{,}4142\)</td><td>\(\frac1{408}\)</td></tr>
    </table>
    Also \(\frac{24}{17}\le\sqrt2\le\frac{577}{408}\) und damit \(\sqrt2\approx1{,}414\).`,
  fallen:[
    R`(b) gilt erst ab \(n=1\). Wo \(x_0\ge\sqrt a\) gebraucht wird — in (c) für \(n=1\), in (d) für \(n=0\) — kommt es aus der <b>Voraussetzung</b>, nicht aus (b).`,
    R`In (h) nicht mit „\(\frac1{2^n}\to0\)“ argumentieren: Grenzwerte gibt es an dieser Stelle noch nicht. Der Weg ist Bernoulli (\(2^n>n\)) plus Archimedes.`,
    R`In (i) sind <b>zwei</b> Inklusionen zu zeigen. „\(\sqrt a\) liegt in jedem Intervall“ ist nur die eine — dass kein zweiter Punkt in allen Intervallen liegt, braucht (h).`,
    R`In (h) zuerst \(n_\varepsilon\) mit Archimedes wählen und dann (g) <b>für genau dieses</b> \(n_\varepsilon\) anwenden. Nicht mitten in der Rechnung ein laufendes \(n\) umbenennen („Sei \(n+1=n_\varepsilon\)“) — das bekam in der eigenen Abgabe ein rotes Fragezeichen.`,
    R`\(y_0\) gibt es nicht: \(y_n\) ist erst ab \(n=1\) definiert. Deshalb stehen (c), (e), (f) und (g) für \(n\in\mathbb N^*\), und die Induktion in (g) beginnt bei \(n=1\), nicht bei \(n=0\).`
  ],
  teile:{
    "(a)":{ t:"Positivität per Induktion", pz:["induktion","ordnung"],
      idee:R`Induktion über \(n\): Der Startwert ist positiv, und die Rekursion macht aus einer positiven Zahl wieder eine positive,
        weil Quotient und Summe positiver Zahlen positiv sind.`,
      schritte:[
        { h:R`\(n=0\)`, tag:"IA", w:["induktion"],
          b:R`Wegen \(a>0\) ist \(\sqrt a>0\). Nach Voraussetzung also \(x_0\ge\sqrt a>0\). ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein \(n\in\mathbb N\) gelte \(x_n>0\).` },
        { h:R`\(n\to n+1\)`, tag:"IS", w:["ordnung"],
          b:R`Wegen \(x_n>0\) ist der Nenner nicht \(0\), und aus \(a>0\), \(x_n>0\) folgt \(\frac a{x_n}>0\).
            Die Summe zweier positiver Zahlen ist positiv, das Produkt mit \(\frac12>0\) auch:
            \[x_{n+1}=\frac12\Big(x_n+\frac a{x_n}\Big)>0\]` }
      ],
      fazit:R`Also gilt \(x_n>0\) für alle \(n\in\mathbb N\). Insbesondere wird nie durch \(0\) geteilt: \(x_{n+1}\) und \(y_{n+1}=\frac a{x_n}>0\) sind für jedes \(n\in\mathbb N\) definiert. \(\square\)`,
      merk:R`Positiv bleibt positiv: \(x_0\ge\sqrt a>0\), und aus \(x_n>0\) folgt \(\frac12\big(x_n+\frac a{x_n}\big)>0\).` },

    "(b)":{ t:"Untere Schranke per AM-GM", pz:["ordnung","amgm","potmono"],
      idee:R`\(x_{n+1}=\frac12\big(x_n+\frac a{x_n}\big)\) ist das arithmetische Mittel der zwei Zahlen \(x_n\) und \(\frac a{x_n}\). Ihr Produkt ist \(a\),
        ihr geometrisches Mittel also genau \(\sqrt a\). AM-GM mit \(k=2\) liefert die Behauptung direkt, ohne Induktion.`,
      schritte:[
        { h:"In AM-GM einsetzen",
          b:R`Sei \(n\in\mathbb N\). Wende AM-GM (Hausübung 2, Aufgabe 3: \(\prod_{i=1}^k z_i\le\big(\frac1k\sum_{i=1}^k z_i\big)^k\) für \(z_i\ge0\)) mit \(k=2\) an auf
            \(z_1:=x_n\) und \(z_2:=\frac a{x_n}\). Dann ist \(z_1z_2=a\), und nach Definition gilt
            \[\frac{z_1+z_2}2=\frac12\Big(x_n+\frac a{x_n}\Big)=x_{n+1}\]` },
        { h:"Voraussetzung prüfen", w:["ordnung"],
          b:R`AM-GM verlangt \(z_1,z_2\ge0\). Nach (a) ist \(x_n>0\), also auch \(\frac a{x_n}>0\). ✓` },
        { h:"AM-GM anwenden", w:["amgm","potmono"],
          b:R`Mit \(k=2\) lautet die Ungleichung
            \[a=z_1z_2\le\Big(\frac{z_1+z_2}2\Big)^2=x_{n+1}^2\]
            Jetzt die Wurzel ziehen: Wäre \(x_{n+1} < \sqrt a\), so gäbe die Monotonie der Potenz wegen \(x_{n+1}>0\) (Teil (a)) \(x_{n+1}^2 < (\sqrt a)^2=a\) — Widerspruch zu \(a\le x_{n+1}^2\). Also
            \[x_{n+1}\ge\sqrt a\]` }
      ],
      fazit:R`Da \(n\in\mathbb N\) beliebig war, gilt \(x_{n+1}\ge\sqrt a\) für alle \(n\in\mathbb N\), d. h. \(x_n\ge\sqrt a\) für alle \(n\in\mathbb N^*\). Zusammen mit der Voraussetzung \(x_0\ge\sqrt a\) sogar für alle \(n\in\mathbb N\). \(\square\)`,
      merk:R`\(x_{n+1}\) = arithmetisches Mittel von \(z_1=x_n\) und \(z_2=\frac a{x_n}\) \(\ge\) geometrisches Mittel \(=\sqrt a\). Aufschreiben in der Form von HÜ 2 mit \(k=2\): \(a=z_1z_2\le\big(\frac{z_1+z_2}2\big)^2=x_{n+1}^2\), dann Wurzel ziehen (\(x_{n+1}>0\), Monotonie der Potenz).` },

    "(c)":{ t:R`\(y_n\) bleibt unter \(\sqrt a\)`, pz:["fallunterscheidung","umformen"],
      idee:R`\(y_n=\frac a{x_{n-1}}\) hat einen Nenner, der mindestens \(\sqrt a\) ist. Großer Nenner, kleiner Bruch:
        \(\frac a{x_{n-1}}\le\frac a{\sqrt a}=\sqrt a\).`,
      schritte:[
        { h:R`\(x_{n-1}\ge\sqrt a\) sichern`, w:["fallunterscheidung"],
          b:R`Sei \(n\in\mathbb N^*\), also \(y_n=\frac a{x_{n-1}}\) mit \(n-1\in\mathbb N\).<br>
            Fall \(n=1\): \(x_0\ge\sqrt a\) ist die Voraussetzung.<br>
            Fall \(n\ge2\): Dann ist \(n-1\in\mathbb N^*\), also \(x_{n-1}\ge\sqrt a\) nach (b).` },
        { h:"Nach dem Bruch auflösen", w:["umformen"],
          b:R`Multiplizieren mit \(\sqrt a>0\) erhält die Richtung: \(\sqrt a\cdot x_{n-1}\ge\sqrt a\cdot\sqrt a=a\).<br>
            Teilen durch \(x_{n-1}>0\) (Teil (a)) ebenfalls:
            \[\sqrt a\ge\frac a{x_{n-1}}=y_n\]` }
      ],
      fazit:R`Also gilt \(y_n\le\sqrt a\) für alle \(n\in\mathbb N^*\). Mit (b) zusammen: \(y_n\le\sqrt a\le x_n\). \(\square\)`,
      merk:R`Nenner \(x_{n-1}\ge\sqrt a\) ⇒ Bruch \(\frac a{x_{n-1}}\le\sqrt a\). Für \(n=1\) kommt \(x_0\ge\sqrt a\) aus der Voraussetzung, nicht aus (b).` },

    "(d)":{ t:R`Die \(x_n\) fallen`, pz:["fallunterscheidung","ukette"],
      idee:R`\(x_{n+1}\) ist das Mittel von \(x_n\) und \(y_{n+1}\). Nach (b) und (c) ist \(y_{n+1}\le\sqrt a\le x_n\) —
        und das Mittel aus \(x_n\) und einer Zahl, die höchstens \(x_n\) ist, ist höchstens \(x_n\).`,
      schritte:[
        { h:"Rekursion umschreiben",
          b:R`Für jedes \(n\in\mathbb N\) ist \(y_{n+1}=\frac a{x_n}\), also
            \[x_{n+1}=\frac12\big(x_n+y_{n+1}\big)\]` },
        { h:R`\(y_{n+1}\le x_n\)`, w:["fallunterscheidung"],
          b:R`Sei \(n\in\mathbb N\). Wegen \(n+1\in\mathbb N^*\) gilt \(y_{n+1}\le\sqrt a\) nach (c).<br>
            Außerdem \(\sqrt a\le x_n\): für \(n=0\) nach Voraussetzung, für \(n\ge1\) nach (b).<br>
            Zusammen: \(y_{n+1}\le\sqrt a\le x_n\).` },
        { h:"Einsetzen", w:["ukette"],
          b:R`\[x_{n+1}=\frac12\big(x_n+y_{n+1}\big)\le\frac12\big(x_n+x_n\big)=x_n\]` }
      ],
      fazit:R`Also gilt \(x_{n+1}\le x_n\) für alle \(n\in\mathbb N\). \(\square\)`,
      merk:R`\(x_{n+1}=\frac12(x_n+y_{n+1})\) und \(y_{n+1}\le\sqrt a\le x_n\) ⇒ \(x_{n+1}\le\frac12(x_n+x_n)=x_n\).` },

    "(e)":{ t:R`Die \(y_n\) wachsen`, pz:["umformen","ukette"],
      idee:R`\(y_{n+1}=\frac a{x_n}\) und \(y_n=\frac a{x_{n-1}}\) unterscheiden sich nur im Nenner.
        Nach (d) wird der Nenner kleiner — also wird der Bruch größer.`,
      schritte:[
        { h:R`(d) für \(n-1\)`,
          b:R`Sei \(n\in\mathbb N^*\). Dann ist \(n-1\in\mathbb N\), und (d) liefert \(x_n\le x_{n-1}\). Nach (a) sind beide Zahlen positiv.` },
        { h:"Kehrwerte bilden", w:["umformen"],
          b:R`Teile \(x_n\le x_{n-1}\) durch \(x_n\,x_{n-1}>0\); die Richtung bleibt:
            \[\frac1{x_{n-1}}\le\frac1{x_n}\]` },
        { h:R`Mit \(a\) multiplizieren`, w:["ukette"],
          b:R`Wegen \(a>0\) bleibt die Richtung auch hier:
            \[y_n=\frac a{x_{n-1}}\le\frac a{x_n}=y_{n+1}\]` }
      ],
      fazit:R`Also gilt \(y_{n+1}\ge y_n\) für alle \(n\in\mathbb N^*\). \(\square\)`,
      merk:R`Kleinerer positiver Nenner ⇒ größerer Bruch: Aus \(x_n\le x_{n-1}\) folgt \(\frac a{x_n}\ge\frac a{x_{n-1}}\).` },

    "(f)":{ t:"Abstand halbiert sich", pz:["ausklammern","ukette"],
      idee:R`\(x_{n+1}=\frac12(x_n+y_{n+1})\) einsetzen: Dann ist \(x_{n+1}-y_{n+1}\) <b>genau</b> \(\frac12(x_n-y_{n+1})\).
        Erst danach wird abgeschätzt — (e) ersetzt \(y_{n+1}\) durch das kleinere \(y_n\).`,
      schritte:[
        { h:"Differenz ausrechnen", w:["ausklammern"],
          b:R`Sei \(n\in\mathbb N^*\). Mit \(x_{n+1}=\frac12\big(x_n+y_{n+1}\big)\) und Ausklammern von \(\frac12\) gilt
            \[x_{n+1}-y_{n+1}=\frac12\big(x_n+y_{n+1}\big)-y_{n+1}=\frac12\big(x_n-y_{n+1}\big)\]` },
        { h:"(e) einsetzen", w:["ukette"],
          b:R`Nach (e) ist \(y_{n+1}\ge y_n\), also \(-y_{n+1}\le-y_n\) und damit
            \[\frac12\big(x_n-y_{n+1}\big)\le\frac12\big(x_n-y_n\big)\]` }
      ],
      fazit:R`Also gilt \(x_{n+1}-y_{n+1}\le\frac12(x_n-y_n)\) für alle \(n\in\mathbb N^*\). \(\square\)`,
      merk:R`\(x_{n+1}-y_{n+1}=\frac12(x_n-y_{n+1})\) ist eine Gleichheit; abgeschätzt wird nur mit (e): \(-y_{n+1}\le-y_n\).` },

    "(g)":{ t:"Abstand per Induktion", pz:["induktionN0","ukette"],
      idee:R`(f) halbiert den Abstand in jedem Schritt. Eine Induktion ab \(n=1\) sammelt diese Faktoren \(\frac12\) zu \(\frac1{2^n}\);
        der Induktionsanfang ist eine direkte Rechnung.`,
      schritte:[
        { h:R`\(n=1\)`, tag:"IA", w:["induktionN0"],
          b:R`\[x_1-y_1=\frac12\Big(x_0+\frac a{x_0}\Big)-\frac a{x_0}=\frac12\Big(x_0-\frac a{x_0}\Big)\]
            Das ist die Behauptung für \(n=1\), sogar mit Gleichheit. ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein \(n\in\mathbb N^*\) gelte \(x_n-y_n\le\dfrac1{2^n}\Big(x_0-\dfrac a{x_0}\Big)\).` },
        { h:R`\(n\to n+1\)`, tag:"IS", w:["ukette"],
          b:R`\[x_{n+1}-y_{n+1}\overset{\text{(f)}}{\le}\frac12\big(x_n-y_n\big)\overset{\text{IV}}{\le}\frac12\cdot\frac1{2^n}\Big(x_0-\frac a{x_0}\Big)=\frac1{2^{n+1}}\Big(x_0-\frac a{x_0}\Big)\]
            Beim zweiten Schritt wird die IV mit \(\frac12>0\) multipliziert; das erhält die Richtung.` }
      ],
      fazit:R`Also gilt \(x_n-y_n\le\dfrac1{2^n}\Big(x_0-\dfrac a{x_0}\Big)\) für alle \(n\in\mathbb N^*\). \(\square\)`,
      merk:R`IA bei \(n=1\) nachrechnen (Gleichheit). IS: erst (f), dann IV — aus \(\frac12\cdot\frac1{2^n}\) wird \(\frac1{2^{n+1}}\).` },

    "(h)":{ t:"Abstand wird beliebig klein", pz:["archimedes","bernoulli","ukette"],
      idee:R`(g) sagt \(x_n-y_n\le\frac c{2^n}\) mit der festen Zahl \(c=x_0-\frac a{x_0}\ge0\). Bernoulli ersetzt \(2^n\) durch das einfachere \(n\),
        und Archimedes wählt \(n\) so groß, dass \(\frac cn < \varepsilon\) ist.`,
      schritte:[
        { h:"Konstante benennen",
          b:R`Setze \(c:=x_0-\dfrac a{x_0}=\dfrac{x_0^2-a}{x_0}\). Es ist \(c\ge0\), denn \(\frac a{x_0}=y_1\le\sqrt a\le x_0\) nach (c) und Voraussetzung.` },
        { h:R`\(n_\varepsilon\) wählen`, w:["archimedes"],
          b:R`Sei \(\varepsilon>0\). Nach dem Satz von Archimedes gibt es ein \(n_\varepsilon\in\mathbb N\) mit
            \[n_\varepsilon>\frac c\varepsilon=\frac{x_0^2-a}{\varepsilon x_0}\]
            Wegen \(\frac c\varepsilon\ge0\) ist \(n_\varepsilon>0\), also \(n_\varepsilon\in\mathbb N^*\).
            Multiplizieren mit \(\varepsilon>0\) und Teilen durch \(n_\varepsilon>0\) ergibt \(\dfrac c{n_\varepsilon} < \varepsilon\).` },
        { h:R`\(2^n>n\)`, w:["bernoulli"],
          b:R`Die Bernoulli-Ungleichung \((1+h)^n\ge1+nh\) gilt für \(h>-1\) und \(n\in\mathbb N\). Mit \(h=1\) folgt für alle \(n\in\mathbb N\)
            \[2^n=(1+1)^n\ge1+n>n\]
            Für \(n\in\mathbb N^*\) folgt \(\dfrac1{2^n} < \dfrac1n\) und, weil \(c\ge0\) ist, \(\dfrac c{2^n}\le\dfrac cn\).` },
        { h:"Kette schließen", w:["ukette"],
          b:R`\[x_{n_\varepsilon}-y_{n_\varepsilon}\overset{\text{(g)}}{\le}\frac c{2^{n_\varepsilon}}\le\frac c{n_\varepsilon} < \varepsilon\]` }
      ],
      fazit:R`Also gibt es zu jedem \(\varepsilon>0\) ein \(n_\varepsilon\in\mathbb N^*\) mit \(x_{n_\varepsilon}-y_{n_\varepsilon} < \varepsilon\). \(\square\)`,
      merk:R`\(x_n-y_n\le\frac c{2^n}\le\frac cn\) (Bernoulli: \(2^n>n\)) und \(\frac cn < \varepsilon\), sobald \(n>\frac c\varepsilon\) (Archimedes).` },

    "(i)":{ t:"Schnitt aller Intervalle", pz:["mengengleich","intervallsch","widerspruch"],
      idee:R`Zwei Inklusionen. \(\sqrt a\) liegt nach (b), (c) in jedem Intervall. Ein zweiter Punkt \(s\) hätte einen festen Abstand \(|s-\sqrt a|>0\) zu \(\sqrt a\) —
        nach (h) gibt es aber ein Intervall, das kürzer ist als dieser Abstand. Das ist das Prinzip der Intervallschachtelung.`,
      schritte:[
        { h:R`\(\supseteq\): \(\sqrt a\) liegt drin`, w:["mengengleich"],
          b:R`Für jedes \(n\in\mathbb N^*\) gilt \(y_n\le\sqrt a\le x_n\) nach (c) und (b), also \(\sqrt a\in[y_n,x_n]\).
            Damit liegt \(\sqrt a\) im Durchschnitt aller Intervalle.` },
        { h:R`\(\subseteq\): Abstand einsperren`, w:["intervallsch"],
          b:R`Sei \(s\) im Durchschnitt, also \(y_n\le s\le x_n\) für alle \(n\in\mathbb N^*\). Auch \(\sqrt a\) erfüllt \(y_n\le\sqrt a\le x_n\).<br>
            Aus \(s\le x_n\) und \(y_n\le\sqrt a\) folgt \(s-\sqrt a\le x_n-y_n\).<br>
            Aus \(\sqrt a\le x_n\) und \(y_n\le s\) folgt \(\sqrt a-s\le x_n-y_n\).<br>
            Der Betrag \(|s-\sqrt a|\) ist eine dieser beiden Differenzen, also gilt für alle \(n\in\mathbb N^*\):
            \[|s-\sqrt a|\le x_n-y_n\]
            Zwei Punkte desselben Intervalls liegen höchstens eine Intervalllänge auseinander.` },
        { h:"Widerspruch mit (h)", w:["widerspruch"],
          b:R`Angenommen \(s\ne\sqrt a\). Dann ist \(\varepsilon:=|s-\sqrt a|>0\), und (h) liefert ein \(n_\varepsilon\in\mathbb N^*\) mit
            \[|s-\sqrt a|\le x_{n_\varepsilon}-y_{n_\varepsilon} < \varepsilon=|s-\sqrt a|\]
            Keine Zahl ist kleiner als sie selbst — Widerspruch. Also \(s=\sqrt a\).` }
      ],
      fazit:R`Beide Inklusionen zusammen: \(\displaystyle\bigcap_{n\in\mathbb N^*}[y_n,x_n]=\{\sqrt a\}\).
        Die Intervalle \([y_n,x_n]\) bilden eine Intervallschachtelung für \(\sqrt a\): nichtleer wegen \(y_n\le\sqrt a\le x_n\) nach (b), (c), ineinander geschachtelt nach (d), (e), beliebig kurz nach (h). \(\square\)`,
      merk:R`„\(\supseteq\)“: \(y_n\le\sqrt a\le x_n\). „\(\subseteq\)“: Ein Punkt \(s\) im Schnitt hat \(|s-\sqrt a|\le x_n-y_n\) für alle \(n\) — und das wird nach (h) kleiner als jedes \(\varepsilon>0\).` },

    "(j)":{ t:R`Näherung für \(\sqrt2\)`, pz:["potmono","intervallsch"],
      idee:R`Die Rekursion dreimal anwenden: immer zuerst \(y_{n+1}=\frac2{x_n}\), dann \(x_{n+1}=\frac12(x_n+y_{n+1})\).
        Mit Brüchen rechnen und erst am Ende runden. Nach (b), (c) liegt \(\sqrt2\) in jedem \([y_n,x_n]\).`,
      schritte:[
        { h:"Voraussetzung prüfen", w:["potmono"],
          b:R`\(a=2>0\) und \(x_0=2\ge\sqrt2\): Wäre \(2 < \sqrt2\), so gäbe die Monotonie der Potenz \(4=2^2 < (\sqrt2)^2=2\) — falsch.
            Also gelten (a) bis (i).` },
        { h:"Schritt 1",
          b:R`\(y_1=\dfrac2{x_0}=\dfrac22=1\)<br>
            \(x_1=\dfrac12\big(x_0+y_1\big)=\dfrac12\,(2+1)=\dfrac32\)` },
        { h:"Schritt 2",
          b:R`\(y_2=\dfrac2{x_1}=2\cdot\dfrac23=\dfrac43\)<br>
            \(x_2=\dfrac12\Big(\dfrac32+\dfrac43\Big)=\dfrac12\cdot\dfrac{9+8}{6}=\dfrac{17}{12}\)` },
        { h:"Schritt 3",
          b:R`\(y_3=\dfrac2{x_2}=2\cdot\dfrac{12}{17}=\dfrac{24}{17}\)<br>
            \(x_3=\dfrac12\Big(\dfrac{17}{12}+\dfrac{24}{17}\Big)=\dfrac12\cdot\dfrac{289+288}{204}=\dfrac{577}{408}\)` },
        { h:"Einschließen", w:["intervallsch"],
          b:R`Nach (c) und (b) gilt \(y_3\le\sqrt2\le x_3\):
            \[\frac{24}{17}\le\sqrt2\le\frac{577}{408}\]
            In Dezimalzahlen: \(1{,}41176 < \sqrt2 < 1{,}41422\). Die Intervalllänge ist \(x_3-y_3=\frac{577}{408}-\frac{576}{408}=\frac1{408}\).<br>
            Probe: \(x_3^2=\dfrac{332929}{166464}=2+\dfrac1{166464}\).` }
      ],
      fazit:R`Also \(\sqrt2\approx x_3=\dfrac{577}{408}\approx1{,}4142\), mit einem Fehler von höchstens \(x_3-y_3=\dfrac1{408} < 0{,}0025\).`,
      merk:R`Erst \(y_{n+1}=\frac2{x_n}\), dann \(x_{n+1}\) = Mittelwert von \(x_n\) und \(y_{n+1}\): \(\ \frac32,\ \frac{17}{12},\ \frac{577}{408}\) von oben und \(1,\ \frac43,\ \frac{24}{17}\) von unten.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h4a2"] = {
  tools:["testen","supchar","archimedes","maxsup","supinf","ordnung","fallunterscheidung"],
  kern:R`Supremum nachweisen heißt immer zweierlei: <b>Schranke</b> und <b>jede bessere Schranke scheitert</b>. In (a) liefert Archimedes
    das Element, das eine bessere Schranke übertrifft; in (b) spiegelt die Multiplikation mit \(-1\) obere Schranken von \(X\) auf untere Schranken von \(-X\).`,
  ergebnis:R`\(\inf M=-1\), \(\ \sup M=1\); \(M\) hat <b>kein</b> Minimum und <b>kein</b> Maximum.`,
  fallen:[
    R`\(n\) und \(m\) sind unabhängig wählbar. Wer \(n=m\) setzt, sieht nur \(\frac1n-\frac1{n^2}\) und verpasst beide Ränder.`,
    R`\(-1 < x < 1\) für alle \(x\in M\) zeigt nur \(\inf M\ge-1\) und \(\sup M\le1\). Dass es keine bessere Schranke gibt, braucht Archimedes — nicht „\(\lim\)“, Grenzwerte gibt es noch nicht.`,
    R`In (b) dreht die Multiplikation mit \(-1\) jedes \(\le\) um. Und: Dass \(X\) nach oben beschränkt ist, steht <b>nicht</b> in der Aufgabe — wer es einfach hinschreibt, bekommt „Woher kommt das?“ an den Rand (so in der eigenen Abgabe). Also zwei Fälle: \(X\) nach oben beschränkt, oder nicht — dann ist \(\sup X=\infty\).`,
    R`In (b) jede Größe einführen, bevor sie benutzt wird („Sei \(s:=\sup X\)“, „Sei \(t\) eine untere Schranke von \(-X\)“), jeden Buchstaben nur für <b>eine</b> Sache verwenden und die Elemente von \(-X\) als \(y\in-X\) ansprechen. In der eigenen Abgabe wurden rot angestrichen: „\(\exists\,-c\in\mathbb R\ \forall\,-x\in-X\)“ („ergibt keinen Sinn“), ein \(c\), das erst hinter \(\exists\) stand und danach als \(\sup X\) weiterbenutzt wurde („Was ist \(c\)?“), und eine Folgerung ohne Begründung („unklar, warum das folgt“) — Aufgabe 2 brachte nur 5 von 10 Punkten.`
  ],
  teile:{
    "(a)":{ t:"inf, sup, min, max von M", pz:["testen","supchar","archimedes","maxsup"],
      idee:R`Die beiden Brüche lassen sich einzeln steuern: \(n=1\) fest und \(m\) groß gibt Werte knapp unter \(1\); \(m=1\) fest und \(n\) groß gibt Werte
        knapp über \(-1\). Die Ränder \(\pm1\) selbst werden nie getroffen.`,
      schritte:[
        { h:"Werte testen", w:["testen"],
          b:R`\(n=1\): \(\ 1-\frac1{m^2}=0,\ \frac34,\ \frac89,\dots\) rückt von unten an \(1\) heran.<br>
            \(m=1\): \(\ \frac1n-1=0,\ -\frac12,\ -\frac23,\dots\) rückt von oben an \(-1\) heran.<br>
            Vermutung: \(\sup M=1\), \(\inf M=-1\), beide nicht in \(M\).` },
        { h:"Schranken finden",
          b:R`Für \(n,m\in\mathbb N^*\) ist \(0 < \frac1n\le1\) und \(0 < \frac1{m^2}\le1\) (denn \(n\ge1\), \(m^2\ge1\)). Also<br>
            nach oben: \(\ \frac1n-\frac1{m^2} < \frac1n\le1\),<br>
            nach unten: \(\ \frac1n-\frac1{m^2}\ge\frac1n-1>-1\).<br>
            Somit \(-1 < x < 1\) für <b>alle</b> \(x\in M\): \(1\) ist obere, \(-1\) untere Schranke.` },
        { h:R`\(\sup M=1\)`, w:["supchar","archimedes"],
          b:R`Sei \(s < 1\), also \(1-s>0\). Nach Archimedes gibt es \(m\in\mathbb N\) mit \(m>\frac1{1-s}\). Wegen \(\frac1{1-s}>0\) ist \(m>0\), also \(m\in\mathbb N^*\) und \(m\ge1\). Daraus folgt \(m^2\ge m\) und damit
            \[\frac1{m^2}\le\frac1m < 1-s,\]
            also \(1-\frac1{m^2}>s\). Dieses Element liegt in \(M\) (wähle \(n=1\)). Also ist kein \(s < 1\) obere Schranke von \(M\). Weil \(1\) nach Schritt 2 obere Schranke ist, ist \(1\) die <b>kleinste</b> obere Schranke: \(\sup M=1\).` },
        { h:R`\(\inf M=-1\)`, w:["archimedes"],
          b:R`Sei \(t>-1\), also \(t+1>0\). Nach Archimedes gibt es \(n\in\mathbb N\) mit \(n>\frac1{t+1}\). Wegen \(\frac1{t+1}>0\) ist \(n>0\), also \(n\in\mathbb N^*\). Dann ist \(\frac1n < t+1\), also
            \[\frac1n-1 < t.\]
            Dieses Element liegt in \(M\) (wähle \(m=1\)). Also ist kein \(t>-1\) untere Schranke von \(M\). Weil \(-1\) nach Schritt 2 untere Schranke ist, ist \(-1\) die <b>größte</b> untere Schranke: \(\inf M=-1\).` },
        { h:"Kein max, kein min", w:["maxsup"],
          b:R`Ein Maximum gibt es genau dann, wenn \(\sup M\in M\) ist; entsprechend gibt es ein Minimum genau dann, wenn \(\inf M\in M\) ist (Vortragsübung 4, Aufgabe 1 (b) und (c)).
            Nach Schritt 2 gilt aber \(-1 < x < 1\) für alle \(x\in M\), also \(1\notin M\) und \(-1\notin M\).` }
      ],
      fazit:R`Also \(\inf M=-1\) und \(\sup M=1\); \(M\) besitzt weder Minimum noch Maximum.`,
      merk:R`\(-1 < x < 1\) für alle \(x\in M\) · \(n=1\), \(m>\frac1{1-s}\) schlägt jedes \(s < 1\) · \(m=1\), \(n>\frac1{t+1}\) unterbietet jedes \(t>-1\) · Ränder nie erreicht \(\Rightarrow\) kein max, kein min.` },
    "(b)":{ t:"Spiegeln: sup wird zu inf", pz:["supinf","ordnung","fallunterscheidung"],
      idee:R`Multiplikation mit \(-1\) dreht \(\le\) um. Dadurch entsprechen die oberen Schranken von \(X\) genau den unteren Schranken von \(-X\) —
        und aus der <b>kleinsten</b> oberen wird die <b>größte</b> untere Schranke.`,
      schritte:[
        { h:"Schranken spiegeln", w:["ordnung"],
          b:R`Für jedes \(c\in\mathbb R\) gilt:<br>
            \(c\) ist obere Schranke von \(X\)<br>
            \(\Leftrightarrow\ x\le c\) für alle \(x\in X\)<br>
            \(\Leftrightarrow\ -x\ge-c\) für alle \(x\in X\)<br>
            \(\Leftrightarrow\ y\ge-c\) für alle \(y\in-X\) (die Elemente von \(-X\) sind genau die \(-x\) mit \(x\in X\))<br>
            \(\Leftrightarrow\ -c\) ist untere Schranke von \(-X\).` },
        { h:R`Fall 1: \(-s\) ist untere Schranke`, w:["fallunterscheidung","supinf"],
          b:R`Sei \(X\) nach oben beschränkt. Da \(X\ne\emptyset\) ist, existiert \(s:=\sup X\in\mathbb R\); auch \(-X\) ist nichtleer.
            \(s\) ist obere Schranke von \(X\), nach Schritt 1 ist also \(-s\) untere Schranke von \(-X\).` },
        { h:"… und zwar die größte", w:["supinf"],
          b:R`Sei \(t\) irgendeine untere Schranke von \(-X\). Nach Schritt 1 (mit \(c=-t\)) ist \(-t\) obere Schranke von \(X\).
            Weil \(s\) die <b>kleinste</b> obere Schranke ist, folgt \(s\le-t\), also \(t\le-s\).<br>
            Damit ist \(-s\) die größte untere Schranke von \(-X\): \(\inf(-X)=-s\), d. h. \(\sup(X)=s=-\inf(-X)\).` },
        { h:"Fall 2: X nach oben unbeschränkt", w:["fallunterscheidung"],
          b:R`Sei \(X\) nicht nach oben beschränkt, also \(\sup(X)=\infty\). Hätte \(-X\) eine untere Schranke \(t\), so wäre \(-t\) nach Schritt 1
            eine obere Schranke von \(X\) — Widerspruch. Also ist \(-X\) nicht nach unten beschränkt, \(\inf(-X)=-\infty\), und
            \(-\inf(-X)=\infty=\sup(X)\).` }
      ],
      fazit:R`Also gilt in beiden Fällen \(\sup(X)=-\inf(-X)\). \(\square\)`,
      merk:R`\(c\) obere Schranke von \(X\ \Leftrightarrow\ -c\) untere Schranke von \(-X\). Spiegeln macht aus der kleinsten oberen die größte untere Schranke: \(\inf(-X)=-\sup(X)\).` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h4a3"] = {
  tools:["ordnung","induktionN0","ukette","fallunterscheidung","potmono"],
  kern:R`Zwischen Zahlen \(\ge0\) bleibt eine Ungleichung beim Potenzieren erhalten. Der Motor ist eine einzige Regel: Multiplizieren mit einer positiven Zahl
    erhält \( < \), mit einer Zahl \(\ge0\) immerhin \(\le\). Ohne \(0\le a\) wäre die Aussage falsch: \(-2 < 1\), aber \((-2)^2=4>1\).`,
  fallen:[
    R`In (a) nicht \(a < b\) und \(a^k < b^k\) in einem Zug „miteinander multiplizieren“. Sauber sind zwei Schritte, in denen jeweils nur <b>ein</b> Faktor getauscht wird.`,
    R`Mal \(a\) gibt nur \(\le\): Für \(a=0\) steht auf beiden Seiten \(0\). Das echte \( < \) braucht den Faktor \(b^k>0\) — und der kommt aus der Induktionsvoraussetzung.`,
    R`(a) gilt nicht für \(k=0\), denn \(a^0=1=b^0\). Deshalb startet die Induktion bei \(k=1\), und \(k=0\) ist in (b) ein eigener Fall.`
  ],
  teile:{
    "(a)":{ t:"Induktion über den Exponenten", pz:["ordnung","induktionN0","ukette"],
      idee:R`Induktion über \(k\), Start bei \(k=1\). Im Schritt wird \(a^{k+1}=a\cdot a^k\) in zwei Zügen zu \(b\cdot b^k\) vergrößert:
        erst \(a^k\) durch \(b^k\) ersetzen (Induktionsvoraussetzung), dann \(a\) durch \(b\).`,
      schritte:[
        { h:"Rechenregel bereitlegen", w:["ordnung"],
          b:R`Aus \(x < y\) und \(c>0\) folgt \(c\,x < c\,y\): Die Differenz \(c\,y-c\,x=c\,(y-x)\) ist ein Produkt zweier positiver Zahlen, also positiv.<br>
            Weiß man nur \(x\le y\) und \(c\ge0\), bleibt \(c\,x\le c\,y\) (bei \(c=0\) oder \(x=y\) steht auf beiden Seiten dasselbe).` },
        { h:R`\(k=1\)`, tag:"IA", w:["induktionN0"],
          b:R`\(a^1=a\) und \(b^1=b\). Die Behauptung \(0\le a^1 < b^1\) ist also genau die Voraussetzung \(0\le a < b\) ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein \(k\in\mathbb N^*\) gelte \(0\le a^k < b^k\). Insbesondere ist \(b^k>0\).` },
        { h:R`\(0\le a^{k+1}\)`, tag:"IS",
          b:R`Regel mit \(c=a\ge0\), angewandt auf \(0\le a^k\) (IV): \(\ 0=a\cdot0\le a\cdot a^k=a^{k+1}\).` },
        { h:R`\(a^{k+1} < b^{k+1}\)`, tag:"IS", w:["ukette"],
          b:R`In jedem Zug wird nur <b>ein</b> Faktor getauscht:
            \[a^{k+1}=a\cdot a^k\overset{(1)}{\le}a\cdot b^k\overset{(2)}{< }b\cdot b^k=b^{k+1}\]
            (1) IV \(a^k < b^k\), multipliziert mit \(a\ge0\) — nur \(\le\), weil \(a=0\) sein darf.<br>
            (2) \(a < b\), multipliziert mit \(b^k>0\) — hier bleibt das echte \( < \).` }
      ],
      fazit:R`Also gilt \(0\le a^k < b^k\) für alle \(k\in\mathbb N^*\). \(\square\)`,
      merk:R`Induktion ab \(k=1\), im Schritt einen Faktor nach dem anderen tauschen: \(a\cdot a^k\le a\cdot b^k < b\cdot b^k\).
        Das echte \( < \) kommt vom Multiplizieren mit \(b^k>0\).` },
    "(b)":{ t:R`Sonderfälle \(k=0\) und \(a=b\)`, pz:["fallunterscheidung","potmono"],
      idee:R`Gegenüber (a) ist nur zweierlei neu: der Exponent \(k=0\) und die Gleichheit \(a=b\).
        Beide Sonderfälle rechnet man direkt nach, alles andere liefert Teil (a).`,
      schritte:[
        { h:"Fälle aufteilen", w:["fallunterscheidung"],
          b:R`\(k\in\mathbb N\) heißt \(k=0\) oder \(k\ge1\). \(a\le b\) heißt \(a < b\) oder \(a=b\).<br>
            Das ergibt drei Fälle: \(k=0\) · \(k\ge1\) mit \(a < b\) · \(k\ge1\) mit \(a=b\).` },
        { h:R`Fall \(k=0\)`,
          b:R`Nach Definition ist \(x^0=1\) für jedes \(x\in\mathbb R\) (auch für \(x=0\)). Also \(a^0=1=b^0\), und \(0\le1\le1\) stimmt ✓` },
        { h:R`Fall \(k\ge1\), \(a < b\)`, w:["potmono"],
          b:R`Hier gilt \(0\le a < b\) und \(k\in\mathbb N^*\) — genau die Voraussetzung von Teil (a). Teil (a) liefert also \(0\le a^k < b^k\).
            Aus \( < \) folgt erst recht \(\le\), also \(0\le a^k\le b^k\) ✓` },
        { h:R`Fall \(k\ge1\), \(a=b\)`, w:["potmono"],
          b:R`Dann ist \(a^k=b^k\), also \(a^k\le b^k\). Es fehlt noch \(0\le a^k\):<br>
            • \(a=0\): \(a^k=0\cdot0^{k-1}=0\) ✓<br>
            • \(a>0\): Teil (a) für das Paar \(0\le0 < a\) liefert \(0=0^k < a^k\) ✓` }
      ],
      fazit:R`Jedes \(k\in\mathbb N\) und jedes Paar \(0\le a\le b\) fällt in einen der drei Fälle. Also gilt \(0\le a^k\le b^k\) für alle \(k\in\mathbb N\). \(\square\)`,
      merk:R`(b) = (a) + zwei Sonderfälle: \(k=0\) gibt \(0\le1\le1\), und \(a=b\) gibt \(a^k=b^k\). Bei \(a=b\) das \(0\le a^k\) nicht vergessen.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h5a1"] = {
  tools:["kompl","gaussebene","kreisc","mengenops","komplbetrag"],
  kern:R`Eine Bedingung an \(z\) wird zum Bild, sobald man sie geometrisch liest: \(\operatorname{Re}z\) und \(\operatorname{Im}z\) sind die Koordinaten
    \(x,y\) des Punktes \(z\), und \(|z-a|\) ist der Abstand von \(z\) zu \(a\). Der Rand gehört genau dann dazu, wenn \(\le\) oder \(\ge\) dasteht.`,
  ergebnis:R`\(A=\{x+\mathrm iy;\ y < 3x+3\}\): offene Halbebene unterhalb der Geraden durch \(-1\) und \(3\mathrm i\) — Rand gestrichelt.<br>
    \(B\): Kreisscheibe um \(1+2\mathrm i\) mit Radius \(3\) ohne das Innere des Kreises um \(\mathrm i\) mit Radius \(1\) — beide Kreislinien durchgezogen.`,
  fallen:[
    R`\(\operatorname{Im}(z+\mathrm i)=y+1\) ist eine <b>reelle</b> Zahl — nicht \(y\) und nicht \((y+1)\,\mathrm i\).`,
    R`Rand beachten: Bei \( < \) gehört er nicht zur Menge (gestrichelt), bei \(\le\) und \(\ge\) gehört er dazu (durchgezogen).`,
    R`\(|z-2\mathrm i-1|=|z-(1+2\mathrm i)|\): Der Mittelpunkt ist \(1+2\mathrm i\), nicht \(-1-2\mathrm i\). Die beiden Mittelpunkte sind verschieden — \(B\) ist kein Kreisring um einen gemeinsamen Mittelpunkt.`,
    R`Eine Begründung ist nicht verlangt — bewertet wird also allein die Skizze. In ihr muss alles ablesbar sein: Achsen mit \(\operatorname{Re}\) und \(\operatorname{Im}\) beschriftet, eine Einheit markiert, die Punkte \(-1\) und \(3\mathrm i\) bzw. Mittelpunkte und Radien eingetragen, die Menge schraffiert und der Rand klar gestrichelt oder durchgezogen.`
  ],
  teile:{
    "(a)":{ t:"Offene Halbebene", pz:["kompl","gaussebene"],
      idee:R`\(z=x+\mathrm iy\) einsetzen: Aus der Bedingung wird eine Ungleichung in \(x\) und \(y\) — eine Gerade als Rand und eine Seite davon.`,
      schritte:[
        { h:R`\(z=x+\mathrm iy\) einsetzen`, w:["kompl"],
          b:R`Mit \(x,y\in\mathbb R\) ist \(z+\mathrm i=x+\mathrm i\,(y+1)\), also
            \[{\operatorname{Im}(z+\mathrm i)=y+1,\qquad \operatorname{Re}z=x.}\]` },
        { h:"Nach y auflösen",
          b:R`\[\operatorname{Im}(z+\mathrm i) < 4+3\operatorname{Re}z\ \Leftrightarrow\ y+1 < 4+3x\ \Leftrightarrow\ y < 3x+3\]` },
        { h:"Randgerade zeichnen", w:["gaussebene"],
          b:R`Der Rand ist die Gerade \(y=3x+3\). Zwei Punkte genügen: \(x=0\) gibt \(y=3\), also den Punkt \(3\mathrm i\); \(\ y=0\) gibt \(x=-1\), also den Punkt \(-1\).
            Wegen \( < \) (statt \(\le\)) gehören die Punkte der Geraden <b>nicht</b> zu \(A\) — deshalb gestrichelt zeichnen.` },
        { h:"Seite per Testpunkt",
          b:R`\(z=0\) einsetzen: \(\operatorname{Im}(0+\mathrm i)=1 < 4=4+3\cdot0\) ✓. Also \(0\in A\): \(A\) ist die Seite der Geraden, auf der der Ursprung liegt.
            Das passt zu \(y < 3x+3\): Es ist die Seite <b>unterhalb</b> der Geraden.` },
        { h:"Skizze",
          b:R`<svg class="vfig" viewBox="0 0 320 232" width="320" height="232" role="img" aria-label="Halbebene A unterhalb der gestrichelten Geraden durch −1 und 3i">
              <polygon points="168,14 300,14 300,218 100,218" fill="var(--accent)" fill-opacity=".16"/>
              <line x1="20" y1="140" x2="300" y2="140" stroke="currentColor" stroke-opacity=".45"/><line x1="150" y1="14" x2="150" y2="218" stroke="currentColor" stroke-opacity=".45"/>
              <path d="M30 137v6M54 137v6M78 137v6M102 137v6M126 137v6M174 137v6M198 137v6M222 137v6M246 137v6M270 137v6M294 137v6M147 212h6M147 188h6M147 164h6M147 116h6M147 92h6M147 68h6M147 44h6M147 20h6" fill="none" stroke="currentColor" stroke-opacity=".45"/>
              <line x1="100" y1="218" x2="168" y2="14" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>
              <g fill="var(--panel)" stroke="var(--accent)" stroke-width="1.5"><circle cx="126" cy="140" r="3.5"/><circle cx="150" cy="68" r="3.5"/></g>
              <circle cx="150" cy="140" r="3.5" fill="currentColor"/>
              <text x="226" y="96" font-size="17" font-weight="700" fill="var(--accent)">A</text>
              <g fill="currentColor" font-size="11.5"><text x="302" y="144">Re</text><text x="144" y="24" text-anchor="end">Im</text><text x="120" y="134" text-anchor="end">−1</text><text x="142" y="66" text-anchor="end">3i</text><text x="155" y="154">0</text><text x="171" y="155">1</text><text x="157" y="120">i</text><text x="98" y="196" text-anchor="end">y = 3x + 3</text></g></svg>
            <br>Gestrichelt: Die Gerade gehört nicht zu \(A\). Getönt: \(A\) — die Seite mit dem Testpunkt \(0\); sie setzt sich über alle Bildränder hinaus unbegrenzt fort.` }
      ],
      fazit:R`Also ist \(A=\{x+\mathrm iy;\ y < 3x+3\}\) die offene Halbebene unterhalb der Geraden durch \(-1\) und \(3\mathrm i\) (ohne die Gerade selbst).`,
      merk:R`\(z=x+\mathrm iy\) einsetzen → nach \(y\) auflösen → Gerade zeichnen → Seite mit einem Testpunkt bestimmen. Bei \( < \) den Rand stricheln.` },
    "(b)":{ t:"Kreisscheibe mit Loch", pz:["kreisc","mengenops","komplbetrag"],
      idee:R`\(|z-a|\) ist der Abstand von \(z\) zu \(a\). Jede der beiden Bedingungen gehört deshalb zu einem Kreis; \(\land\) heißt „beide zugleich“ — also der Schnitt.`,
      schritte:[
        { h:"Mittelpunkte ablesen", w:["kreisc"],
          b:R`\(|z-\mathrm i|\) ist der Abstand von \(z\) zu \(\mathrm i\), und \(|z-2\mathrm i-1|=|z-(1+2\mathrm i)|\) ist der Abstand von \(z\) zu \(1+2\mathrm i\).
            Kontrolle mit \(z=x+\mathrm iy\): \(|z-\mathrm i|^2=x^2+(y-1)^2\) — das Quadrat des Abstands zum Punkt \((0,1)\).` },
        { h:"Jede Bedingung einzeln",
          b:R`\(1\le|z-\mathrm i|\): alle Punkte <b>auf oder außerhalb</b> des Kreises \(K_1\) um \(\mathrm i\) mit Radius \(1\).<br>
            \(|z-(1+2\mathrm i)|\le3\): alle Punkte <b>auf oder innerhalb</b> des Kreises \(K_2\) um \(1+2\mathrm i\) mit Radius \(3\).` },
        { h:R`\(\land\) = Schnitt`, w:["mengenops"],
          b:R`\(B\) besteht aus den Punkten, die <b>beide</b> Bedingungen erfüllen: die Kreisscheibe zu \(K_2\) ohne das Innere von \(K_1\).
            Wegen \(\le\) gehören beide Kreislinien zu \(B\) — durchgezogen zeichnen.` },
        { h:"Lage der Kreise", w:["komplbetrag"],
          b:R`Abstand der Mittelpunkte: \(|(1+2\mathrm i)-\mathrm i|=|1+\mathrm i|=\sqrt2\). Für jedes \(z\) mit \(|z-\mathrm i|\le1\) gilt nach der Dreiecksungleichung
            \[|z-(1+2\mathrm i)|=|(z-\mathrm i)-(1+\mathrm i)|\le|z-\mathrm i|+|1+\mathrm i|\le1+\sqrt2 < 3\]
            Die kleine Scheibe liegt also ganz im Inneren der großen: \(K_1\) und \(K_2\) treffen sich nicht, das Loch liegt vollständig in der Scheibe.` },
        { h:"Skizze",
          b:R`Hilfspunkte: \(K_2\) geht durch \(4+2\mathrm i,\ -2+2\mathrm i,\ 1+5\mathrm i,\ 1-\mathrm i\); \(\ K_1\) geht durch \(0,\ 2\mathrm i,\ 1+\mathrm i,\ -1+\mathrm i\).<br>
            <svg class="vfig" viewBox="0 0 320 240" width="320" height="240" role="img" aria-label="Kreisscheibe um 1+2i mit Radius 3, darin ein kreisförmiges Loch um i mit Radius 1">
              <path fill-rule="evenodd" d="M232 130a84 84 0 1 0 -168 0a84 84 0 1 0 168 0zM148 158a28 28 0 1 0 -56 0a28 28 0 1 0 56 0z" fill="var(--accent)" fill-opacity=".16"/>
              <line x1="30" y1="186" x2="290" y2="186" stroke="currentColor" stroke-opacity=".45"/><line x1="120" y1="20" x2="120" y2="234" stroke="currentColor" stroke-opacity=".45"/>
              <path d="M36 183v6M64 183v6M92 183v6M148 183v6M176 183v6M204 183v6M232 183v6M260 183v6M288 183v6M117 214h6M117 158h6M117 130h6M117 102h6M117 74h6M117 46h6" fill="none" stroke="currentColor" stroke-opacity=".45"/>
              <circle cx="148" cy="130" r="84" fill="none" stroke="var(--accent)" stroke-width="2"/><circle cx="120" cy="158" r="28" fill="none" stroke="var(--accent)" stroke-width="2"/>
              <line x1="148" y1="130" x2="232" y2="130" stroke="currentColor" stroke-opacity=".7" stroke-dasharray="3 3"/><line x1="120" y1="158" x2="92" y2="158" stroke="currentColor" stroke-opacity=".7" stroke-dasharray="3 3"/>
              <g fill="var(--accent)"><circle cx="232" cy="130" r="3"/><circle cx="64" cy="130" r="3"/><circle cx="148" cy="46" r="3"/><circle cx="148" cy="214" r="3"/><circle cx="120" cy="186" r="3"/><circle cx="120" cy="130" r="3"/></g>
              <g fill="currentColor"><circle cx="148" cy="130" r="2.5"/><circle cx="120" cy="158" r="2.5"/></g>
              <text x="178" y="94" font-size="17" font-weight="700" fill="var(--accent)">B</text>
              <g fill="currentColor" font-size="11.5"><text x="294" y="190">Re</text><text x="114" y="28" text-anchor="end">Im</text><text x="152" y="145">1 + 2i</text><text x="190" y="125">3</text><text x="126" y="162">i</text><text x="103" y="154">1</text><text x="237" y="126">4 + 2i</text><text x="59" y="126" text-anchor="end">−2 + 2i</text><text x="153" y="41">1 + 5i</text><text x="153" y="229">1 − i</text><text x="124" y="200">0</text><text x="114" y="126" text-anchor="end">2i</text></g></svg>
            <br>Getönt: \(B\). Beide Kreislinien gehören dazu, das Innere des kleinen Kreises fehlt. Der Punkt \(0\) liegt auf \(K_1\), gehört also zu \(B\).` }
      ],
      fazit:R`Also ist \(B\) die Kreisscheibe um \(1+2\mathrm i\) mit Radius \(3\) (mit Rand), aus der das Innere des Kreises um \(\mathrm i\) mit Radius \(1\) herausgenommen ist; beide Kreislinien gehören zu \(B\).`,
      merk:R`\(|z-a|\) = Abstand zu \(a\): \(\le r\) Scheibe, \(\ge r\) Äußeres — jeweils mit Rand. \(\land\) = Schnitt. Mittelpunkt aus \(|z-(\dots)|\) ablesen.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h5a2"] = {
  tools:["substitution","pq","kompl"],
  kern:R`\(z\) kommt nur als \(z^2\) und \(z^4=(z^2)^2\) vor — die Gleichung ist eine <b>quadratische Gleichung in \(w=z^2\)</b>.
    Erst \(w\) ausrechnen, dann für jedes \(w\) die Gleichung \(z^2=w\) lösen; in \(\mathbb C\) hat sie auch für negatives \(w\) zwei Lösungen.`,
  ergebnis:R`Vier Lösungen, alle auf der imaginären Achse und symmetrisch zum Ursprung:
    \[z\in\{\,\mathrm i,\ -\mathrm i,\ \mathrm i\sqrt5,\ -\mathrm i\sqrt5\,\}\]
    Dazu passt die Zerlegung \(z^4+6z^2+5=(z^2+1)(z^2+5)\).`,
  fallen:[
    R`Bei \(w=-1\) und \(w=-5\) aufhören: Das sind Werte von \(z^2\), noch keine Lösungen — die Rücksubstitution \(z^2=w\) fehlt dann.`,
    R`„\(z^2=-5\) hat keine Lösung“ stimmt nur in \(\mathbb R\). In \(\mathbb C\) gibt es zwei: \(z=\pm\mathrm i\sqrt5\), denn \((\mathrm i\sqrt5)^2=\mathrm i^2\cdot5=-5\). Nicht \(\sqrt{-5}\) schreiben — das Wurzelzeichen ist nur für reelle Zahlen \(\ge0\) erklärt.`,
    R`Pro Wert von \(w\) nur <b>eine</b> Lösung von \(z^2=w\) angeben (etwa nur \(z=\mathrm i\)). Jede der beiden Gleichungen \(z^2=w\) hat zwei Lösungen — insgesamt vier.`
  ],
  teile:{
    "":{ t:"Substitution, dann p-q-Formel", pz:["substitution","pq","kompl"],
      idee:R`Setze \(w:=z^2\). Dann wird aus der Gleichung vierten Grades die quadratische Gleichung \(w^2+6w+5=0\).
        Die p-q-Formel liefert \(w\), und dieselbe Formel (mit \(p=0\)) löst danach \(z^2=w\).`,
      schritte:[
        { h:"Substituieren", w:["substitution"],
          b:R`Alles auf eine Seite: \(z^4+6z^2+5=0\). Mit \(w:=z^2\) ist \(z^4=(z^2)^2=w^2\), also
            \[w^2+6w+5=0.\]
            \(z\) löst die Ausgangsgleichung genau dann, wenn \(w=z^2\) diese Gleichung löst.` },
        { h:R`Quadratische Gleichung in \(w\)`, w:["pq"],
          b:R`p-q-Formel mit \(p=6\), \(q=5\): \(D=\big(\tfrac p2\big)^2-q=9-5=4\ge0\), also
            \[w=-\tfrac p2\pm\sqrt D=-3\pm2,\]
            das heißt \(w_1=-1\) und \(w_2=-5\). Kontrolle: \((w+1)(w+5)=w^2+6w+5\) ✓` },
        { h:R`Zurück: \(z^2=-1\)`, w:["pq","kompl"],
          b:R`\(z^2+1=0\) ist wieder quadratisch, mit \(p=0\), \(q=1\): \(D=0-1=-1 < 0\), also
            \[z=\pm\,\mathrm i\sqrt{-D}=\pm\,\mathrm i.\]
            Kontrolle: \((\pm\mathrm i)^2=\mathrm i^2=-1\) ✓` },
        { h:R`Zurück: \(z^2=-5\)`, w:["pq","kompl"],
          b:R`\(z^2+5=0\) mit \(p=0\), \(q=5\): \(D=0-5=-5 < 0\), also
            \[z=\pm\,\mathrm i\sqrt{-D}=\pm\,\mathrm i\sqrt5.\]
            Kontrolle: \((\pm\mathrm i\sqrt5)^2=\mathrm i^2\cdot5=-5\) ✓` },
        { h:"Probe am Original",
          b:R`Für \(z=\pm\mathrm i\): \(z^2=-1\), \(z^4=(z^2)^2=1\), also \(z^4+6z^2=1-6=-5\) ✓<br>
            Für \(z=\pm\mathrm i\sqrt5\): \(z^2=-5\), \(z^4=25\), also \(z^4+6z^2=25-30=-5\) ✓<br>
            Es fehlt auch keine Lösung: \(z^4+6z^2+5=(z^2+1)(z^2+5)=(z-\mathrm i)(z+\mathrm i)(z-\mathrm i\sqrt5)(z+\mathrm i\sqrt5)\), und ein Produkt komplexer Zahlen ist nur dann \(0\), wenn einer der Faktoren \(0\) ist.` }
      ],
      fazit:R`Also hat die Gleichung genau die vier Lösungen \(z_1=\mathrm i\), \(z_2=-\mathrm i\), \(z_3=\mathrm i\sqrt5\), \(z_4=-\mathrm i\sqrt5\).`,
      merk:R`\(w=z^2\): \(w^2+6w+5=0\Rightarrow w=-3\pm2\in\{-1,-5\}\). Dann \(z^2=-1\Rightarrow z=\pm\mathrm i\) und \(z^2=-5\Rightarrow z=\pm\mathrm i\sqrt5\) — vier Lösungen.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h5a3"] = {
  tools:["komplmult","koerper","kompl"],
  kern:R`Das Produkt in \(\mathbb C\) ist über reelle Zahlen definiert: \((x+yi)(u+vi)=(xu-yv)+(xv+yu)\,i\).
    Deshalb vererbt sich die Assoziativität von \(\mathbb R\) auf \(\mathbb C\) — man muss nur beide Seiten ausrechnen und vergleichen.`,
  fallen:[
    R`Nicht mit Rechenregeln in \(\mathbb C\) argumentieren („Klammern darf man umsetzen“) — genau das ist die Behauptung. Erlaubt sind nur die Definition des Produkts und die Rechenregeln in \(\mathbb R\).`,
    R`Vorzeichen: Der Realteil des Produkts ist \(xu-yv\) (Minus!), der Imaginärteil \(xv+yu\). Die Klammern \((ac-bd)\) und \((ad+bc)\) immer als Ganzes einsetzen.`,
    R`Am Ende Real- <b>und</b> Imaginärteil vergleichen — nur den Realteil zu prüfen, reicht nicht.`
  ],
  teile:{
    "":{ t:"Beide Seiten ausrechnen", pz:["komplmult","koerper","kompl"],
      idee:R`Beide Seiten mit der <b>Definition</b> des Produkts ausrechnen (je zweimal anwenden) und die Klammern mit den Rechenregeln in \(\mathbb R\) auflösen.
        Dann stehen links und rechts derselbe Realteil und derselbe Imaginärteil.`,
      schritte:[
        { h:"Produkt-Definition", w:["komplmult"],
          b:R`Für \(x,y,u,v\in\mathbb R\) ist das Produkt in \(\mathbb C\) <b>definiert</b> durch
            \[(x+yi)\cdot(u+vi)=(xu-yv)+(xv+yu)\,i\]
            Merkhilfe: formal ausmultiplizieren und \(i^2=-1\) einsetzen. Realteil \(xu-yv\) und Imaginärteil \(xv+yu\) sind wieder reelle Zahlen.` },
        { h:R`Links: \((z_1z_2)\,z_3\)`, w:["komplmult","koerper"],
          b:R`Seien \(a,b,c,d,e,f\in\mathbb R\) beliebig und \(z_1=a+bi\), \(z_2=c+di\), \(z_3=e+fi\).<br>
            Zuerst die innere Klammer: \(z_1z_2=(a+bi)(c+di)=(ac-bd)+(ad+bc)\,i\).
            Dann die Definition noch einmal, mit \(x=ac-bd\), \(y=ad+bc\), \(u=e\), \(v=f\):<br>
            <b>Realteil</b>
            \[xu-yv=(ac-bd)e-(ad+bc)f=ace-bde-adf-bcf\]
            <b>Imaginärteil</b>
            \[xv+yu=(ac-bd)f+(ad+bc)e=acf-bdf+ade+bce\]
            Benutzt wurden nur Rechenregeln in \(\mathbb R\): das Distributivgesetz und die Assoziativität der Multiplikation — Dreierprodukte wie \((ac)e=a(ce)=ace\) brauchen deshalb keine Klammern.` },
        { h:R`Rechts: \(z_1\,(z_2z_3)\)`, w:["komplmult","koerper"],
          b:R`Zuerst die innere Klammer: \(z_2z_3=(c+di)(e+fi)=(ce-df)+(cf+de)\,i\).
            Dann die Definition mit \(x=a\), \(y=b\), \(u=ce-df\), \(v=cf+de\):<br>
            <b>Realteil</b>
            \[xu-yv=a(ce-df)-b(cf+de)=ace-adf-bcf-bde\]
            <b>Imaginärteil</b>
            \[xv+yu=a(cf+de)+b(ce-df)=acf+ade+bce-bdf\]` },
        { h:"Vergleichen", w:["koerper","kompl"],
          b:R`Realteil: links \(ace-bde-adf-bcf\), rechts \(ace-adf-bcf-bde\) — dieselben vier Summanden.<br>
            Imaginärteil: links \(acf-bdf+ade+bce\), rechts \(acf+ade+bce-bdf\) — ebenfalls dieselben vier.<br>
            Die Reihenfolge der Summanden ist in \(\mathbb R\) egal (Addition kommutativ). Zwei komplexe Zahlen mit gleichem Real- und gleichem Imaginärteil sind gleich.` }
      ],
      fazit:R`Also gilt \((z_1\cdot z_2)\cdot z_3=z_1\cdot(z_2\cdot z_3)\) für alle \(z_1,z_2,z_3\in\mathbb C\). \(\square\)`,
      merk:R`Beide Seiten mit \((x+yi)(u+vi)=(xu-yv)+(xv+yu)\,i\) ausrechnen — beide Male kommt \((ace-adf-bcf-bde)+(acf+ade+bce-bdf)\,i\) heraus.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h5a4"] = {
  tools:["konvdef","ukette","archimedes"],
  kern:R`Ein ε-N-Beweis hat immer dieselben drei Züge: den Abstand \(\big|a_n-\frac13\big|\) ausrechnen, ihn großzügig durch \(\frac1n\) nach oben abschätzen
    und dann \(N\) mit Archimedes so wählen, dass \(\frac1N < \varepsilon\) ist.`,
  ergebnis:R`\(\Big|\dfrac{n^2-1}{3n^2+1}-\dfrac13\Big|=\dfrac{4}{9n^2+3} < \dfrac1n\) für alle \(n\ge1\). Zu \(\varepsilon>0\) passt daher jedes \(N\in\mathbb N\) mit \(N>\dfrac1\varepsilon\).`,
  fallen:[
    R`Nicht mit „\(n^2\) kürzen, \(\frac1{n^2}\to0\)“ argumentieren: Verlangt ist ausdrücklich die Definition. Ein Beweis über Grenzwertsätze beantwortet die Aufgabe nicht — auch wenn er den richtigen Grenzwert liefert.`,
    R`Reihenfolge einhalten: Erst wird \(\varepsilon>0\) <b>beliebig</b> vorgegeben, dann \(N\) dazu gewählt. \(N\) darf von \(\varepsilon\) abhängen, aber nicht von \(n\).`,
    R`Die Abschätzung \(\frac{4}{9n^2+3} < \frac1n\) gilt erst ab \(n\ge1\) (für \(n=0\) ist \(\frac1n\) nicht definiert) — deshalb \(N\ge1\) sicherstellen.`,
    R`Hauptnenner und Minusklammer sauber hinschreiben: Der Nenner ist \(3(3n^2+1)=9n^2+3\) (nicht \(3(n^2-1)\)), und im Zähler steht \(-(3n^2+1)=-3n^2-1\) (nicht \(-3n^2+1\)). Eine falsche Zwischenzeile bleibt falsch, auch wenn am Ende \(\frac{4}{9n^2+3}\) dasteht.`
  ],
  teile:{
    "":{ t:"Grenzwert per ε-N-Definition", pz:["konvdef","ukette","archimedes"],
      idee:R`Den Abstand \(\big|a_n-\frac13\big|\) auf einen Bruch bringen und nach oben durch \(\frac1n\) abschätzen.
        Archimedes liefert dann ein \(N\) mit \(\frac1N < \varepsilon\) — ab diesem \(N\) liegt jedes Folgenglied näher als \(\varepsilon\) an \(\frac13\).`,
      schritte:[
        { h:"Was zu zeigen ist", w:["konvdef"],
          b:R`Setze \(a_n:=\dfrac{n^2-1}{3n^2+1}\). Der Nenner ist \(3n^2+1\ge1>0\), also ist \(a_n\) für jedes \(n\in\mathbb N\) definiert.<br>
            Zu zeigen: Zu jedem \(\varepsilon>0\) gibt es ein \(N\in\mathbb N\) mit \(\big|a_n-\frac13\big| < \varepsilon\) für alle \(n\ge N\).` },
        { h:"Abstand ausrechnen",
          b:R`Auf den Hauptnenner \(3(3n^2+1)=9n^2+3\) bringen:
            \[\Big|a_n-\frac13\Big|=\Big|\frac{3(n^2-1)-(3n^2+1)}{3(3n^2+1)}\Big|=\Big|\frac{-4}{9n^2+3}\Big|=\frac{4}{9n^2+3}\]
            Zähler ausführlich: \(3(n^2-1)-(3n^2+1)=3n^2-3-3n^2-1=-4\) — die Minusklammer dreht beide Vorzeichen um. Die Rechnung gilt für jedes \(n\in\mathbb N\).` },
        { h:"Nach oben abschätzen", w:["ukette"],
          b:R`Für alle \(n\ge1\) gilt
            \[\frac{4}{9n^2+3} < \frac{4}{9n^2} < \frac{1}{n^2}\le\frac1n\]
            Begründung der Reihe nach: Nenner verkleinert (\(9n^2+3>9n^2>0\)), dann \(\frac49 < 1\), dann \(n^2\ge n\) wegen \(n\ge1\).` },
        { h:R`\(N\) wählen`, w:["archimedes"],
          b:R`Sei \(\varepsilon>0\) beliebig. Nach dem Satz von Archimedes gibt es ein \(N\in\mathbb N\) mit \(N>\dfrac1\varepsilon\).
            Wegen \(\frac1\varepsilon>0\) ist \(N\ge1\), und Umstellen ergibt \(\dfrac1N < \varepsilon\).` },
        { h:R`Prüfen für \(n\ge N\)`, w:["konvdef"],
          b:R`Sei \(n\ge N\). Dann ist \(n\ge1\) und \(\frac1n\le\frac1N\), also
            \[\Big|a_n-\frac13\Big|=\frac{4}{9n^2+3} < \frac1n\le\frac1N < \varepsilon\]` }
      ],
      fazit:R`Also gibt es zu jedem \(\varepsilon>0\) ein passendes \(N\), und nach Definition gilt \(\displaystyle\lim_{n\to\infty}\frac{n^2-1}{3n^2+1}=\frac13\). \(\square\)`,
      merk:R`Abstand ausrechnen: \(\frac{4}{9n^2+3}\) → grob abschätzen: \( < \frac1n\) → Archimedes: \(N>\frac1\varepsilon\). Fertig ist der ε-N-Beweis.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h6a1"] = {
  tools:["fallunterscheidung","potmono","bernoulli","quetsch","grenzwertsaetze","archimedes","monokonv","indexshift"],
  kern:R`Beide Grenzwerte holt man über ein Kriterium statt über \(\varepsilon\)-\(N\): In (a) macht die Bernoulli-Ungleichung aus dem Abstand
    \(\sqrt[n]{a}-1\) eine Nullfolge zum Einquetschen. In (b) liefert die Rekursion \(x_{n+1}=\frac{a}{n+1}\,x_n\) erst die Monotonie (Existenz) und dann den Grenzwert.`,
  ergebnis:R`Für jedes \(a>0\): \(\lim_{n\to\infty}\sqrt[n]{a}=1\) und \(\lim_{n\to\infty}\dfrac{a^n}{n!}=0\).`,
  fallen:[
    R`(a): Für \(a < 1\) ist \(x_n=\sqrt[n]{a}-1\) negativ; Bernoulli gibt dann nur \(x_n\le\frac{a-1}{n}\), aber keine untere Schranke. Deshalb der Umweg über \(\frac1a\).`,
    R`(b): Für \(a>1\) fällt die Folge nicht von Anfang an (für \(a=10\) wächst sie bis \(n=9\)). Für \(x_n=\frac{a^n}{n!}\) gilt \(x_{n+1} < x_n\) genau dann, wenn \(n+1>a\); mit einem \(n_0>a\) ist man auf der sicheren Seite — das genügt, weil endlich viele Glieder keine Rolle spielen.`,
    R`(b): Erst die Existenz von \(x^*\) zeigen, dann in die Rekursion einsetzen. „Fallend und \(\ge0\)“ allein liefert nur Konvergenz, nicht den Grenzwert \(0\) (Beispiel: \(1+\frac1n\to1\)).`
  ],
  teile:{
    "(a)":{ t:"Bernoulli und Einquetschen", pz:["fallunterscheidung","potmono","bernoulli","quetsch","grenzwertsaetze"],
      idee:R`Für \(a\ge1\) schreibt man \(\sqrt[n]{a}=1+x_n\) mit \(x_n\ge0\); die Bernoulli-Ungleichung quetscht \(x_n\) zwischen \(0\) und \(\frac{a-1}{n}\) ein.
        Für \(a < 1\) wendet man das auf \(\frac1a>1\) an und bildet den Kehrwert.`,
      schritte:[
        { h:R`Fall \(a\ge1\): Wurzel \(\ge1\)`, w:["fallunterscheidung","potmono"],
          b:R`Sei \(n\in\mathbb N^*\). Nach Definition ist \(\sqrt[n]{a}\ge0\). Wäre \(\sqrt[n]{a} < 1\), also \(0\le\sqrt[n]{a} < 1\), so folgte aus der Monotonie der Potenz \(a=\big(\sqrt[n]{a}\big)^n < 1^n=1\) — Widerspruch zu \(a\ge1\).
            Also ist \(x_n:=\sqrt[n]{a}-1\ge0\).` },
        { h:"Bernoulli anwenden", w:["bernoulli"],
          b:R`Wegen \(x_n\ge0>-1\) ist die Bernoulli-Ungleichung anwendbar. Mit \(\sqrt[n]{a}=1+x_n\) gilt
            \[a=(1+x_n)^n\ge1+n\,x_n\]
            Nach \(x_n\) auflösen (\(n\ge1\)): \(\ 0\le x_n\le\dfrac{a-1}{n}\) für alle \(n\in\mathbb N^*\).` },
        { h:"Einquetschen", w:["quetsch"],
          b:R`Es gilt \(\frac{a-1}{n}=(a-1)\cdot\frac1n\to0\), denn \(\frac1n\to0\). Links steht die konstante Folge \(0\), rechts eine Nullfolge:
            Nach dem Quetschlemma ist \(x_n\to0\), also \(\sqrt[n]{a}=1+x_n\to1\).` },
        { h:R`Fall \(a < 1\): Kehrwert`,
          b:R`Setze \(b:=\frac1a>1\). Nach dem ersten Fall gilt \(\sqrt[n]{b}\to1\). Außerdem ist \(\sqrt[n]{a}=\dfrac{1}{\sqrt[n]{b}}\):
            Die rechte Seite ist positiv und erfüllt \(\Big(\dfrac{1}{\sqrt[n]{b}}\Big)^n=\dfrac1b=a\) — und die \(n\)-te Wurzel ist die einzige positive Lösung von \(x^n=a\).` },
        { h:"Grenzwertsatz für Quotienten", w:["grenzwertsaetze"],
          b:R`Der Nenner erfüllt \(\sqrt[n]{b}\ge1\) (also \(\ne0\)) und hat den Grenzwert \(1\ne0\). Damit
            \[\sqrt[n]{a}=\frac{1}{\sqrt[n]{b}}\to\frac11=1\]` }
      ],
      fazit:R`Also gilt \(\sqrt[n]{a}\to1\) für jedes \(a>0\). \(\square\)`,
      merk:R`\(a\ge1\): \(x_n=\sqrt[n]{a}-1\ge0\) und Bernoulli \(a=(1+x_n)^n\ge1+n\,x_n\) geben \(0\le x_n\le\frac{a-1}{n}\to0\). Für \(a < 1\): \(\sqrt[n]{a}=1\big/\sqrt[n]{1/a}\to1\).` },
    "(b)":{ t:"Monoton fallend, dann Rekursion", pz:["archimedes","monokonv","indexshift","grenzwertsaetze"],
      idee:R`Jedes Glied entsteht aus dem vorigen durch den Faktor \(\frac{a}{n+1}\), der ab \(n_0>a\) kleiner als \(1\) ist: Die Folge fällt und bleibt positiv, also konvergiert sie (Monotoniekriterium).
        Der Grenzübergang in der Rekursion erzwingt dann \(x^*=0\).`,
      schritte:[
        { h:"Rekursion aufstellen",
          b:R`Setze \(x_n:=\dfrac{a^n}{n!}\). Wegen \(a>0\) ist \(x_n>0\), und
            \[x_{n+1}=\frac{a^{n+1}}{(n+1)!}=\frac{a}{n+1}\cdot\frac{a^n}{n!}=\frac{a}{n+1}\cdot x_n\]` },
        { h:R`\(n_0\) wählen`, w:["archimedes"],
          b:R`Nach Archimedes gibt es \(n_0\in\mathbb N\) mit \(n_0>a\). Für alle \(n\ge n_0\) ist dann \(n+1>a\), also \(0 < \frac{a}{n+1} < 1\).
            Multiplizieren mit \(x_n>0\) ergibt
            \[x_n>\frac{a}{n+1}\cdot x_n=x_{n+1}>0\]` },
        { h:"Grenzwert existiert", w:["monokonv","indexshift"],
          b:R`Ab \(n_0\) ist \((x_n)\) streng monoton fallend und durch \(0\) nach unten beschränkt. Nach dem Monotoniekriterium konvergiert \((x_n)_{n\ge n_0}\);
            die endlich vielen Glieder davor ändern daran nichts. Also existiert \(x^*:=\lim_{n\to\infty}x_n\in\mathbb R\).` },
        { h:"Grenzwert bestimmen", w:["indexshift","grenzwertsaetze"],
          b:R`Auch die verschobene Folge erfüllt \(x_{n+1}\to x^*\), und \(\frac{a}{n+1}=a\cdot\frac1{n+1}\to a\cdot0=0\). Grenzübergang in der Rekursion (Grenzwertsatz für Produkte):
            \[x^*=\lim_{n\to\infty}x_{n+1}=\lim_{n\to\infty}\Big(\frac{a}{n+1}\cdot x_n\Big)=\lim_{n\to\infty}\frac{a}{n+1}\cdot\lim_{n\to\infty}x_n=0\cdot x^*=0\]` }
      ],
      fazit:R`Also gilt \(\dfrac{a^n}{n!}\to0\) für jedes \(a>0\). \(\square\)`,
      merk:R`\(x_{n+1}=\frac{a}{n+1}\,x_n\): ab \(n_0>a\) fallend und \(>0\), also konvergent — und aus der Rekursion folgt \(x^*=0\cdot x^*=0\).` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h6a2"] = {
  tools:["konvdef","epswahl","komplbetrag","ukette","betrag"],
  kern:R`Nullfolge heißt: \(|a_n|\) wird kleiner als <b>jede</b> Toleranz. In (a) gleicht man die Schranke \(C\) von \((b_n)\) aus,
    indem man von \((a_n)\) die schärfere Toleranz \(\varepsilon/C\) verlangt. In (b) ist der Abstand zur \(0\) beide Male dieselbe Zahl \(|a_n|\).`,
  fallen:[
    R`In (a) <b>nicht</b> den Grenzwertsatz für Produkte benutzen: Er verlangt, dass auch \((b_n)\) konvergiert — eine beschränkte Folge wie \(b_n=(-1)^n\) tut das nicht.`,
    R`Nicht durch die Schranke teilen, ohne \(C>0\) zu sichern: Für \(b_n=0\) wäre \(M=0\) eine Schranke. Deshalb \(C:=M+1\).`,
    R`(b) gilt nur für den Grenzwert \(0\): Für \(a_n=(-1)^n\) konvergiert \(|a_n|=1\) gegen \(1\), aber \((a_n)\) divergiert.`
  ],
  teile:{
    "(a)":{ t:"Nullfolge mal beschränkt", pz:["konvdef","epswahl","komplbetrag","ukette"],
      idee:R`\((b_n)\) hat eine Schranke \(C>0\). Verlangt man von der Nullfolge \((a_n)\) die schärfere Toleranz \(\varepsilon/C\),
        dann ist \(|a_nb_n|=|a_n|\,|b_n|\) kleiner als \(\varepsilon\).`,
      schritte:[
        { h:"Schranke festhalten",
          b:R`Beschränkt heißt: Es gibt ein \(M\ge0\) mit \(|b_n|\le M\) für alle \(n\in\mathbb N\). Setze \(C:=M+1\).
            Dann gilt \(|b_n|\le C\) für alle \(n\) und \(C>0\) — durch \(C\) darf man also teilen (auch falls \(M=0\)).` },
        { h:"Ziel aufschreiben", w:["konvdef"],
          b:R`Zu zeigen: Zu jedem \(\varepsilon>0\) gibt es ein \(N\in\mathbb N\) mit \(|a_nb_n-0| < \varepsilon\) für alle \(n\ge N\).` },
        { h:R`Toleranz \(\varepsilon/C\)`, w:["epswahl"],
          b:R`Sei \(\varepsilon>0\). Dann ist auch \(\frac{\varepsilon}{C}>0\). Weil \((a_n)\) eine Nullfolge ist,
            gibt es ein \(N\in\mathbb N\) mit \(|a_n-0|=|a_n| < \frac{\varepsilon}{C}\) für alle \(n\ge N\).` },
        { h:"Abschätzen", w:["komplbetrag","ukette"],
          b:R`Für alle \(n\ge N\) gilt
            \[|a_nb_n-0|=|a_n|\,|b_n|\le|a_n|\cdot C < \frac{\varepsilon}{C}\cdot C=\varepsilon\]
            Benutzt: \(|zw|=|z|\,|w|\) in \(\mathbb C\); dann \(|b_n|\le C\) und \(|a_n|\ge0\); dann \(|a_n| < \frac{\varepsilon}{C}\) und \(C>0\).` }
      ],
      fazit:R`Also ist \((a_n\cdot b_n)_{n\in\mathbb N}\) eine Nullfolge. \(\square\)`,
      merk:R`Schranke \(|b_n|\le C\) mit \(C>0\), Toleranz \(\varepsilon/C\) für \((a_n)\): \(\ |a_nb_n|=|a_n|\,|b_n|\le C\,|a_n| < \varepsilon\).` },
    "(b)":{ t:"Betragsfolge entscheidet", pz:["konvdef","betrag"],
      idee:R`Beide Aussagen mit der ε-N-Definition ausschreiben. Der Abstand zur \(0\) ist beide Male dieselbe Zahl \(|a_n|\) —
        also steht links und rechts dieselbe Bedingung.`,
      schritte:[
        { h:"Beide Definitionen", w:["konvdef"],
          b:R`\(\lim_{n\to\infty}a_n=0\) heißt: Zu jedem \(\varepsilon>0\) gibt es ein \(N\in\mathbb N\) mit \(|a_n-0| < \varepsilon\) für alle \(n\ge N\).<br>
            \(\lim_{n\to\infty}|a_n|=0\) heißt: Zu jedem \(\varepsilon>0\) gibt es ein \(N\in\mathbb N\) mit \(\big||a_n|-0\big| < \varepsilon\) für alle \(n\ge N\).` },
        { h:"Abstände vergleichen", w:["betrag"],
          b:R`\(|a_n|\) ist eine reelle Zahl \(\ge0\), und für reelles \(x\ge0\) gilt \(|x|=x\). Also für jedes \(n\in\mathbb N\):
            \[{\big||a_n|-0\big|=\big||a_n|\big|=|a_n|=|a_n-0|}\]` },
        { h:"Richtung ⇒",
          b:R`Sei \(\lim_{n\to\infty}a_n=0\) und \(\varepsilon>0\). Wähle \(N\) mit \(|a_n-0| < \varepsilon\) für alle \(n\ge N\).
            Dann gilt für alle \(n\ge N\) auch \(\big||a_n|-0\big|=|a_n-0| < \varepsilon\). Also \(\lim_{n\to\infty}|a_n|=0\).` },
        { h:"Richtung ⇐",
          b:R`Sei \(\lim_{n\to\infty}|a_n|=0\) und \(\varepsilon>0\). Wähle \(N\) mit \(\big||a_n|-0\big| < \varepsilon\) für alle \(n\ge N\).
            Dann gilt für alle \(n\ge N\) auch \(|a_n-0|=\big||a_n|-0\big| < \varepsilon\). Also \(\lim_{n\to\infty}a_n=0\).` }
      ],
      fazit:R`Beide Richtungen gelten, also \(\lim_{n\to\infty}a_n=0\Leftrightarrow\lim_{n\to\infty}|a_n|=0\). \(\square\)`,
      merk:R`\(\big||a_n|-0\big|=|a_n|=|a_n-0|\): Beide ε-N-Bedingungen sind wörtlich dieselbe — deshalb „genau dann“.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h6a3"] = {
  tools:["induktion","kwurzel","ausklammern","bernoulli","potmono","monokonv","grenzmono","grenzwertsaetze","indexshift","umformen"],
  kern:R`Das Standardmuster für rekursive Folgen in drei Zügen: (a) untere Schranke, (b) monoton fallend — also existiert der Grenzwert,
    (c) in der Rekursion \(n\to\infty\) gehen lassen und die entstehende Gleichung für \(x_*\) lösen.`,
  ergebnis:R`\(\lim\limits_{n\to\infty}x_n=\sqrt[k]{a}\). Die Folge fällt monoton auf die Wurzel zu: \(x_0\ge x_1\ge x_2\ge\dots\ge\sqrt[k]{a}\).`,
  fallen:[
    R`In (c) den Grenzübergang erst machen, wenn die Existenz von \(x_*\) feststeht (Teil (b)) — sonst rechnet man mit einer Zahl, die es vielleicht gar nicht gibt.`,
    R`\(x_*\ne0\) begründen: Der Grenzwertsatz für Quotienten verlangt einen Nenner-Grenzwert \(\ne0\). Das liefert \(x_*\ge\sqrt[k]{a}>0\) aus Teil (a).`,
    R`Aus \(x_{n+1}^{k}\ge a\) folgt \(x_{n+1}\ge\sqrt[k]{a}\) nur zusammen mit \(x_{n+1}>0\) — für \(a=1\) und gerades \(k\) ist zum Beispiel \((-2)^{k}\ge1\), aber \(-2 < 1=\sqrt[k]{1}\).`
  ],
  teile:{
    "(a)":{ t:"Untere Schranke per Induktion", pz:["induktion","kwurzel","ausklammern","bernoulli","potmono"],
      idee:R`Induktion über \(n\). Im Schritt \(x_n\) ausklammern: \(x_{n+1}=x_n\,(1+h)\). Die Bernoulli-Ungleichung macht daraus
        \(x_{n+1}^{k}\ge a\), und die Monotonie der Potenz liefert \(x_{n+1}\ge\sqrt[k]{a}\).`,
      schritte:[
        { h:"n = 0", tag:"IA", w:["induktion","kwurzel"],
          b:R`Für \(n\in\mathbb N\) sei \(A(n)\) die Aussage \(x_n\ge\sqrt[k]{a}>0\). Nach Voraussetzung ist \(x_0>\sqrt[k]{a}\), also erst recht \(x_0\ge\sqrt[k]{a}\). Außerdem ist \(\sqrt[k]{a}>0\): Nach Definition ist \(\sqrt[k]{a}\ge0\),
            und \(\sqrt[k]{a}=0\) hieße \(a=0^k=0\) — im Widerspruch zu \(a>0\). Also gilt \(A(0)\). ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein beliebiges, festes \(n\in\mathbb N\) gelte \(A(n)\), also \(x_n\ge\sqrt[k]{a}>0\). Insbesondere ist \(x_n\ne0\), also ist \(x_{n+1}\) wohldefiniert. Zu zeigen ist \(A(n+1)\): \(x_{n+1}\ge\sqrt[k]{a}>0\).` },
        { h:R`\(x_n\) ausklammern`, tag:"IS", w:["ausklammern"],
          b:R`\[x_{n+1}=\frac{x_n}{k}\Big(k-1+\frac{a}{x_n^{k}}\Big)=x_n\,(1+h)\]
            mit \(h:=\dfrac1k\Big(\dfrac{a}{x_n^{k}}-1\Big)\). Nach IV ist \(x_n>0\), also \(\dfrac{a}{x_n^{k}}>0\) und damit \(h>-\dfrac1k\ge-1\) (denn \(k\ge1\)).
            Damit ist Bernoulli anwendbar, und wegen \(1+h>0\), \(x_n>0\) ist auch \(x_{n+1}=x_n\,(1+h)>0\).` },
        { h:"Bernoulli anwenden", tag:"IS", w:["bernoulli"],
          b:R`Es ist \(1+k\,h=\dfrac{a}{x_n^{k}}\) und \(x_n^{k}>0\). Also
            \[x_{n+1}^{k}=x_n^{k}\,(1+h)^{k}\ge x_n^{k}\,(1+k\,h)=x_n^{k}\cdot\frac{a}{x_n^{k}}=a\]` },
        { h:"Zurück zur Wurzel", tag:"IS", w:["potmono"],
          b:R`Wäre \(0 < x_{n+1} < \sqrt[k]{a}\), so gäbe die Monotonie der Potenz \(x_{n+1}^{k} < \big(\sqrt[k]{a}\big)^{k}=a\) —
            im Widerspruch zum vorigen Schritt. Da \(x_{n+1}>0\) ist, bleibt nur \(x_{n+1}\ge\sqrt[k]{a}>0\).` }
      ],
      fazit:R`Nach dem Prinzip der vollständigen Induktion gilt \(A(n)\) für alle \(n\in\mathbb N\), das heißt \(x_n\ge\sqrt[k]{a}>0\) für alle \(n\in\mathbb N\). \(\square\)`,
      merk:R`\(x_{n+1}=x_n\,(1+h)\) mit \(1+k\,h=\dfrac{a}{x_n^{k}}\) → Bernoulli: \(x_{n+1}^{k}\ge a\) → Monotonie der Potenz: \(x_{n+1}\ge\sqrt[k]{a}\).` },
    "(b)":{ t:"Monoton fallend und beschränkt", pz:["potmono","monokonv"],
      idee:R`Die Differenz \(x_{n+1}-x_n\) auf einen Bruch bringen: Wegen (a) ist sie \(\le0\). Monoton fallend und nach unten beschränkt —
        das Monotoniekriterium liefert den Grenzwert.`,
      schritte:[
        { h:"Differenz bilden",
          b:R`Nach (a) ist \(x_n>0\), alle Nenner sind also \(\ne0\):
            \[x_{n+1}-x_n=\frac{(k-1)\,x_n}{k}+\frac{a}{k\,x_n^{k-1}}-x_n=\frac{a}{k\,x_n^{k-1}}-\frac{x_n}{k}=\frac{a-x_n^{k}}{k\,x_n^{k-1}}\]` },
        { h:"Vorzeichen ablesen", w:["potmono"],
          b:R`Zähler: Aus \(x_n\ge\sqrt[k]{a}\ge0\) (Teil (a)) folgt mit der Monotonie der Potenz \(x_n^{k}\ge\big(\sqrt[k]{a}\big)^{k}=a\),
            also \(a-x_n^{k}\le0\). Nenner: \(k\,x_n^{k-1}>0\). Somit \(x_{n+1}-x_n\le0\), das heißt
            \[x_{n+1}\le x_n\quad\text{für alle }n\in\mathbb N.\]
            Die Folge ist monoton fallend.` },
        { h:"Nach unten beschränkt",
          b:R`Teil (a): \(x_n\ge\sqrt[k]{a}\) für alle \(n\in\mathbb N\). Also ist \(\sqrt[k]{a}\) eine untere Schranke.` },
        { h:"Monotoniekriterium", w:["monokonv"],
          b:R`Eine monoton fallende, nach unten beschränkte reelle Folge konvergiert. Also existiert
            \[{x_*=\lim_{n\to\infty}x_n=\inf\{x_n:\ n\in\mathbb N\}.}\]` }
      ],
      fazit:R`Also existiert der Grenzwert \(x_*\). \(\square\)`,
      merk:R`\(x_{n+1}-x_n=\dfrac{a-x_n^{k}}{k\,x_n^{k-1}}\le0\) wegen (a) → fallend + nach unten beschränkt → Monotoniekriterium.` },
    "(c)":{ t:"Grenzwert aus der Rekursion", pz:["grenzmono","grenzwertsaetze","indexshift","umformen","kwurzel"],
      idee:R`In der Rekursionsgleichung auf beiden Seiten \(n\to\infty\) gehen lassen. Übrig bleibt eine Gleichung für \(x_*\),
        und deren einzige positive Lösung ist \(\sqrt[k]{a}\).`,
      schritte:[
        { h:R`\(x_*>0\) sichern`, w:["grenzmono"],
          b:R`Aus \(x_n\ge\sqrt[k]{a}\) für alle \(n\) (Teil (a), Vergleich mit der konstanten Folge \(\sqrt[k]{a}\)) folgt für den Grenzwert
            \(x_*\ge\sqrt[k]{a}>0\). Insbesondere ist \(x_*\ne0\) — das braucht gleich der Quotient.` },
        { h:"Rechte Seite", w:["grenzwertsaetze"],
          b:R`\(x_n^{k-1}\to x_*^{k-1}\) (Produkt von \(k-1\) Faktoren \(x_n\); für \(k=1\) die konstante Folge \(1\)), und \(x_*^{k-1}\ne0\).
            Mit den Grenzwertsätzen für Quotient, Summe und Produkt:
            \[\frac1k\Big((k-1)\,x_n+\frac{a}{x_n^{k-1}}\Big)\ \longrightarrow\ \frac1k\Big((k-1)\,x_*+\frac{a}{x_*^{k-1}}\Big)\]` },
        { h:"Linke Seite", w:["indexshift"],
          b:R`\((x_{n+1})\) hat denselben Grenzwert wie \((x_n)\): \(x_{n+1}\to x_*\). Links und rechts steht dieselbe Folge,
            und der Grenzwert einer Folge ist eindeutig:
            \[x_*=\frac1k\Big((k-1)\,x_*+\frac{a}{x_*^{k-1}}\Big)\]` },
        { h:"Gleichung auflösen", w:["umformen"],
          b:R`Mit \(k\) multiplizieren und \((k-1)\,x_*\) abziehen: \(x_*=\dfrac{a}{x_*^{k-1}}\). Mit \(x_*^{k-1}\ne0\) multiplizieren:
            \[x_*^{k}=a\]` },
        { h:"Wurzel erkennen", w:["kwurzel"],
          b:R`\(x_*\) ist eine Zahl \(\ge0\) mit \(x_*^{k}=a\). Davon gibt es genau eine, nämlich die \(k\)-te Wurzel. Also \(x_*=\sqrt[k]{a}\).` }
      ],
      fazit:R`Also konvergiert \((x_n)\) gegen \(\sqrt[k]{a}\). \(\square\)`,
      merk:R`Erst Existenz und \(x_*\ne0\), dann in der Rekursion \(n\to\infty\): \(x_*=\frac1k\big((k-1)\,x_*+\frac{a}{x_*^{k-1}}\big)\ \Leftrightarrow\ x_*^{k}=a\).` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h6a4"] = {
  tools:["kompl","fallunterscheidung","teilfolge","hp","epswahl","grenzwertsaetze","betrag"],
  kern:R`Immer zwei Züge: (1) Die Folge nach ihrem Muster in Teilfolgen zerlegen, die konvergieren — ihre Grenzwerte sind Häufungspunkte.
    (2) Jeden anderen Punkt \(c\) ausschließen: eine \(\varepsilon\)-Umgebung von \(c\) angeben, in der höchstens endlich viele Folgenglieder liegen.`,
  ergebnis:R`<b>(a)</b> Häufungspunkte von \((a_n)\): \(\{0,\ \sqrt2,\ 2\}\)<br><b>(b)</b> Häufungspunkte von \((b_n)\): \(\{-2,\ 2\}\)`,
  fallen:[
    R`Nur die Kandidaten zu nennen reicht nicht: „Menge <b>aller</b> Häufungspunkte“ verlangt auch den Nachweis, dass jedes andere \(c\) keiner ist (\(\varepsilon\)-Umgebung mit höchstens endlich vielen Gliedern).`,
    R`In (a) ist \(|1-\mathrm i|=|1+\mathrm i|=\sqrt2\) (nicht \(0\) und nicht \(2\)): vier Fälle, aber nur drei Häufungspunkte.`,
    R`In (b) werden die Werte \(\pm2\) nie angenommen (\(b_n=\pm2+\frac1n\)) und sind trotzdem Häufungspunkte — Häufungspunkt heißt: In jeder \(\varepsilon\)-Umgebung liegen Folgenglieder zu unendlich vielen Indizes (gleichwertig: Grenzwert einer Teilfolge). Der Punkt selbst muss kein Folgenwert sein, und gezählt werden Indizes, nicht verschiedene Werte.`
  ],
  teile:{
    "(a)":{ t:"Vier Fälle, drei Werte", pz:["kompl","fallunterscheidung","teilfolge","hp","epswahl"],
      idee:R`\(\mathrm i^n\) wiederholt sich alle vier Schritte, also nimmt \(a_n\) nur die Werte \(0,\sqrt2,2\) an — jeden unendlich oft.
        Das sind die Häufungspunkte; jeder andere Punkt hat einen festen Mindestabstand zu allen Folgengliedern.`,
      schritte:[
        { h:R`Potenzen von \(\mathrm i\)`, w:["kompl"],
          b:R`\(\mathrm i^0=1,\ \ \mathrm i^1=\mathrm i,\ \ \mathrm i^2=-1,\ \ \mathrm i^3=-\mathrm i,\ \ \mathrm i^4=1\).
            Für \(n=4k+r\) mit \(k\in\mathbb N\), \(r\in\{0,1,2,3\}\) folgt \(\mathrm i^n=(\mathrm i^4)^k\cdot\mathrm i^r=\mathrm i^r\).` },
        { h:"Vier Fälle ausrechnen", w:["fallunterscheidung","kompl"],
          b:R`Mit \(|x+\mathrm iy|=\sqrt{x^2+y^2}\):
            \[{a_n=\begin{cases}|1-1|=0, & n=4k,\\ |1-\mathrm i|=\sqrt{1^2+(-1)^2}=\sqrt2, & n=4k+1,\\ |1-(-1)|=2, & n=4k+2,\\ |1+\mathrm i|=\sqrt{1^2+1^2}=\sqrt2, & n=4k+3.\end{cases}}\]
            Die Folge lautet also \(0,\ \sqrt2,\ 2,\ \sqrt2,\ 0,\ \sqrt2,\ 2,\ \sqrt2,\ \dots\)` },
        { h:"Drei Häufungspunkte", w:["teilfolge","hp"],
          b:R`Die Teilfolgen \((a_{4k})_k\), \((a_{4k+1})_k\), \((a_{4k+2})_k\) sind konstant \(0\), \(\sqrt2\), \(2\) und konvergieren daher gegen diese Werte
            (\((a_{4k+3})_k\) liefert noch einmal \(\sqrt2\)). Grenzwerte von Teilfolgen sind Häufungspunkte: \(0\), \(\sqrt2\) und \(2\).<br>Direkt mit der Definition (so in der Musterlösung): Sei \(\varepsilon>0\). Dann gilt \(|a_n-0|=0 < \varepsilon\) für alle \(n=4k\), \(|a_n-\sqrt2|=0 < \varepsilon\) für alle \(n=4k+1\) und \(|a_n-2|=0 < \varepsilon\) für alle \(n=4k+2\) (\(k\in\mathbb N\)) — jeweils für unendlich viele Indizes \(n\).` },
        { h:"Kein weiterer Punkt", w:["epswahl","hp"],
          b:R`Sei \(c\in\mathbb R\setminus\{0,\sqrt2,2\}\). Setze
            \[{\varepsilon:=\min\{|c|,\ |c-\sqrt2|,\ |c-2|\}>0.}\]
            Jedes \(a_n\) ist einer der drei Werte, also gilt \(|a_n-c|\ge\varepsilon\) für <b>alle</b> \(n\).
            Es gibt somit kein einziges \(n\) mit \(|a_n-c| < \varepsilon\) — \(c\) ist kein Häufungspunkt.` }
      ],
      fazit:R`Also ist die Menge aller Häufungspunkte von \((a_n)\) gleich \(\{0,\sqrt2,2\}\). \(\square\)`,
      merk:R`\(\mathrm i^n\) hat Periode 4 ⇒ \(a_n\in\{0,\sqrt2,2\}\), jeder Wert unendlich oft ⇒ Häufungspunkt. Anderes \(c\): \(\varepsilon\) = kleinster Abstand zu den drei Werten.` },
    "(b)":{ t:"Gerade und ungerade Indizes", pz:["teilfolge","grenzwertsaetze","hp","epswahl","betrag"],
      idee:R`Erst vereinfachen: \(b_n=2\,(-1)^n+\frac1n\). Gerade Indizes laufen gegen \(2\), ungerade gegen \(-2\).
        Jeden anderen Punkt \(c\) schließt eine kleine Umgebung aus, in der nur endlich viele Glieder liegen.`,
      schritte:[
        { h:"Vereinfachen",
          b:R`Für \(n=0\) stünde \(0\) im Nenner; die Folge ist also erst ab \(n=1\) erklärt (für Häufungspunkte sind endlich viele Glieder ohnehin egal).
            Mit \((-1)^n(-1)^n=\big((-1)^2\big)^n=1\):
            \[b_n=\frac{(-1)^n(-1)^n+2n\,(-1)^n}{n}=\frac{1+2n\,(-1)^n}{n}=\frac1n+2\,(-1)^n\]
            Probe: \(b_1=-1,\ \ b_2=\tfrac52,\ \ b_3=-\tfrac53,\ \ b_4=\tfrac94\).` },
        { h:"Zwei Teilfolgen", w:["teilfolge","grenzwertsaetze"],
          b:R`Gerade Indizes \(n=2k\) (\(k\ge1\)): \((-1)^{2k}=1\), also \(b_{2k}=2+\frac1{2k}\to2\).<br>
            Ungerade Indizes \(n=2k+1\) (\(k\ge0\)): \((-1)^{2k+1}=-1\), also \(b_{2k+1}=-2+\frac1{2k+1}\to-2\).<br>
            Begründung: \(\big(\frac1{2k}\big)_k\) und \(\big(\frac1{2k+1}\big)_k\) sind Teilfolgen der Nullfolge \(\big(\frac1n\big)_n\), also selbst Nullfolgen; dann die Summenregel der Grenzwertsätze.` },
        { h:"Zwei Häufungspunkte", w:["hp"],
          b:R`\(2\) und \(-2\) sind Grenzwerte von Teilfolgen, also Häufungspunkte von \((b_n)\).<br>Direkt mit der Definition (so in der Musterlösung): Sei \(\varepsilon>0\). Für alle \(k>\frac1{2\varepsilon}\) gilt \(|b_{2k}-2|=\frac1{2k} < \varepsilon\) und \(|b_{2k+1}-(-2)|=\frac1{2k+1} < \varepsilon\). Das sind jeweils unendlich viele Indizes.` },
        { h:"ε wählen", w:["epswahl"],
          b:R`Sei \(c\in\mathbb R\setminus\{-2,2\}\). Setze
            \[{d:=\min\{|c-2|,\ |c+2|\}>0\quad\text{und}\quad\varepsilon:=\tfrac d2.}\]
            Wegen \(\frac1n\to0\) gibt es ein \(N\ge1\) mit \(\frac1n < \varepsilon\) für alle \(n\ge N\).` },
        { h:"Abstand bleibt groß", w:["betrag"],
          b:R`Schreibe \(b_n=s_n+\frac1n\) mit \(s_n:=2\,(-1)^n\in\{-2,2\}\); dann ist \(|s_n-c|\ge d\). Für alle \(n\ge N\) liefert die umgekehrte Dreiecksungleichung
            \[|b_n-c|=\big|(s_n-c)+\tfrac1n\big|\ge|s_n-c|-\tfrac1n>d-\varepsilon=\varepsilon\]
            Nur die endlich vielen Indizes \(n < N\) können also \(|b_n-c| < \varepsilon\) erfüllen — \(c\) ist kein Häufungspunkt.` }
      ],
      fazit:R`Also ist die Menge aller Häufungspunkte von \((b_n)\) gleich \(\{-2,2\}\). \(\square\)`,
      merk:R`\(b_n=2\,(-1)^n+\frac1n\): gerade \(n\) → \(2\), ungerade \(n\) → \(-2\). Anderes \(c\): \(\varepsilon\) = halber Abstand zu \(\pm2\), dann liegen nur endlich viele Glieder in der \(\varepsilon\)-Umgebung.` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h7a1"] = {
  tools:["hp","epswahl","archimedes","konvbeschr","widerspruch","quantoren","rekkonstr","bw","limsup","quetsch"],
  kern:R`Ein einziger Häufungspunkt erzwingt allein noch keine Konvergenz: Ein Teil der Glieder kann nach \(\infty\) weglaufen (a).
    Ist die Folge aber beschränkt, geht das nicht mehr — Bolzano–Weierstraß macht aus allen Gliedern, die vom Häufungspunkt wegbleiben,
    einen <b>zweiten</b> Häufungspunkt (b).`,
  ergebnis:R`(a) <b>wahr</b> — Beispiel \((a_n)=(0,1,0,3,0,5,\dots)\): divergent, einziger Häufungspunkt \(0\).<br>
    (b) <b>falsch</b> — beschränkt + genau ein Häufungspunkt \(\Rightarrow\) konvergent.`,
  fallen:[
    R`In (a) reicht „\(0\) ist Häufungspunkt“ nicht: „genau einer“ verlangt zusätzlich den Nachweis, dass <b>kein</b> \(a^*\ne0\) Häufungspunkt ist.`,
    R`Falsche Beispiele für (a): \(a_n=n\) hat <b>keinen</b> Häufungspunkt, \(a_n=(-1)^n\) hat <b>zwei</b>.`,
    R`In (b) genügt kein Beispiel: „Es gibt keine solche Folge“ ist eine Aussage über <b>alle</b> beschränkten Folgen und braucht einen Beweis.
      Bolzano–Weierstraß dabei auf die Teilfolge mit Abstand \(\ge\varepsilon\) anwenden, nicht auf die ganze Folge.`,
    R`Bei „Beweisen oder widerlegen“ zuerst das Urteil als eigenen Satz hinschreiben („Die Aussage ist wahr.“ bzw. „Die Aussage ist falsch.“), danach den Nachweis — so beginnt der Tutor beide Teile an der Tafel.`
  ],
  teile:{
    "(a)":{ t:"Wahr: Beispiel angeben", pz:["hp","epswahl","archimedes","konvbeschr"],
      idee:R`Zwei Sorten von Gliedern mischen: Die geraden Indizes bleiben bei \(0\) (das gibt den einen Häufungspunkt),
        die ungeraden wachsen über jede Schranke (kein weiterer Häufungspunkt, aber unbeschränkt — also divergent).`,
      schritte:[
        { h:"Folge angeben",
          b:R`\[{a_n:=\begin{cases}0, & n\text{ gerade}\\ n, & n\text{ ungerade}\end{cases}}\]
            also \((a_n)_{n\in\mathbb N}=(0,1,0,3,0,5,0,7,\dots)\).` },
        { h:"0 ist Häufungspunkt", w:["hp"],
          b:R`Sei \(\varepsilon>0\). Für <b>jedes</b> gerade \(n\) gilt \(|a_n-0|=0 < \varepsilon\) — das sind unendlich viele Indizes.` },
        { h:"Kein weiterer Häufungspunkt", w:["epswahl"],
          b:R`Sei \(a^*\in\mathbb R\) mit \(a^*\ne0\). Wähle \(\varepsilon:=\frac{|a^*|}2>0\).<br>
            <b>Gerade \(n\):</b> \(|a_n-a^*|=|a^*|>\varepsilon\) — kein gerades \(n\) erfüllt \(|a_n-a^*| < \varepsilon\).<br>
            <b>Ungerade \(n\):</b> Aus \(|n-a^*| < \varepsilon\) folgt \(n < a^*+\varepsilon\). Unter der festen Zahl \(a^*+\varepsilon\) liegen nur endlich viele natürliche Zahlen.<br>
            Also gilt \(|a_n-a^*| < \varepsilon\) nur für endlich viele \(n\): \(a^*\) ist kein Häufungspunkt.` },
        { h:"Unbeschränkt, also divergent", w:["archimedes","konvbeschr"],
          b:R`Sei \(K\in\mathbb R\). Nach Archimedes gibt es \(m\in\mathbb N\) mit \(m>K\). Dann ist \(n:=2m+1\) ungerade und
            \(a_n=2m+1>m>K\). Also ist \((a_n)\) unbeschränkt. Jede konvergente Folge ist beschränkt — somit ist \((a_n)\) divergent.` }
      ],
      fazit:R`Also ist \((0,1,0,3,0,5,\dots)\) divergent und hat genau den einen Häufungspunkt \(0\): Die Aussage ist <b>wahr</b>. \(\square\)`,
      merk:R`Ein Teil bleibt stehen, der Rest läuft weg: \((0,1,0,3,0,5,\dots)\) — einziger Häufungspunkt \(0\), unbeschränkt \(\Rightarrow\) divergent.` },
    "(b)":{ t:"Falsch: Folge muss konvergieren", pz:["widerspruch","quantoren","rekkonstr","bw","hp","limsup","quetsch"],
      idee:R`„Es gibt keine solche Folge“ heißt: <b>Jede</b> beschränkte Folge mit genau einem Häufungspunkt \(a^*\) konvergiert gegen \(a^*\).
        Wäre das nicht so, blieben unendlich viele Glieder um ein festes \(\varepsilon\) von \(a^*\) entfernt — und Bolzano–Weierstraß
        liefert aus ihnen einen zweiten Häufungspunkt.`,
      schritte:[
        { h:"Annahme", w:["widerspruch"],
          b:R`Sei \((a_n)_{n\in\mathbb N}\) reell, beschränkt, mit genau einem Häufungspunkt \(a^*\).
            Angenommen, \((a_n)\) konvergiert <b>nicht</b> gegen \(a^*\).` },
        { h:"Konvergenz verneinen", w:["quantoren"],
          b:R`Konvergenz gegen \(a^*\): \(\ \forall\varepsilon>0\ \ \exists N\ \ \forall n\ge N:\ |a_n-a^*| < \varepsilon\).<br>
            Verneint: Es gibt ein \(\varepsilon>0\), sodass zu <b>jedem</b> \(N\in\mathbb N\) ein \(n\ge N\) mit \(|a_n-a^*|\ge\varepsilon\) existiert.` },
        { h:"Teilfolge mit Abstand ≥ ε", w:["rekkonstr"],
          b:R`\[{n_0:=\min\{n\in\mathbb N:\ |a_n-a^*|\ge\varepsilon\}}\]
            \[{n_{k+1}:=\min\{n>n_k:\ |a_n-a^*|\ge\varepsilon\}}\]
            Beide Mengen sind nichtleer (Schritt 2 mit \(N=0\) bzw. \(N=n_k+1\)), die Minima existieren also.
            Es gilt \(n_0 < n_1 < n_2 < \dots\) und \(|a_{n_k}-a^*|\ge\varepsilon\) für <b>alle</b> \(k\in\mathbb N\).` },
        { h:"Bolzano–Weierstraß anwenden", w:["bw","hp"],
          b:R`\((a_{n_k})_{k\in\mathbb N}\) ist als Teilfolge einer beschränkten Folge selbst beschränkt, besitzt also eine konvergente Teilfolge
            \(a_{n_{k_j}}\to b\) für \(j\to\infty\). Diese ist auch eine Teilfolge von \((a_n)\) (Teilfolge einer Teilfolge). Der Grenzwert einer konvergenten Teilfolge ist ein Häufungspunkt — also ist \(b\) ein Häufungspunkt von \((a_n)\).` },
        { h:R`\(b\ne a^*\)`,
          b:R`Wäre \(b=a^*\), so gäbe es wegen \(a_{n_{k_j}}\to a^*\) ein \(j\) mit \(|a_{n_{k_j}}-a^*| < \varepsilon\) — das widerspricht Schritt 3.
            Also ist \(b\ne a^*\) ein <b>zweiter</b> Häufungspunkt von \((a_n)\): Widerspruch zu „genau einer“.` },
        { h:R`Kürzer, wie an der Tafel: \(\liminf\) und \(\limsup\)`, w:["limsup","hp","quetsch"],
          b:R`<b>Dieser Weg ersetzt die Schritte 1 bis 5.</b> Sei \((a_n)_{n\in\mathbb N}\) beschränkt mit genau einem Häufungspunkt \(h\in\mathbb R\).
            Für \(n\in\mathbb N\) sei \(u_n:=\inf\{a_k:\ k\ge n\}\) und \(o_n:=\sup\{a_k:\ k\ge n\}\). Weil \((a_n)\) beschränkt ist, existieren in \(\mathbb R\)
            \[{\liminf_{n\to\infty}a_n=\lim_{n\to\infty}u_n\qquad\text{und}\qquad\limsup_{n\to\infty}a_n=\lim_{n\to\infty}o_n.}\]
            Beide sind Häufungspunkte von \((a_n)\) — der kleinste und der größte (Satz der Vorlesung). Es gibt aber nur den einen Häufungspunkt \(h\),
            also \(\lim_{n\to\infty}u_n=h=\lim_{n\to\infty}o_n\).<br>
            Wegen \(a_n\in\{a_k:\ k\ge n\}\) gilt \(u_n\le a_n\le o_n\) für alle \(n\in\mathbb N\). Nach dem Quetschlemma folgt \(\lim_{n\to\infty}a_n=h\):
            Die Folge konvergiert, ist also nicht divergent. (Die Tafel folgert \(\lim a_n=h\) direkt; das Quetschlemma ist die Begründung dafür.)` }
      ],
      fazit:R`Also konvergiert jede beschränkte reelle Folge mit genau einem Häufungspunkt. Eine beschränkte <i>und</i> divergente Folge
        mit genau einem Häufungspunkt gibt es daher nicht: Die Aussage ist <b>falsch</b>. \(\square\)`,
      merk:R`Beschränkt + genau ein Häufungspunkt \(\Rightarrow\) konvergent. Beweis: nicht konvergent \(\Rightarrow\) Teilfolge mit Abstand \(\ge\varepsilon\)
        \(\Rightarrow\) Bolzano–Weierstraß \(\Rightarrow\) zweiter Häufungspunkt. Kurz (Tafel): \(\liminf a_n\) und \(\limsup a_n\) sind Häufungspunkte, also beide gleich dem einzigen Häufungspunkt \(h\) \(\Rightarrow\) \(a_n\to h\) (Quetschlemma).` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h7a2"] = {
  tools:["bestdiv","fallunterscheidung","konvdef","epswahl","umformen","betrag","ukette","teilfolge","induktion","nminus1"],
  kern:R`Dreimal dasselbe Muster: Eine Schwelle \(K\) wird vorgegeben, und man muss ein \(N\) liefern, ab dem die Folge über \(K\) liegt.
    Dieses \(N\) holt man aus der Voraussetzung — angewendet mit einer passend gewählten Zahl: \(\varepsilon=\frac1K\) in (a), Schwelle \(K+M\) in (b), dasselbe \(N\) in (c).`,
  fallen:[
    R`Die Grenzwertsätze greifen hier nicht: In (a) ist der Grenzwert des Nenners \(0\), in (b) muss \((b_n)\) nicht konvergieren — und \(\infty\) ist keine Zahl, mit der man rechnen darf. Immer mit der Definition (Schwelle \(K\)) arbeiten.`,
    R`In (a) ist \(\varepsilon:=\frac1K\) nur für \(K>0\) erlaubt. Den Fall \(K\le0\) kurz gesondert erledigen.`,
    R`In (c) \(n_k\ge k\) nicht einfach behaupten: Der Hinweis verlangt den Induktionsbeweis, und \(n_{k+1}>n_k\) liefert erst mit der Ganzzahligkeit \(n_{k+1}\ge n_k+1\). Der Induktionsanfang ist \(k=0\) (wegen \(0\in\mathbb N\), so auch an der Tafel). Die Musterlösung beginnt bei \(k=1\), weil sie dort \(\mathbb N=\{1,2,3,\dots\}\) liest — mit \(0\in\mathbb N\) bliebe dabei \(k=0\) unbewiesen.`
  ],
  teile:{
    "(a)":{ t:"Kehrwert einer Nullfolge", pz:["bestdiv","fallunterscheidung","konvdef","epswahl","umformen"],
      idee:R`Klein im Nenner heißt groß im Bruch: \(|a_n| < \frac1K\) ist dasselbe wie \(\frac1{|a_n|}>K\).
        Also die Konvergenz \(a_n\to0\) mit \(\varepsilon:=\frac1K\) anwenden.`,
      schritte:[
        { h:"Ziel aufschreiben", w:["bestdiv"],
          b:R`Wegen \(a_n\ne0\) ist \(|a_n|>0\), also ist \(\frac1{|a_n|}\) definiert und positiv.
            Zu zeigen: Zu jedem \(K\in\mathbb R\) gibt es ein \(N\in\mathbb N\) mit \(\frac1{|a_n|}>K\) für alle \(n\ge N\).` },
        { h:R`Fall \(K\le0\)`, w:["fallunterscheidung"],
          b:R`Dann gilt \(\frac1{|a_n|}>0\ge K\) für <b>alle</b> \(n\in\mathbb N\); \(N:=0\) passt.` },
        { h:R`Fall \(K>0\): \(\varepsilon\) wählen`, w:["konvdef","epswahl"],
          b:R`Setze \(\varepsilon:=\frac1K>0\). Wegen \(a_n\to0\) gibt es ein \(N\in\mathbb N\) mit
            \(|a_n-0|=|a_n| < \frac1K\) für alle \(n\ge N\).` },
        { h:"Kehrwert bilden", w:["umformen"],
          b:R`Sei \(n\ge N\). Die Ungleichung \(|a_n| < \frac1K\) mit der positiven Zahl \(\frac{K}{|a_n|}\) multiplizieren:
            \[K=|a_n|\cdot\frac{K}{|a_n|} < \frac1K\cdot\frac{K}{|a_n|}=\frac1{|a_n|}\]` }
      ],
      fazit:R`In beiden Fällen gibt es ein passendes \(N\), also \(\lim_{n\to\infty}\frac1{|a_n|}=\infty\). \(\square\)`,
      merk:R`Schwelle \(K>0\) vorgeben, \(\varepsilon:=\frac1K\) setzen: \(|a_n| < \frac1K\Leftrightarrow\frac1{|a_n|}>K\). Für \(K\le0\) ist nichts zu tun.` },
    "(b)":{ t:"Beschränkte Störung schadet nicht", pz:["betrag","bestdiv","ukette"],
      idee:R`\(b_n\) kann die Summe höchstens um eine feste Zahl \(M\) nach unten drücken.
        Also verlangt man von \(a_n\) entsprechend mehr: die Schwelle \(K+M\) statt \(K\).`,
      schritte:[
        { h:"Schranke hinschreiben", w:["betrag"],
          b:R`\((b_n)\) ist beschränkt: Es gibt ein \(M\ge0\) mit \(|b_n|\le M\) für alle \(n\in\mathbb N\).
            Insbesondere gilt \(b_n\ge-M\) für alle \(n\).` },
        { h:"Schwelle anheben", w:["bestdiv"],
          b:R`Sei \(K\in\mathbb R\) beliebig. Die Definition von \(\lim_{n\to\infty}a_n=\infty\), angewendet auf die Zahl \(K+M\), liefert
            ein \(N\in\mathbb N\) mit \(a_n>K+M\) für alle \(n\ge N\).` },
        { h:"Addieren", w:["ukette"],
          b:R`Für alle \(n\ge N\):
            \[a_n+b_n>(K+M)+b_n\ge(K+M)-M=K\]` }
      ],
      fazit:R`Zu jedem \(K\) gibt es also ein \(N\) mit \(a_n+b_n>K\) für alle \(n\ge N\), das heißt \(\lim_{n\to\infty}(a_n+b_n)=\infty\). \(\square\)`,
      merk:R`Beschränkt (\(|b_n|\le M\)) liefert \(b_n\ge-M\). Die Definition für \(a_n\) mit \(K+M\) statt \(K\) benutzen: \(a_n+b_n>K+M-M=K\).` },
    "(c)":{ t:"Teilfolgen erben den Grenzwert ∞", pz:["teilfolge","induktion","nminus1","bestdiv"],
      idee:R`Die Indizes einer Teilfolge laufen mindestens so schnell wie \(k\): \(n_k\ge k\) (Induktion).
        Liegt \(a_n\) ab \(N\) über \(K\), dann liegt \(a_{n_k}\) ab \(k=N\) über \(K\) — dasselbe \(N\) funktioniert.`,
      schritte:[
        { h:R`Hinweis: \(k=0\)`, tag:"IA", w:["teilfolge","induktion"],
          b:R`Sei \((n_k)_{k\in\mathbb N}\) die Indexfolge der Teilfolge, also \(n_k\in\mathbb N\) und \(n_{k+1}>n_k\) für alle \(k\in\mathbb N\).
            Behauptung: \(n_k\ge k\) für alle \(k\in\mathbb N\).<br>
            Für \(k=0\): \(n_0\in\mathbb N\), also \(n_0\ge0\) ✓` },
        { h:"Annahme", tag:"IV",
          b:R`Für ein beliebiges, festes \(k\in\mathbb N\) gelte \(n_k\ge k\). Zu zeigen: \(n_{k+1}\ge k+1\).` },
        { h:R`\(k\to k+1\)`, tag:"IS", w:["nminus1"],
          b:R`Die Differenz \(n_{k+1}-n_k\) ist eine positive natürliche Zahl. Zwischen \(0\) und \(1\) liegt keine natürliche Zahl,
            also ist \(n_{k+1}-n_k\ge1\) und damit
            \[n_{k+1}\ge n_k+1\overset{\text{IV}}{\ge}k+1\]
            Damit gilt die Behauptung auch für \(k+1\). Nach dem Prinzip der vollständigen Induktion gilt \(n_k\ge k\) für alle \(k\in\mathbb N\).` },
        { h:R`Definition für \((a_n)\)`, w:["bestdiv"],
          b:R`Sei \(K\in\mathbb R\) beliebig. Wegen \(\lim_{n\to\infty}a_n=\infty\) gibt es ein \(N\in\mathbb N\) mit \(a_n>K\) für alle \(n\ge N\).` },
        { h:"Auf die Teilfolge übertragen",
          b:R`Für alle \(k\ge N\) ist \(n_k\ge k\ge N\). Der Index \(n_k\) liegt also in dem Bereich, in dem \(a_n>K\) gilt:
            \(a_{n_k}>K\) für alle \(k\ge N\).` }
      ],
      fazit:R`Zu jedem \(K\) gibt es ein \(N\) mit \(a_{n_k}>K\) für alle \(k\ge N\), also \(\lim_{k\to\infty}a_{n_k}=\infty\). \(\square\)`,
      merk:R`Erst \(n_k\ge k\) per Induktion (\(n_{k+1}\ge n_k+1\ge k+1\)), dann: \(k\ge N\Rightarrow n_k\ge N\Rightarrow a_{n_k}>K\). Dasselbe \(N\) wie für \((a_n)\).` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h7a3"] = {
  tools:["limsup","supinf","monokonv","grenzwertsaetze","grenzmono"],
  kern:R`\(\limsup\) und \(\liminf\) sind Grenzwerte der Endstück-Suprema bzw. -Infima. Deshalb immer zweistufig arbeiten:
    erst die Aussage für ein <b>festes</b> Endstück \(\{a_k:\ k\ge n\}\) zeigen (reine sup/inf-Aufgabe), dann \(n\to\infty\).`,
  fallen:[
    R`In (b) liefert die Regel „\(\sup(A+B)=\sup A+\sup B\)“ <b>keine</b> Gleichheit: In \(\{a_k+b_k:\ k\ge n\}\) tragen beide Summanden
      denselben Index \(k\) — das ist nur eine Teilmenge von \(\{a_k+b_j:\ k,j\ge n\}\). Deshalb steht dort \(\le\).`,
    R`Gleichheit gilt in (b) im Allgemeinen nicht: \(a_n=(-1)^n\), \(b_n=(-1)^{n+1}\) gibt \(a_n+b_n=0\), also links \(0\), rechts \(1+1=2\).`,
    R`Erst begründen, dass die Hilfsfolgen der Endstück-Suprema/-Infima konvergieren (monoton + beschränkt), dann Grenzwertsätze anwenden.
      Die Folgen \((a_n)\), \((b_n)\) selbst müssen nicht konvergieren.`
  ],
  teile:{
    "(a)":{ t:"Minus tauscht sup und inf", pz:["limsup","supinf","monokonv","grenzwertsaetze"],
      idee:R`Schon für jedes feste Endstück gilt \(\sup\{-a_k:\ k\ge n\}=-\inf\{a_k:\ k\ge n\}\): Spiegeln an \(0\) macht aus der größten unteren
        die kleinste obere Schranke. Danach \(n\to\infty\) und den Faktor \(-1\) aus dem Grenzwert ziehen.`,
      schritte:[
        { h:"Endstücke benennen", w:["limsup"],
          b:R`Für \(n\in\mathbb N\) sei \(A_n:=\{a_k:\ k\ge n\}\) und \(u_n:=\inf A_n\). Weil \((a_n)\) beschränkt ist, ist \(A_n\) nichtleer und
            beschränkt, also \(u_n\in\mathbb R\). Nach Definition ist
            \[\liminf_{n\to\infty}a_n=\lim_{n\to\infty}u_n\]
            und
            \[{\limsup_{n\to\infty}(-a_n)=\lim_{n\to\infty}\sup\{-a_k:\ k\ge n\}}\]
            Zu zeigen ist zuerst für festes \(n\): \(\ \sup\{-a_k:\ k\ge n\}=-u_n\).<br>
            Kurz (so die Musterlösung): Das ist Hausübung 4, Aufgabe 2 (b), \(\sup(X)=-\inf(-X)\), angewandt auf \(X:=\{-a_k:\ k\ge n\}\) — denn \(-X=A_n\).
            Wer das zitiert, kann die Schritte 2 und 3 überspringen; sie beweisen die Regel hier noch einmal direkt.` },
        { h:R`\(-u_n\) ist obere Schranke`, w:["supinf"],
          b:R`\(u_n\) ist untere Schranke von \(A_n\): für alle \(k\ge n\) gilt \(u_n\le a_k\). Multiplizieren mit \(-1\) dreht die Ungleichung:
            \(-a_k\le-u_n\) für alle \(k\ge n\).` },
        { h:"… und die kleinste", w:["supinf"],
          b:R`Sei \(t\) irgendeine obere Schranke von \(\{-a_k:\ k\ge n\}\), also \(-a_k\le t\) für alle \(k\ge n\). Dann ist \(a_k\ge-t\) für alle
            \(k\ge n\), d. h. \(-t\) ist untere Schranke von \(A_n\). Da \(u_n\) die <b>größte</b> untere Schranke ist, folgt \(-t\le u_n\),
            also \(t\ge-u_n\). Damit
            \[{\sup\{-a_k:\ k\ge n\}=-u_n\quad\text{für jedes }n\in\mathbb N}\]` },
        { h:R`\((u_n)\) konvergiert`, w:["monokonv"],
          b:R`Wegen \(A_{n+1}\subseteq A_n\) ist \(u_n\) auch untere Schranke von \(A_{n+1}\), also \(u_n\le u_{n+1}\): \((u_n)\) wächst monoton.
            Mit \(|a_k|\le C\) für alle \(k\) gilt \(-C\le u_n\le a_n\le C\). Monoton und beschränkt, also existiert \(\lim_{n\to\infty}u_n\).` },
        { h:"n → ∞", w:["grenzwertsaetze"],
          b:R`\[\limsup_{n\to\infty}(-a_n)=\lim_{n\to\infty}(-u_n)=-\lim_{n\to\infty}u_n=-\liminf_{n\to\infty}a_n\]
            (1. Gleichheit: Schritt 3; 2. Gleichheit: Grenzwertsatz für das Produkt mit der konstanten Folge \(-1\); 3. Gleichheit: Definition.)` }
      ],
      fazit:R`Also \(\limsup_{n\to\infty}(-a_n)=-\liminf_{n\to\infty}a_n\). \(\square\)`,
      merk:R`Minus spiegelt jedes Endstück: \(\sup\{-a_k:\ k\ge n\}=-\inf\{a_k:\ k\ge n\}\) (Schranke + kleinste Schranke), dann \(n\to\infty\) — aus \(\limsup\) wird \(-\liminf\).` },
    "(b)":{ t:"lim sup der Summe", pz:["limsup","supinf","monokonv","grenzmono","grenzwertsaetze"],
      idee:R`Für festes \(n\) jedes Glied \(a_k+b_k\) (\(k\ge n\)) durch die beiden Endstück-Suprema abschätzen. Das Supremum ist die
        <b>kleinste</b> obere Schranke, also folgt die Ungleichung für die Suprema — und sie überlebt den Grenzübergang \(n\to\infty\).`,
      schritte:[
        { h:"Endstück-Suprema benennen", w:["limsup"],
          b:R`Für \(n\in\mathbb N\) sei<br>
            \(\alpha_n:=\sup\{a_k:\ k\ge n\}\), \(\ \beta_n:=\sup\{b_k:\ k\ge n\}\), \(\ \gamma_n:=\sup\{a_k+b_k:\ k\ge n\}\).<br>
            Aus \(|a_k|\le C\), \(|b_k|\le D\) folgt \(|a_k+b_k|\le C+D\); alle drei Mengen sind nichtleer und beschränkt, die Suprema liegen in \(\mathbb R\).
            Zu zeigen: \(\ \lim\gamma_n\le\lim\alpha_n+\lim\beta_n\).` },
        { h:"Glieder einzeln abschätzen",
          b:R`Sei \(n\) fest. Für jedes \(k\ge n\) gilt \(a_k\le\alpha_n\) und \(b_k\le\beta_n\) (obere Schranken), addiert:
            \[{a_k+b_k\le\alpha_n+\beta_n\quad\text{für alle }k\ge n}\]` },
        { h:"sup ist kleinste Schranke", w:["supinf"],
          b:R`\(\alpha_n+\beta_n\) ist also eine obere Schranke von \(\{a_k+b_k:\ k\ge n\}\). Die kleinste obere Schranke dieser Menge ist \(\gamma_n\), daher
            \[{\gamma_n\le\alpha_n+\beta_n\quad\text{für alle }n\in\mathbb N}\]` },
        { h:"Alle drei Folgen konvergieren", w:["monokonv"],
          b:R`Das Endstück ab \(n+1\) liegt im Endstück ab \(n\); also ist \(\alpha_n\) auch obere Schranke des kleineren Endstücks und
            \(\alpha_{n+1}\le\alpha_n\). Außerdem \(\alpha_n\ge a_n\ge-C\). Monoton fallend und nach unten beschränkt, also konvergent —
            genauso \((\beta_n)\) und \((\gamma_n)\). Die Grenzwerte sind nach Definition die drei \(\limsup\).` },
        { h:"n → ∞", w:["grenzmono","grenzwertsaetze"],
          b:R`\[\limsup_{n\to\infty}(a_n+b_n)=\lim_{n\to\infty}\gamma_n\le\lim_{n\to\infty}(\alpha_n+\beta_n)=\lim_{n\to\infty}\alpha_n+\lim_{n\to\infty}\beta_n=\limsup_{n\to\infty}a_n+\limsup_{n\to\infty}b_n\]
            (\(\le\): der Grenzwert erhält \(\le\), angewandt auf Schritt 3; danach Grenzwertsatz für Summen.)` }
      ],
      fazit:R`Also \(\limsup_{n\to\infty}(a_n+b_n)\le\limsup_{n\to\infty}a_n+\limsup_{n\to\infty}b_n\). \(\square\)`,
      merk:R`Gliedweise \(a_k+b_k\le\alpha_n+\beta_n\) \(\Rightarrow\) \(\gamma_n\le\alpha_n+\beta_n\) (sup = kleinste Schranke) \(\Rightarrow\) Grenzwert erhält \(\le\).` }
  }
};
})();

(function(){ const R = String.raw; window.HU_SOL = window.HU_SOL || {};
window.HU_SOL["h7a4"] = {
  tools:["induktion","ukette","bernoulli","archimedes","cauchy","grenzmono","indexshift","grenzwertsaetze"],
  kern:R`Die Rekursion \(a_{n+1}=1+\frac1{1+a_n}\) zieht je zwei Folgenglieder auf höchstens ein Viertel ihres Abstands zusammen.
    Deshalb rücken die Glieder beliebig eng zusammen (Cauchy), in \(\mathbb R\) folgt daraus die Konvergenz — und der Grenzwert muss die Rekursion als Gleichung erfüllen.`,
  ergebnis:R`\(1\le a_n\le\frac32\) · \(|a_{n+1}-a_{m+1}|\le\frac14\,|a_n-a_m|\) · \(\displaystyle\lim_{n\to\infty}a_n=\sqrt2\)`,
  fallen:[
    R`Die Reihenfolge einhalten: Der Grenzübergang in der Rekursion (\(a^2=2\)) ist erst erlaubt, <b>nachdem</b> die Konvergenz gezeigt ist — vorher weiß man nicht, ob es \(a\) überhaupt gibt.`,
    R`Nur \(|a_{n+1}-a_n|\to0\) zu zeigen reicht nicht für Cauchy: verlangt ist \(|a_n-a_m| < \varepsilon\) für <b>alle</b> \(n,m\ge N\), auch für weit auseinanderliegende Indizes.`,
    R`\(a^2=2\) hat zwei Lösungen. \(-\sqrt2\) scheidet erst durch \(a\ge1\) aus — das muss dastehen. (Und: Die Folge ist nicht monoton, das Monotoniekriterium hilft hier nicht direkt.)`,
    R`Den zweiten Weg vom Tafelfoto (erst „höchstens ein Häufungspunkt“, dann Bolzano–Weierstraß und Aufgabe 1 (b)) nicht ungeprüft als Vorlage nehmen: So, wie er auf dem Foto steht, folgt aus \(a_{n_k}\to h\) mit der Rekursion nur \(a_{n_k+1}\to\frac{2+h}{1+h}\). Dass auch \(a_{n_k+1}\to h\) gilt, ist damit <b>nicht</b> gezeigt, denn \(n_k+1\) ist im Allgemeinen nicht \(n_{k+1}\). Gegenprobe: \(x_1=2\), \(x_{n+1}=\frac1{x_n}\) hat die Häufungspunkte \(2\) und \(\frac12\), und keiner davon löst \(h=\frac1h\). Sicher ist der Weg der Musterlösung: erst Cauchy über die Kontraktion, dann Konvergenz, dann Grenzwert. Wer den Tafelweg nehmen will, fragt in der Übung nach, wie dieser Schritt gemeint war.`
  ],
  teile:{
    "":{ t:"Cauchy per Kontraktion", pz:["induktion","ukette","bernoulli","archimedes","cauchy","grenzmono","indexshift","grenzwertsaetze"],
      idee:R`Zeige \(|a_{n+1}-a_{m+1}|\le\frac14\,|a_n-a_m|\). Damit schrumpft der Abstand zweier Glieder wie \(\big(\frac14\big)^{n}\) — das ist die Cauchy-Eigenschaft.
        In \(\mathbb R\) konvergiert jede Cauchy-Folge; den Grenzwert liefert danach der Grenzübergang in der Rekursion.`,
      schritte:[
        { h:R`Schranken \(1\le a_n\le\frac32\)`, w:["induktion"],
          b:R`Umschreiben: \(\dfrac{2+x}{1+x}=1+\dfrac1{1+x}\) für \(x\ne-1\). Für \(n\in\mathbb N^*\) sei \(A(n)\) die Aussage: \(a_n\) ist definiert und \(1\le a_n\le\frac32\). Behauptung: \(A(n)\) gilt für alle \(n\in\mathbb N^*\) (vollständige Induktion).<br>
            <b>IA</b> (\(n=1\)): \(a_1=1\), also \(1\le a_1\le\frac32\): \(A(1)\) gilt ✓<br>
            <b>IV</b>: Für ein beliebiges, festes \(n\in\mathbb N^*\) gelte \(A(n)\), also \(1\le a_n\le\frac32\).<br>
            <b>IS</b> (\(n\to n+1\)): Nach IV ist \(a_n\ge1\), also \(1+a_n\ge2\). Der Nenner ist also nicht \(0\) (\(a_{n+1}\) ist definiert), und \(0 < \frac1{1+a_n}\le\frac12\). Damit
            \[{1\le a_{n+1}=1+\frac1{1+a_n}\le\frac32.}\]
            Also gilt \(A(n+1)\). Nach dem Prinzip der vollständigen Induktion gilt \(A(n)\) für alle \(n\in\mathbb N^*\).<br>
            Probe: \(a_2=\frac32,\ \ a_3=\frac75,\ \ a_4=\frac{17}{12}\) — die Folge springt hin und her, ist also nicht monoton.` },
        { h:"Kontraktion", w:["ukette"],
          b:R`Für alle \(n,m\ge1\):
            \[a_{n+1}-a_{m+1}=\frac1{1+a_n}-\frac1{1+a_m}=\frac{a_m-a_n}{(1+a_n)(1+a_m)}\]
            Wegen \(1+a_n\ge2\) und \(1+a_m\ge2\) ist der Nenner \(\ge4\), also
            \[{|a_{n+1}-a_{m+1}|=\frac{|a_n-a_m|}{(1+a_n)(1+a_m)}\le\frac14\,|a_n-a_m|.}\]` },
        { h:"Abstand zweier Glieder", w:["induktion"],
          b:R`Behauptung: Für alle \(n\ge1\) und alle \(j\in\mathbb N\) gilt
            \[{|a_{n+j}-a_n|\le\frac12\Big(\frac14\Big)^{n-1}.}\]
            Für \(n\in\mathbb N^*\) sei \(B(n)\) die Aussage: Diese Abschätzung gilt für <b>alle</b> \(j\in\mathbb N\). Vollständige Induktion nach \(n\):<br>
            <b>IA</b> (\(n=1\)): Für jedes \(j\in\mathbb N\) ist \(a_1=1\) und \(1\le a_{1+j}\le\frac32\) (Schritt 1), also \(|a_{1+j}-a_1|\le\frac12=\frac12\big(\frac14\big)^{0}\): \(B(1)\) gilt ✓<br>
            <b>IV</b>: Für ein beliebiges, festes \(n\in\mathbb N^*\) gelte \(B(n)\), also \(|a_{n+j}-a_n|\le\frac12\big(\frac14\big)^{n-1}\) für alle \(j\in\mathbb N\).<br>
            <b>IS</b> (\(n\to n+1\)): Sei \(j\in\mathbb N\) beliebig. Erst die Kontraktion aus Schritt 2 (für die Indizes \(n+j\) und \(n\)), dann die IV für dieses \(j\):
            \[|a_{n+1+j}-a_{n+1}|\le\frac14\,|a_{n+j}-a_n|\overset{\text{IV}}{\le}\frac14\cdot\frac12\Big(\frac14\Big)^{n-1}=\frac12\Big(\frac14\Big)^{n}\]
            Da \(j\) beliebig war, gilt \(B(n+1)\). Nach dem Prinzip der vollständigen Induktion gilt \(B(n)\) für alle \(n\in\mathbb N^*\).` },
        { h:R`\(N\) zu \(\varepsilon\) finden`, w:["bernoulli","archimedes","cauchy"],
          b:R`Zu zeigen (Definition der Cauchy-Folge): \(\forall\varepsilon>0\ \ \exists N\in\mathbb N\ \ \forall n,m\ge N:\ |a_n-a_m| < \varepsilon\).<br>
            Bernoulli-Ungleichung (anwendbar wegen \(3>-1\)): \(4^{n-1}=(1+3)^{n-1}\ge1+3(n-1)\ge n\) für \(n\ge1\), also \(\big(\frac14\big)^{n-1}\le\frac1n\).<br>
            Sei \(\varepsilon>0\). Wähle \(N\in\mathbb N^*\) mit \(N>\frac1{2\varepsilon}\) (Satz von Archimedes). Für \(m\ge n\ge N\) ist \(m=n+j\) mit \(j\in\mathbb N\), also
            \[|a_m-a_n|\le\frac12\Big(\frac14\Big)^{n-1}\le\frac1{2n}\le\frac1{2N} < \varepsilon\]
            Für \(n\ge m\ge N\) genauso mit vertauschten Rollen. Also ist \((a_n)\) eine Cauchy-Folge.` },
        { h:"Konvergenz folgern", w:["cauchy","grenzmono"],
          b:R`\(\mathbb R\) ist vollständig: Jede reelle Cauchy-Folge konvergiert. Also existiert \(a:=\lim_{n\to\infty}a_n\in\mathbb R\).
            Aus \(a_n\ge1\) für alle \(n\) folgt \(a\ge1\) (Grenzwerte erhalten \(\le\)).` },
        { h:"Grenzwert bestimmen", w:["indexshift","grenzwertsaetze"],
          b:R`Rekursion ohne Bruch schreiben: \(a_{n+1}\,(1+a_n)=2+a_n\). Mit \(a_n\to a\) gilt auch \(a_{n+1}\to a\) (dieselbe Folge, um einen Index verschoben).
            Die Grenzwertsätze für Summe und Produkt liefern links \(a\,(1+a)\) und rechts \(2+a\). Der Grenzwert ist eindeutig, also
            \[{a\,(1+a)=2+a\iff a+a^2=2+a\iff a^2=2.}\]
            Wegen \(a\ge1>0\) bleibt nur \(a=\sqrt2\).` }
      ],
      fazit:R`Also ist \((a_n)\) eine Cauchy-Folge, damit konvergent, und \(\displaystyle\lim_{n\to\infty}a_n=\sqrt2\). \(\square\)`,
      merk:R`\(a_n\ge1\) ⇒ \(|a_{n+1}-a_{m+1}|\le\frac14\,|a_n-a_m|\) ⇒ \(|a_{n+j}-a_n|\le\frac12\big(\frac14\big)^{n-1}\) ⇒ Cauchy ⇒ konvergent. Dann \(a\,(1+a)=2+a\), also \(a^2=2\) und \(a=\sqrt2\) (weil \(a\ge1\)).` }
  }
};
})();
