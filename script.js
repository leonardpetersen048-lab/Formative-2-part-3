
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('show');
            }
        });
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    const year = document.getElementById("year");
    if(year){
        year.textContent = new Date().getFullYear();
    }
});

document.addEventListener("DOMContentLoaded", function () {

    emailjs.init({
        publicKey: "4waDU1ch8A4qgBV9E"
    });

    const form = document.getElementById("enquiryForm");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const status = document.getElementById("statusMessage");
        status.textContent = "Sending...";

        emailjs.send(
            "service_kx63n3t",
            "template_xasoocp",
            {
                name: document.getElementById("name").value,
                email: document.getElementById("email").value,
                message: document.getElementById("message").value
            }
        )
        .then(function () {
            status.textContent = "Enquiry sent successfully!";
            form.reset();
        })
        .catch(function (error) {
            console.error(error);
            status.textContent = "Failed to send enquiry.";
        });
    });

});