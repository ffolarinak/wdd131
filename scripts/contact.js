
// Taste of Nigeria - Contact Form

function displayDates() {
    document.querySelector("#current-year").textContent =
        new Date().getFullYear();

    document.querySelector("#last-modified").textContent =
        `Last Modified: ${document.lastModified}`;
}

function handleFormSubmit(event) {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const favoriteFood = document.querySelector("#favorite-food").value;
    const message = document.querySelector("#message").value.trim();

    const formMessage = document.querySelector("#form-message");

    if (name === "" || email === "" || favoriteFood === "" || message === "") {
        formMessage.textContent = "Please complete all fields before submitting.";
        return;
    }

    const contactDetails = {
        name: name,
        email: email,
        favoriteFood: favoriteFood,
        message: message
    };

    localStorage.setItem("contactDetails", JSON.stringify(contactDetails));

    formMessage.textContent =
        `Thank you, ${name}! Your message has been saved in this browser.`;

    document.querySelector("#contact-form").reset();
}

document.querySelector("#contact-form").addEventListener("submit", handleFormSubmit);

displayDates();
