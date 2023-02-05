# Steuerung und Interaktion
Steuerung und Interaktion machen einen grossen Teil der Faszination von Creative Coding aus. Das programmierte Regelwerk wird dadurch lebendig, überraschend und tritt in einen Dialog mit den Nutzer:innen, aber auch mit den Entwerfenden selber.<br/>
Sound, Musik, Stimme erweitern die Möglichkeiten der Interaktion über Maus, Bedienung von Steuerungselementen und Scrollen. <br/>

Wir benutzen als Beispiel das Mikrofon als Input und verwenden die Lautstärke als Parameter für den Sketch (Grösse, Tempo, Transparenz, Farbkanal, etc.) <br/>
p5.js hat eine eigene Sound Library: https://p5js.org/reference/#/libraries/p5.sound zu der es viele Beispiele gibt. Da die Verwendung nicht so sauber gekapselt und auf gewissen Browsern fehlerhaft ist (*), arbeiten wir hier mit einer Klasse, die Hanna Züllig erstellt hat und die direkt auf JavaScript Funktionen zugreift.


<br/>

In der Entwicklung von Software arbeitet man oft mit Black Boxen. Wir programmieren eine Website und bauen auf der Funktion der Netzwerkprotokolle auf, ohne uns um die Transportschichten zu kümmern. Oft arbeitet man mit sogenannten Bibliotheken (libraries), bei denen einen Input und Output interessiert und die genaue Verarbeitung im Inneren überlässt man den Entwickler:innen. Es interessiert als die Dokumentation der Verwendung und nicht die Dokumentation des inneren Aufbaus. <br/>
Nach dem Informatikdidaktiker Andreas Schwill gehören Black Boxen zum Prinzip der Modularisierung in der Informatik. <br/>

### Praxis
Wir benutzen im Beispiel eine zusätzliche Klasse `audio.js`, die als Black Box fungiert. Der Input geht über das Mikrofon des Computers und der Output ist eine Zahl zwischen 0 und 255, abhängig von der Lautstärke.
<br/>

**Dokumentation**

<br/>
Einbindung im Editor und im index.html

```js
/**
 * Die Variable Mikrofon bindet eine Instanz der Klasse Mic
 * Die Variable micLevel nimmt die aktuelle Lautstärke zurück, von 0 bis 255
 * Das Attribut started (Mikrofon.started) true/false zeigt an, ob die User mit dem Sketch interagiert und den Zugriff auf das Mic bewilligt haben
 */
let Mikrofon;
let micLevel;

function setup() {
    createCanvas(400, 400);

    /**
     * Im setup einmalig Zugriff auf das Mikrofon
     */
    Mikrofon = new Mic('Start Mic'); //Parameter übergibt Beschriftung des Buttons

}

function draw() {
    
    /**
     * User muss mit der Seite interagieren, um Zugriff auf das Mikrofon zu erhalten
     */
    if (Mikrofon.started) {
        /**
         * In jedem Frame wird die aktuelle Lautstärke erfragt 
         * Werte die zurückkommen, gehen von 0 bis 255
         * allenfalls umwandeln
         */
        micLevel = Mikrofon.listenMic();

    }
}
```

**Praxis**

Kombination von Transformationen und Black Box Audio Output. <br/><br/>

Beispiel, Manipulation der Drehung über die Lautstärke: https://editor.p5js.org/hzuellig/sketches/v0e7Fw5Lv
<br/>
https://editor.p5js.org/hzuellig/sketches/Lcndw9vTz
<br/>

**Erweitert**
http://www.see-this-sound.at/kompendium/text/35/2.html

<br/><br/>
(*) https://p5js.org/examples/sound-mic-input.html
Das Beispiel läuft nicht auf Safari