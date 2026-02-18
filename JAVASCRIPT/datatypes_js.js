// There are 3 types of datatypes in javascript

// 1.Primitive
// 1(a).Numbers
// 1(b).String
// 1(c).Boolean

// 2.Special
// 2(a).Undefined
// 2(b).null

// 3.Complex
// 3(a).Array
// 3(b).Object
// 3(c).Function

// Primitive datatype
let a = 10;
console.log(a);
console.log(typeof a);

let b = 10.34;
console.log(b);
console.log(typeof b);

let c = "a";
console.log(c);
console.log(typeof c);

let d = "abc";
console.log(d);
console.log(typeof d);

let e = "abcdef";
console.log(e);
console.log(typeof e);

let f = true;
console.log(f);
console.log(typeof f);

let g;
console.log(g);

let h = null;
console.log(typeof h); //Object
console.log(h);

// Complex DataType

// Function
function add() {
  let a = 10;
  let b = 20;
  console.log(a + b);
}
add();

// Arrays
let fruits = ["Mango", "Apple", "Banana"];
console.log(fruits[0]);
console.log(fruits);

// Object
let student = {
  name: "Smith",
  age: 20,
  roll: 21,
};
console.log(student.name);
