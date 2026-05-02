const input = require('readline-sync');
let phrase = input.question("Enter a word or phrase: ");
let index = input.question("Enter an index number: ");
let character = phrase[index];
console.log("The character at index " + index + " is: " + character);
