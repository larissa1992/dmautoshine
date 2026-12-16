// =================================
// INITIALIZE AFTER HTML IS LOADED
// =================================

document.addEventListener("DOMContentLoaded", async () => {

    const burger = document.getElementById("burger");
    const nav = document.getElementById("nav");

    if (burger && nav) {
        burger.addEventListener("click", () => {
            const isOpen = burger.getAttribute("aria-expanded") === "true";

            burger.classList.toggle("active", !isOpen);
            nav.classList.toggle("open", !isOpen);
            burger.setAttribute("aria-expanded", String(!isOpen));
            burger.setAttribute("aria-label", isOpen ? "Åbn menu" : "Luk menu");
        });

        nav.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                burger.classList.remove("active");
                nav.classList.remove("open");
                burger.setAttribute("aria-expanded", "false");
                burger.setAttribute("aria-label", "Åbn menu");
            }
        });
    }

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

    // Only initialize lightbox if all required elements exist
    if (
        galleryImages.length > 0 &&
        lightbox &&
        lightboxImage &&
        lightboxCounter &&
        closeButton &&
        prevButton &&
        nextButton
    ) {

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

    }


    // =================================
    // CAR WASH ANIMATION
    // =================================

    const carWash = document.querySelector(".car-wash");

    if (!carWash) return;

    const dirtyImage = carWash.querySelector(".car-wash__dirty");
    const cleanImage = carWash.querySelector(".car-wash__clean");

    if (!dirtyImage || !cleanImage) return;

    // Wait until both images are fully loaded and decoded
    async function prepareImage(image) {
        try {
            if (!image.complete) {
                await new Promise((resolve, reject) => {
                    image.addEventListener("load", resolve, { once: true });
                    image.addEventListener("error", reject, { once: true });
                });
            }

            if (!image.naturalWidth) {
                throw new Error("Image failed to load");
            }

            if (image.decode) {
                await image.decode();
            }

        } catch (error) {
            console.error("Car wash image error:", error);
            throw error;
        }
    }

    try {
        await Promise.all([
            prepareImage(dirtyImage),
            prepareImage(cleanImage)
        ]);

        // Respect reduced motion
        if (window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches) {
            carWash.classList.add("is-ready", "is-static-clean");
            return;
        }

        function startCarWash() {

            carWash.classList.remove("is-cleaning");

            // Reset animation
            void carWash.offsetWidth;

            carWash.classList.add("is-cleaning");
        }

        carWash.addEventListener("animationend", (event) => {
            if (event.animationName !== "reveal-car-wash") return;

            window.setTimeout(startCarWash, 3500);
        });

        // Make the images visible
        carWash.classList.add("is-ready");

        // Wait for browser rendering before starting
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                startCarWash();
            });
        });

    } catch (error) {
        console.error("Car wash animation could not start:", error);
    }

});