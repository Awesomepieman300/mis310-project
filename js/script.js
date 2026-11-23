const exerciseList = document.querySelector(".exercise-list");

if (!exerciseList) {
    console.error("script.js: could not find .exercise-list on this page");
} else {
    const toggleButtons = exerciseList.querySelectorAll(".tips-toggle");
    console.log("script.js loaded: found " + toggleButtons.length + " form tip buttons");

    toggleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            // The tips list sits in the same card as the button that was clicked
            const card = button.closest(".exercise-card");
            const tips = card.querySelector(".form-tips");

            // Add or remove the class; CSS shows the list only when it's present
            const isOpen = tips.classList.toggle("is-open");

            // Update the button's label and tell screen readers the new state
            button.textContent = isOpen ? "Hide form tips" : "Show form tips";
            button.setAttribute("aria-expanded", isOpen);

            console.log(card.querySelector("h3").textContent + " tips are now " + (isOpen ? "shown" : "hidden"));
        });
    });
}