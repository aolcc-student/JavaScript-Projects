// Join multiple strings into one sentence
function concatFunction() {
var part1 = "I am learning ";
var part2 = "JavaScript ";
var part3 = "string methods!";

var sentence = part1.concat(part2, part3);

document.getElementById("concatResult").innerHTML = sentence;
}

// Extract part of a string using slice()
function sliceFunction() {
var sentence = "I love learning JavaScript!";
var result = sentence.slice(16, 26);

document.getElementById("sliceResult").innerHTML = result;
}

// Convert a number into a string
function stringFunction() {
var number = 123;
var result = number.toString();

document.getElementById("stringResult").innerHTML = result;
}

// Format a number with 4 significant digits
function precisionFunction() {
var number = 123.456789;
var result = number.toPrecision(4);

document.getElementById("precisionResult").innerHTML = result;
}
