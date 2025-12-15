const images = [
  "./assets/butterfly1.png",
  "./assets/butterfly2.png",
  "./assets/butterfly3.png",
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];
// Write your code here

const imageElement = document.getElementById("carousel-img");
const forwardBtn = document.getElementById("forward-btn");
const backwardBtn = document.getElementById("backward-btn");
const autoForwardBtn = document.getElementById("auto-forward");
const autoBackwardBtn = document.getElementById("auto-backward");
const stopBtn = document.getElementById("stop");
const delayInput = document.getElementById("delay");

let currentIndex = 0;
imageElement.src = images[currentIndex];

function showNextImage() {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  imageElement.src = images[currentIndex];
}

function showPreviousImage() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  imageElement.src = images[currentIndex];
}

let autoForwardInterval;
function startAutoForward() {
  autoForwardBtn.disabled = true;
  autoBackwardBtn.disabled = true;

  const delay = Number(delayInput.value);

  autoForwardInterval = setInterval(showNextImage, delay);
}
let autoBackwardInterval;
function startAutoBackward() {
  autoForwardBtn.disabled = true;
  autoBackwardBtn.disabled = true;

  const delay = Number(delayInput.value);

  autoBackwardInterval = setInterval(showPreviousImage, delay);
}

function stopAutoSlideshow() {
  clearInterval(autoForwardInterval);
  clearInterval(autoBackwardInterval);
  autoForwardBtn.disabled = false;
  autoBackwardBtn.disabled = false;
}

forwardBtn.addEventListener("click", showNextImage);
backwardBtn.addEventListener("click", showPreviousImage);
autoForwardBtn.addEventListener("click", startAutoForward);
autoBackwardBtn.addEventListener("click", startAutoBackward);
stopBtn.addEventListener("click", stopAutoSlideshow);
