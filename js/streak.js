window.getStudyStreak = function () {
  let streak = 0;
  const d = new Date();
  const todayKey = "focus_count_" + d.toISOString().slice(0, 10);
  if (Number(localStorage.getItem(todayKey) || "0") === 0) d.setDate(d.getDate() - 1);
  while (true) {
    const key = "focus_count_" + d.toISOString().slice(0, 10);
    if (Number(localStorage.getItem(key) || "0") > 0) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
};
