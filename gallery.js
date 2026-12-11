/* =================================
   GALLERY SLIDER
================================= */

document.querySelectorAll(".project-card").forEach(card => {

    const slides = card.querySelectorAll(".project-slide");

    const dots = card.querySelectorAll(".dot");

    const prevButton = card.querySelector(".prev");

    const nextButton = card.querySelector(".next");

    const counter = card.querySelector(".current-slide");

    const totalCounter = card.querySelector(".total-slides");

    let currentIndex = 0;

    const totalSlides = slides.length;

    if (
        totalSlides === 1 &&
        !card.querySelector(".slider-arrow, .slide-counter, .slider-dots")
    ) {
        return;
    }


    // Set total number of slides

    totalCounter.textContent = String(totalSlides).padStart(2, "0");


    // Display selected slide

    function showSlide(index) {

        currentIndex = (index + totalSlides) % totalSlides;


        // Update images

        slides.forEach((slide, i) => {

            slide.classList.toggle(
                "active",
                i === currentIndex
            );

        });


        // Update navigation dots

        dots.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === currentIndex
            );

        });


        // Update image counter

        counter.textContent = String(
            currentIndex + 1
        ).padStart(2, "0");

    }


    // Next image

    nextButton.addEventListener("click", () => {

        showSlide(currentIndex + 1);

    });


    // Previous image

    prevButton.addEventListener("click", () => {

        showSlide(currentIndex - 1);

    });


    // Navigation dots

    dots.forEach((dot, index) => {

        dot.addEventListener("click", () => {

            showSlide(index);

        });

    });


    // Initialise slider

    showSlide(0);

});