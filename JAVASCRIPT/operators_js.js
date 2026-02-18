//Arithmetic operators
document.writeln("Arithmetic Operators");
document.writeln("<br>");

let a = 10;
let b = 5;
document.writeln(a + b); //15
document.writeln("<br>");
document.writeln(a - b); //5
document.writeln("<br>");
document.writeln(a * b); //50
document.writeln("<br>");
document.writeln(a / b); //2
document.writeln("<br>");
document.writeln(a % b); //0
document.writeln("<br>");
document.writeln(a ** b); //100000
document.writeln("<br>");

let c = 8;
document.writeln(++c); //9
document.writeln("<br>");
let d = 16;
document.writeln(d++); //16
document.writeln("<br>");

let e = 4;
document.writeln(--e); //3
document.writeln("<br>");
let f = 26;
document.writeln(f--); //26
document.writeln("<br>");

// Relational Operators
document.writeln("Relational Operators");
document.writeln("<br>");

let m = 5;
let n = "5";
let o = 8;

document.writeln(m == n); //true - check only values
document.writeln("<br>");
document.writeln(m === n); //false - check values as well as datatype
document.writeln("<br>");
document.writeln(m != n); //false - check values
document.writeln("<br>");
document.writeln(m !== o); //true - check values as well as datatype
document.writeln("<br>");
document.writeln(m > o); //false
document.writeln("<br>");
document.writeln(m >= o); //false
document.writeln("<br>");
document.writeln(m < o); //true
document.writeln("<br>");
document.writeln(m <= o); //true
document.writeln("<br>");

//Logical operators
document.writeln("Logical Operators");
document.writeln("<br>");

let age = 18;

document.writeln(age > 18 && age < 30);
document.writeln("<br>");
document.writeln(age > 18 || age < 30);
document.writeln("<br>");

// Ternary Operatos
document.writeln("Ternary Operators");
document.writeln("<br>");

let canVote = age >= 18 ? "Yes" : "No";
document.writeln("Can Vote:", canVote);
document.writeln("<br>");

let oddOrEven = age % 2 == 0 ? "Even" : "Odd";
document.writeln(oddOrEven);
document.writeln("<br>");

// Type of operators
document.writeln("Type of Operators");
document.writeln("<br>");

let x = 10;
document.writeln(x);
document.writeln(typeof x);
document.writeln("<br>");

let y = "Hello";
document.writeln(y);
document.writeln(typeof y);
document.writeln("<br>");

let z = true;
document.writeln(z);
document.writeln(typeof z);
document.writeln("<br>");

document.writeln(typeof 10.23);
document.writeln("<br>");

document.writeln([1, 2, 3] instanceof Array);
document.writeln("<br>");
