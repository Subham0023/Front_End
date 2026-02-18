// Control Constructs

// 1.Conditional
//      a.Simple if
//      b.if else
//      c.else if ladder
//      d.Nested if
//      e.Switch

// 2.Looping
//      a.for
//      b.while
//      c.do while
//      d.for each
//      e.for in
//      f.for of

// 3.Flow Control
//      a.break
//      b.continue
//      c.return

// If Statement
// A student is eligible for voting or not if age >= 18

let age = 21;
if (age >= 18) {
  console.log("Eligible for voting.");
}

// IF ELSE Statement
// Write a program to check whether a number is positive or not

let num = 23532;
if (num > 0) {
  console.log("The Number is positive.");
} else {
  console.log("The Number is negative.");
}

// If Else Ladder
// Write a program to check whether a number is positive, negative or zero

let number = 0;
if (number > 0) {
  console.log("The given number is a positive number.");
} else if (number < 0) {
  console.log("The given number is a negative number.");
} else if (number === 0) {
  console.log("The number is zero.");
}

// Nested If
// A student passes if a number is >= 40. If mark is >= 80 show "Distinction"

let n = 90;
if (n >= 40) {
  console.log("The student has passed the test.");
  if (n >= 80) {
    console.log("Distinction");
  }
}

// Switch Case
// 1. Print the grade based on letter (A = Excellent, B = Good, C = Average, D = Poor)
// 2.Print the season based on months in year (3,4,5) - Summer (11,12,1,2) - winter

let sn = "A";
switch (sn) {
  case "A":
    console.log("Excellent");
    break;
  case "B":
    console.log("Good");
    break;
  case "C":
    console.log("Average");
    break;
  case "D":
    console.log("Poor");
    break;
  default:
    console.log("Invalid Choice");
}

let mn = 4;
switch (mn) {
  case 3:
  case 4:
  case 5:
    console.log("Summer");
    break;
  case 11:
  case 12:
  case 1:
  case 2:
    console.log("Winter");
  case 6:
  case 7:
  case 8:
  case 9:
    console.log("Rainy");
    break;
  default:
    console.log("Invalid Choice");
}

// ---------------------------------Looping Constructs------------------------------------

// For Loop - print the first ten natural numbers
for (let i = 1; i <= 10; i++) {
  process.stdout.write(i + " ");
}
console.log();

// While Loop - print numbers from 1 to 5 using while loop
let x = 1;
while (x <= 5) {
  process.stdout.write(x + " ");
  ++x;
}
console.log();

// Do while loop : Atm machines - keep asking pin until the user enters 1234

// let pin;
// do {
//   pin = Number(prompt("Enter PIN: "));
// } while (pin !== 1234);

// console.log("Access Granted");

// for...of loop - Print all fruits in the basket

let fruits = ["Apple", "Banana", "Cherry"];

for (let fruit of fruits) {
  console.log(fruit);
}

// for...in loop - Print  all student details from an object
// for in loop used to iterate over the objects

let student = {
  name: "Jonh",
  Age: 22,
  Grade: "A",
};

for (let key in student) {
  console.log(key + "=>" + student[key]);
}
// for each loop - Print the square of all numbers in an array

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

numbers.forEach((n) => {
  console.log(`Square of ${n} is ${n * n}`);
});

// -------------------------- Control Flow Modifier ---------------------------

// Break statement - Stop printing when the number reaches 3.
for (i = 0; i <= 5; i++) {
  if (i === 3) {
    break;
  }
  process.stdout.write(i + " ");
}
console.log();

// Continue - Skip printing the number 3.
for (i = 0; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  process.stdout.write(i + " ");
}
