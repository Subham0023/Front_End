// Function Overloading
// Function with same name but with different number of pararmeters

// function add() {
//   console.log(10 + 20);
// }
// function add(a, b) {
//   console.log(a + b);
// }
// function add(a, b, c) {
//   console.log(a + b + c);
// }
// function add(a, b, c, d) {
//   console.log(a + b + c + d);
// }

// add();
// add(10, 20);
// add(10, 20, 30);
// add(10, 20, 30, 40);

// Output of above code
// NaN
// NaN
// NaN
// 100

// JavaScipt doesn't support function overloading

// We can get function overloading by using var args

function add(...args) {
  //...args can take 0 to n numbers of parameter as input
  let sum = 0;
  for (let num of args) {
    sum += num;
  }
  console.log(sum);
}

add();
add(10, 20);
add(10, 20, 30);
add(10, 20, 30, 40);
