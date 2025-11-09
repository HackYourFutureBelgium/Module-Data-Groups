let setAlarmId = null;
let isPaused = false;

function setAlarm() {
  if (setAlarmId !== null) clearInterval(setAlarmId);
  isPaused = false;
  let timerCount = parseInt(document.getElementById("alarmSet").value);
  let min = Math.floor(timerCount / 60);
  let sec = timerCount % 60;

  updateDisplay(sec, min);

  setAlarmId = setInterval(() => {
    if (isPaused) return;
    if (sec === 0 && min === 0) {
      clearInterval(setAlarmId);
      setAlarmId = null;
      playAlarm();
      document.body.style.backgroundColor = "orange";
      updateDisplay(sec, min);
      return;
    }

    if (sec === 0) {
      min--;
      sec = 59;
    } else {
      sec--;
    }

    document.body.style.backgroundColor = "white";
    updateDisplay(sec, min);
  }, 1000);
}

function updateDisplay(sec, min) {
  return (document.getElementById(
    "timeRemaining"
  ).textContent = `Time Remaining: ${min.toString().padStart(2, "0")}:${sec
    .toString()
    .padStart(2, "0")}`);
}
function togglePause() {
  isPaused = !isPaused;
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
