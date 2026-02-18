// 1. Relationship between time and work
// 2.Promise chaining
// 3.Error Handling
// 4.Then finally handler

// ---------------------------------------------------------------------------------------------------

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

let is_shop_open = true;
let order = (time, work) => {
  return new Promise((resolve, reject) => {
    if (is_shop_open) {
      setTimeout(() => {
        resolve(work());
      }, time);
    } else {
      console.log("Shop is closed.");
    }
  });
};

order(2000, () => console.log(`Order has been Selected: ${stock.coffee[2]}`))
  .then(() => {
    return order(0, () => console.log("Preparation Started"));
  })
  .then(() => {
    return order(3000, () => console.log("Adding Milk and Coffee Powder."));
  })
  .then(() => {
    return order(2000, () => console.log(`Sugar Selected: ${stock.sugar[0]}`));
  })
  .then(() => {
    return order(4000, () => console.log("Boiling and filtering the coffee."));
  })
  .then(() => {
    return order(1000, () =>
      console.log(`Container Selected: ${stock.cupsize[1]}`)
    );
  })
  .then(() => {
    return order(2000, () => console.log("Coffee Served."));
  });
