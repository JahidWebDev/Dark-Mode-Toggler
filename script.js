const toggle = document.getElementById("theme-toggle");
const body = document.body;
const card = document.getElementById("card");
const sun = document.querySelector(".icon-sun");
const moon = document.querySelector(".icon-moon");

toggle.addEventListener("click", () => {

  body.classList.toggle("bg-black-50");
  body.classList.toggle("text-black");
  body.classList.toggle("bg-gray-900");
  body.classList.toggle("text-white");
   
  card.classList.toggle("bg-black");
  card.classList.toggle("bg-white/30");
  card.classList.toggle("border-black/25");
  card.classList.toggle("border-white/25");

  const overlay = card.querySelector("div.absolute");
  overlay.classList.toggle("from-black/20");
  overlay.classList.toggle("to-black/10");
  overlay.classList.toggle("from-white/20");
  overlay.classList.toggle("to-white/10");
      

  overlay.classList.toggle("text-white");
   sun.classList.toggle("opacity-100");
  sun.classList.toggle("scale-100");
  sun.classList.toggle("-rotate-12");
  sun.classList.toggle("opacity-0");
  sun.classList.toggle("scale-50");

  moon.classList.toggle("opacity-0");
  moon.classList.toggle("scale-50");
  moon.classList.toggle("rotate-0");
  moon.classList.toggle("opacity-100");
  moon.classList.toggle("scale-100");
});
