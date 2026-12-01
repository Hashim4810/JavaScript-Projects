// ---------------------------------------------------------------
// concat() METHOD
// ---------------------------------------------------------------
// concat() joins two or more strings together into one new string.
function concat_Function() {
    var part_1 = "I have ";
    var part_2 = "made this ";
    var part_3 = "into one ";
    var part_4 = "complete sentence.";
    // Join all four parts, starting from part_1
    var whole_sentence = part_1.concat(part_2, part_3, part_4);
    // Show the result in the paragraph with id "Concatenate"
    document.getElementById("Concatenate").innerHTML = whole_sentence;
}

// ---------------------------------------------------------------
// slice() METHOD
// ---------------------------------------------------------------
// slice(start, end) copies part of a string. It starts at the
// "start" position and stops just BEFORE the "end" position.
// Positions start counting at 0.
function slice_Method() {
    var Sentence = "All work and no play makes Johnny a dull boy.";
    // Characters 27 up to (but not including) 33 = "Johnny"
    var Section = Sentence.slice(27, 33);
    document.getElementById("Slice").innerHTML = Section;
}

// ---------------------------------------------------------------
// toString() METHOD
// ---------------------------------------------------------------
// toString() converts a number into a string (text).
function string_Method() {
    var X = 182;
    var Y = X.toString(); // Y is now the text "182"
    // typeof shows the data type, so we can see the change
    document.getElementById("Numbers_to_string").innerHTML =
        "Before: " + X + " is a " + typeof X +
        ". After: " + Y + " is a " + typeof Y + ".";
}

// ---------------------------------------------------------------
// toPrecision() METHOD
// ---------------------------------------------------------------
// toPrecision(n) formats a number so it has n significant digits
// in total, rounding if needed. The result is a string.
function precision_Method() {
    var X = 12938.3012987376112;
    // Keep 10 digits in total: 12938.30130
    document.getElementById("Precision").innerHTML = X.toPrecision(10);
}