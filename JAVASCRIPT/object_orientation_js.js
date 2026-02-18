class Student {
  // Properties

  //   Hardcoded Values
  //   name = "John";
  //   id = 101;
  //   age = 26;
  //   cgpa = 8.7;
  name;
  id;
  age;
  cgpa;

  // Behaviours
  study() {
    //no use of "function" keyword to create function.
    console.log(s.name + " Student is Studying.");
  }
  sleep() {
    console.log(s.name + " Student is Sleeping.");
  }
  eat() {
    console.log(s.name + " Student is Eating.");
  }
}

const s = new Student();
s.name = "John";
s.id = 101;
s.age = 26;
s.cgpa = 8.7;
console.log(s.name);
console.log(s.age);
console.log(s.id);
console.log(s.cgpa);
s.study();
s.sleep();
s.eat();

// Object creation without using class
const stu = {
  name: "alex",
  age: 29,
  id: 257,

  // A way to create function
  study() {
    console.log(stu.name + " is studying.");
  },
  // Another way to create function
  work: function () {
    console.log(stu.name + " is working.");
  },
  eat: function () {
    console.log(stu.name + " is eating.");
  },
};

console.log(stu.name);
console.log(stu.id);
console.log(stu.age);
stu.study();
stu.work();
stu.eat();
