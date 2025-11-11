function setAlarm() {
    // Get input element and value
    const inputElement = document.getElementById("alarmSet");
    const timeInput = parseInt(inputElement.value, 10);

    // Get the time remaining display element
    const timeRemainingElement = document.getElementById("timeRemaining");

    // Validate input
    if (isNaN(timeInput) || timeInput <= 0) {
        alert("Please enter a valid number of seconds");
        return;
    }

    // Set initial remaining time
    let remainingTime = timeInput;

    // Update initial display
    updateTimerDisplay(timeRemainingElement, remainingTime);

    // Clear any existing interval
    if (window.alarmInterval) {
        clearInterval(window.alarmInterval);
    }

    // Start countdown
    window.alarmInterval = setInterval(() => {
        remainingTime--;

        // Update display
        updateTimerDisplay(timeRemainingElement, remainingTime);

        // Check if time is up
        if (remainingTime <= 0) {
            clearInterval(window.alarmInterval);
            playAlarm();
        }
    }, 1000);
}

function updateTimerDisplay(element, seconds) {
    // Format time as MM:SS
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const formattedTime = `Time Remaining: ${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;

    // Update element text
    element.textContent = formattedTime;
}


// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
