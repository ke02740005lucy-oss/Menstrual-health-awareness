function learnMore() {
    window.location.href = "about.html";
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}const cards = document.querySelectorAll(".problem-card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        const details = card.querySelector(".details");

        if (details.style.display === "block") {
            details.style.display = "none";
        } else {
            details.style.display = "block";
        }
    });
});
cards = document.querySelectorAll(".myth-card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        const fact = card.querySelector(".fact");

        if (fact.style.display === "block") {
            fact.style.display = "none";
        } else {
            fact.style.display = "block";
        }
    });
});
const form = document.querySelectorAll(
    ".tip-card, .myth-card, .resource-card, .problem-card"
);

cards.forEach(card => {
    card.addEventListener("click", () => {

        const detail =
            card.querySelector(".details") ||
            card.querySelector(".fact") ||
            card.querySelector(".resource-details");

        if (detail.style.display === "block") {
            detail.style.display = "none";
        } else {
            detail.style.display = "block";
        }
    });
});
// CONTACT FORM VALIDATION
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {
            formMessage.style.color = "red";
            formMessage.textContent = "Please fill in all fields.";
        } else {
            formMessage.style.color = "green";
            formMessage.textContent = "Message sent successfully!";
            form.reset();
        }
    });
}
// COMMON PROBLEMS INTERACTION
const problemCards = document.querySelectorAll(".problem-card");

problemCards.forEach(card => {
    card.addEventListener("click", () => {
        const details = card.querySelector(".details");

        if (details.style.display === "block") {
            details.style.display = "none";
        } else {
            details.style.display = "block";
        }
    });
});
function toggleInfo(id) {
    var element = document.getElementById(id);

    if (element.style.display === "none") {
        element.style.display = "block";
    } else {
        element.style.display = "none";
    }
}