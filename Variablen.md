# Variablen und Parametrisierung von Formen
<img src="images/Parametrisierung.png" width="400">
<br/>
Ein grosser Reiz von Creative Coding besteht darin, dass Formen parametrisiert werden können. Was heisst das?<br/>
Der Grafiker <b>Karl Gerstner</b> schreibt in «Programme entwerfen» dazu, <br/>
<i>Statt Lösungen für Aufgaben, Programme für Lösungen</i> seien zu entwerfen – und dass die Aufgabe zu beschreiben, einen Teil der Lösung sei. Er hat dazu einen morphologischen Kasten (unten) entworfen, in dem er Kriterien aufführt, nach denen Wortbilder, Logos aus Buchstaben zu entwerfen seien. Betrachten wir seinen morphologischen Kasten, so sehen wir darin pro Zeile mögliche Ausprägungen, so für Farbton: hell, mittel, dunkel, kombiniert. <br/>
<img src="images/MorphologischerKasten.png" width="600"><br/>
Im Creative Coding können diese Aspekte über Variablen abgebildet und variiert werden. <br/><br/>

# Studierendenarbeiten
* https://editor.p5js.org/notobler/sketches/GS_IU-42L
* https://digital-nature.netlify.app/
* https://ninadiem.github.io/creativecoding/01_Projekt_Wetter/index.html
* https://samiraduddek.github.io/sfgz_creative_coding/Abgabe_Wetter/index.html

# Variablen
```js
let durchmesser; //Deklaration
durchmesser = 30; //Wertzuweisung
durchmesser = 60; //Eine andere Wertzuweisung, die erste geht vergessen
```

# Vorstellungen
Wie behält ein Programm einen internen Status? Wie kann es sich Dinge merken? 

## Hilfsvorstellungen, Variablen als Fangarme
In vielen Programmiersprachen werden Variablen als Behälter erklärt. Die Behälter enthalten einen Wert. Dieser kann verändert werden. Als Einstieg kann dieses mentale Bild helfen. Wie auch immer, für JavaScript ist es nicht ganz korrekt, dort werden Variablen als Fangarme erklärt. Die Arme halten Werte fest, sie bilden Bindungen.<br/>



Um Werte aufzufangen und zu speichern, bietet JavaScript eine sogenannte Bindung oder Variable.<br/>

Das besondere Wort (Schlüsselwort) `let` (oder `var`) zeigt an, dass dieser Satz eine Bindung definieren soll. Wenn eine Bindung auf einen Wert zeigt, bedeutet das nicht, dass sie für immer an diesen Wert gebunden ist. Du solltest dir die Bindungen als Tentakel vorstellen, nicht als Schachteln/Behälter. Sie enthalten keine Werte, sondern sie halten sie fest - zwei Bindungen können sich auf denselben Wert beziehen. 
```js
let a,b = 10;
```
Ein Programm kann nur auf die Werte zugreifen, auf die es noch einen Verweis hat. Wenn du dir etwas merken musst, lasst du dir einen Tentakel wachsen, um es festzuhalten, oder du befestigst einen deiner vorhandenen Tentakel daran.<br/>
Einen Fangarm wachsen lassen heisst in Programmiersprache eine neue Variable deklarieren, das Schlüsselwort `let` gefolgt vom Variablennamen bildet die Syntax für diese Operation in JavaScript:

```js
let a;
```
Wenn du eine Bindung definierst, ohne ihr einen Wert zu geben, hat der Tentakel nichts zu greifen und endet im Nichts. Wenn du nach dem Wert einer leeren Bindung fragst, bekommst du den Wert `undefined`.

```js
console.log(a); //ergibt die Ausgabe undefined
```
Einen Wert daran befestigen, heisst, einen Wert zuweisen:
```js
a=10;
console.log(a); //ergibt die Ausgabe 10
```

Nachdem eine Bindung definiert worden ist, kann ihr Name als Ausdruck verwendet werden. Der Wert eines solchen Ausdrucks ist der Wert, den die Bindung derzeit hat. Hier ist ein Beispiel:
```js
let ten = 10;
console.log(ten * ten);
// → 100

```
Ein bestehender Fangarm kann immer wieder einen neuen Wert zugewiesen bekommen, das Schlüsselwort `let` wird nicht mehr benötigt (der Fangarm wurde ja bereits erstellt). Der neue Wert kann auch den alten plus eine Operation enthalten. 
```js
a = 10;
console.log(a);//10
a = a+10;
console.log(a);//20

```

## Variablennamen
Variablennamen können aus beliebigen Wörtern bestehen. Ziffern können Teil eines Bindungsnamens sein - `catch22` ist beispielsweise ein gültiger Name - aber der Name darf nicht mit einer Ziffer beginnen. Ein Variablenname kann Dollarzeichen ($) oder Unterstriche (_) enthalten, aber keine anderen Satz- oder Sonderzeichen.
Quelle: https://eloquentjavascript.net/

## Rechnen mit Variablen
Betrachten wir ein anderes Beispiel. Um sich die Anzahl der Dollar zu merken, die Luigi dir noch schuldet, erstellst du eine Bindung. Und wenn er dann 35 Dollar zurückzahlt, gibst du dieser Bindung einen neuen Wert.
```js
let luigisDebt = 140;
luigisDebt = luigisDebt - 35; //die Bindung verweist auf eine Zahl, deshalb sind arithmetische Operationen möglich
console.log(luigisDebt);
// → 105
```

```js
* Multiplikation
+ Addition
- Subtraktion
/ Division
```

## Zeichenketten zusammenfügen
```js
let name = "Ayda";
let greeting = "Hello ";
console.log(greeting + name); // die Bindung verweist auf eine Zeichenkette, deshalb fügt das + die beiden Ketten zusammen, keine arithmetische Operation
// → Hello Ayda
```


## Umgebung
Die Sammlung der Bindungen und ihrer Werte, die zu einem bestimmten Zeitpunkt existieren, wird als Umgebung bezeichnet. Wenn ein Programm gestartet wird, ist diese Umgebung nicht leer. Sie enthält immer Bindungen, die Teil des Sprachstandards sind, und in den meisten Fällen auch Bindungen, die Möglichkeiten zur Interaktion mit dem umgebenden System bieten. In einem Browser gibt es beispielsweise Funktionen zur Interaktion mit der aktuell geladenen Website und zum Lesen von Maus- und Tastatureingaben. In p5js gibt es beispielsweise diese Variablen, du musst sie nicht selber deklarieren: 
```js
//p5.js Systemvariablen
mouseX; //x Position der Maus
mouseY; //y Position der Maus
width; //Breite der canvas
height; //Hoehe der canvas
```

Dieser Sketch zeichnet die Ellipse an aktueller Mausposition. Die Variablen `mouseX`,`mouseY` sind Systemvariablen der p5 Library, diese müsst ihr nicht selber deklarieren und auch keine Werte zuweisen. Die Variable `durchmesser` hingegen ist deklariert und bekommt eine Bindung zum Wert 10.

```js 
 let durchmesser = 10;
function setup() {
  createCanvas(400, 400);
  background(240);
}

function draw() {
 
  ellipse(mouseX, mouseY, durchmesser, durchmesser);
}

function mouseClicked(){
  durchmesser=durchmesser+1;
}

```
### Grösse abhängig von Mausposition
```js
let durchmesser=10;
function setup() {
  createCanvas(255, 255);
}

function draw() {
  durchmesser=mouseY;

  ellipse(mouseX, mouseY,durchmesser,durchmesser );
}

```

## Hands-On

Kreiert einen 'Stift', der sich je nach Position in der x und y Achse anders verhaltet. Wofür kannst du `mouseX`, `mouseY` einsetzen? Für Transparenz, Grösse, RGB? <br/><br/>

Beispiele aus dem Unterricht<br/>
<img src="images/Odin.png" width="400"> <img src="images/Odin2.png" width="400"><br/>
<img src="images/img-3.jpg" width="800"><br/>
<img src="images/Alma.png" width="800"><br/>

### Bilder als png speichern
Bild über die Taste 's' speichern, der Bildname wird aus einem Zeitstempel generiert.

```js 
function keyReleased() {
    if (key == 's' || key == 'S') {
        let d = new Date();
        let now = d.getFullYear() + "" + (d.getMonth() + 1) + "" + d.getDate() + "" + (d.getHours() + 1) + "-" + (d.getMinutes() + 1) + "" + (d.getSeconds() + 1) + "-" + frameCount;
        saveCanvas(now, 'png');
    }
}
```



**Videos zur Repetition**

* Vorgegebene Variablen: https://tinyurl.com/y3m3gokd
* Eigene Variablen: https://tinyurl.com/y2xnkyqt