
const grid = document.getElementById("grid-container"); // finds the element by its id

const rows = 8;
const columns = 8;
const alphabet = "abcdefghijklmnopqrstuvwxyz";

// letters in the alphabet = 26
// function that gets a random number from a min and max value
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min) + min); // Decimal Random Number Formula = (rand() x (max - min)) + min
}

for (let r = 0; r < rows; r++) {  // outer loop that tracks the row
    for (let c = 0; c < columns; c++) { // inner loop that tracks the column, goes with the iteration of the row
        const cell = document.createElement("div"); // creating a new div that will be a cell
        const letter = alphabet.charAt(randomNumber(0, 26)); 
        cell.textContent = letter; // textContent property used to get or change the text inside an HTML element, it reads plain text and ignores HTML tags
        cell.className = 'letters';
        // dataset stores custom data directly on this element so it stays attached
        cell.dataset.row = r; // storing this cell's 'r' value so we can look it up with the dataset 'row'
        cell.dataset.column = c; // storing this cell's 'c' value so we can look it up with the dataset 'column'
        grid.appendChild(cell); // adding a new HTML element (cell) to the end of its existing parent element (grid)
    }
}

// test
/*
for (let i = 0; i < 30; i++) {
    const index = randomNumber(0, 26);
    console.log(`The number: ${index} corresponds to the letter: ${alphabet.charAt(index)}`);
}


const index = randomNumber(0, 25);
console.log(alphabet.charAt(index));
*/

// this function recieves an event when a click happens
function clickEvent(event) {
    let clickedCell = event.target;
    console.log(clickedCell);
}

// whenever a click happens, run the function clickEvent
grid.addEventListener("click", clickEvent);



