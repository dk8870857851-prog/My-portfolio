const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = form.querySelector('input[type="text"]').value;

    alert("Thank you " + name + "! Your message form was submitted successfully.");

    form.reset();
});