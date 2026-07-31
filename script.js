// DOM Elements

const form = document.getElementById("form");
const email = document.getElementById("email");
const emailSuccess = document.getElementById("email-input");
const submitButton = document.getElementById("form-submit");
const dismissButton = document.getElementById("dismiss-button");
const emailError = document.getElementById("email-error");

const mainPage = document.getElementById("main-page");
const successPage = document.getElementById("success-page");


// Handle default form submit behavior

function validateEmailInput(emailValue) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailRegex.test(emailValue)) {
        emailError.textContent = ""; // Return blank if email is valid
        return true;
    } else {
        emailError.textContent = "Valid email required";
        return false;
    }
}

function handleSubmit(e) {
    e.preventDefault();

    const emailValue = email.value;

    const isValid = validateEmailInput(emailValue);

    if (isValid) {
        emailSuccess.textContent = emailValue;
        mainPage.classList.add("hidden");
        successPage.classList.remove("hidden");
    }
}

function returnToMain () {
    email.value = "";
    mainPage.classList.remove("hidden");
    successPage.classList.add("hidden");
}

form.addEventListener("submit", handleSubmit);

dismissButton.addEventListener("click", returnToMain);