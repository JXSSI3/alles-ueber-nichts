/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});


/* CLOSE MENU AFTER CLICK */

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


/* =========================
   SCROLL ANIMATIONS
========================= */

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => {
    observer.observe(section);
});


/* =========================
   MOUSE INTERACTION
========================= */

const blobs = document.querySelectorAll(".blob");

document.addEventListener("mousemove", (event) => {
    const x = event.clientX / window.innerWidth;
    const y = event.clientY / window.innerHeight;

    blobs.forEach((blob, index) => {
        const movement = (index + 1) * 15;

        blob.style.translate =
            `${x * movement}px ${y * movement}px`;
    });
});


/* =========================
   LIGHTBOX (GALLERY)
========================= */

document.addEventListener("DOMContentLoaded", () => {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".lightbox-close");

    // Gallery-Items klickbar machen
    document.querySelectorAll(".gallery-item").forEach(item => {
        item.addEventListener("click", () => {
            const src = item.getAttribute("data-src");

            if (src) {
                lightboxImg.src = src;
            } else {
                lightboxImg.src = "";
                lightboxImg.alt = "";
            }

            lightbox.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    // Schließen-Button
    closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    // Klick auf den dunklen Hintergrund schließt
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // ESC-Taste zum Schließen
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        lightboxImg.src = "";
    }
});

/* =========================
   NICHTS TUN – Mini Game
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("nothing-btn");
  const timerDisplay = document.getElementById("nothing-timer");
  const message = document.getElementById("nothing-message");

  if (!btn) return;

  let seconds = 0;
  let interval = null;
  let isRunning = false;

  const messages = [
    { time: 10, text: "Du hältst länger durch als erwartet." },
    { time: 30, text: "Das Nichts beginnt, dich wahrzunehmen." },
    { time: 60, text: "Eine ganze Minute. Beeindruckend unproduktiv." },
    { time: 120, text: "Zwei Minuten absichtlicher Leere." },
    { time: 180, text: "Du bist dem Nichts näher gekommen." }
  ];

  btn.addEventListener("click", () => {
    if (isRunning) return;

    isRunning = true;
    btn.textContent = "LÄUFT…";
    btn.style.opacity = "0.5";
    btn.style.pointerEvents = "none";

    interval = setInterval(() => {
      seconds++;
      timerDisplay.textContent = `\( {seconds} Sekunde \){seconds === 1 ? "" : "n"} im Nichts`;

      const msg = messages.find(m => m.time === seconds);
      if (msg) {
        message.textContent = msg.text;
      }
    }, 1000);
  });
});
