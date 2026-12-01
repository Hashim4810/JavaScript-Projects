// Ride_Function runs when the "Click here" button is clicked
function Ride_Function() {
    // Declare two variables: one for the rider's height, one for the result
    var Height, Can_ride;

    // Get the number the user typed into the input box with id "Height"
    Height = document.getElementById("Height").value;

    // Ternary operator: condition ? value if true : value if false
    // If Height is less than 52, Can_ride = "You are too short",
    // otherwise Can_ride = "You are tall enough"
    Can_ride = (Height < 52) ? "You are too short" : "You are tall enough";

    // Display the result inside the paragraph with id "Ride"
    document.getElementById("Ride").innerHTML = Can_ride + " to ride.";
}