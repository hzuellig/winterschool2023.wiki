# Verzweigungen und bedingte Anweisungen

Eine bedingte Anweisung ist ein Programmabschnitt, der nur unter einer bestimmten Bedingung ausgeführt wird. <br/>

In Pseudo-Code könnte man sagen: <br/>
`falls (Bedingung zutrifft) dann`<br/>
`Anweisung ausführen`<br/>
`ende`<br/>



In einem Flussdiagramm lässt sich das so darstellen: <br/>
<img src="images/if-statement.jpg" width="300"><br/>

## Beispiel in p5.js:

```js
/**
 * Die Variable mouseIsPressed ist eine Systemvariable von p5.js
 * Sie ist entweder true (maus gedrückt oder false nicht gedrückt)
 * 
 * */

if (mouseIsPressed == true) {
    save("myImage.jpg");
    noLoop();
  }
```

## Auswerten von Bedingungen
Die Bedingung wird ausgewertet und die Auswertung gibt entweder `true` oder `false` zurück. `true` falls etwas wahr ist, `false`, falls es nicht zutrifft. <br/>
Um Bedingungen zu formulieren, gibt es verschiedene Vergleichsoperatoren. Die Gebräuchlichsten sind: <br/>
`<` Weniger als<br/>
`<=` Kleiner oder gleich und kleiner als<br/>
`>` Grösser als<br/>
`>=` Grösser oder gleich und grösser als<br/>
`==` Genau gleich <br/>
`!=` nicht gleich<br/>



