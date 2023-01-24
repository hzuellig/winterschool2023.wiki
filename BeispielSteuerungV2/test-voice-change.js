/*--- https://github.com/mdn/webaudio-examples ----*/
//const heading = document.querySelector("h1");
//heading.textContent = "CLICK HERE TO START";
document.body.addEventListener("click", init);

function init() {
    // heading.textContent = "Voice-change-O-matic";
    document.body.removeEventListener("click", init);

    // Older browsers might not implement mediaDevices at all, so we set an empty object first
    if (navigator.mediaDevices === undefined) {
        navigator.mediaDevices = {};
    }

    // Some browsers partially implement mediaDevices. We can't assign an object
    // with getUserMedia as it would overwrite existing properties.
    // Add the getUserMedia property if it's missing.
    if (navigator.mediaDevices.getUserMedia === undefined) {
        navigator.mediaDevices.getUserMedia = function(constraints) {
            // First get ahold of the legacy getUserMedia, if present
            const getUserMedia =
                navigator.webkitGetUserMedia ||
                navigator.mozGetUserMedia ||
                navigator.msGetUserMedia;

            // Some browsers just don't implement it - return a rejected promise with an error
            // to keep a consistent interface
            if (!getUserMedia) {
                return Promise.reject(
                    new Error("getUserMedia is not implemented in this browser")
                );
            }

            // Otherwise, wrap the call to the old navigator.getUserMedia with a Promise
            return new Promise(function(resolve, reject) {
                getUserMedia.call(navigator, constraints, resolve, reject);
            });
        };
    }

    // Set up forked web audio context, for multiple browsers
    // window. is needed otherwise Safari explodes
    const audioCtx = new(window.AudioContext || window.webkitAudioContext)();

    let source;



    // Set up the different audio nodes we will use for the app
    const analyser = audioCtx.createAnalyser();
    analyser.minDecibels = -90;
    analyser.maxDecibels = -10;
    analyser.smoothingTimeConstant = 0.85;


    const gainNode = audioCtx.createGain();
    gainNode.connect(audioCtx.destination);



    // Set up canvas context for visualizer
    const canvas = document.querySelector(".visualizer");
    const canvasCtx = canvas.getContext("2d");

    const intendedWidth = document.querySelector(".wrapper").clientWidth;
    canvas.setAttribute("width", intendedWidth);


    // Main block for doing the audio recording
    if (navigator.mediaDevices.getUserMedia) {
        console.log("getUserMedia supported.");
        const constraints = { audio: true };
        navigator.mediaDevices
            .getUserMedia(constraints)
            .then(function(stream) {
                source = audioCtx.createMediaStreamSource(stream);
                source.connect(gainNode);
                gainNode.connect(analyser);


                visualize();

            })
            .catch(function(err) {
                console.log("The following gUM error occured: " + err);
            });
    } else {
        console.log("getUserMedia not supported on your browser!");
    }

    function visualize() {
        WIDTH = canvas.width;
        HEIGHT = canvas.height;

        const visualSetting = "frequencybars";
        console.log(visualSetting);

        if (visualSetting === "sinewave") {
            analyser.fftSize = 2048;
            const bufferLength = analyser.fftSize;
            console.log(bufferLength);

            // We can use Float32Array instead of Uint8Array if we want higher precision
            // const dataArray = new Float32Array(bufferLength);
            const dataArray = new Uint8Array(bufferLength);

            canvasCtx.clearRect(0, 0, WIDTH, HEIGHT);

            const draw = function() {
                drawVisual = requestAnimationFrame(draw);

                analyser.getByteTimeDomainData(dataArray);

                canvasCtx.fillStyle = "rgb(200, 200, 200)";
                canvasCtx.fillRect(0, 0, WIDTH, HEIGHT);

                canvasCtx.lineWidth = 2;
                canvasCtx.strokeStyle = "rgb(0, 0, 0)";

                canvasCtx.beginPath();

                const sliceWidth = (WIDTH * 1.0) / bufferLength;
                let x = 0;

                for (let i = 0; i < bufferLength; i++) {
                    let v = dataArray[i] / 128.0;
                    let y = (v * HEIGHT) / 2;

                    if (i === 0) {
                        canvasCtx.moveTo(x, y);
                    } else {
                        canvasCtx.lineTo(x, y);
                    }

                    x += sliceWidth;
                }

                canvasCtx.lineTo(canvas.width, canvas.height / 2);
                canvasCtx.stroke();
            };

            draw();
        } else if (visualSetting == "frequencybars") {
            analyser.fftSize = 256;
            const bufferLengthAlt = analyser.frequencyBinCount;
            console.log(bufferLengthAlt);

            // See comment above for Float32Array()
            const dataArrayAlt = new Uint8Array(bufferLengthAlt);

            canvasCtx.clearRect(0, 0, WIDTH, HEIGHT);

            const drawAlt = function() {
                drawVisual = requestAnimationFrame(drawAlt);

                analyser.getByteFrequencyData(dataArrayAlt);

                canvasCtx.fillStyle = "rgb(0, 0, 0)";
                canvasCtx.fillRect(0, 0, WIDTH, HEIGHT);

                const barWidth = (WIDTH / bufferLengthAlt) * 2.5;
                let barHeight;
                let x = 0;

                for (let i = 0; i < bufferLengthAlt; i++) {
                    barHeight = dataArrayAlt[i];
                    console.log(dataArrayAlt[i])

                    canvasCtx.fillStyle = "rgb(" + (barHeight + 100) + ",50,50)";
                    canvasCtx.fillRect(
                        x,
                        HEIGHT - barHeight / 2,
                        barWidth,
                        barHeight / 2
                    );

                    x += barWidth + 1;
                }
            };

            drawAlt();
        } else if (visualSetting == "off") {
            canvasCtx.clearRect(0, 0, WIDTH, HEIGHT);
            canvasCtx.fillStyle = "red";
            canvasCtx.fillRect(0, 0, WIDTH, HEIGHT);
        }
    }





}