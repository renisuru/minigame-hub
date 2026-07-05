
const grid = document.getElementById("grid-container"); // finds the element by its id

const rows = 8;
const columns = 8;
const alphabet = "abcdefghijklmnopqrstuvwxyz";

for (let r = 0; r < rows; r++) {  // outer loop that tracks the row
    if (r > 0) {
        console.log("--------------------");
    }
    for (let c = 0; c < columns; c++) { // inner loop that tracks the column, goes with the iteration of the row
        console.log(r, c);
    }
}

// letters in the alphabet = 26
// function that gets a random number from a min and max value
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min) + min); // Decimal Random Number Formula = (rand() x (max - min)) + min
}

for (let i = 0; i < 30; i++) {
    // console.log(randomNumber(0, 27));
    const index = randomNumber(0, 26);
    console.log(`The number: ${index} corresponds to the letter: ${alphabet.charAt(index)}`);
}


const index = randomNumber(0, 25);
console.log(alphabet.charAt(index));

