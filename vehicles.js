/*
  Vehicle gallery configuration.
  Put your real photos in photos/vehicles/ using the filenames below,
  or change the paths in this file to match your own photo filenames.
*/
(() => {
    const vehicleData = {
        car: {
            title: "Explore Our Car",
            intro: "A comfortable choice for city travel, airport transfers and small family journeys.",
            galleryTitle: "Car <em>Gallery</em>",
            description: "Browse the car photos and choose the right ride for your next journey.",
            photos: [
                { src: "photos/car-1.png", alt: "SKV Travels car exterior", title: "Car – Exterior", note: "Comfortable personal travel" },
                { src: "photos/car-2.png", alt: "SKV Travels car interior", title: "Car – Interior", note: "A closer look inside" },
                { src: "photos/car-3.png", alt: "SKV Travels car side view", title: "Car – Side View", note: "Vehicle details" }
            ]
        },
        traveller: {
            title: "Explore Our Traveller",
            intro: "A practical option for family outings, events, tours and group transportation.",
            galleryTitle: "Traveller <em>Gallery</em>",
            description: "Take a closer look at the traveller and enquire about availability for your group.",
            photos: [
                { src: "photos/traveller-1.png", alt: "SKV Travels traveller exterior", title: "Traveller – Exterior", note: "Group travel" },
                { src: "photos/traveller-2.png", alt: "SKV Travels traveller interior", title: "Traveller – Interior", note: "Passenger seating" },
                { src: "photos/traveller-3.png", alt: "SKV Travels traveller side view", title: "Traveller – Side View", note: "Vehicle details" }
            ]
        }
    };

    const params = new URLSearchParams(window.location.search);
    const requestedType = (params.get("type") || "car").toLowerCase();
    const selected = vehicleData[requestedType] || vehicleData.car;

    document.title = `${selected.title.replace("Explore Our ", "")} | SKV Tours & Travels`;
    document.getElementById("vehicle-title").innerHTML = selected.title.replace(/(Car|Traveller)$/, "<em>$1</em>");
    document.getElementById("vehicle-intro").textContent = selected.intro;
    document.getElementById("gallery-title").innerHTML = selected.galleryTitle;
    document.getElementById("gallery-description").textContent = selected.description;
    document.getElementById("year").textContent = new Date().getFullYear();

    const gallery = document.getElementById("vehicle-gallery");
    const emptyNote = document.getElementById("empty-note");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxCaption = document.getElementById("lightbox-caption");
    let currentIndex = 0;

    selected.photos.forEach((photo, index) => {
        const card = document.createElement("article");
        card.className = "photo-card";

        const button = document.createElement("button");
        button.className = "photo-button";
        button.type = "button";
        button.setAttribute("aria-label", `Open ${photo.title}`);

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt;
        img.loading = "lazy";
        img.addEventListener("error", () => {
            card.hidden = true;
            if (!gallery.querySelector(".photo-card:not([hidden])")) {
                emptyNote.hidden = false;
            }
        });

        const caption = document.createElement("div");
        caption.className = "photo-caption";
        const title = document.createElement("strong");
        title.textContent = photo.title;
        const note = document.createElement("span");
        note.textContent = photo.note;
        caption.append(title, note);
        button.append(img);
        card.append(button, caption);
        gallery.append(card);

        button.addEventListener("click", () => openLightbox(index));
    });

    function openLightbox(index) {
        currentIndex = (index + selected.photos.length) % selected.photos.length;
        const photo = selected.photos[currentIndex];
        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt;
        lightboxCaption.textContent = photo.title;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function showNext(step) {
        openLightbox(currentIndex + step);
    }

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev").addEventListener("click", () => showNext(-1));
    document.getElementById("lightbox-next").addEventListener("click", () => showNext(1));
    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", event => {
        if (!lightbox.classList.contains("open")) return;
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") showNext(1);
        if (event.key === "ArrowLeft") showNext(-1);
    });

    // Subtle original gold-dust animation, matching the home page.
    const canvas = document.getElementById("gold-particles");
    const ctx = canvas && canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canvas || !ctx || reduceMotion) return;

    let w = 0, h = 0, dpr = 1, particles = [], raf = 0;
    const colors = ["#D4AF37", "#F5D77A", "#C9A45C", "#FFF0B3", "#B8860B"];
    const rand = (min, max) => Math.random() * (max - min) + min;

    function resizeCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(100, Math.max(40, Math.round(w * h / 15000)));
        particles = Array.from({ length: count }, () => ({
            x: rand(0, w), y: rand(0, h), r: rand(.7, 2),
            speed: rand(.15, .55), drift: rand(-.2, .2),
            phase: rand(0, Math.PI * 2), color: colors[Math.floor(Math.random() * colors.length)]
        }));
    }

    function animate() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.y -= p.speed;
            p.x += p.drift + Math.sin(p.phase) * .08;
            p.phase += .012;
            const alpha = .25 + (Math.sin(p.phase) + 1) * .25;
            ctx.globalAlpha = alpha;
            ctx.shadowBlur = 9;
            ctx.shadowColor = p.color;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
            if (p.y < -8) { p.y = h + 8; p.x = rand(0, w); }
            if (p.x < -8) p.x = w + 8;
            if (p.x > w + 8) p.x = -8;
        });
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        raf = requestAnimationFrame(animate);
    }

    resizeCanvas();
    animate();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) cancelAnimationFrame(raf);
        else animate();
    });
})();
