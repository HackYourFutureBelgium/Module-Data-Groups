let timeRemaining = 0;
let timer = null;

function setAlarm() {
  timeRemaining = document.getElementById("alarmSet").value;

  if (timeRemaining <= 0) {
    alert("Enter a valid time in seconds!");
    return;
  }

  updateTimeDisplay();

  timer = setInterval(function () {
    timeRemaining--;
    updateTimeDisplay();

    if (timeRemaining <= 0) {
      clearInterval(timer);
      document.body.style.backgroundColor = "red";
      playAlarm();
    }
  }, 1000);
}

function updateTimeDisplay() {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  document.getElementById(
    "timeRemaining"
  ).innerText = `Time Remaining: ${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;
}

function stopAlarmAndReset() {
  clearInterval(timer);
  timeRemaining = 0;
  updateTimeDisplay();
  document.body.style.backgroundColor = "";
  pauseAlarm();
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
