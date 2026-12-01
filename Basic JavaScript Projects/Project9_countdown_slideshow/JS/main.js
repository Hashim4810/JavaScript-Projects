// ===============================================================
// COUNTDOWN FUNCTION
// ===============================================================

// Global variable that remembers the running timer, so we can
// stop it if the user clicks Start again.
var timer_ID;

function countdown() {
    // Read the number of seconds the user typed in
    var seconds = document.getElementById("seconds").value;

    // Stop any countdown that is already running
    clearTimeout(timer_ID);

    // tick() runs once per second and counts down by 1
    function tick() {
        // Show the current number of seconds left
        document.getElementById("timer").innerHTML = seconds;
        seconds = seconds - 1;

        if (seconds >= 0) {
            // Still time left: call tick() again in 1000 ms (1 second)
            timer_ID = setTimeout(tick, 1000);
        } else {
            // Countdown finished: show a message instead of a number
            timer_ID = setTimeout(function () {
                document.getElementById("timer").innerHTML = "Time is up!";
            }, 1000);
        }
    }

    // Start the countdown
    tick();
}

// ===============================================================
// SLIDESHOW
// ===============================================================

// Keeps track of which slide is showing. Slides are numbered from 1.
var slideIndex = 1;

// Show the first slide when the page loads
showSlides(slideIndex);

// Next/previous arrows: n is 1 (next) or -1 (previous)
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Dots: jump straight to slide n
function currentSlide(n) {
    showSlides(slideIndex = n);
}

// Hides every slide, then shows only the one at slideIndex
function showSlides(n) {
    var i;
    var slides = document.getElementsByClassName("mySlides");
    var dots = document.getElementsByClassName("dot");

    // If we go past the last slide, wrap back to the first
    if (n > slides.length) {
        slideIndex = 1;
    }
    // If we go before the first slide, wrap around to the last
    if (n < 1) {
        slideIndex = slides.length;
    }

    // Hide all slides
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Remove the "active" highlight from all dots
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    // Show the current slide and highlight its dot
    // (subtract 1 because lists start counting at 0)
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active";
}