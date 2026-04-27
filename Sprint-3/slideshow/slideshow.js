const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];

// Write your code here

// 2. declare global variables
let currentIndex = 0; // current image index
let intervalId = null; // ID timer (for stop)

// 3. find DOM elements
const img = document.getElementById("carousel-img");
const forwardBtn = document.getElementById("forward-btn");
const backwardBtn = document.getElementById("backward-btn");
const autoForwardBtn = document.getElementById("auto-forward");
const autoBackwardBtn = document.getElementById("auto-backward");
const stopBtn = document.getElementById("stop");

// 4. function reloadImage
img.src = images[currentIndex];
   

// 5. function nextImage
function goForward() {
    currentIndex++;

    // cycle if get end -> back to start
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    img.src = images[currentIndex];
}

// 6. function previous image
function goBackward() {

    // cycle if get start -> go to end
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    img.src = images[currentIndex];
}

function startAutoForward() {
    // stop previous interval (if it was)
    stopAuto();

    // start new interval
    intervalId = setInterval(goForward, 2000);

    // disable auto buttons
    autoForwardBtn.disabled = true;
    autoBackwardBtn.disabled = true;
}

// 8. start auto backward
function startAutoBackward() {
    // stop previous interval
    stopAuto();

    // start new interval
    intervalId = setInterval(goBackward, 2000);

    // disable auto buttons
    autoForwardBtn.disabled = true;
    autoBackwardBtn.disabled = true;
}

// 9. stop auto
function stopAuto() {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }

    // enable auto buttons
    autoForwardBtn.disabled = false;
    autoBackwardBtn.disabled = false;
}

// 10. event listeners
forwardBtn.addEventListener("click", goForward);
backwardBtn.addEventListener("click", goBackward);
autoForwardBtn.addEventListener("click", startAutoForward);
autoBackwardBtn.addEventListener("click", startAutoBackward);
stopBtn.addEventListener("click", stopAuto);

// 11. show first image when load
img.src = images[currentIndex];