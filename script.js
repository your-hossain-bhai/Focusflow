const WORK_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;
const SESSION_KEY = "focusflowSessions";

const timerDisplay = document.getElementById("timerDisplay");
const sessionCountEl = document.getElementById("sessionCount");
const warningText = document.getElementById("warningText");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let isWorkSession = true;
let remainingSeconds = WORK_SECONDS;
let sessionsCompleted = Number(localStorage.getItem(SESSION_KEY)) || 0;
let intervalId = null;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(remainingSeconds);
  sessionCountEl.textContent = String(sessionsCompleted);
}

function saveSessions() {
  localStorage.setItem(SESSION_KEY, String(sessionsCompleted));
}

function switchSession() {
  if (isWorkSession) {
    sessionsCompleted += 1;
    saveSessions();
    isWorkSession = false;
    remainingSeconds = BREAK_SECONDS;
  } else {
    isWorkSession = true;
    remainingSeconds = WORK_SECONDS;
  }

  updateDisplay();
}

function tick() {
  if (remainingSeconds > 0) {
    remainingSeconds -= 1;
    updateDisplay();
  } else {
    switchSession();
  }
}

function startTimer() {
  warningText.classList.add("hidden");
  if (intervalId !== null) return;
  intervalId = window.setInterval(tick, 1000);
}

function pauseTimer() {
  if (intervalId === null) return;
  window.clearInterval(intervalId);
  intervalId = null;
}

function resetTimer() {
  pauseTimer();
  isWorkSession = true;
  remainingSeconds = WORK_SECONDS;
  warningText.classList.add("hidden");
  updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    warningText.classList.remove("hidden");
  } else {
    warningText.classList.add("hidden");
  }
});

updateDisplay();
