// script.js

// Indian Time Greeting

function updateGreeting() {

  const now = new Date();

  const options = {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: true
  };

  const indiaTime = new Intl.DateTimeFormat("en-IN", options).format(now);

  document.getElementById("clock").innerText = indiaTime;

  const hour = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  ).getHours();

  let greeting = "";

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning Rithu 🌞";
  }
  else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon Rithu ☀️";
  }
  else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening Rithu 🌇"; 
  }
  else {
    greeting = "Good Night Rithu 🌙";
  }

  document.getElementById("greeting").innerText = greeting;
}

setInterval(updateGreeting, 1000);

updateGreeting();


// Music Button

// const music = document.getElementById("bg-music");
// const btn = document.getElementById("music-btn");

// btn.addEventListener("click", () => {

//   if (music.paused) {
//     music.play();
//     btn.innerText = "🎵 Pause Music";
//   } else {
//     music.pause();
//     btn.innerText = "🎵 Play Music";
//   }

// });


// Auto play fix

window.addEventListener("click", () => {
  music.play();
}, { once: true });