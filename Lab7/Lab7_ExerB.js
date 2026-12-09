document.addEventListener("DOMContentLoaded", function () {
    // Select all 4 required form fields, progress bar, percentage text, and message
    const fields = document.querySelectorAll(".tracked-field");
    const progressBar = document.getElementById("form-progress-bar");
    const progressPercent = document.getElementById("progress-percent");
    const readyMsg = document.getElementById("ready-msg");
    const form = document.getElementById("membership-form");

    // Function to calculate and update form completion progress (+25% per filled field)
    function updateFormProgress() {
        let filledCount = 0;

        fields.forEach(function (field) {
            if (field.value.trim() !== "") {
                filledCount++;
            }
        });

        const percentage = filledCount * 25;
        progressBar.style.width = percentage + "%";
        progressPercent.textContent = percentage + "%";

        if (percentage === 100) {
            readyMsg.textContent = "Ready to submit!";
        } else {
            readyMsg.textContent = "";
        }
    }

    // Listen for typing or selection changes on each field
    fields.forEach(function (field) {
        field.addEventListener("input", updateFormProgress);
        field.addEventListener("change", updateFormProgress);
    });

    // Optional confirmation message on valid form submission
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thank you for joining KampusFit Club!");
        form.reset();
        updateFormProgress();
    });
});