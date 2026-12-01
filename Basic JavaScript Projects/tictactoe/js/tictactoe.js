// ===============================================================
// FILE NAMES
// ===============================================================
// If your downloaded files have different names, change them here.
const X_IMAGE = "images/x.png";
const O_IMAGE = "images/o.png";
const PLACE_SOUND = "media/place.mp3";
const TIE_SOUND = "media/tie.mp3";
const WIN_SOUND = "media/winGame.mp3";

// ===============================================================
// GAME STATE (global variables)
// ===============================================================
let activePlayer = "X";     // whose turn it is: "X" or "O"
let board = ["", "", "", "", "", "", "", "", ""]; // what is in each of the 9 squares
let gameOver = false;       // true once someone wins or it's a tie
let scores = { X: 0, O: 0, ties: 0 }; // an object that keeps the score

// Every way to win: each array lists 3 square numbers in a row
const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],   // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8],   // columns
    [0, 4, 8], [2, 4, 6]               // diagonals
];

// ===============================================================
// PLACE AN X OR O
// ===============================================================
// Runs when a square is clicked. squareNumber is 0 to 8.
function placeXOrO(squareNumber) {
    // Do nothing if the game is over or the square is already taken
    if (gameOver || board[squareNumber] !== "") {
        return;
    }

    // Remember who took this square
    board[squareNumber] = activePlayer;

    // Put the X or O picture inside the clicked square
    let square = document.getElementById(squareNumber);
    let image = document.createElement("img");
    image.src = activePlayer === "X" ? X_IMAGE : O_IMAGE;
    image.alt = activePlayer;
    square.appendChild(image);

    playSound(PLACE_SOUND);

    // Check if this move won the game or filled the board
    if (checkWin()) {
        return;
    }
    if (checkTie()) {
        return;
    }

    // Switch to the other player
    activePlayer = activePlayer === "X" ? "O" : "X";
    document.getElementById("status").innerHTML = "Player " + activePlayer + "'s turn";
}

// ===============================================================
// CHECK FOR A WIN
// ===============================================================
// Loops through every winning line. If all 3 squares in a line
// belong to the active player, that player wins.
function checkWin() {
    for (let i = 0; i < winningLines.length; i++) {
        let [a, b, c] = winningLines[i];   // the 3 squares in this line
        if (board[a] === activePlayer && board[b] === activePlayer && board[c] === activePlayer) {
            // Highlight the winning squares
            document.getElementById(a).classList.add("win");
            document.getElementById(b).classList.add("win");
            document.getElementById(c).classList.add("win");

            document.getElementById("status").innerHTML = "Player " + activePlayer + " wins!";
            scores[activePlayer]++;
            updateScore();
            playSound(WIN_SOUND);
            gameOver = true;
            return true;
        }
    }
    return false;
}

// ===============================================================
// CHECK FOR A TIE
// ===============================================================
// If no square is empty and nobody won, the game is a tie.
function checkTie() {
    if (!board.includes("")) {
        document.getElementById("status").innerHTML = "It's a tie!";
        scores.ties++;
        updateScore();
        playSound(TIE_SOUND);
        gameOver = true;
        return true;
    }
    return false;
}

// ===============================================================
// HELPERS
// ===============================================================

// Shows the current score on the page
function updateScore() {
    document.getElementById("score").innerHTML =
        "X: " + scores.X + " &nbsp;|&nbsp; O: " + scores.O + " &nbsp;|&nbsp; Ties: " + scores.ties;
}

// Plays a sound file. If the file is missing or the browser blocks it,
// the error is caught so the game keeps working.
function playSound(file) {
    let audio = new Audio(file);
    audio.play().catch(function () {
        console.log("Could not play sound: " + file);
    });
}

// Clears the board for a new game (the score is kept)
function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameOver = false;
    activePlayer = "X";

    // Empty every square and remove the green highlight
    let squares = document.getElementsByClassName("square");
    for (let i = 0; i < squares.length; i++) {
        squares[i].innerHTML = "";
        squares[i].classList.remove("win");
    }

    document.getElementById("status").innerHTML = "Player X's turn";
}