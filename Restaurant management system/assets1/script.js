setInterval(() => {
  if (document.getElementById('clock')) {
    document.getElementById('clock').textContent = new Date().toLocaleString();
  }
}, 1000);

document.getElementById('loginForm')?.addEventListener('submit', (e) => {
  if (!confirm("Are you sure you want to login?")) e.preventDefault();
});

// clock 
function updateDateTime() {
  const now = new Date();

  document.getElementById("date").textContent =
    now.toLocaleDateString();

  document.getElementById("time").textContent =
    now.toLocaleTimeString();
}

updateDateTime();
setInterval(updateDateTime, 1000);