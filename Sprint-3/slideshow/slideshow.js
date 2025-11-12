const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];


// Write your code here

// Current image index
let currentIndex = 0;

// Get DOM elements
const carouselImg = document.getElementById('carousel-img');
const forwardBtn = document.getElementById('forward-btn');
const backwardBtn = document.getElementById('backward-btn');

// Function to update the displayed image
function updateImage() {
  carouselImg.src = images[currentIndex];
}

// Forward button event listener
forwardBtn.addEventListener('click', () => {
  // Move to next image, wrapping around to start if at end
  currentIndex = (currentIndex + 1) % images.length;
  updateImage();
});

// Backward button event listener
backwardBtn.addEventListener('click', () => {
  // Move to previous image, wrapping around to end if at start
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateImage();
});
