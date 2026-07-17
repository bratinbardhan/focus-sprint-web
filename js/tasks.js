const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem("focus_tasks") || "[]");
} catch {
  tasks = [];
}

function esc(str) {
  return str.replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function saveTasks() {
  localStorage.setItem("focus_tasks", JSON.stringify(tasks));
}

function renderTasks() {
  if (!tasks.length) {
    taskList.innerHTML = `<li style="color:#6c675d">No tasks added yet.</li>`;
    return;
  }
  taskList.innerHTML = tasks.map((t, i) => `
    <li class="${t.done ? "done" : ""}">
      <label>
        <input type="checkbox" data-idx="${i}" ${t.done ? "checked" : ""} />
        <span>${esc(t.text)}</span>
      </label>
      <button class="del" data-del="${i}" aria-label="Remove task">x</button>
    </li>
  `).join("");
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
});

taskList.addEventListener("click", (e) => {
  if (e.target.dataset.idx !== undefined) {
    const i = Number(e.target.dataset.idx);
    tasks[i].done = !tasks[i].done;
    saveTasks();
    renderTasks();
  } else if (e.target.dataset.del !== undefined) {
    tasks.splice(Number(e.target.dataset.del), 1);
    saveTasks();
    renderTasks();
  }
});

renderTasks();
