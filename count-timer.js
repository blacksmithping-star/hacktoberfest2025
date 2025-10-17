const countdown = document.getElementById("countdown");
const target = new Date("2025-12-31T23:59:59");

setInterval(() => {
  const now = new Date();
  const diff = target - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  countdown.textContent = `${days}d ${hours}h ${mins}m ${secs}s`;
}, 1000);
