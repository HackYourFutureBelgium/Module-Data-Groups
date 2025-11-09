let setAlarmId = null;
function setAlarm() {
  if (setAlarmId !== null) clearInterval(setAlarmId);
  let timerCount = document.getElementById("alarmSet").value,
    sec = timerCount % 60,
    min = Math.floor((timerCount - sec) / 60);
  document.getElementById("timeRemaining").innerHTML = `Time Remaining: ${min
    .toString()
    .padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;

  setAlarmId = setInterval(() => {
    if (parseInt(sec) === 0) {
      sec = 60;
      min -= 1;
    }
    sec -= 1;
    document.getElementById("timeRemaining").innerHTML = `Time Remaining: ${min
      .toString()
      .padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
    if (min === 0 && sec === 0) {
      playAlarm();
      setAlarm = null;
      document.body.style.backgroundColor = "orange";
    } else {
      document.body.style.backgroundColor = "white";
    }
  }, 1000);
  setTimeout(function () {
    clearInterval(setAlarmId);
  }, timerCount * 1000);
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
