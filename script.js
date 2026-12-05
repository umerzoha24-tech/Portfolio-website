"use strict";

// WAIT FOR PAGE TO LOAD AND HIDE LOADER
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    window.setTimeout(() => {
      loader.classList.add("done");
    }, 1700);
  }
});

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// PROJECT SLIDER
const slider = document.getElementById("projectSlider");
const projectCards = slider
  ? Array.from(slider.querySelectorAll(".project-card"))
  : [];

const nextButton = document.getElementById("nextProject");
const prevButton = document.getElementById("prevProject");
const progress = document.getElementById("sliderProgress");

let currentIndex = 0;
let autoSlideTimer = null;

function getSliderStep() {
  if (!slider || projectCards.length === 0) return 0;

  const cardWidth = projectCards[0].getBoundingClientRect().width;
  const styles = window.getComputedStyle(slider);
  const gap = parseFloat(styles.columnGap || styles.gap) || 0;

  return cardWidth + gap;
}

function updateSlider() {
  if (!slider || projectCards.length === 0) return;

  const maxIndex = projectCards.length - 1;
  currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

  slider.scrollTo({
    left: currentIndex * getSliderStep(),
    behavior: "smooth"
  });

  updateSliderProgress();
}

function updateSliderProgress() {
  if (!progress || projectCards.length === 0) return;

  const percentage = ((currentIndex + 1) / projectCards.length) * 100;
  progress.style.width = `${percentage}%`;
}

function stopAutoSlide() {
  if (autoSlideTimer) {
    window.clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
}

function startAutoSlide() {
  stopAutoSlide();

  if (!slider || projectCards.length < 2) return;

  autoSlideTimer = window.setInterval(() => {
    if (document.hidden) return;

    currentIndex =
      currentIndex >= projectCards.length - 1 ? 0 : currentIndex + 1;

    updateSlider();
  }, 4500);
}

if (slider && projectCards.length > 0) {
  nextButton?.addEventListener("click", () => {
    currentIndex =
      currentIndex >= projectCards.length - 1 ? 0 : currentIndex + 1;

    updateSlider();
    startAutoSlide();
  });

  prevButton?.addEventListener("click", () => {
    currentIndex =
      currentIndex <= 0 ? projectCards.length - 1 : currentIndex - 1;

    updateSlider();
    startAutoSlide();
  });

  slider.addEventListener("scroll", () => {
    const step = getSliderStep();

    if (!step) return;

    currentIndex = Math.max(
      0,
      Math.min(
        Math.round(slider.scrollLeft / step),
        projectCards.length - 1
      )
    );

    updateSliderProgress();
  }, { passive: true });

  slider.addEventListener("mouseenter", stopAutoSlide);
  slider.addEventListener("mouseleave", startAutoSlide);
  slider.addEventListener("touchstart", stopAutoSlide, { passive: true });
  slider.addEventListener("touchend", startAutoSlide, { passive: true });

  window.addEventListener("resize", updateSlider);
  startAutoSlide();
}

// SCROLL REVEAL ANIMATION
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// CUSTOM CURSOR GLOW
const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

// PAUSE MARQUEES WHEN TAB IS HIDDEN
document.addEventListener("visibilitychange", () => {
  document.querySelectorAll(".ticker-track, .skills-track").forEach((track) => {
    track.style.animationPlayState = document.hidden ? "paused" : "running";
  });

  if (document.hidden) {
    stopAutoSlide();
  } else {
    startAutoSlide();
  }
});

// CONTACT FORM
// Opens the visitor's email application with the completed message.
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      alert("Please complete all fields before sending.");
      return;
    }

    const emailBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message
    ].join("\n");

    const mailtoURL =
      `mailto:zohaumer.tech@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoURL;
  });
}