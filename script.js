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

  if (!btn || !timerDisplay) return;

  let seconds = 0;
  let interval = null;
  let isRunning = false;

  const messages = [
    { time: 10, text: "Du hältst länger durch als erwartet." },
    { time: 30, text: "Das Nichts beginnt, dich wahrzunehmen." },
    { time: 60, text: "Eine ganze Minute. Beeindruckend unproduktiv." },
    { time: 90, text: "Die Seite hält dem Nichts nicht mehr stand." },
    { time: 120, text: "Du wurdest vom Nichts aufgenommen" }
  ];

  btn.addEventListener("click", () => {
    if (isRunning) return;

    isRunning = true;
    btn.textContent = "LÄUFT…";
    btn.style.opacity = "0.5";
    btn.style.pointerEvents = "none";

    interval = setInterval(() => {
      seconds++;

      // Echten Timer-Text setzen
      if (seconds === 1) {
        timerDisplay.textContent = "1 Sekunde im Nichts";
      } else {
        timerDisplay.textContent = seconds + " Sekunden im Nichts";
      }

      // Nachrichten anzeigen
      const msg = messages.find(m => m.time === seconds);
      if (msg) {
        message.textContent = msg.text;
      }

      // Ab 90 Sekunden: leichte Störungen
      if (seconds === 90) {
        document.body.style.transition = "filter 4s";
        document.body.style.filter = "contrast(1.2) brightness(0.9)";
      }

      // Ab 110 Sekunden: stärkere Verzerrung
      if (seconds === 110) {
        document.body.style.filter = "contrast(1.4) brightness(0.75) blur(1px)";
        document.querySelectorAll(".section, .navigation, footer").forEach(el => {
          el.style.transition = "transform 3.5s, opacity 4.5s";
          el.style.transform = "rotate(" + (Math.random() * 2 - 1) + "deg)";
        });
      }

      // Ab 125 Sekunden: starkes Auseinanderbrechen
      if (seconds === 125) {
        document.body.style.filter = "contrast(1.8) brightness(0.5) blur(2px)";
        document.querySelectorAll(".section, .navigation, footer").forEach(el => {
          el.style.transform = "rotate(" + (Math.random() * 6 - 3) + "deg) translateY(" + (Math.random() * 30 - 15) + "px)";
          el.style.opacity = "0.6";
        });
        message.textContent = "Die Seite hält dem Nichts nicht mehr stand.";
      }

      // Ab 140 Sekunden: Rauswurf
      if (seconds === 140) {
        clearInterval(interval);
        message.textContent = "Du wurdest vom Nichts aufgenommen.";

        setTimeout(() => {
          window.location.replace("https://www.google.com/search?q=alles+%C3%BCber+nichts");
        }, 2500);
      }

    }, 1000);
  });
});
