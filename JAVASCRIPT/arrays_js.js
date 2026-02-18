// [] square brackets
let colors = ["Red", "Blue", "Yellow"];
console.log(colors);
console.log(colors[2]);

// Create with constructors - a new keyword
let arr = new Array(13, 25, 3, 4, 5, 6, 7, 8, 9);
console.log(arr);
arr.push(77); // it adds to the end of an array
console.log(arr);
arr.unshift(0); //it adds an element to the start of an array
console.log(arr);
arr.pop(); //it removes the last element from the array
console.log(arr);
arr.shift(); // it removes the first element from the array
console.log(arr);
// arr.splice(start(index),deleteCount,item(to be added))
arr.splice(1, 4, 10);
console.log(arr);
// arr.slice(start,end)->end is exclusive
let slice = arr.slice(1, 4); //used to extract certain part of an array
console.log(slice);

let rainbow_colors = [
  "violet",
  "indigo",
  "blue",
  "green",
  "yellow",
  "orange",
  "red",
];
console.log(rainbow_colors.indexOf("blue")); //returns the index of the given value
console.log(rainbow_colors.includes("red")); //return true or false if it is present or not
rainbow_colors.sort();
console.log(rainbow_colors);
rainbow_colors.reverse();
console.log(rainbow_colors);

// for loop
let nums = [10, 34, 562, 23, 556, 1234, 5435];
for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}

// line break
console.log();

// Arrow function
nums.forEach((i) => console.log(i));

// line break
console.log();

rainbow_colors = [
  "violet",
  "indigo",
  "blue",
  "green",
  "yellow",
  "orange",
  "red",
];
for (i = 0; i < rainbow_colors.length; i++) {
  console.log(rainbow_colors[i]);
}

// line break
console.log();

rainbow_colors.forEach((color) => console.log(color));

// line break
console.log();

// maps-> doesn't modify the existing array and creates a dupliacte array
let xy = [1, 4, 8];
let squared = xy.map((num) => num * num);
console.log(squared);

// arrays
nos = [4, 3, 2, 1];
nos1 = [...nos]; //spead operator -> used to copy one array to another array
console.log(nos);
console.log(nos1.sort());

for (i = 0; i < nos.length; i++) {
  // console.log(nos[i]);
  process.stdout.write(nos1[i] + " "); // to print the array in the same line
}
console.log();

// filter
let numss = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let even_num = numss.filter((num) => num % 2 == 0);
console.log(even_num);
console.log();

// reduce
numss = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let sum = numss.reduce((sum, num) => sum + num, 0); //0 is the sum value
console.log(sum);
console.log();

// Concat
let arr1 = [3, 5, 6, 8];
let arr2 = [7, 2, 1, 4];
let combined = arr1.concat(arr2);
console.log(combined);
console.log();

// Join
let j1 = ["Hello", "World", "Welcome", "Everyone"];
let joined = j1.join(" ");
console.log(joined);
console.log();

// Array Destructuring
let fru = ["Apple", "Banana", "Cherry"];
let [first, second] = fru;
console.log(first);
console.log(second);
console.log();
