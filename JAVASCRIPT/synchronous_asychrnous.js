// // Sychronous
// console.log("I");
// console.log("drink");
// console.log("coffee");
// console.log("in a");
// console.log("cup");

// // Asychronous
// console.log("I");
// console.log("drink");
// setTimeout(() => {
//   console.log("coffee");
// }, 5000);
// // it takes value in miliseconds means 5 secs
// console.log("in a");
// console.log("cup");

// ---------------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------

// Steps to prepare a coffee

// 1. Place order - 2 sec - ["Cold Coffee", "Espresso", "Latte"]
// 2. Started Preparing
// 3. Add Milk and Coffee Powder - 3 sec
// 4. Add Sugar - 2 sec - ["White", "Brown"]
// 5. Then Boil and filter - 4 sec
// 6. Select Container - ["L", "M", "S"]
// 7. Served Coffee - 1 Sec

let stock = {
  coffee: ["Cold Coffee", "Espresso", "Latte"],
  sugar: ["White", "Brown"],
  cupsize: ["L", "M", "S"],
};

let order = (coffeename, call_prepare) => {
  console.log("Place the order");
  setTimeout(() => {
    console.log(`Order placed for ${stock.coffee[coffeename]}`);
    call_prepare();
  }, 2000);
};

// This is known as callback hell because it creates greater than symbol in the syntax it will be confusing for the user if it had 100 statements like this.
// Problem with asynchronous javascript it creates a callback hell in set timeout function
let prepare = () => {
  setTimeout(() => {
    console.log("Preparation Started");
    setTimeout(() => {
      console.log("Adding Milk and Coffee Powder");
      setTimeout(() => {
        console.log(`Sugar chosen to be added ${stock.coffee[1]}`);
        setTimeout(() => {
          console.log("Boiling and filtering the coffee");
          setTimeout(() => {
            console.log(`Container chosen is ${stock.cupsize[1]}`);
            setTimeout(() => {
              console.log("Coffee is being Served.");
            }, 1000);
          }, 1000);
        }, 4000);
      }, 2000);
    }, 3000);
  }, 0); //for 0 you can write as it is.
};

order(0, prepare);
