function greet(name, age) {
  return `Hello, ${name}  age: ${age}`;
}
console.log(greet("Alice", 24));

// funciton hoisting -> automatically function declaration to the top of the function call
console.log(square(4));

// function declaration
function square(x) {
  return x * x;
}

// function expression or named function expression
let squareExpr = function (x) {
  console.log(x * x);
};

squareExpr(7);

// Arrow function
let squareArr = (x) => x * x;
console.log(squareArr(9));

// Largest Number
let Largest = function (a, b, c) {
  let large = a > b ? (a > c ? a : c) : b > c ? b : c;
  return large;
};

console.log(Largest(10, 29, 39));
