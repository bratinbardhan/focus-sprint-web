window.FocusStorage = {
  exportAll() {
    return JSON.stringify({
      tasks: JSON.parse(localStorage.getItem("focus_tasks") || "[]"),
      exams: JSON.parse(localStorage.getItem("focus_exams") || "[]"),
    }, null, 2);
  },
  importAll(rawJson) {
    const data = JSON.parse(rawJson);
    if (Array.isArray(data.tasks)) localStorage.setItem("focus_tasks", JSON.stringify(data.tasks));
    if (Array.isArray(data.exams)) localStorage.setItem("focus_exams", JSON.stringify(data.exams));
  },
};

window.FocusStorage.taskStats = function () {
  const tasks = JSON.parse(localStorage.getItem("focus_tasks") || "[]");
  const done = tasks.filter(t => t.done).length;
  return { total: tasks.length, done, remaining: tasks.length - done };
};
