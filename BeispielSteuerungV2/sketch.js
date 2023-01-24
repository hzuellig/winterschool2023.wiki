let Mikrofon;
let micLevel;

function setup() {
    createCanvas(200, 200);

    Mikrofon = new Mic('Start Mic'); //Parameter übergibt Beschriftung des Buttons
    frameRate(30);

}


function draw() {
    background(0);
    fill(255);

    if (Mikrofon.started) {
        micLevel = Mikrofon.listenMic(); // 0 bis 255

        let y = height - micLevel;
        ellipse(width / 2, y, 10, 10);
    }



}