// takes another function as an argument(input)
// callback Function
function add(a, b) {
  return a + b;
}

// High order function
function displayoutput(callback) {
  console.log(callback(10, 20));
}

displayoutput(add);

// callback function
function greet(name) {
  console.log(`Hello Name: ${name}`);
}

// high order function
function greeting(name, callback) {
  callback(name);
}

greeting("Alice", greet);

// returns a function as an output
// High order function
function multiplier(x) {
  return function (y) {
    //anonymous function
    return x * y;
  };
}

let double = multiplier(2);
// double acts as a input function takes the value and gives it to the anonymous function
console.log(double(5));

let triple = multiplier(3);
// triple acts as a input function takes the value and gives it to the anonymous function
console.log(triple(15));
