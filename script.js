const CONTACT_EMAIL = "nurishkreli5@gmail.com";

const projectDetails = {
  store: {
    type: "ECOMMERCE · FULL STACK",
    title: "Online Store",
    description: "A clothing shop that works from both sides. Customers filter 26 products, shop from a lookbook, use a discount code and follow their delivery. The owner packs orders, edits products and watches the stock. Stock is counted for each colour in each size, and two people can't buy the same last piece. The live demo runs the same shop rules as the server, inside the browser.",
    tags: ["REACT", "EXPRESS", "MONGODB", "STRIPE"],
    images: [
      "projects/online-store/1.webp",
      "projects/online-store/2.webp",
      "projects/online-store/3.webp",
      "projects/online-store/4.webp",
      "projects/online-store/5.webp"
    ],
  },
  resume: {
    type: "CAREER TOOL · RUNS IN THE BROWSER",
    title: "Resume Score",
    description: "Upload a resume as a PDF or Word file and get a score out of 100, with what to fix first. Paste a job description to see which skills are missing. The score comes from fixed rules, so every point is explained and the same resume always gets the same score. The live demo reads the file in your browser and never uploads it. A version with a server can sell the full report with license keys.",
    tags: ["NEXT.JS", "REACT", "PDF.JS"],
    images: [
      "projects/hireability/1.webp",
      "projects/hireability/2.webp",
      "projects/hireability/3.webp",
      "projects/hireability/4.webp",
      "projects/hireability/5.webp"
    ],
  },
  chess: {
    type: "INTERACTIVE APP · CHESS",
    title: "Chess Talent Estimator",
    description: "Ten checkmate puzzles, then an estimated rating band and a breakdown of what you solved. The full version is a small product with accounts and a paid breakdown, unlocked by a license key that the server checks.",
    tags: ["NEXT.JS", "SUPABASE", "CHESS.JS"],
    images: [
      "projects/chess-estimator/1.webp",
      "projects/chess-estimator/2.webp",
      "projects/chess-estimator/3.webp"
    ],
  },
  face: {
    type: "COMPUTER VISION · RUNS IN THE BROWSER",
    title: "FaceScore",
    description: "Takes 78 measurements of a face and skull from one front and one side photo, compares 52 of them with published studies and explains every number. Photos are analysed on the person's own device. The app corrects a tilted head and the stretch of a close selfie, and says openly which values it can't score. Signed-in people can save full reports in a private account.",
    tags: ["REACT", "TYPESCRIPT", "MEDIAPIPE"],
    images: [
      "projects/facescore/1.webp",
      "projects/facescore/2.webp",
      "projects/facescore/3.webp"
    ],
  },
  endgame: {
    type: "MULTIPLAYER GAME · CROSS-PLATFORM",
    title: "Endgame Chess",
    description: "Play chess against Stockfish at three strengths, or against a live opponent. In online games the server checks every move and runs both clocks, so a changed browser can't cheat. The engine runs in a background thread, and the same code builds for the web, iOS and Android.",
    tags: ["NEXT.JS", "SOCKET.IO", "STOCKFISH 19"],
    images: [
      "projects/chess-game/1.webp",
      "projects/chess-game/2.webp",
      "projects/chess-game/3.webp",
      "projects/chess-game/4.webp"
    ],
  },
  proxy: {
    type: "FULL STACK PLATFORM · INFRASTRUCTURE",
    title: "Proxy Provider Platform",
    description: "A platform for selling proxy access, with a customer dashboard, an admin panel and Stripe subscriptions. Usage and limits are counted in Redis, and the proxy servers check every customer and destination with the backend. Everything starts with one Docker command.",
    tags: ["REACT", "NODE.JS", "REDIS · STRIPE"],
    images: [
      "projects/proxy-provider/1.webp",
      "projects/proxy-provider/2.webp",
      "projects/proxy-provider/3.webp",
      "projects/proxy-provider/4.webp"
    ],
  },
  murlan: {
    type: "IN PROGRESS · MULTIPLAYER CARD GAME",
    title: "Murlan Pro",
    description: "The Albanian card game Murlan as an online multiplayer game, at an early stage. There is a Flutter app shell and a Node.js server with Socket.IO, where the server is meant to check every move.",
    tags: ["FLUTTER", "NODE.JS", "SOCKET.IO"],
    images: [],
  },
};

const dialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogType = document.querySelector("#dialog-type");
const dialogDescription = document.querySelector("#dialog-description");
const dialogTags = document.querySelector("#dialog-tags");

const dialogGallery = document.querySelector("#dialog-gallery");
const galleryImg = document.querySelector("#gallery-img");
const galleryPrev = document.querySelector("#gallery-prev");
const galleryNext = document.querySelector("#gallery-next");
const galleryCounter = document.querySelector("#gallery-counter");
const dialogThumbs = document.querySelector("#dialog-thumbs");

let currentGalleryImages = [];
let currentGalleryIndex = 0;

function updateGalleryView() {
  if (!currentGalleryImages.length) {
    dialogGallery.hidden = true;
    return;
  }
  dialogGallery.hidden = false;
  galleryImg.src = currentGalleryImages[currentGalleryIndex];
  galleryImg.alt = `${dialogTitle.textContent} screenshot ${currentGalleryIndex + 1}`;
  galleryCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryImages.length}`;
  galleryPrev.style.display = currentGalleryImages.length > 1 ? "grid" : "none";
  galleryNext.style.display = currentGalleryImages.length > 1 ? "grid" : "none";

  dialogThumbs.querySelectorAll(".gallery-thumb-btn").forEach((btn, idx) => {
    btn.classList.toggle("is-active", idx === currentGalleryIndex);
  });
}

function prevImage() {
  if (currentGalleryImages.length <= 1) return;
  currentGalleryIndex = (currentGalleryIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
  updateGalleryView();
}

function nextImage() {
  if (currentGalleryImages.length <= 1) return;
  currentGalleryIndex = (currentGalleryIndex + 1) % currentGalleryImages.length;
  updateGalleryView();
}

galleryPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  prevImage();
});

galleryNext.addEventListener("click", (e) => {
  e.stopPropagation();
  nextImage();
});

window.addEventListener("keydown", (event) => {
  if (!dialog.open) return;
  if (event.key === "ArrowLeft") {
    prevImage();
  } else if (event.key === "ArrowRight") {
    nextImage();
  }
});

document.querySelectorAll("[data-project]").forEach((card) => {
  card.querySelector(".project-open").addEventListener("click", () => {
    const project = projectDetails[card.dataset.project];
    dialogType.textContent = project.type;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    document.querySelector("#dialog-source").href = card.querySelector(".project-source").href;
    dialogTags.replaceChildren(...project.tags.map((tag) => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      return chip;
    }));

    currentGalleryImages = project.images || [];
    currentGalleryIndex = 0;

    dialogThumbs.replaceChildren(...currentGalleryImages.map((imgSrc, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-thumb-btn" + (index === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", `View screenshot ${index + 1}`);
      const thumb = document.createElement("img");
      thumb.src = imgSrc;
      thumb.alt = "";
      btn.appendChild(thumb);
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        currentGalleryIndex = index;
        updateGalleryView();
      });
      return btn;
    }));

    updateGalleryView();
    dialog.showModal();
    document.body.classList.add("dialog-open");
  });
});

function closeDialog() {
  dialog.close();
  document.body.classList.remove("dialog-open");
}

dialog.querySelector(".dialog-close").addEventListener("click", closeDialog);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});
dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
dialog.querySelector(".dialog-cta").addEventListener("click", closeDialog);

const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector("#mobile-nav");
let navOpenScrollY = 0;

function closeMobileNav() {
  if (mobileNav && !mobileNav.hidden) {
    mobileNav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }
}

function openMobileNav() {
  if (mobileNav) {
    navOpenScrollY = window.scrollY;
    mobileNav.hidden = false;
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Close navigation");
  }
}

menuButton.addEventListener("click", (event) => {
  event.stopPropagation();
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  if (expanded) {
    closeMobileNav();
  } else {
    openMobileNav();
  }
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMobileNav();
  });
});

// Close mobile navigation when clicking outside of it
document.addEventListener("click", (event) => {
  if (mobileNav && !mobileNav.hidden) {
    if (!mobileNav.contains(event.target) && !menuButton.contains(event.target)) {
      closeMobileNav();
    }
  }
});

// Close mobile navigation when scrolling down or moving
window.addEventListener("scroll", () => {
  if (mobileNav && !mobileNav.hidden) {
    if (Math.abs(window.scrollY - navOpenScrollY) > 15) {
      closeMobileNav();
    }
  }
}, { passive: true });

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileNav && !mobileNav.hidden) {
    closeMobileNav();
  }
});

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitSpan = submitButton.querySelector("span:first-child");
  const originalText = submitSpan ? submitSpan.textContent : "Send project inquiry";

  submitButton.disabled = true;
  if (submitSpan) submitSpan.textContent = "Sending...";
  formNote.className = "form-note form-sending";
  formNote.textContent = "Sending your message...";

  try {
    const response = await fetch("https://formspree.io/f/mrpeaond", {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      contactForm.reset();
      formNote.className = "form-note form-success";
      formNote.textContent = "Your form was submitted and we will get back to you.";
    } else {
      const data = await response.json().catch(() => ({}));
      formNote.className = "form-note form-error";
      if (data && data.errors && data.errors.length) {
        formNote.textContent = data.errors.map((err) => err.message).join(", ");
      } else {
        formNote.textContent = "Oops! There was a problem submitting your form. Please try again.";
      }
    }
  } catch (error) {
    formNote.className = "form-note form-error";
    formNote.textContent = "Oops! There was a network error. Please try again.";
  } finally {
    submitButton.disabled = false;
    if (submitSpan) submitSpan.textContent = originalText;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
const footerEmail = document.querySelector("#footer-email");
footerEmail.href = `mailto:${CONTACT_EMAIL}`;
footerEmail.textContent = CONTACT_EMAIL;
footerEmail.setAttribute("aria-label", "Email Nuri Shkreli");

const revealTargets = document.querySelectorAll(".section-heading, .project-card, .service-row, .stack-heading, .stack-row, .about-content, .contact-grid");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((target) => target.classList.add("reveal"));
  
  // Apply subtle stagger classes to sequential siblings in lists/grids
  document.querySelectorAll(".project-grid, .service-list, .stack-list").forEach((container) => {
    container.querySelectorAll(".project-card, .service-row, .stack-row").forEach((child, idx) => {
      const staggerIndex = (idx % 4) + 1;
      child.classList.add(`reveal-stagger-${staggerIndex}`);
    });
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  revealTargets.forEach((target) => observer.observe(target));
}
