// ===============================================================
// PIZZA MENU
// ===============================================================
// getReceipt() runs when the "Place Order" button is clicked.
// It works out the price of the pizza size, then passes the
// total and the receipt text on to getTopping(), which adds the
// toppings and shows the final order on the page.

function getReceipt() {
    // This initializes our string so it can get passed from
    // function to function, growing line by line into a full receipt
    var text1 = "<h3>You Ordered:</h3>";
    var runningTotal = 0;   // the total price so far
    var sizeTotal = 0;      // the price of the chosen size

    // Get all the size radio buttons (they all have class="size")
    var sizeArray = document.getElementsByClassName("size");

    // Loop through every size and find the one that is checked
    for (var i = 0; i < sizeArray.length; i++) {
        if (sizeArray[i].checked) {
            // Save the chosen size and add it to the receipt.
            // (Because of variable hoisting, selectedSize can still be
            // used below, outside this loop.)
            var selectedSize = sizeArray[i].value;
            text1 = text1 + selectedSize + "<br>";
        }
    }

    // Set the price depending on which size was chosen
    if (selectedSize === "Personal Pizza") {
        sizeTotal = 6;
    } else if (selectedSize === "Small Pizza") {
        sizeTotal = 8;
    } else if (selectedSize === "Medium Pizza") {
        sizeTotal = 10;
    } else if (selectedSize === "Large Pizza") {
        sizeTotal = 14;
    } else if (selectedSize === "Extra Large Pizza") {
        sizeTotal = 16;
    }

    // The running total starts with the price of the size
    runningTotal = sizeTotal;

    // Print the details to the Chrome Dev Tools console to check the math
    console.log(selectedSize + " = $" + sizeTotal + ".00");
    console.log("size text1: " + text1);
    console.log("subtotal: $" + runningTotal + ".00");

    // These variables will get passed on to each function
    getTopping(runningTotal, text1);
}

// ---------------------------------------------------------------
// TOPPINGS
// ---------------------------------------------------------------
// Adds the chosen toppings to the receipt and the price.
// The first topping is free; each extra topping costs $1.
function getTopping(runningTotal, text1) {
    var toppingTotal = 0;       // the price of the toppings
    var selectedTopping = [];   // an array to store the chosen toppings

    // Get all the topping checkboxes (they all have class="toppings")
    var toppingArray = document.getElementsByClassName("toppings");

    // Loop through every topping
    for (var j = 0; j < toppingArray.length; j++) {
        if (toppingArray[j].checked) {
            // Add the checked topping to the array and to the receipt
            selectedTopping.push(toppingArray[j].value);
            console.log("selected topping item: (" + toppingArray[j].value + ")");
            text1 = text1 + toppingArray[j].value + "<br>";
        }
    }

    // Count how many toppings were chosen
    var toppingCount = selectedTopping.length;

    // If there is more than one topping, charge $1 for each one
    // after the first (the first is free). Otherwise there is no charge.
    if (toppingCount > 1) {
        toppingTotal = (toppingCount - 1);
    } else {
        toppingTotal = 0;
    }

    // Add the toppings price to the size price
    runningTotal = (runningTotal + toppingTotal);

    // Print the details to the console to check the math
    console.log("total selected topping items: " + toppingCount);
    console.log(toppingCount + " topping - 1 free topping = $" + toppingTotal + ".00");
    console.log("topping text1: " + text1);
    console.log("Purchase Total: $" + runningTotal + ".00");

    // Show the full order and the total price on the page
    document.getElementById("showText").innerHTML = text1;
    document.getElementById("totalPrice").innerHTML = "<h3>Total: <strong>$" + runningTotal + ".00" + "</strong></h3>";
}