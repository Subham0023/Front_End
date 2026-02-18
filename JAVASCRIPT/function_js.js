// No input no output
function add() {
  let a = 10;
  let b = 20;
  console.log(a + b);
}
// takes input no output
function addWithInput(a, b) {
  console.log(a + b);
}
// No input gives output
function addWithOutput() {
  let a = 90;
  let b = 20;
  let sum = a + b;
  return sum;
}
// takes input gives output
function addWithInputOutput(a, b) {
  return a + b;
}

add();
addWithInput(50, 20);
let addWithoutput = addWithOutput();
console.log(addWithoutput);
console.log(addWithInputOutput(220, 20));
