# Transformationen in p5.js

Transformationen (wie Verschiebung, Rotation, Skalierung, etc.) werden in p5.js nicht auf Objektebene, sondern auf Ebene des Koordinatensystems ausgeführt. Was zuerst kompliziert tönt, ist in der Praxis viel einfacher.  Man kann so ganze Formationen gemeinsam drehen, skalieren, verschieben, ohne sich um die Geometrie des einzelnen Objekts kümmern zu müssen.

## Beispiel Verschieben 
<img src="images/translateN.png" width="300"><br/>
```js
rect(20,20,20,30);//graues Rechteck
translate(20,20);//Verschiebung Koordinatensystem
rect(20,20,20,30);//rotes Rechteck 
```


## Beispiel Rotation
Standardmässig passiert die Rotation des Koordinatensystems um den Nullpunkt links oben. <br/>

<img src="images/rotationN.png" width="500"><br/>
```js
rect(20,20,20,30);//graues Rechteck
rotate(radians(30));//Rotation Koordinatensystem
rect(20,20,20,30);//rotes Rechteck 
```
p5.js erwartet die Angaben zur Rotation im sogenannten Bogenmass (2PI entsprechen 360 Grad). Zum Umrechnen von Grad in Bogenmasse gibt es die Funktion `radians(30)`.

[Ein Beispiel](https://editor.p5js.org/hzuellig/sketches/66-AR__gD)

## Verschieben und Rotation kombiniert

<img src="images/translte-rotate.png" width="700"><br/>

```js
rectMode(CENTER);//zeichnet Rechteck von der Mitte her
translate(50,50);
rotate(radians(30));//Rotation Koordinatensystem
rect(0,0,20,30);//rotes Rechteck Mitte auf Koordinaten 0 des verschobenen und rotierten Systems
```

## Daniel Shiffmann erklärt
https://www.youtube.com/watch?v=o9sgjuh-CBM&t=11s

### Praxis
Betrachte <a href="https://editor.p5js.org/hzuellig/sketches/kYj5kA-IN" target="_blank">diesen Sketch zur Rotation</a> und mache dir eine Kopie. Deine Aufgabe ist nun, das Quadrat ebenfalls rotieren zu lassen. Visuell wird das dann so wie unten aussehen. Tipp: Quadrat erst zeichnen, nachdem die Transformation und Rotation erfolgt ist. <br/>

<img src="images/rotation_uebg.png" width="400"><br/>