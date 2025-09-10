const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter the speed of the car: ", function(answer) {
  let speed = parseInt(answer);

  if (isNaN(speed) || speed < 0) {
    console.log("Invalid speed value.");
  } else {
    if (speed < 70) {
      console.log("Ok");
    } else {
      let points = Math.floor((speed - 70) / 5);

      if (points > 12) {
        console.log("License suspended");
      } else {
        console.log("Points:", points);
      }
    }
  }

  rl.close();
});