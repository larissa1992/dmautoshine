// =================================
// LIGHTBOX GALLERY
// =================================

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCounter = document.getElementById("lightbox-counter");

const closeButton = document.querySelector(".lightbox-close");
const prevButton = document.querySelector(".lightbox-arrow.prev");
const nextButton = document.querySelector(".lightbox-arrow.next");

let currentImageIndex = 0;


// Open lightbox

function openLightbox(index) {

    currentImageIndex = index;

    updateLightbox();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


// Update image

function updateLightbox() {

    const image = galleryImages[currentImageIndex];

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${galleryImages.length}`;

}


// Close lightbox

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}


// Next image

function nextImage() {

    currentImageIndex =
        (currentImageIndex + 1) % galleryImages.length;

    updateLightbox();

}


// Previous image

function prevImage() {

    currentImageIndex =
        (currentImageIndex - 1 + galleryImages.length)
        % galleryImages.length;

    updateLightbox();

}


// Click gallery images

galleryImages.forEach((image, index) => {

    image.addEventListener("click", () => {
        openLightbox(index);
    });

});


// Button events

closeButton.addEventListener("click", closeLightbox);

nextButton.addEventListener("click", nextImage);

prevButton.addEventListener("click", prevImage);


// Close when clicking outside the image

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Keyboard navigation

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        prevImage();
    }

});