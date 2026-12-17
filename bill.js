// bill.js - split bill between friends
const billText = "134";
const friends = 3;
const wallet = 50;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover)

const isEven = friends % 2 === 0;
console.log("Number of Friends is even:", isEven);

console.log("Bill splits evenly:", leftover === 0);

const canPay = wallet >= share && bill > 0;
console.log("Wallet covers my share and bill > 0:", canPay);

const easySplit = leftover === 0 || friends === 2;
console.log("Easy split (even or 2 friends):", easySplit);

console.log('Number("ten"):', Number("ten"));

