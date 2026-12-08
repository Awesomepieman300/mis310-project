const toggleButtons = document.querySelectorAll(".exercise-list .tips-toggle");

if (toggleButtons.length === 0) {
    console.error("script.js: could not find any form of tip buttons on this page");
} else {
    console.log("script.js loaded: found " + toggleButtons.length + " form tip buttons");

    toggleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const card = button.closest(".exercise-card");
            const tips = card.querySelector(".form-tips");

            const isOpen = tips.classList.toggle("is-open");

            button.textContent = isOpen ? "Hide form tips" : "Show form tips";
            button.setAttribute("aria-expanded", isOpen);

            console.log(card.querySelector("h3").textContent + " tips are now " + (isOpen ? "shown" : "hidden"));
        });
    });
}