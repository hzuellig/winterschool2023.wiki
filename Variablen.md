# Variablen und Parametrisierung von Formen
<img src="images/Parametrisierung.png" width="400">
<br/>
Ein grosser Reiz von Creative Coding besteht darin, dass Formen parametrisiert werden können. Was heisst das?<br/>
Der Grafiker <b>Karl Gerstner</b> schreibt in «Programme entwerfen» dazu, <br/>
<i>Statt Lösungen für Aufgaben, Programme für Lösungen</i> seien zu entwerfen – und dass die Aufgabe zu beschreiben, einen Teil der Lösung sei. Er hat dazu einen morphologischen Kasten (unten) entworfen, in dem er Kriterien aufführt, nach denen Wortbilder, Logos aus Buchstaben zu entwerfen seien. Betrachten wir seinen morphologischen Kasten, so sehen wir darin pro Zeile mögliche Ausprägungen, so für Farbton: hell, mittel, dunkel, kombiniert. <br/>
<img src="images/MorphologischerKasten.png" width="600"><br/>
Im Creative Coding können diese Aspekte über Variablen abgebildet und variiert werden. <br/><br/>

# Variablen
```js
let durchmesser; //Deklaration
durchmesser = 30; //Wertzuweisung
durchmesser = 60; //Eine andere Wertzuweisung, die erste geht vergessen
```

# Vorstellungen
Wie behält ein Programm einen internen Status? Wie kann es sich Dinge merken? 

## Hilfsvorstellungen, Variablen als Behälter 
In vielen Programmiersprachen werden Variablen als Behälter erklärt. Die Behälter enthalten einen Wert. Dieser kann verändert werden. Als Einstieg kann dieses mentale Bild helfen. Wie auch immer, für JavaScript ist es nicht ganz korrekt, dort werden Variablen als Fangarme erklärt. Die Arme halten Werte fest, sie bilden Bindungen:


## Sidenote Eine andere Sicht auf Variablen - Bindungen
Um Werte aufzufangen und zu speichern, bietet JavaScript eine sogenannte Bindung oder Variable.<br/>

Das besondere Wort (Schlüsselwort) `let` (oder `var`) zeigt an, dass dieser Satz eine Bindung definieren soll. Wenn eine Bindung auf einen Wert zeigt, bedeutet das nicht, dass sie für immer an diesen Wert gebunden ist. Du solltest dir die Bindungen als Tentakel vorstellen, nicht als Schachteln/Behälter. Sie enthalten keine Werte, sondern sie halten sie fest - zwei Bindungen können sich auf denselben Wert beziehen. 
```js
let a,b = 10;
```
Nachdem eine Bindung definiert worden ist, kann ihr Name als Ausdruck verwendet werden. Der Wert eines solchen Ausdrucks ist der Wert, den die Bindung derzeit hat. Hier ist ein Beispiel:
```js
let ten = 10;
console.log(ten * ten);
// → 100

```
Betrachten wir ein anderes Beispiel. Um sich die Anzahl der Dollar zu merken, die Luigi dir noch schuldet, erstellst du eine Bindung. Und wenn er dann 35 Dollar zurückzahlt, gibst du dieser Bindung einen neuen Wert.
```js
let luigisDebt = 140;
luigisDebt = luigisDebt - 35; //die Bindung verweist auf eine Zahl, deshalb sind arithmetische Operationen möglich
console.log(luigisDebt);
// → 105
```
## Arithmetische Operationen

Ein anderes Beispiel:
```js
var name = "Ayda";
const greeting = "Hello ";
console.log(greeting + name); // die Bindung verweist auf eine Zeichenkette, deshalb fügt das + die beiden Ketten zusammen, keine arithmetische Operation
// → Hello Ayda
```
Ein Programm kann nur auf die Werte zugreifen, auf die es noch einen Verweis hat. Wenn du dir etwas merken musst, lasst du dir einen Tentakel wachsen, um es festzuhalten, oder du befestigst einen deiner vorhandenen Tentakel daran.<br/>

Wenn du eine Bindung definierst, ohne ihr einen Wert zu geben, hat der Tentakel nichts zu greifen und endet im Nichts. Wenn du nach dem Wert einer leeren Bindung fragst, bekommst du den Wert `undefined`.

```js
let a;
console.log(a); //ergibt die Ausgabe undefined
```
## Variablennamen
Variablennamen können aus beliebigen Wörtern bestehen. Ziffern können Teil eines Bindungsnamens sein - catch22 ist beispielsweise ein gültiger Name - aber der Name darf nicht mit einer Ziffer beginnen. Ein Variablenname kann Dollarzeichen ($) oder Unterstriche (_) enthalten, aber keine anderen Satz- oder Sonderzeichen.

## Umgebung
Die Sammlung der Bindungen und ihrer Werte, die zu einem bestimmten Zeitpunkt existieren, wird als Umgebung bezeichnet. Wenn ein Programm gestartet wird, ist diese Umgebung nicht leer. Sie enthält immer Bindungen, die Teil des Sprachstandards sind, und in den meisten Fällen auch Bindungen, die Möglichkeiten zur Interaktion mit dem umgebenden System bieten. In einem Browser gibt es beispielsweise Funktionen zur Interaktion mit der aktuell geladenen Website und zum Lesen von Maus- und Tastatureingaben. In p5js gibt es beispielsweise diese Variablen, du musst sie nicht selber deklarieren:
```js
//p5.js Systemvariablen
mouseX; //x Position der Maus
mouseY; //y Position der Maus
width; //Breite der canvas
height; //Hoehe der canvas
```

Quelle: https://eloquentjavascript.net/

Hier findet ihr Beispielcode einer Anwendung: [Beispiel Variable](https://editor.p5js.org/hzuellig/sketches/WKx2TRLWo)

### Exkurs 
Vielleicht erinnert ihr euch an Platzhalter aus dem Mathematikunterricht: x + 1 = 5; und dann musste man herausfinden, welchen Wert x hat. Es ist wichtig, zu verstehen, dass Variablen in der Programmierung etwas anderes sind! Eine Variable kann ihren Wert ändern! Ihr haltet einen Wert fest und diesen könnt ihr laufend ändern. Wenn ich schreibe:<br/>
```js
let durchmesser = 30;
durchmesser = durchmesser + 30;
console.log(durchmesser);
// → 60
```
So etwas wäre in Mathematik Unsinn. In der Programmierung bedeutet es aber, dass der Wert der Variable `durchmesser `hinterher 60 sein wird. Nach Zeile ist ist er 30 (der Wert 30 wird von links nach rechts in die Variable geschrieben). In Zeile 2 werden zum bisherigen Wert (30) nochmals 30 hinzugezählt (=60). Das Resultat dieser Operation wird wieder in die Variable `durchmesser` links geschrieben. <br/>

# Praxis 
**Todo:**
Betrachtet das Beispiel [Beispiel Variable](https://editor.p5js.org/hzuellig/sketches/5nAuvxsGv) 
* Auf Zeile 10 wird eine Variable deklariert und am Wert 60 festgemacht.
* Auf Zeile 15 wird diese Variable für die x-Koordinaten der Ellipse verwendet.
* Auf Zeile 18 wird 60 hinzugezählt. `x+=60;` ist eine Kurzschreibweise für `x=x+60;`
* Auf Zeile 21 wird diese Variable für die x-Koordinaten der Ellipse verwendet.
* etc. <br/>

Studiert das Beispiel, ändert allenfalls Werte, um den Code zu verstehen.
Ergänzt das Beispiel mit einer Variable für den Durchmesser der Ellipse.

**Todo:**
Betrachtet das Beispiel [Beispiel Variable]:
https://editor.p5js.org/hzuellig/sketches/uGnJAspbm

Kreiert einen 'Stift', der sich je nach Position in der x und y Achse anders verhaltet. Wofür kannst du `mouseX`, `mouseY` einsetzen? Für Transparenz, Grösse, RGB? 

