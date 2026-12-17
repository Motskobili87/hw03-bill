// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

// Convert text to number
const bill = Number(billText);

// Calculate the remainder
const leftover = bill % friends;

// Calculate each friend's share
const eachShare = (bill - leftover) / friends;

// Check if the number of friends is even
const isEven = friends % 2 === 0;

// Check if the wallet has enough money and the bill is positive
const canPay = wallet >= eachShare && bill > 0;

// Convert invalid text to number
const invalidNumber = Number("ten");

// Prints results
console.log("Total bill:", bill);
console.log("Number of friends:", friends);
console.log("Each friend pays:", eachShare);
console.log("Leftover:", leftover);
console.log("Is the number of friends even?", isEven);
console.log("Can pay?", canPay);
console.log('Number("ten"):', invalidNumber);

// Number("ten") returns NaN because "ten" cannot be converted into a valid number.


//I have tested with template literal as well
/*
console.log(`
Total bill: ${bill}
Number of friends: ${friends}
Each friend pays: ${eachShare}
Leftover: ${leftover}
Is the number of friends even? ${isEven}
Can pay? ${canPay}
Number("ten"): ${invalidNumber}
`);
*/
