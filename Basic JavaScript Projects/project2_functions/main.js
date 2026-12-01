// Project 2: Functions
// This function runs when the button in index.html is clicked.

function buildSentence() {
    // Start with the first part of the sentence stored in a variable
    var sentence = "I am learning ";

    // The += operator adds the value on the right to the end of the
    // existing value. It is a shorter way of writing:
    // sentence = sentence + "JavaScript";
    sentence += "JavaScript";

    // Use += again to keep adding more text to the same variable
    sentence += " and functions are fun!";

    // Find the paragraph with the id "output" and display the
    // finished sentence inside it
    document.getElementById("output").innerHTML = sentence;
}