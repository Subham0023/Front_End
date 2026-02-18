class Student {
  //   Constructor - it is a special method which is used with the help of constructor keyowrd.
  constructor(name, age, id, cgpa) {
    this.name = name;
    this.id = id;
    this.age = age;
    this.cgpa = cgpa;
  }

  // Behaviours
  study() {
    //no use of "function" keyword to create function.
    console.log(this.name + " Student is Studying.");
  }
  sleep() {
    console.log(this.name + " Student is Sleeping.");
  }
  eat() {
    console.log(this.name + " Student is Eating.");
  }
}

const s = new Student("John", 26, 107, 8.9);
console.log(s.name);
console.log(s.age);
console.log(s.id);
console.log(s.cgpa);
s.study();
s.sleep();
s.eat();
