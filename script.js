const WHATSAPP_NUMBER = "919790727378";
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.getElementById("menu"), nav = document.getElementById("nav");
menu.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

function sendWhatsApp(message) {
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    alert("WhatsApp is not configured yet. Add the business number in script.js.");
    return;
  }
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
}
document.querySelectorAll(".enquiry").forEach(a => a.addEventListener("click", () => {
  document.getElementById("cChoice").value = a.dataset.choice;
}));
document.querySelectorAll(".package-link").forEach(a => a.addEventListener("click", () => {
  document.getElementById("cChoice").value = "Tour Package";
  document.getElementById("cMessage").value = "I am interested in: " + a.dataset.choice;
}));
document.getElementById("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const choice = document.getElementById("cChoice").value;
  const message = document.getElementById("cMessage").value.trim();
  sendWhatsApp(`Hello SKV TOURS & TRAVELS!\nName: ${name}\nContact: ${phone}\nRequirement: ${choice}\nTravel details: ${message}`);
});

/* =========================================
   CUSTOMER REVIEWS - SAVE PERMANENTLY
========================================= */

const reviewForm = document.getElementById("reviewForm");

const REVIEW_STORAGE_KEY = "skv_travels_reviews";

// Load reviews from browser storage
function getSavedReviews() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(REVIEW_STORAGE_KEY) || "[]"
        );

        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

// Display saved reviews
function displaySavedReviews() {

    if (!reviewList) return;

    // Remove old dynamically generated cards
    reviewList.querySelectorAll(".saved-review").forEach(card => {
        card.remove();
    });

    const reviews = getSavedReviews();

    reviews.forEach(review => {

        const card = document.createElement("article");
        card.className = "review saved-review";

        const stars = document.createElement("b");
        stars.className = "stars";
        stars.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);

        const paragraph = document.createElement("p");
        paragraph.textContent = '"' + review.text + '"';

        const customer = document.createElement("strong");
        customer.textContent = review.name;

        const status = document.createElement("small");
        status.textContent = "Customer feedback";

        card.append(stars, paragraph, customer, status);

        reviewList.appendChild(card);
    });
}

// Submit and save customer review
if (reviewForm && reviewList) {

    reviewForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("rName").value.trim();
        const rating = Number(document.getElementById("rRating").value);
        const text = document.getElementById("rText").value.trim();

        if (!name || !text || rating < 1 || rating > 5) {
            alert("Please enter your name and review.");
            return;
        }

        // Get previously saved reviews
        const reviews = getSavedReviews();

        // Add new review
        reviews.push({
            name: name,
            rating: rating,
            text: text
        });

        try {
            // Save permanently in this browser
            localStorage.setItem(
                REVIEW_STORAGE_KEY,
                JSON.stringify(reviews)
            );

            // Refresh review cards
            displaySavedReviews();

            // Clear form
            reviewForm.reset();

            document.getElementById("rMessage").textContent =
                "Thank you! Your review has been saved.";

            alert("Thank you! Your review has been saved.");

        } catch (error) {
            alert("Unable to save your review. Please try again.");
        }

    });

    // Restore reviews whenever the website opens
    displaySavedReviews();
}

/*
  SKV Travels – original gold-dust particle animation.
  No external library or CDN is required.
*/
(() => {
    const canvas = document.getElementById("gold-particles");
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const GOLD = ["#D4AF37", "#F5D77A", "#C9A45C", "#FFF0B3", "#B8860B"];
    const pointer = { x: -1000, y: -1000, active: false };
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let particles = [];
    let animationFrame = 0;

    const random = (min, max) => Math.random() * (max - min) + min;

    function makeParticle(initial = false) {
        return {
            x: random(0, width),
            y: initial ? random(0, height) : height + random(5, 45),
            radius: random(0.7, 2.1),
            color: GOLD[Math.floor(Math.random() * GOLD.length)],
            alpha: random(0.25, 0.8),
            twinkle: random(0.006, 0.018),
            phase: random(0, Math.PI * 2),
            drift: random(-0.22, 0.22),
            rise: random(0.12, 0.55),
            sparkle: Math.random() < 0.13
        };
    }

    function resize() {
        pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const count = Math.min(115, Math.max(48, Math.round((width * height) / 13500)));
        particles = Array.from({ length: count }, () => makeParticle(true));
    }

    function drawGlow(particle, pulse) {
        const glowRadius = particle.radius * (particle.sparkle ? 7 : 4);
        const gradient = context.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, glowRadius
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(0.25, particle.color + "88");
        gradient.addColorStop(1, particle.color + "00");

        context.globalAlpha = Math.min(1, particle.alpha * pulse);
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(particle.x, particle.y, glowRadius, 0, Math.PI * 2);
        context.fill();

        context.globalAlpha = Math.min(1, particle.alpha * pulse);
        context.fillStyle = "#FFF4CF";
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius * (particle.sparkle ? 0.9 : 0.55), 0, Math.PI * 2);
        context.fill();

        // A few particles briefly form a delicate four-point glint.
        if (particle.sparkle && pulse > 0.72) {
            const length = particle.radius * 3.8;
            context.globalAlpha *= 0.55;
            context.strokeStyle = particle.color;
            context.lineWidth = 0.7;
            context.beginPath();
            context.moveTo(particle.x - length, particle.y);
            context.lineTo(particle.x + length, particle.y);
            context.moveTo(particle.x, particle.y - length);
            context.lineTo(particle.x, particle.y + length);
            context.stroke();
        }
    }

    function animate() {
        context.clearRect(0, 0, width, height);

        for (const particle of particles) {
            particle.phase += particle.twinkle;
            const pulse = 0.58 + Math.sin(particle.phase) * 0.42;

            particle.y -= particle.rise;
            particle.x += particle.drift + Math.sin(particle.phase * 0.7) * 0.12;

            if (pointer.active) {
                const dx = particle.x - pointer.x;
                const dy = particle.y - pointer.y;
                const distance = Math.hypot(dx, dy);
                if (distance > 0 && distance < 115) {
                    const force = (115 - distance) / 115;
                    particle.x += (dx / distance) * force * 0.48;
                    particle.y += (dy / distance) * force * 0.48;
                    particle.alpha = Math.min(1, particle.alpha + 0.006);
                }
            }

            drawGlow(particle, pulse);

            if (particle.y < -20 || particle.x < -30 || particle.x > width + 30) {
                Object.assign(particle, makeParticle(false));
                particle.x = random(0, width);
            }
        }

        context.globalAlpha = 1;
        animationFrame = window.requestAnimationFrame(animate);
    }

    canvas.addEventListener("pointermove", (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
    }, { passive: true });

    canvas.addEventListener("pointerleave", () => {
        pointer.active = false;
    }, { passive: true });

    window.addEventListener("resize", resize, { passive: true });

    resize();
    animate();

    // Stop drawing when the page is hidden to save battery and CPU.
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            window.cancelAnimationFrame(animationFrame);
        } else if (!reducedMotion.matches) {
            animate();
        }
    });
})();

const reviewList = document.getElementById("reviewList");

if (reviewList) {
    let reviewTimer;

    function startReviewScroll() {
        clearInterval(reviewTimer);

        reviewTimer = setInterval(() => {
            const maxScroll =
                reviewList.scrollWidth - reviewList.clientWidth;

            if (maxScroll <= 0) return;

            if (reviewList.scrollLeft >= maxScroll - 5) {
                reviewList.scrollTo({
                    left: 0,
                    behavior: "smooth"
                });
            } else {
                reviewList.scrollBy({
                    left: 360,
                    behavior: "smooth"
                });
            }
        }, 3500);
    }

    function stopReviewScroll() {
        clearInterval(reviewTimer);
    }

    startReviewScroll();

    reviewList.addEventListener("mouseenter", stopReviewScroll);
    reviewList.addEventListener("mouseleave", startReviewScroll);

    reviewList.addEventListener("touchstart", stopReviewScroll);
    reviewList.addEventListener("touchend", startReviewScroll);
}
