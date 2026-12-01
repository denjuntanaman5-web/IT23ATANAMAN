
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Rosebert Colegio's Portfolio!");

    const navigationLinks = document.querySelectorAll(".nav-links a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigation clicked: " + link.textContent);
        });
    });

});
