/**
 * Die Variable Mikrofon bindet eine Instanz der Klasse Mic
 * Die Variable micLevel nimmt die aktuelle Lautstärke zurück, von 0 bis 255
 */
let Mikrofon;
let micLevel;

function setup() {
    createCanvas(400, 400);

    /**
     * Im setup einmalig Zugriff auf das Mikrofon
     */
    Mikrofon = new Mic('Start Mic'); //Parameter übergibt Beschriftung des Buttons
    frameRate(30);

}


function draw() {
    background(0);
    fill(255);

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


        let y = height - micLevel * 2;
        let d = map(micLevel, 0, 255, 10, 100);
        ellipse(width / 2, y, d, d);
    }



}