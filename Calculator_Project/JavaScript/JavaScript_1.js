// This function checks the selected color
function Color_Function() {

// Get the color selected by the user
var Color = document.getElementById("Color_Input").value;
var Message;

// Use a switch statement to choose a message
switch (Color) {
case "Red":
Message = "You chose Red!";
break;

case "Blue":
Message = "You chose Blue!";
break;

case "Green":
Message = "You chose Green!";
break;

case "Yellow":
Message = "You chose Yellow!";
break;

default:
Message = "Please choose a color.";
}

// Display the result on the webpage
document.getElementById("Output").innerHTML = Message;
}
