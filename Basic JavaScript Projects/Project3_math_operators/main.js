// Addition using +
function addition() {
var result = 5 + 3;
document.getElementById("add").innerHTML = result;
}

// Subtraction using -
function subtraction() {
var result = 10 - 4;
document.getElementById("subtract").innerHTML = result;
}

// Multiplication using *
function multiplication() {
var result = 6 * 2;
document.getElementById("multiply").innerHTML = result;
}

// Remainder using %
function modulus() {
var result = 10 % 3;
document.getElementById("remainder").innerHTML = result;
}

// Increment using ++
function increment() {
var number = 5;
number++;
document.getElementById("increase").innerHTML = number;
}

// Decrement using --
function decrement() {
var number = 5;
number--;
document.getElementById("decrease").innerHTML = number;
}

// Generate a random number
function randomNumber() {
var result = Math.random();
document.getElementById("random").innerHTML = result;
}
