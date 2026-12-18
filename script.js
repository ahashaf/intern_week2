// Elements from the page
const clockEl = document.getElementById("clock");
const dateEl = document.getElementById("date");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const newYearEl = document.getElementById("new-year");
const formatToggle = document.getElementById("format-toggle");

// Start with the 24-hour clock
let use24Hour = true;

// Add a leading zero, so 5 becomes "05"
function pad(value) {
  return String(value).padStart(2, "0");
}

// Show the current time as HH:MM:SS, or hh:mm:ss AM/PM
function updateClock() {
  const now = new Date();

  let hours = now.getHours();
  let suffix = "";

  if (!use24Hour) {
    suffix = hours >= 12 ? " PM" : " AM";
    hours = hours % 12 || 12;
  }

  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());

  clockEl.textContent = `${pad(hours)}:${minutes}:${seconds}${suffix}`;

  dateEl.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Return January 1 of the next year at midnight
function getNextNewYear(now) {
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
}

// Show the time left until New Year
function updateCountdown() {
  const now = new Date();
  const target = getNextNewYear(now);
  const difference = Math.max(0, target - now);

  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = pad(days);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);

  newYearEl.textContent = `New Year starts on ${target.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  })}.`;
}

// Update both displays now, then every second
function updateAll() {
  updateClock();
  updateCountdown();
}

// Switch between 24-hour and 12-hour time
formatToggle.addEventListener("click", () => {
  use24Hour = !use24Hour;
  formatToggle.textContent = use24Hour
    ? "Use 12-hour clock"
    : "Use 24-hour clock";
  updateClock();
});

updateAll();
setInterval(updateAll, 1000);
