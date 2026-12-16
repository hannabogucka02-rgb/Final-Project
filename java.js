
/*custom cursor made with copilot & adjusted*/
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

document
    .querySelectorAll(
        "a, button, .box-button, .musicframe, .placesboxes"
    )
    .forEach((el) => {

        el.addEventListener("mouseenter", () => {
            cursor.classList.add("hover");
        });

        el.addEventListener("mouseleave", () => {
            cursor.classList.remove("hover");
        });

    });

document.addEventListener("mousedown", () => {

    cursor.classList.remove("click");

    void cursor.offsetWidth;

    cursor.classList.add("click");

});

cursor.addEventListener("animationend", (e) => {

    if (e.animationName === "starClick") {
        cursor.classList.remove("click");
    }

});


/*music made with copilot*/
const music = document.getElementById("moodMusic");

const desktopBtn = document.getElementById("musicBtnDesktop");
const mobileBtn = document.getElementById("musicBtnMobile");

const desktopIcon = document.getElementById("playIcon");
const mobileIcon = document.getElementById("playIconMobile");

let playing = false;

function toggleMusic() {
    if (playing) {
        music.pause();
        playing = false;
    } else {
        music.play()
            .then(() => {
                playing = true;
                updateIcons();
            })
            .catch(error => console.log(error));
        return;
    }
    updateIcons();
}
function updateIcons() {
    const icon = playing ? "images/pause.png" : "images/play.png";
    if (desktopIcon) desktopIcon.src = icon;
    if (mobileIcon) mobileIcon.src = icon;
}

desktopBtn?.addEventListener("click", toggleMusic);
mobileBtn?.addEventListener("click", toggleMusic);

/*gallery made with copilot*/
const track = document.getElementById("galleryTrack");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const closeBtn = document.getElementById("closeBtn");

let currentIndex = 0;
let pos = 0;
let speed = 0.5;
let paused = false;

if (track) {
    // duplicate images for infinite scroll
    track.innerHTML += track.innerHTML;
    function scrollGallery() {
        if (!paused) {
            pos -= speed;
            const resetPoint = track.scrollWidth / 2;
            if (Math.abs(pos) >= resetPoint) {
                pos = 0;
            }
            track.style.transform = `translateX(${pos}px)`;
        }
        requestAnimationFrame(scrollGallery);
    }
    track.addEventListener("mouseenter", () => {
        paused = true;
    });
    track.addEventListener("mouseleave", () => {
        paused = false;
    });
    scrollGallery();
}

const images = document.querySelectorAll("#galleryTrack img");

// LIGHTBOX
function openLightbox(index) {
    if (!lightbox || !lightboxImg) return;
    currentIndex = index;
    lightboxImg.src = images[currentIndex].src;
    lightbox.classList.add("active");
}

function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("active");
}

function showNext() {
    currentIndex++;
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }
    lightboxImg.src = images[currentIndex].src;
}

function showPrev() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }
    lightboxImg.src = images[currentIndex].src;
}

images.forEach((img, index) => {
    img.addEventListener("click", () => {
        openLightbox(index);
    });

});

nextBtn?.addEventListener("click", showNext);
prevBtn?.addEventListener("click", showPrev);
closeBtn?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }

});

document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("active")) return;
    if (e.key === "ArrowRight") {
        showNext();
    }
    if (e.key === "ArrowLeft") {
        showPrev();
    }
    if (e.key === "Escape") {
        closeLightbox();
    }

});





