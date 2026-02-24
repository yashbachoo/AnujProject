document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".testimonial-track");
    const cards = document.querySelectorAll(".testimonial-card");
    const prevBtn = document.querySelector(".prev");
    const nextBtn = document.querySelector(".next");

    if (!track || cards.length === 0) return;

    let index = 0;
    const total = cards.length;
    let autoSlide;

    function updateSlide() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    function nextSlide() {
        index = (index + 1) % total;
        updateSlide();
    }

    function prevSlide() {
        index = (index - 1 + total) % total;
        updateSlide();
    }

    if (nextBtn) nextBtn.addEventListener("click", nextSlide);
    if (prevBtn) prevBtn.addEventListener("click", prevSlide);

    // ================= AUTO SLIDE =================
    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlide);
    }

    startAutoSlide();

    // Pause on hover (desktop)
    track.addEventListener("mouseenter", stopAutoSlide);
    track.addEventListener("mouseleave", startAutoSlide);

    // ================= TOUCH SUPPORT =================
    let startX = 0;
    let isDragging = false;

    track.addEventListener("touchstart", function (e) {
        startX = e.touches[0].clientX;
        isDragging = true;
        stopAutoSlide();
    });

    track.addEventListener("touchend", function (e) {
        if (!isDragging) return;

        let endX = e.changedTouches[0].clientX;
        let diff = startX - endX;

        if (diff > 50) {
            nextSlide();
        } else if (diff < -50) {
            prevSlide();
        }

        isDragging = false;
        startAutoSlide();
    });

});