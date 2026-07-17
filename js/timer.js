const clockEl = document.getElementById("clock");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const presetsEl = document.getElementById("presets");
const sessionCountEl = document.getElementById("sessionCount");

let duration = 25 * 60;
let remaining = duration;
let handle = null;

function todayKey() {
  return "focus_count_" + new Date().toISOString().slice(0, 10);
}

function updateSessionBadge() {
  const count = Number(localStorage.getItem(todayKey()) || "0");
  if (sessionCountEl) sessionCountEl.textContent = `Completed today: ${count}`;
}

function format(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function renderClock() {
  clockEl.textContent = format(remaining);
  document.title = `${format(remaining)} - Focus Sprint`;
}

function stop() {
  if (handle) {
    clearInterval(handle);
    handle = null;
  }
  startBtn.textContent = "Start";
}

function toggleTimer() {
  if (handle) {
    stop();
    return;
  }
  startBtn.textContent = "Pause";
  handle = setInterval(() => {
    if (remaining <= 0) {
      stop();
      if (window.playChime) window.playChime();
      const next = Number(localStorage.getItem(todayKey()) || "0") + 1;
      localStorage.setItem(todayKey(), String(next));
      updateSessionBadge();
      return;
    }
    remaining--;
    renderClock();
  }, 1000);
}

document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    e.preventDefault();
    toggleTimer();
  }
});

presetsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-min]");
  if (!btn) return;
  stop();
  duration = Number(btn.dataset.min) * 60;
  remaining = duration;
  presetsEl.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderClock();
});

startBtn.addEventListener("click", toggleTimer);
resetBtn.addEventListener("click", () => {
  stop();
  remaining = duration;
  renderClock();
});

updateSessionBadge();
renderClock();
