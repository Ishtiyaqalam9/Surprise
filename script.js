"use strict";

// ============================================================
// PERSONALIZE YOUR PERMANENT PHOTOS HERE
// 1. Copy your photos into the "images" folder.
// 2. Add one object per photo below, following the examples.
// 3. Save the file and refresh index.html.
// ============================================================
const photos = [
    {
        src: "images/cover.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/01.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/02.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/03.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/04.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/05.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/06.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/07.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/08.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/09.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/10.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/11.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    },
    {
        src: "images/12.jpg",
        kicker: "A moment I treasure",
        title: "You make ordinary days unforgettable."
    }

    // Example:
    // ,{
    //     src: "images/photo2.jpg",
    //     kicker: "One of our favorite days",
    //     title: "Every adventure feels better with you."
    // }
];

const romanticMessage =
    "Nizum, you are one of the greatest blessings in my life. " +
    "Your smile brightens my world, your love gives me strength, " +
    "and every day with you becomes a memory I want to keep forever.";

const elements = {
    giftSection: document.getElementById("giftSection"),
    giftBox: document.getElementById("giftBox"),
    openGift: document.getElementById("openGift"),
    surprise: document.getElementById("surprise"),
    music: document.getElementById("bgMusic"),
    musicToggle: document.getElementById("musicToggle"),
    musicLabel: document.getElementById("musicLabel"),
    typing: document.getElementById("typing"),
    hearts: document.getElementById("hearts"),
    slide: document.getElementById("slide"),
    slideKicker: document.getElementById("slideKicker"),
    slideTitle: document.getElementById("slideTitle"),
    currentSlide: document.getElementById("currentSlide"),
    totalSlides: document.getElementById("totalSlides"),
    thumbnails: document.getElementById("thumbnails"),
    prevSlide: document.getElementById("prevSlide"),
    nextSlide: document.getElementById("nextSlide"),
    expandSlide: document.getElementById("expandSlide"),
    slideProgress: document.getElementById("slideProgress"),
    sliderCard: document.querySelector(".slider-card"),
    photoUpload: document.getElementById("photoUpload"),
    uploadNote: document.getElementById("uploadNote"),
    lightbox: document.getElementById("lightbox"),
    lightboxImage: document.getElementById("lightboxImage"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    closeLightbox: document.getElementById("closeLightbox"),
    lightboxPrev: document.getElementById("lightboxPrev"),
    lightboxNext: document.getElementById("lightboxNext"),
    replaySurprise: document.getElementById("replaySurprise"),
    toast: document.getElementById("toast"),
    canvas: document.getElementById("fireworks")
};

let currentIndex = 0;
let typingIndex = 0;
let slideTimer = null;
let heartTimer = null;
let toastTimer = null;
let surpriseOpened = false;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function padNumber(number) {
    return String(number).padStart(2, "0");
}

function showToast(message) {
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 3600);
}

async function playMusic() {
    try {
        await elements.music.play();
        elements.musicToggle.classList.remove("paused");
        elements.musicToggle.setAttribute("aria-label", "Pause music");
        elements.musicLabel.textContent = "Music on";
    } catch (error) {
        elements.musicToggle.classList.add("paused");
        elements.musicToggle.setAttribute("aria-label", "Play music");
        elements.musicLabel.textContent = "Music off";
        showToast("Tap the music button to start the song ♪");
    }
}

function pauseMusic() {
    elements.music.pause();
    elements.musicToggle.classList.add("paused");
    elements.musicToggle.setAttribute("aria-label", "Play music");
    elements.musicLabel.textContent = "Music off";
}

function toggleMusic() {
    if (elements.music.paused) {
        playMusic();
    } else {
        pauseMusic();
    }
}

function typeMessage() {
    elements.typing.classList.add("typing-caret");

    if (reducedMotion) {
        elements.typing.textContent = romanticMessage;
        elements.typing.classList.remove("typing-caret");
        return;
    }

    elements.typing.textContent = "";
    typingIndex = 0;

    const typeNext = () => {
        if (typingIndex < romanticMessage.length) {
            elements.typing.textContent += romanticMessage.charAt(typingIndex);
            typingIndex += 1;
            window.setTimeout(typeNext, 28);
        } else {
            elements.typing.classList.remove("typing-caret");
        }
    };

    typeNext();
}

function openSurprise() {
    if (surpriseOpened) return;
    surpriseOpened = true;

    elements.giftSection.classList.add("is-opening");
    elements.surprise.classList.remove("hidden");
    document.body.classList.remove("no-scroll");

    playMusic();
    typeMessage();
    startHearts();
    launchCelebration();
    startSlideTimer();

    window.setTimeout(() => {
        elements.giftSection.classList.add("hidden");
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        revealVisibleElements();
    }, 720);
}

function renderThumbnails() {
    elements.thumbnails.innerHTML = "";

    photos.forEach((photo, index) => {
        const button = document.createElement("button");
        button.className = `thumbnail${index === currentIndex ? " active" : ""}`;
        button.type = "button";
        button.setAttribute("aria-label", `Show photo ${index + 1}`);

        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = "";
        image.loading = "lazy";

        button.appendChild(image);
        button.addEventListener("click", () => showSlide(index, true));
        elements.thumbnails.appendChild(button);
    });
}

function updateSlideContent() {
    const photo = photos[currentIndex];
    elements.slide.src = photo.src;
    elements.slide.alt = photo.title || `Our memory ${currentIndex + 1}`;
    elements.slideKicker.textContent = photo.kicker || "A beautiful memory";
    elements.slideTitle.textContent = photo.title || "Another little piece of our story.";
    elements.currentSlide.textContent = padNumber(currentIndex + 1);
    elements.totalSlides.textContent = padNumber(photos.length);

    const thumbnailButtons = elements.thumbnails.querySelectorAll(".thumbnail");
    thumbnailButtons.forEach((button, index) => {
        button.classList.toggle("active", index === currentIndex);
        if (index === currentIndex) {
            button.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "nearest", inline: "nearest" });
        }
    });
}

function showSlide(index, restartTimer = true) {
    if (!photos.length) return;

    currentIndex = (index + photos.length) % photos.length;
    elements.sliderCard.classList.add("is-changing");

    window.setTimeout(() => {
        updateSlideContent();
        elements.sliderCard.classList.remove("is-changing");
    }, reducedMotion ? 0 : 220);

    if (restartTimer) startSlideTimer();
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function previousSlide() {
    showSlide(currentIndex - 1);
}

function startSlideTimer() {
    clearInterval(slideTimer);
    elements.slideProgress.classList.remove("animate");
    void elements.slideProgress.offsetWidth;

    if (photos.length > 1 && !reducedMotion) {
        elements.slideProgress.classList.add("animate");
        slideTimer = setInterval(() => {
            showSlide(currentIndex + 1, false);
            elements.slideProgress.classList.remove("animate");
            void elements.slideProgress.offsetWidth;
            elements.slideProgress.classList.add("animate");
        }, 6000);
    }
}

function addUploadedPhotos(event) {
    const files = Array.from(event.target.files || []).filter(file => file.type.startsWith("image/"));
    if (!files.length) return;

    files.forEach((file, index) => {
        photos.push({
            src: URL.createObjectURL(file),
            kicker: "A memory added with love",
            title: file.name.replace(/\.[^/.]+$/, "") || `Our special moment ${photos.length + index + 1}`
        });
    });

    renderThumbnails();
    elements.totalSlides.textContent = padNumber(photos.length);
    showSlide(photos.length - files.length);
    elements.uploadNote.textContent = `${files.length} photo${files.length > 1 ? "s" : ""} added for this browser session. Add the files to the images folder for a permanent version.`;
    showToast(`${files.length} beautiful photo${files.length > 1 ? "s" : ""} added ♥`);
    event.target.value = "";
}

function openLightbox() {
    const photo = photos[currentIndex];
    elements.lightboxImage.src = photo.src;
    elements.lightboxCaption.textContent = photo.title || "Our beautiful memory";
    elements.lightbox.classList.remove("hidden");
    document.body.classList.add("no-scroll");
    elements.closeLightbox.focus();
}

function updateLightbox() {
    const photo = photos[currentIndex];
    elements.lightboxImage.src = photo.src;
    elements.lightboxCaption.textContent = photo.title || "Our beautiful memory";
    updateSlideContent();
    startSlideTimer();
}

function closeLightbox() {
    elements.lightbox.classList.add("hidden");
    document.body.classList.remove("no-scroll");
    elements.expandSlide.focus();
}

function createHeart() {
    if (!surpriseOpened || document.hidden) return;

    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.2 ? "♥" : "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 22}px`;
    heart.style.animationDuration = `${7 + Math.random() * 6}s`;
    heart.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    heart.style.setProperty("--spin", `${-80 + Math.random() * 160}deg`);

    elements.hearts.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
}

function startHearts() {
    if (reducedMotion || heartTimer) return;
    heartTimer = setInterval(createHeart, 680);
}

// Particle fireworks
const ctx = elements.canvas.getContext("2d");
let particles = [];
let animationFrame = null;

function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    elements.canvas.width = Math.floor(window.innerWidth * ratio);
    elements.canvas.height = Math.floor(window.innerHeight * ratio);
    elements.canvas.style.width = `${window.innerWidth}px`;
    elements.canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function createBurst(x, y, count = 46) {
    const palette = ["#ffd5e1", "#ff83a8", "#fff3d7", "#d9ae62", "#ffffff"];

    for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.18;
        const speed = 2.2 + Math.random() * 4.6;
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            gravity: 0.055 + Math.random() * 0.025,
            friction: 0.982,
            alpha: 1,
            decay: 0.012 + Math.random() * 0.012,
            size: 1.2 + Math.random() * 2.2,
            color: palette[Math.floor(Math.random() * palette.length)]
        });
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles = particles.filter(particle => particle.alpha > 0.03);
    particles.forEach(particle => {
        particle.vx *= particle.friction;
        particle.vy = particle.vy * particle.friction + particle.gravity;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.alpha -= particle.decay;

        ctx.globalAlpha = Math.max(particle.alpha, 0);
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;

    if (particles.length) {
        animationFrame = requestAnimationFrame(animateFireworks);
    } else {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
}

function launchCelebration() {
    if (reducedMotion) return;

    const bursts = [
        [window.innerWidth * .22, window.innerHeight * .3, 44],
        [window.innerWidth * .78, window.innerHeight * .26, 52],
        [window.innerWidth * .5, window.innerHeight * .18, 48]
    ];

    bursts.forEach(([x, y, count], index) => {
        window.setTimeout(() => {
            createBurst(x, y, count);
            if (!animationFrame) animateFireworks();
        }, index * 260);
    });
}

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.14 });

function revealVisibleElements() {
    document.querySelectorAll(".reveal:not(.visible)").forEach(element => observer.observe(element));
}

function replaySurprise() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    launchCelebration();
    startSlideTimer();
    playMusic();
    showToast("For you, once again—with all my love ♥");
}

// Events
elements.openGift.addEventListener("click", openSurprise);
elements.giftBox.addEventListener("click", openSurprise);
elements.musicToggle.addEventListener("click", toggleMusic);
elements.prevSlide.addEventListener("click", previousSlide);
elements.nextSlide.addEventListener("click", nextSlide);
elements.expandSlide.addEventListener("click", openLightbox);
elements.photoUpload.addEventListener("change", addUploadedPhotos);
elements.closeLightbox.addEventListener("click", closeLightbox);
elements.lightboxPrev.addEventListener("click", () => { currentIndex = (currentIndex - 1 + photos.length) % photos.length; updateLightbox(); });
elements.lightboxNext.addEventListener("click", () => { currentIndex = (currentIndex + 1) % photos.length; updateLightbox(); });
elements.replaySurprise.addEventListener("click", replaySurprise);

elements.lightbox.addEventListener("click", event => {
    if (event.target === elements.lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
    const isLightboxOpen = !elements.lightbox.classList.contains("hidden");

    if (event.key === "Escape" && isLightboxOpen) closeLightbox();
    if (event.key === "ArrowLeft") {
        if (isLightboxOpen) {
            currentIndex = (currentIndex - 1 + photos.length) % photos.length;
            updateLightbox();
        } else if (surpriseOpened) {
            previousSlide();
        }
    }
    if (event.key === "ArrowRight") {
        if (isLightboxOpen) {
            currentIndex = (currentIndex + 1) % photos.length;
            updateLightbox();
        } else if (surpriseOpened) {
            nextSlide();
        }
    }
});

window.addEventListener("resize", resizeCanvas);
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        clearInterval(slideTimer);
    } else if (surpriseOpened) {
        startSlideTimer();
    }
});

// Initial setup
resizeCanvas();
renderThumbnails();
updateSlideContent();
elements.totalSlides.textContent = padNumber(photos.length);
document.body.classList.add("no-scroll");
