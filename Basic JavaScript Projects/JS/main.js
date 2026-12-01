// Project 1: Expressions and Alert
// This file is linked to index.html using the script element's src attribute.

// window.alert() shows a pop-up message box in the browser
window.alert("Welcome to my first Basic JavaScript Project!");

// Create the first variable, Sent1, and give it a string value
var Sent1 = "This is the beginning of the string";

// Create the second variable, Sent2, and give it a string value
// (note the space at the start so the two sentences don't run together)
var Sent2 = " and this is the end of the string";

// Concatenate (join) Sent1 and Sent2 together using the + operator
// and store the result in a new variable
var fullSentence = Sent1 + Sent2;

// document.write() writes the concatenated string directly onto the web page
document.write(fullSentence);

// Write an expression: an expression is any piece of code that produces a value.
// Here, 2 + 2 is an arithmetic expression that evaluates to 4.
document.write("<br>The answer to the expression 2 + 2 is: " + (2 + 2));

// Show the concatenated sentence in an alert box as well
window.alert(fullSentence);