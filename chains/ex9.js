var prompt = require('prompt-sync')();

let words = prompt("enter a bunch of words: ");

let space = 0;

for (let i = 0; i < words.length; i++) {

    if (words[i] === " ") {
        space++;
    }

}

console.log(`Number of spaces: ${space}`);
