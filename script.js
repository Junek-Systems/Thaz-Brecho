// ===== UPGRADE 3 – SCROLL ANIMATION =====
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 120;

    if (elementTop < windowHeight - elementVisible) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const scroll = window.scrollY;
  hero.style.backgroundPositionY = `${scroll * 0.4}px`;
});

document.addEventListener("DOMContentLoaded", () => {
  const text = document.querySelector(".reveal-text");

  if (!text) return;

  const words = text.innerHTML.split(" ");
  text.innerHTML = "";

  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.innerHTML = word + " ";
    span.style.animationDelay = `${index * 0.15}s`;
    text.appendChild(span);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const transition = document.getElementById("page-transition");
  const links = document.querySelectorAll("a");

  if (!transition) return;

  links.forEach(link => {
    const href = link.getAttribute("href");

    if (!href || href.startsWith("#") || href.startsWith("http")) return;

    link.addEventListener("click", e => {
      e.preventDefault();
      transition.classList.add("active");

      setTimeout(() => {
        window.location.href = href;
      }, 600);
    });
  });
});

const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");

if (dot && outline) {
  window.addEventListener("mousemove", e => {
    const { clientX, clientY } = e;

    dot.style.left = `${clientX}px`;
    dot.style.top = `${clientY}px`;

    outline.style.left = `${clientX}px`;
    outline.style.top = `${clientY}px`;
  });
}

window.addEventListener("mousemove", e => {
  const { clientX, clientY } = e;

  dot.style.left = `${clientX}px`;
  dot.style.top = `${clientY}px`;

  outline.style.left = `${clientX}px`;
  outline.style.top = `${clientY}px`;
});

const hanger = document.querySelector(".cursor-hanger");

if (hanger) {
  window.addEventListener("mousemove", e => {
    hanger.style.left = `${e.clientX}px`;
    hanger.style.top = `${e.clientY}px`;
  });
}


