// TIC TAC TOE GAME
// Player uses X. Computer uses O.

// Keep track of the active player.
let activePlayer = "X";

// Store all selected squares.
let selectedSquares = [];

// Track if the game has ended.
let gameOver = false;

// Prevent clicks during the computer's turn.
let waitingForComputer = false;

// Timers and animation for resetting.
let computerTimer = null;
let resetTimer = null;
let animationId = null;

// All possible winning combinations.
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Play a sound when available.
function audio(audioURL) {
const sound = new Audio(audioURL);

// Missing or blocked audio will not stop the game.
sound.play().catch(function() {});
}

// Display status information.
function updateStatus(message) {
document.getElementById("status").textContent = message;
}

// Apply the correct X or O image if available.
// Otherwise, the text X or O remains visible.
function showMark(square, mark) {
const image = new Image();

const imagePath = mark === "X"
? "images/x.png"
: "images/o.png";

image.onload = function() {
if (square.textContent === mark) {
square.style.backgroundImage =
'url("' + imagePath + '")';

square.style.color = "transparent";
}
};

image.src = imagePath;
}

// Place an X or O in an empty square.
function placeXOrO(squareNumber) {

// Only allow the human player to click.
if (gameOver || waitingForComputer) {
return false;
}

if (activePlayer !== "X") {
return false;
}

const square = document.getElementById(
String(squareNumber)
);

// Prevent selecting an occupied square.
if (square.textContent !== "") {
return false;
}

// Place the player's X.
makeMove(squareNumber, "X");

// Check whether someone has won or tied.
if (checkWinConditions()) {
return true;
}

// Give the computer its turn.
activePlayer = "O";
waitingForComputer = true;
updateStatus("Computer is thinking...");

disableClick();

return true;
}

// Add a player's move to the board.
function makeMove(squareNumber, player) {
const square = document.getElementById(
String(squareNumber)
);

square.textContent = player;
square.className = player === "X"
? "x-mark"
: "o-mark";

// Add square and player to our array.
selectedSquares.push(
String(squareNumber) + player
);

showMark(square, player);

// Play the placement sound.
audio("media/place.mp3");
}

// Temporarily prevent player interaction.
function disableClick() {
computerTimer = setTimeout(function() {

if (!gameOver) {
computersTurn();
}

}, 700);
}

// Select a random empty square for the computer.
function computersTurn() {

if (gameOver) {
return;
}

// Find all remaining empty squares.
let emptySquares = [];

for (let i = 0; i < 9; i++) {
const square = document.getElementById(
String(i)
);

if (square.textContent === "") {
emptySquares.push(i);
}
}

if (emptySquares.length === 0) {
checkWinConditions();
return;
}

// Randomly choose a square.
const randomIndex = Math.floor(
Math.random() * emptySquares.length
);

const pickASquare = emptySquares[randomIndex];

// Place the computer's O.
makeMove(pickASquare, "O");

// Determine whether the game ended.
if (checkWinConditions()) {
return;
}

// Return control to the human player.
activePlayer = "X";
waitingForComputer = false;

updateStatus("Your turn! You are X.");
}

// Search the array for a complete winning pattern.
function arrayIncludes(squareA, squareB, squareC) {

return (
selectedSquares.includes(squareA) &&
selectedSquares.includes(squareB) &&
selectedSquares.includes(squareC)
);
}

// Check all winning and tie conditions.
function checkWinConditions() {

for (let pattern of winPatterns) {

// Check whether X occupies all three squares.
const xWins = pattern.every(function(index) {
return selectedSquares.includes(
String(index) + "X"
);
});

// Check whether O occupies all three squares.
const oWins = pattern.every(function(index) {
return selectedSquares.includes(
String(index) + "O"
);
});

if (xWins || oWins) {

gameOver = true;

const winner = xWins ? "X" : "O";

updateStatus(
winner === "X"
? "You win!"
: "Computer wins!"
);

// Draw a line over the winning combination.
drawWinLine(pattern);

// Play the winning sound.
audio("media/winGame.mp3");

// Reset after the winning line is displayed.
resetTimer = setTimeout(
resetGame,
2200
);

return true;
}
}

// A tie occurs if all nine squares are occupied.
if (selectedSquares.length === 9) {

gameOver = true;

updateStatus("It's a tie!");

audio("media/tie.mp3");

resetTimer = setTimeout(
resetGame,
1800
);

return true;
}

return false;
}

// Draw an animated line through the winning squares.
function drawWinLine(pattern) {

const canvas = document.getElementById("win-lines");
const context = canvas.getContext("2d");

// Centers of all three columns and rows.
const centers = [101, 304, 507];

// Convert square numbers into canvas coordinates.
const first = pattern[0];
const last = pattern[2];

const x1 = centers[first % 3];
const y1 = centers[Math.floor(first / 3)];

const x2 = centers[last % 3];
const y2 = centers[Math.floor(last / 3)];

let progress = 0;

function animateLineDrawing() {

progress += 0.04;

// Prevent progress from exceeding 100%.
progress = Math.min(progress, 1);

context.clearRect(
0, 0, canvas.width, canvas.height
);

context.beginPath();

context.moveTo(x1, y1);

context.lineTo(
x1 + (x2 - x1) * progress,
y1 + (y2 - y1) * progress
);

context.lineWidth = 10;
context.strokeStyle = "#32cd32";
context.lineCap = "round";

context.stroke();

// Continue until the line is complete.
if (progress < 1) {
animationId = requestAnimationFrame(
animateLineDrawing
);
}
}

animateLineDrawing();
}

// Reset the game after a win, tie, or restart.
function resetGame() {

// Cancel any unfinished computer move or timer.
clearTimeout(computerTimer);
clearTimeout(resetTimer);
cancelAnimationFrame(animationId);

// Clear all nine squares.
for (let i = 0; i < 9; i++) {

const square = document.getElementById(
String(i)
);

square.textContent = "";
square.className = "";
square.style.backgroundImage = "";
square.style.color = "";
}

// Clear the winning line.
const canvas = document.getElementById("win-lines");
const context = canvas.getContext("2d");

context.clearRect(
0, 0, canvas.width, canvas.height
);

// Reset game information.
selectedSquares = [];
activePlayer = "X";
gameOver = false;
waitingForComputer = false;

updateStatus("Your turn! You are X.");
}
