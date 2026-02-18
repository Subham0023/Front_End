class Employee {
  constructor(name, id, salary) {
    this.name = name;
    this.id = id;
    this.salary = salary;
  }
  details() {
    console.log(`Name: ${this.name}, ID: ${this.id}, Salary: ${this.salary}.`);
  }
  skillsInfo() {
    console.log(`${this.name}'s Skills: ${this.skills.join(", ")}.`);
  }
}

class Developer extends Employee {
  constructor(name, id, salary, skills) {
    super(name, id, salary); // super -> can be used to call parent class constructor
    this.skills = skills;
  }
  skillsInfo() {
    console.log(`${this.name}'s Skills: ${this.skills.join(", ")}.`);
  }
  project(project) {
    console.log(`${this.name} is working on ${project}.`);
  }
}

class Tester extends Employee {
  constructor(name, id, salary, tools) {
    super(name, id, salary);
    this.tools = tools;
  }
  skillsInfo() {
    console.log(`${this.name}'s Skills: ${this.tools.join(", ")}.`);
  }
  project(project) {
    console.log(`${this.name} is testing project ${project}.`);
  }
}

const dev = new Developer("Alex", 1002, 64000, [
  "JavaScript",
  "React",
  "NodeJs",
]);
dev.details();
dev.skillsInfo();
dev.project("E-commerce Website");

const tes = new Tester("Mark", 1035, 34400, ["Selenium", "Postman", "JMeter"]);
tes.details();
tes.skillsInfo();
tes.project("Banking Application");
