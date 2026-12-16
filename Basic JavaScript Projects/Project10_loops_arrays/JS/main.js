// ===================================
// PROJECT 10 - LOOPS AND ARRAYS
// ===================================

// 1. WHILE LOOP
// This function displays numbers from 1 to 10.
function Call_Loop() {
let number = 1;
let result = "";

while (number <= 10) {
result += "The number is " + number + "<br>";
number++;
}

document.getElementById("Loop").innerHTML = result;
}


// 2. STRING LENGTH PROPERTY
// This function counts the characters in a string.
function showLength() {
let message = "Hello JavaScript";

// The space is included in the character count.
let count = message.length;

document.getElementById("Length").innerHTML =
"The string has " + count + " characters.";
}


// 3. ARRAY
// This array stores five musical instruments.
let Instruments = [
"Guitar",
"Piano",
"Drums",
"Violin",
"Flute"
];


// 4. FOR LOOP
// This function displays every item in the array.
function for_Loop() {
let Content = "";

for (let i = 0; i < Instruments.length; i++) {
Content += Instruments[i] + "<br>";
}

document.getElementById("List_of_Instruments").innerHTML =
Content;
}


// 5. OBJECT USING LET
// This object contains properties and a method.
let student = {
name: "Sen",
course: "JavaScript",
age: 23,

// This method returns information about the student.
description: function() {
return this.name + " is " + this.age +
" years old and is studying " +
this.course + ".";
}
};


// 6. DISPLAY OBJECT
// This function displays the object's information.
function showObject() {
document.getElementById("Object").innerHTML =
student.description();
}