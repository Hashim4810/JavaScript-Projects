// ===============================================================
// 1. WHILE LOOP
// ===============================================================
// A while loop keeps repeating as long as its condition is true.
function while_Loop() {
    var Digit = "";   // empty string that will collect the numbers
    var X = 1;        // the counter starts at 1

    // Keep looping while X is 10 or less
    while (X <= 10) {
        Digit += X + " ";   // add the current number to the string
        X++;                // add 1 to X so the loop eventually stops
    }

    document.getElementById("While_result").innerHTML = Digit;
}

// ===============================================================
// 2. FOR LOOP
// ===============================================================
// A for loop has three parts: start (Y = 0), condition
// (Y < length) and step (Y++). Here it goes through every item
// in an array, one at a time.
function for_Loop() {
    var Instruments = ["Guitar", "Drums", "Piano", "Bass", "Violin", "Trumpet"];
    var Content = "";

    for (var Y = 0; Y < Instruments.length; Y++) {
        // Add each instrument on its own line
        Content += Instruments[Y] + "<br>";
    }

    document.getElementById("For_result").innerHTML = Content;
}

// ===============================================================
// 3. ARRAY
// ===============================================================
// An array stores a list of values in one variable.
// Each value has a position (index) that starts at 0.
function array_Function() {
    var Cat_Pictures = [];         // create an empty array
    Cat_Pictures[0] = "sleeping";  // add items by index
    Cat_Pictures[1] = "playing";
    Cat_Pictures[2] = "eating";
    Cat_Pictures[3] = "purring";

    // Use index 2 to pick "eating" from the array
    document.getElementById("Array_result").innerHTML =
        "In this picture, the cat is " + Cat_Pictures[2] + ".";
}

// ===============================================================
// 4. OBJECT CREATED WITH THE "let" KEYWORD
// ===============================================================
// An object stores related information as name: value pairs.
// "let" creates a variable that only exists inside the block
// (the curly braces) it was declared in.
function let_Object() {
    let car = {
        make: "Toyota",
        model: "Corolla",
        year: 2022,
        color: "blue",
        // A method is a function stored inside an object.
        // "this" refers to the car object itself.
        description: function () {
            return "The car is a " + this.color + " " + this.year + " " +
                this.make + " " + this.model + ".";
        }
    };

    // Call the object's method and show the result
    document.getElementById("Object_result").innerHTML = car.description();
}