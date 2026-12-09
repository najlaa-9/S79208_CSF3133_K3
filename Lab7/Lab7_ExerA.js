document.addEventListener("DOMContentLoaded", function () {
    // 1. Automatic Slideshow
    let slideIndex = 0;

    function showSlides() {
        const slides = document.getElementsByClassName("slide");
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }
        if (slides.length > 0) {
            slides[slideIndex - 1].style.display = "block";
        }
        setTimeout(showSlides, 3000);
    }

    showSlides();

    // 2. Volunteer Registration Progress Bar
    let progress = 0;
    const bar = document.getElementById("bar");
    const progressText = document.getElementById("progress-text");
    const statusMessage = document.getElementById("status-message");
    const joinBtn = document.getElementById("join");
    const resetBtn = document.getElementById("reset");

    joinBtn.addEventListener("click", function () {
        if (progress < 100) {
            progress += 10;
            bar.style.width = progress + "%";
            progressText.textContent = progress + "%";

            if (progress === 100) {
                statusMessage.textContent = "Registration full!";
                joinBtn.disabled = true;
            }
        }
    });

    resetBtn.addEventListener("click", function () {
        progress = 0;
        bar.style.width = "0%";
        progressText.textContent = "0%";
        statusMessage.textContent = "";
        joinBtn.disabled = false;
    });

    // 3. Independent Collapsible FAQ Sections
    const collapsibleButtons = document.querySelectorAll(".collapsible");

    collapsibleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const panel = this.nextElementSibling;
            if (panel.style.display === "block") {
                panel.style.display = "none";
            } else {
                panel.style.display = "block";
            }
        });
    });
});