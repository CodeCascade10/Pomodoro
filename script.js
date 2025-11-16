document.addEventListener('DOMContentLoaded', () => {

  // ELEMENTS
  const pomodoroButton = document.getElementById('pomodoro');
  const shortBreakButton = document.getElementById('shortbreak');
  const longBreakButton = document.getElementById('longbreak');
  const clock = document.getElementById('clock');
  const startButton = document.getElementById('start');
  const pauseButton = document.getElementById('pause');
  const skipButton = document.getElementById('skip');

  // PROGRESS RING
  const ring = document.querySelector(".ring-fill");
  const RADIUS = 90;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  ring.style.strokeDasharray = CIRCUMFERENCE;
  ring.style.strokeDashoffset = CIRCUMFERENCE;

  // VARIABLES
  let currentTimer = null;
  let remainingTime = 0;
  let isPaused = false;

  let cycleCount = 0;
  let currentMode = "pomodoro"; // "pomodoro" | "short" | "long"

  // BUTTON LISTENERS
  pomodoroButton.addEventListener('click', () => { clearInterval(currentTimer); startPomodoro(); });
  shortBreakButton.addEventListener('click', () => { clearInterval(currentTimer); startShortBreak(); });
  longBreakButton.addEventListener('click', () => { clearInterval(currentTimer); startLongBreak(); });
  startButton.addEventListener('click', () => startPomodoro());

  // PAUSE / RESUME
  pauseButton.addEventListener('click', () => {
    isPaused = !isPaused;

    if (isPaused) {
      clearInterval(currentTimer);
      pauseButton.textContent = "Resume";
    } else {
      resumeTimer(remainingTime);
      pauseButton.textContent = "Pause";
    }
  });

  // PROGRESS UPDATE
  function updateProgress(remaining, total) {
    let fraction = remaining / total;
    let offset = CIRCUMFERENCE * (1 - fraction);
    ring.style.strokeDashoffset = offset;
  }

  // RESUME TIMER
  function resumeTimer(timeLeft) {
    let totalTime = timeLeft; // needed for progress bar
    let endTime = Date.now() + timeLeft;

    currentTimer = setInterval(() => {
      remainingTime = endTime - Date.now();

      if (remainingTime <= 0) {
        clearInterval(currentTimer);
        clock.textContent = "00:00";
        nextCycle();
        return;
      }

      updateProgress(remainingTime, totalTime);
      updateClock(remainingTime);
    }, 200);
  }

  // SKIP BUTTON
  skipButton.addEventListener('click', () => {
    clearInterval(currentTimer);

    if (currentMode === "pomodoro") {
      cycleCount++;
      nextCycle();
    } else {
      startPomodoro();
    }
  });

  // DETERMINE NEXT TIMER
  function nextCycle() {
    if (cycleCount % 4 === 0 && cycleCount !== 0) {
      startLongBreak();
    } else {
      startShortBreak();
    }
  }

  // UPDATE CLOCK DISPLAY
  function updateClock(ms) {
    let minutes = Math.floor(ms / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    clock.textContent =
      `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  // TIMER FUNCTIONS
  function startPomodoro() {
    currentMode = "pomodoro";
    isPaused = false;
    pauseButton.textContent = "Pause";
    document.body.className = "pomodoro-mode";

    let total = 25 * 60 * 1000;
    let endTime = Date.now() + total;

    currentTimer = setInterval(() => {
      remainingTime = endTime - Date.now();

      if (remainingTime <= 0) {
        clearInterval(currentTimer);
        clock.textContent = "00:00";
        cycleCount++;
        nextCycle();
        return;
      }

      updateProgress(remainingTime, total);
      updateClock(remainingTime);
    }, 200);
  }

  function startShortBreak() {
    currentMode = "short";
    isPaused = false;
    pauseButton.textContent = "Pause";
    document.body.className = "short-mode";

    let total = 5 * 60 * 1000;
    let endTime = Date.now() + total;

    currentTimer = setInterval(() => {
      remainingTime = endTime - Date.now();

      if (remainingTime <= 0) {
        clearInterval(currentTimer);
        clock.textContent = "00:00";
        startPomodoro();
        return;
      }

      updateProgress(remainingTime, total);
      updateClock(remainingTime);
    }, 200);
  }

  function startLongBreak() {
    currentMode = "long";
    isPaused = false;
    pauseButton.textContent = "Pause";
    document.body.className = "long-mode";

    let total = 15 * 60 * 1000;
    let endTime = Date.now() + total;

    currentTimer = setInterval(() => {
      remainingTime = endTime - Date.now();

      if (remainingTime <= 0) {
        clearInterval(currentTimer);
        clock.textContent = "00:00";
        startPomodoro();
        return;
      }

      updateProgress(remainingTime, total);
      updateClock(remainingTime);
    }, 200);
  }

});
