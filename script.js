// Load data from localStorage
let healthData = JSON.parse(localStorage.getItem("healthData")) || {
  steps: 0,
  water: 0,
  exercise: 0,
  history: [],
};

// Update UI
function updateUI() {
  document.getElementById("stepcount").textContent = healthData.steps;
  document.getElementById("watercount").textContent = healthData.water + " ml";
  document.getElementById("exercisecount").textContent =
    healthData.exercise + " mins";

  localStorage.setItem("healthData", JSON.stringify(healthData));
  updateChart();
}

// Add Activity
document.getElementById("addBtn").addEventListener("click", () => {
  let steps = Number(document.getElementById("stepInput").value) || 0;
  let water = Number(document.getElementById("waterInput").value) || 0;
  let exercise = Number(document.getElementById("exerciseInput").value) || 0;

  healthData.steps += steps;
  healthData.water += water;
  healthData.exercise += exercise;

  healthData.history.push({
    date: new Date().toLocaleDateString(),
    steps,
    water,
    exercise,
  });

  document.getElementById("stepInput").value = "";
  document.getElementById("waterInput").value = "";
  document.getElementById("exerciseInput").value = "";

  updateUI();
});

// Chart.js setup
const ctx = document.getElementById("progressChart").getContext("2d");
const progressChart = new Chart(ctx, {
  type: "bar",
  data: {
    labels: [],
    datasets: [
      { label: "Steps", data: [], backgroundColor: "#00e6ff" },
      { label: "Water (ml)", data: [], backgroundColor: "#7b61ff" },
      { label: "Exercise (mins)", data: [], backgroundColor: "#ff7b7b" },
    ],
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true },
    },
  },
});

// Update Chart
function updateChart() {
  progressChart.data.labels = healthData.history.map((h) => h.date);
  progressChart.data.datasets[0].data = healthData.history.map((h) => h.steps);
  progressChart.data.datasets[1].data = healthData.history.map((h) => h.water);
  progressChart.data.datasets[2].data = healthData.history.map(
    (h) => h.exercise
  );
  progressChart.update();
}

function showToast() {
  console.log("Showing toast reminder");
  const toast = document.createElement("div");
  toast.innerText = "Drink water or take a walk!";
  toast.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #333;
    color: #fff;
    padding: 12px;
    border-radius: 6px;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4000);
}

setInterval(showToast, 60000);

document.getElementById("notifybtn").addEventListener("click", showToast);
updateUI();
