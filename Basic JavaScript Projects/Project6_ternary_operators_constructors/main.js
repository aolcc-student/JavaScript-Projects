// Ternary operator using an age entered by the user
function checkAge() {
var age = document.getElementById("age").value;

// Check whether an age was entered
if (age === "" || Number(age) < 0) {
document.getElementById("ageResult").innerHTML =
"Please enter a valid age.";
return;
}

// Choose one of two messages using the ternary operator
var message = Number(age) >= 18
? "You are an adult."
: "You are under 18.";

document.getElementById("ageResult").innerHTML = message;
}

// Constructor function using the this keyword
function Person(name, age) {
this.name = name;
this.age = age;
}

// Create an object with new and display its properties
function showPerson() {
var student = new Person("Dennise", 21);

document.getElementById("personResult").innerHTML =
student.name + " is " + student.age + " years old.";
}

// Outer function containing an inner function
function outerFunction() {

// This is a nested function
function innerFunction() {
return "This message comes from a nested function!";
}

// Display the result of the inner function
document.getElementById("nestedResult").innerHTML =
innerFunction();
}