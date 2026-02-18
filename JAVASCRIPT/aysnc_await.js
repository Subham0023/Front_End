// How to book a ticket online

// 1.Open Book My Show - 2 secs
// 2.Search Movie - 4 secs
// 3.Ticket Booked - 3 secs

// ---------------------------------- Using setTimeout but in asynchronous way ----------------------------

// setTimeout(() => {
//   console.log("Opening Book My Show");
// }, 2000);
// setTimeout(() => {
//   console.log("Searching a Movie.");
// }, 4000);
// setTimeout(() => {
//   console.log("Ticket Booked");
// }, 3000);

// ---------------------------------- Using setTimeout but in synchronous way ----------------------------

// setTimeout(() => {
//   console.log("Opening Book My Show.");
//   setTimeout(() => {
//     console.log("Searching a Movie.");
//     setTimeout(() => {
//       console.log("Ticket Booked.");
//     }, 3000);
//   }, 4000);
// }, 2000);

// ---------------------------------- Using setTimeout in promise ------------------------------------------

// p = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     let app = "Book My Show";
//     if (app === "Book My Show") {
//       resolve("Opening Book My Show");
//     } else {
//       reject(new Error("Book My Show Not found"));
//     }
//   }, 2000);
// });
// p.then((app) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log(`Opened: ${app}`);
//       resolve();
//     }, 4000);
//   });
// })
//   .then(() => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         console.log("Searching for a movie.");
//         resolve();
//       }, 3000);
//     });
//   })
//   .then(() => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         console.log("Ticket Booked.");
//         resolve();
//       }, 3000);
//     });
//   })
//   .catch((error) => {
//     console.log(`Error: ${error.message}`);
//   })
//   .finally(() => {
//     console.log("Closed Phone.");
//   });

// ---------------------------------- Using Async and await ------------------------------------------------

// function wait(ms) {
//   return new Promise((resolve) => setTimeout(resolve, ms));
// }

// async function bookTicket() {
//   console.log("Opening phone.");

//   await wait(2000);
//   console.log("Opening Book my show App.");

//   await wait(4000);
//   console.log("Searching for a movie.");

//   await wait(3000);
//   console.log("Booking a Ticket.");

//   console.log("Phone Locked.");
// }

// bookTicket();

// Try using reject also--------------------------------------

function wait(ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Book my show app not found"));
      } else {
        resolve();
      }
    }, ms);
  });
}

async function BookTickett() {
  try {
    await wait(2000, false);
    console.log("Opening Book my show App.");

    await wait(4000);
    console.log("Searching for a movie.");

    await wait(3000);
    console.log("Booking a Ticket.");
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Phone closed");
  }
}

BookTickett();
