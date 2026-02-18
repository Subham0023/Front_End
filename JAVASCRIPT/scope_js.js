// // Global Scope
// var a = 10;

// function outer() {
//   var b = 20; //Local scope
//   console.log("Inside Outer Function");
//   function inner() {
//     var c = 30;
//     console.log("Inside Inner Function");
//     console.log(a);
//     console.log(b);
//     console.log(c);
//   }
//   inner();
//   console.log(a);
//   console.log(b);
//   //   console.log(c); ----> Error
// }
// outer();
// console.log(a);
// //   console.log(b);  ----> Error
// //   console.log(c); ----> Error

// Using Block

// Global Scope
var a = 10;

function outer() {
  var b = 20; //Local scope
  console.log("Inside Outer Function");
  {
    let c = 30;
    console.log("Inside Inner Function");
    console.log(a);
    console.log(b);
    console.log(c);
  }

  console.log(a);
  console.log(b);
  //   console.log(c);  ----> Error
}
outer();
console.log(a);
//   console.log(b);  ----> Error
//   console.log(c); ----> Error
