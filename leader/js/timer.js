// const endDate = new Date("2026-12-31T00:00:00").getTime();

// function updateTimer() {
//   const now = new Date().getTime();
//   const distance = endDate - now;

//   if (distance <= 0) {
//     document.querySelector(".hero__action-timer").textContent =
//       "Акция завершена";

//     clearInterval(timerInterval);
//     return;
//   }

//   const days = Math.floor(distance / (1000 * 60 * 60 * 24));
//   const hours = Math.floor(
//     (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
//   );
//   const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
//   const seconds = Math.floor((distance % (1000 * 60)) / 1000);

//   document.getElementById("days").textContent = String(days).padStart(2, "0");
//   document.getElementById("hours").textContent = String(hours).padStart(2, "0");
//   document.getElementById("minutes").textContent = String(minutes).padStart(
//     2,
//     "0",
//   );
//   document.getElementById("seconds").textContent = String(seconds).padStart(
//     2,
//     "0",
//   );
// }

// const timerInterval = setInterval(updateTimer, 1000);
// updateTimer();

const endDate = new Date("2026-12-27T12:29:00").getTime();
const showDays = document.getElementById("days");
const showHours = document.getElementById("hours");
const showMinutes = document.getElementById("minutes");
const showSeconds = document.getElementById("seconds");
const timer = document.querySelector(".hero__action-timer");

function updateTimer() {
  const now = new Date().getTime();

  const distance = endDate - now;

  if (distance <= 0) {
    clearInterval(timerInterval);
    timer.textContent = "Акция завершена";
    return;
  }

  const totalSeconds = Math.floor(distance / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);

  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;

  showDays.textContent = String(days).padStart(2, "0");
  showHours.textContent = String(hours).padStart(2, "0");
  showMinutes.textContent = String(minutes).padStart(2, "0");
  showSeconds.textContent = String(seconds).padStart(2, "0");
}

const timerInterval = setInterval(updateTimer, 1000);
updateTimer();
