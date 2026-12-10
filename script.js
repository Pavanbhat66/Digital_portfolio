
$(document).ready(function () {

    // Show or hide extra information using jQuery.
    $("#showMore").click(function () {

        $("#extraInfo").slideToggle(500);

        // Change button text.
        if ($(this).text() === "Show More") {
            $(this).text("Show Less");
        } else {
            $(this).text("Show More");
        }

    });

});

// Display current year using JavaScript.
document.addEventListener("DOMContentLoaded", function () {

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});



