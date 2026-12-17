// This function calculates the price of a pizza order.
function calculateTotal() {

// Find the selected pizza size and its price.
const selectedSize = document.querySelector('input[name="size"]:checked');
const sizePrice = Number(selectedSize.value);

// Find the selected crust and its additional price.
const crust = document.getElementById("crust");
const crustPrice = Number(crust.value);

// Find all toppings selected by the customer.
const toppings = document.querySelectorAll(".topping:checked");

// Start the total with the size and crust prices.
let total = sizePrice + crustPrice;

// Create a list of selected toppings for the receipt.
let toppingNames = [];

// Add the cost of each selected topping to the total.
toppings.forEach(function(topping) {
total += Number(topping.value);
toppingNames.push(topping.parentElement.textContent.trim());
});

// Get the name of the selected pizza size.
const sizeName = selectedSize.parentElement.textContent.trim();

// Get the name of the selected crust.
const crustName = crust.options[crust.selectedIndex].text;

// Show the final order and calculated price on the webpage.
const receipt = document.getElementById("receipt");

receipt.innerHTML = "";

const heading = document.createElement("h2");
heading.textContent = "Your Pizza Order";
receipt.appendChild(heading);

const summary = document.createElement("p");
summary.textContent = "Size: " + sizeName +
" | Crust: " + crustName;
receipt.appendChild(summary);

const toppingsText = document.createElement("p");
toppingsText.textContent = "Toppings: " +
(toppingNames.length ? toppingNames.join(", ") : "None");
receipt.appendChild(toppingsText);

const totalText = document.createElement("h3");
totalText.textContent = "Total: $" + total.toFixed(2);
receipt.appendChild(totalText);
}
