// Global variable: accessible throughout this script
var globalMessage = "I am a global variable!";

// Local variable: accessible only inside this function
function showScope() {
var localMessage = "I am a local variable!";

document.getElementById("scopeResult").innerHTML =
globalMessage + " " + localMessage;
}

// Function containing an if statement
function checkNumber() {
var number = 10;

if (number > 5) {
document.getElementById("numberResult").innerHTML =
"10 is greater than 5.";
}
}

// Display a message based on the current hour
function Time_function() {
var time = new Date().getHours();
var reply;

if (time < 12) {
reply = "Good morning!";
} else if (time < 18) {
reply = "Good afternoon!";
} else {
reply = "Good evening!";
}

document.getElementById("timeResult").innerHTML = reply;
}

// Debugging example with an intentional error
function debugExample() {
var correctNumber = 10;

// Log the defined variable to help debug
console.log("Correct number:", correctNumber);

// Intentional error: wrong variable name
console.log(wrongNumber);
}
