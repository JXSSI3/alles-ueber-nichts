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
NICHTS TUN – MINI GAME
========================= */

document.addEventListener("DOMContentLoaded", () => {

const btn = document.getElementById("nothing-btn");
const timerDisplay = document.getElementById("nothing-timer");
const message = document.getElementById("nothing-message");
const nothingScreen = document.getElementById("nothing-screen");

if (!btn || !timerDisplay || !message) return;

let seconds = 0;
let interval = null;
let isRunning = false;

const messages = [
    { time: 10, text: "Du hältst länger durch als erwartet." },
    { time: 30, text: "Das Nichts beginnt, dich wahrzunehmen." },
    { time: 60, text: "Eine ganze Minute. Beeindruckend unproduktiv." },
    { time: 90, text: "Die Seite hält dem Nichts nicht mehr stand." },
    { time: 120, text: "Du wurdest vom Nichts aufgenommen." }
];


/* =========================
   TIMER STARTEN
========================= */

btn.addEventListener("click", () => {

    if (isRunning) return;

    isRunning = true;

    btn.textContent = "LÄUFT…";
    btn.style.opacity = "0.5";
    btn.style.pointerEvents = "none";

    interval = setInterval(() => {

        seconds++;

        // Timer aktualisieren
        if (seconds === 1) {
            timerDisplay.textContent = "1 Sekunde im Nichts";
        } else {
            timerDisplay.textContent =
                seconds + " Sekunden im Nichts";
        }


        /* =========================
           NACHRICHTEN
        ========================= */

        const msg = messages.find(m => m.time === seconds);

        if (msg) {
            message.textContent = msg.text;
        }


        /* =========================
           90 SEKUNDEN
           ERSTE STÖRUNGEN
        ========================= */

        if (seconds === 90) {

            document.body.style.transition = "filter 4s ease";
            document.body.style.filter =
                "contrast(1.2) brightness(0.9)";

        }


        /* =========================
           110 SEKUNDEN
           ERSTE VERZERRUNGEN
        ========================= */

        if (seconds === 110) {

            document.body.style.filter =
                "contrast(1.4) brightness(0.75) blur(1px)";

            document.querySelectorAll(
                ".section, .navigation, footer"
            ).forEach(el => {

                el.style.transition =
                    "transform 3.5s, opacity 4.5s";

                el.style.transform =
                    "rotate(" + (Math.random() * 4 - 2) + "deg)";

            });

        }


        /* =========================
           125 SEKUNDEN
           ZERFALL DER WEBSITE
        ========================= */

        if (seconds === 125) {

            document.body.classList.add("chaos-mode");
            document.body.style.filter =
                "contrast(1.8) brightness(0.5) blur(2px)";

            const random = (min, max) =>
                Math.random() * (max - min) + min;


            // Alle Website-Elemente
            const elements = document.querySelectorAll(
                ".section, .navigation, footer"
            );

            elements.forEach(el => {

                el.classList.add("decay");

                el.style.setProperty(
                    "--x", random(-100, 100) + "px"
                );

                el.style.setProperty(
                    "--y", random(-100, 100) + "px"
                );

                el.style.setProperty(
                    "--x2", random(-150, 150) + "px"
                );

                el.style.setProperty(
                    "--y2", random(-150, 150) + "px"
                );

                el.style.setProperty(
                    "--x3", random(-200, 200) + "px"
                );

                el.style.setProperty(
                    "--y3", random(-200, 200) + "px"
                );

                el.style.setProperty(
                    "--rotation", random(-45, 45) + "deg"
                );

                el.style.setProperty(
                    "--duration", random(3, 8) + "s"
                );

                el.style.opacity = "0.7";

            });


            // BLOBS: Eigenständige Bewegung
            document.querySelectorAll(".blob").forEach(blob => {

                blob.classList.add("blob-decay");

                blob.style.setProperty(
                    "--blob-x", random(-300, 300) + "px"
                );

                blob.style.setProperty(
                    "--blob-y", random(-300, 300) + "px"
                );

                blob.style.setProperty(
                    "--blob-rotation", random(-180, 180) + "deg"
                );

                blob.style.setProperty(
                    "--blob-duration", random(4, 10) + "s"
                );

            });


            message.textContent =
                "Die Seite hält dem Nichts nicht mehr stand.";

        }

/* =========================
   140 SEKUNDEN
   DAS ENDE
========================= */

if (seconds === 140) {

    // Timer stoppen
    clearInterval(interval);

    // Endscreen vorbereiten
    const nothingScreen = document.getElementById("nothing-screen");

    // Schwarzen Bildschirm einblenden
    nothingScreen.classList.add("active");

    // Warten, bis der Bildschirm vollständig schwarz ist
    setTimeout(() => {

        // Chaoszustand im Hintergrund zurücksetzen
        document.body.classList.remove("chaos-mode");

        // Zerfallsanimationen entfernen
        document.querySelectorAll(".decay, .blob-decay").forEach(el => {

            el.classList.remove("decay", "blob-decay");

            // Ursprüngliche CSS-Einstellungen wiederherstellen
            el.style.animation = "";
            el.style.transform = "";
            el.style.translate = "";
            el.style.opacity = "";

        });

        // Visuelle Verzerrungen zurücksetzen
        document.body.style.filter = "";
        document.body.style.transition = "";

    }, 4000);

}

    }, 1000);

});

});
