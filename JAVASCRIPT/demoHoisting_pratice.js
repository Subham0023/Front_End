function demoHoisting() {
  console.log(x);
  var x = 10;
  console.log(x);
}

demoHoisting();
