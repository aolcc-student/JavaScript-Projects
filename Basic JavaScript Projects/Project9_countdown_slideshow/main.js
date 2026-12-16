// Countdown timer
var countdownTimer;

// Start counting down from the entered number of seconds
function countdown() {
var seconds = Number(document.getElementById("seconds").value);
var display = document.getElementById("timer");

// Stop any previous countdown
clearInterval(countdownTimer);

// Check that the input is valid
if (!Number.isInteger(seconds) || seconds < 1) {
display.innerHTML = "Please enter a valid number of seconds.";
return;
}

display.innerHTML = seconds + " seconds remaining";

// Update the timer every second
countdownTimer = setInterval(function() {
seconds--;

if (seconds <= 0) {
clearInterval(countdownTimer);
display.innerHTML = "Time's up!";
} else {
display.innerHTML = seconds + " seconds remaining";
}
}, 1000);
}

// Slideshow functionality
var slideIndex = 0;
var slides = document.getElementsByClassName("slide");

// Show the selected slide and hide the others
function showSlide(index) {
for (var i = 0; i < slides.length; i++) {
slides[i].classList.remove("active");
}

slides[index].classList.add("active");
}

// Move forward or backward through the slides
function changeSlide(direction) {
slideIndex += direction;

// Wrap around when reaching the first or last slide
if (slideIndex >= slides.length) {
slideIndex = 0;
}

if (slideIndex < 0) {
slideIndex = slides.length - 1;
}

showSlide(slideIndex);
}
