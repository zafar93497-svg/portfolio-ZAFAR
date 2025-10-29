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

// ===== Cursor Trail Animation =====
const canvas = document.getElementById("cursorTrail");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

document.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 3; i++) {
    particles.push({
      x: e.clientX,
      y: e.clientY,
      size: Math.random() * 6 + 2,
      color: `hsl(${Math.random() * 360}, 80%, 60%)`,
      speedX: (Math.random() - 0.5) * 3,
      speedY: (Math.random() - 0.5) * 3,
      life: 100
    });
  }
});

function handleParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.x += p.speedX;
    p.y += p.speedY;
    p.life--;
    p.size *= 0.96;
    if (p.life <= 0 || p.size < 0.5) {
      particles.splice(i, 1);
      i--;
    }
  }
  requestAnimationFrame(handleParticles);
}
handleParticles();

// ===== Scroll Reveal Animation =====
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Initial check



// // ===== Responsive Navbar Toggle =====
// const menuToggle = document.getElementById("menu-toggle");
// const navLinks = document.getElementById("nav-links");

// menuToggle.addEventListener("click", () => {
//   navLinks.classList.toggle("open");
// });

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  // Disable body scroll when menu is open
  document.body.style.overflow = navLinks.classList.contains("open")
    ? "hidden"
    : "auto";
});









