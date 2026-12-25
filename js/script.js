
document.addEventListener("DOMContentLoaded", () => {

    document.documentElement.classList.add("js-reveal");

    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element => {
            element.classList.add("visible");
        });
        return;
    }

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px"
    });

    elements.forEach(element => {
        observer.observe(element);
    });


    // PAGE 5 — OPEN LETTER
    const openLetterButton = document.getElementById("openLetter");
    const letterContent = document.getElementById("letterContent");
    const letterEnvelope = document.getElementById("letterEnvelope");

    if (openLetterButton && letterContent) {
        openLetterButton.addEventListener("click", () => {
            letterContent.hidden = false;
            openLetterButton.setAttribute("aria-expanded", "true");
            openLetterButton.textContent = "Letter Opened ♡";

            if (letterEnvelope) {
                letterEnvelope.style.opacity = "0.85";
            }

            openLetterButton.disabled = true;
        });
    }


});
