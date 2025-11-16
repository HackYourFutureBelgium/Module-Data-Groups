const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
  "./example-screenshots/example-level1.png",
];
let currentIndex = 0;
let autoBackInterval;
let autoForwardInterval;
// Write your code here
function clearIntervals() {
  clearInterval(autoBackInterval);
  clearInterval(autoForwardInterval);
  autoBackInterval = null;
  autoForwardInterval = null;
}
function enableAutoButtons() {
  const autoBackButton = document.getElementById("auto-backward");
  const autoForwardButton = document.getElementById("auto-forward");
  autoBackButton.disabled = false;
  autoForwardButton.disabled = false;
}
function disableAutoButtons() {
  const autoBackButton = document.getElementById("auto-backward");
  const autoForwardButton = document.getElementById("auto-forward");
  autoBackButton.disabled = true;
  autoForwardButton.disabled = true;
}
function createSlideshow(images) {
  const imgElement = document.getElementById("carousel-img");
  imgElement.src = images[currentIndex];

  const backButton = document.getElementById("backward-btn");

  const forwardButton = document.getElementById("forward-btn");

  backButton.addEventListener("click", () => {
    clearIntervals();
    enableAutoButtons();
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    imgElement.src = images[currentIndex];
  });

  forwardButton.addEventListener("click", () => {
    clearIntervals();
    enableAutoButtons();
    currentIndex = (currentIndex + 1) % images.length;
    imgElement.src = images[currentIndex];
  });
  const autoBackButton = document.getElementById("auto-backward");
  const autoForwardButton = document.getElementById("auto-forward");

  autoBackButton.addEventListener("click", () => {
    clearIntervals();
    disableAutoButtons();
    autoBackInterval = setInterval(() => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      imgElement.src = images[currentIndex];
    }, 2000);
  });

  autoForwardButton.addEventListener("click", () => {
    clearIntervals();
    disableAutoButtons();
    autoForwardInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      imgElement.src = images[currentIndex];
    }, 2000);
  });
  const stopButton = document.getElementById("stop");
  stopButton.addEventListener("click", () => {
    clearIntervals();
    enableAutoButtons();
  });
}

window.onload = createSlideshow(images);
