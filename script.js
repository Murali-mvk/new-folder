let registered = false;
let reminderLimit = 0;
let usageData = [];
let previousData = [];
let timeLabels = [];
let currentUsage = 0;

// Chart setup
const ctx = document.getElementById("usageChart").getContext("2d");
const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: timeLabels,
    datasets: [
      {
        label: "Previous Usage (L/min)",
        data: previousData,
        borderColor: "#48cae4",
        backgroundColor: "rgba(72,202,228,0.2)",
        tension: 0.3,
      },
      {
        label: "Current Usage (L/min)",
        data: usageData,
        borderColor: "#0077b6",
        backgroundColor: "rgba(0,119,182,0.2)",
        tension: 0.3,
      },
    ],
  },
options: {
    scales: {
      y: { beginAtZero: true },
    },
  },
});

// Registration function
document.getElementById("registerBtn").addEventListener("click", () => {
  const mobile = document.getElementById("mobileNumber").value;
  const serial = document.getElementById("meterSerial").value;

  if (mobile.length < 10 || serial.trim() === "") {
    alert("Please enter a valid mobile number and meter serial number.");
    return;
  }

  registered = true;
  document.getElementById("registration").style.display = "none";
  document.getElementById("reminderSection").style.display = "block";
  document.getElementById("usageSection").style.display = "block";
  alert(Registration successful! Meter linked to serial: ${serial});
});

// Reminder setup
document.getElementById("setReminderBtn").addEventListener("click", () => {
  reminderLimit = parseInt(document.getElementById("reminderLimit").value);
  document.getElementById(
    "reminderMsg"
  ).textContent = Reminder set at ${reminderLimit} L/min;
});

// Simulate live water usage updates
function updateUsage() {
  if (!registered) return;

  // Simulate current and previous usage
  currentUsage = Math.floor(Math.random() * 120);
  const prevUsage = Math.floor(Math.random() * 80);
  const time = new Date().toLocaleTimeString();

  usageData.push(currentUsage);
  previousData.push(prevUsage);
  timeLabels.push(time);

  if (usageData.length > 10) {
    usageData.shift();
    previousData.shift();
    timeLabels.shift();
  }

  chart.update();

  document.getElementById(
    "usageInfo"
  ).textContent = Current Usage: ${currentUsage} L/min;

  const alertMsg = document.getElementById("alertMsg");
  alertMsg.style.display =
    reminderLimit && currentUsage > reminderLimit ? "block" : "none";
}

setInterval(updateUsage, 3000); // Update every 3 seconds