var prompt = require('prompt-sync')();

let numbers = prompt("Enter the elements separated by spaces: ")
    .split(" ")
    .map(Number);

console.log("before the bubble sort: " + numbers);

for (let i = 0; i < numbers.length - 1; i++) {

    for (let j = 0; j < numbers.length - 1 - i; j++) {

        if (numbers[j] > numbers[j + 1]) {
            let temp = numbers[j];
            numbers[j] = numbers[j + 1];
            numbers[j + 1] = temp;
        }
    }
}

console.log("after the bubble sort: " + numbers);
