const examForm = document.getElementById("examForm");
const examTitle = document.getElementById("examTitle");
const examDate = document.getElementById("examDate");
const examList = document.getElementById("examList");

let exams = [];
try {
  exams = JSON.parse(localStorage.getItem("focus_exams") || "[]");
} catch {
  exams = [];
}

function daysLeft(isoDate) {
  const target = new Date(isoDate + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target - today) / 86400000);
}

function renderExams() {
  exams.sort((a, b) => a.date.localeCompare(b.date));
  examList.innerHTML = exams.map((ex, i) => {
    const d = daysLeft(ex.date);
    const label = d > 0 ? `${d} days left` : d === 0 ? "Today" : "Passed";
    return `
      <li>
        <span><strong>${ex.title}</strong> (${ex.date})</span>
        <span>${label} <button class="del" data-ed="${i}">x</button></span>
      </li>
    `;
  }).join("");
}

examForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!examTitle.value.trim() || !examDate.value) return;
  exams.push({ title: examTitle.value.trim(), date: examDate.value });
  localStorage.setItem("focus_exams", JSON.stringify(exams));
  examTitle.value = "";
  examDate.value = "";
  renderExams();
});

examList.addEventListener("click", (e) => {
  if (e.target.dataset.ed !== undefined) {
    exams.splice(Number(e.target.dataset.ed), 1);
    localStorage.setItem("focus_exams", JSON.stringify(exams));
    renderExams();
  }
});

renderExams();
