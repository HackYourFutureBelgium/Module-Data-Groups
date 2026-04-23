// store interval ID so we can stop it later 
let alarmInterval = null;
const heading = document.getElementById("timeRemaining");
const input = document.getElementById("alarmSet");
const button = document.getElementById("set");

function setAlarm() {
  // get the input value (in seconds)
  let secondsRemaining = parseInt(input.value);

  // function to format seconds as MM:SS
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    // padStart(2, '0') adds leading zero if needed: 5 becomes '05'
    return `Time Remaining: ${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  // update heading immediately with initial value
  heading.textContent = formatTime(secondsRemaining);

  // clear any existing alarm before starting new one
  if (alarmInterval) {
    clearInterval(alarmInterval);
  }

  // start countdown: every 1000 milliseconds = 1 sec
  alarmInterval = setInterval(() => {
    secondsRemaining--;
    heading.textContent = formatTime(secondsRemaining);

    // when timer reaches zero - play alarm and stop interval
    if (secondsRemaining === 0) {
      clearInterval(alarmInterval);
      playAlarm();
    }
  }, 1000);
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
