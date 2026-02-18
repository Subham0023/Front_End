try {
  hello();
} catch (error) {
  console.log("Error Handled: " + error);
} finally {
  //If you get the error or not get the error the finally block will get executed.
  console.log("Finally Executed");
}

// Creatung an error

function validateAge(age) {
  if (age < 18) {
    throw new Error("You are under aged");
  }
  console.log("you are eligible.");
}
try {
  validateAge(16);
} catch (error) {
  console.log("Invalid age");
} finally {
  console.log("Finally gets executed");
}
