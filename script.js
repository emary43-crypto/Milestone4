const aboutButton = document.querySelector("#aboutButton");
const aboutContent = document.querySelector("#aboutContent");

aboutButton.addEventListener("click", function () {
    if (aboutContent.hidden) {
        aboutContent.hidden = false;
        aboutButton.textContent = "Hide About Me";
    } else {
        aboutContent.hidden = true;
        aboutButton.textContent = "Show About Me";
    }
});
const contactForm = document.querySelector("#contactForm");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let isValid = true;

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";

    if (nameInput.value.trim() === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    if (emailInput.value.trim() === "") {
        emailError.textContent = "Please enter your email address.";
        isValid = false;
    }

    if (messageInput.value.trim() === "") {
        messageError.textContent = "Please enter a message.";
        isValid = false;
    }

    if (isValid) {
    contactForm.reset();
    }
});
nameInput.addEventListener("input", function () {
    if (nameInput.value.trim() !== "") {
        nameError.textContent = "";
    }
});

emailInput.addEventListener("input", function () {
    if (emailInput.value.trim() !== "") {
        emailError.textContent = "";
    }
});

messageInput.addEventListener("input", function () {
    if (messageInput.value.trim() !== "") {
        messageError.textContent = "";
    }
});