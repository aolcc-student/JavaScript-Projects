// Create a dictionary containing information about a car
var Gadget = {
Brand: "Apple",
Model: "Macbook",
Color: "Blue"
};

// Display a key and its value
function showDictionary() {
document.getElementById("Dictionary").innerHTML =
"Brand: " + Gadget.Brand;
}

// Delete the Model key before displaying its value
function deleteProperty() {
delete Gadget.Model;

// The deleted property will return undefined
document.getElementById("Deleted").innerHTML =
"Model: " + Gadget.Model;
}