const openBtn = document.getElementById("openBtn");
const opening = document.querySelector(".opening");
const letter = document.getElementById("letter");

openBtn.addEventListener("click", () => {
  opening.style.display = "none";
  letter.classList.remove("hidden");
  window.scrollTo(0, 0);
});

const fades = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        entry.target.classList.remove("inactive");
      } else {
        entry.target.classList.remove("active");
        entry.target.classList.add("inactive");
      }
    });
  },
  {
    threshold: window.innerWidth < 768 ? 0.25 : 0.5,
  }
);

fades.forEach((el) => observer.observe(el));

