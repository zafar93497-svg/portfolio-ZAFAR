window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 50);
});

// Scroll Animation Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // animate once
      }
    });
  },
  {
    threshold: 0.2, // 20% visible = animation start
  }
);

document.querySelectorAll(".hidden").forEach((el) => observer.observe(el));


// ===== Custom Cursor Effect =====
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  cursorOutline.animate(
    {
      left: `${posX}px`,
      top: `${posY}px`,
    },
    { duration: 500, fill: "forwards" }
  );
});

// Add scale effect on hover over links or buttons
document.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorOutline.style.width = "50px";
    cursorOutline.style.height = "50px";
    cursorOutline.style.borderColor = "rgba(255,255,255,0.8)";
  });

  el.addEventListener("mouseleave", () => {
    cursorOutline.style.width = "35px";
    cursorOutline.style.height = "35px";
    cursorOutline.style.borderColor = "rgba(0,188,212,0.6)";
  });
});