let count = 0;

let display = document.getElementById("count");

let increment = document.getElementById("increment");
let decrement = document.getElementById("decrement");
let reset = document.getElementById("reset");

// Function to update counter

function updateCounter() {

    display.innerText = count;

    if (count > 0) {
        display.style.color = "green";
    }
    else if (count < 0) {
        display.style.color = "red";
    }
    else {
        display.style.color = "black";
    }

}

// Increment Button

increment.addEventListener("click", function() {

    count++;

    updateCounter();

});

// Decrement Button

decrement.addEventListener("click", function() {

    count--;

    updateCounter();

});

// Reset Button

reset.addEventListener("click", function() {

    count = 0;

    updateCounter();

});