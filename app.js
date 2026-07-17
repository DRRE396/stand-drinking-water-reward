const state = JSON.parse(localStorage.getItem("stand-drinking-water-reward-state") || "null") || {
  stand: 4,
  water: 5,
  points: 2450,
  streak: 12,
  lifetimeLiters: 36.2,
  unlocked: 5
};

const badges = [
  ["♟", "First Stand", "Stand up once"],
  ["◒", "Hydration Starter", "Drink 1 glass"],
  ["✿", "Week Warrior", "7-day streak"],
  ["♨", "Double Digits", "10-day streak"],
  ["♙", "Hydration Hero", "100 glasses"],
  ["★", "Consistency King", "30-day streak"]
];

const $ = (selector) => document.querySelector(selector);

function persist() {
  localStorage.setItem("stand-drinking-water-reward-state", JSON.stringify(state));
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function renderBadges() {
  $("#badgeList").innerHTML = badges.map(([icon, name, detail], index) => `
    <div class="badge ${index >= state.unlocked ? "locked" : ""}">
      <div class="badge-art">${index >= state.unlocked ? "🔒" : icon}</div>
      <strong>${name}</strong>
      <small>${detail}</small>
    </div>
  `).join("");
}

function render() {
  const standGoal = 6;
  const waterGoal = 8;
  const progress = Math.min(100, Math.round(((state.stand / standGoal) + (state.water / waterGoal)) / 2 * 100));
  $("#standCount").textContent = `${state.stand} / ${standGoal}`;
  $("#waterCount").textContent = `${state.water} / ${waterGoal}`;
  $("#standBreakdown").textContent = `${state.stand} / ${standGoal}`;
  $("#waterBreakdown").textContent = `${state.water} / ${waterGoal}`;
  $("#progressPercent").textContent = `${progress}%`;
  $("#progressRing").style.background = `conic-gradient(var(--teal) 0 ${progress}%, #dff3f0 ${progress}% 100%)`;
  $("#pointsBalance").textContent = state.points.toLocaleString();
  $("#nextReward").textContent = Math.max(0, 3000 - state.points).toLocaleString();
  $("#streakNumber").textContent = state.streak;
  $("#lifetimeHydration").textContent = `${state.lifetimeLiters.toFixed(1)} L`;
  renderBadges();
  persist();
}

function checkIn(type) {
  const cap = type === "stand" ? 6 : 8;
  const label = type === "stand" ? "Stand" : "Hydrate";
  if (state[type] >= cap) {
    showToast(`${label} goal complete — keep the streak going!`);
    return;
  }
  state[type] += 1;
  state.points += type === "stand" ? 50 : 75;
  if (type === "water") state.lifetimeLiters += 0.25;
  if (state.stand >= 6 && state.water >= 8) state.streak += 1;
  if (state[type] === 1) state.unlocked = Math.max(state.unlocked, 2);
  if (state.streak >= 12) state.unlocked = Math.max(state.unlocked, 4);
  render();
  showToast(`${label} check-in saved · +${type === "stand" ? 50 : 75} points`);
}

$("#standButton").addEventListener("click", () => checkIn("stand"));
$("#waterButton").addEventListener("click", () => checkIn("water"));
$("#snoozeButton").addEventListener("click", () => {
  $("#reminderTitle").textContent = "Reminder snoozed for 10 minutes";
  $("#reminderCopy").textContent = "We’ll gently check in with you again soon.";
  showToast("Reminder snoozed for 10 minutes");
});

document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item === button));
    const section = button.dataset.section;
    if (section === "badges") $("#badgesSection").scrollIntoView({ behavior: "smooth", block: "center" });
    if (section === "rewards") showToast("Rewards preview: your next unlock is 550 points away");
    if (section === "progress") showToast("Progress is calculated from today’s check-ins");
    if (section === "checkins") showToast("Use the two check-in buttons to log a healthy break");
    if (section === "settings") showToast("Settings preview: reminder interval is every 30 minutes");
  });
});

render();
