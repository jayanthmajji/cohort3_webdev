// examples on higher order functions
// Functions are first class citizens in java Script
// A function which is passed inside the higheOrder Function is called callback function
// random example to calculare the area and perimeter of the square by using the functional programming

const side = [2, 4, 6, 8, 10];

const area = function (side) {
  return side * side;
};

const perimeter = function (side) {
  return 4 * side;
};

const calculate = function (side, logic) {
  const result = [];
  for (let i = 0; i < side.length; i++) {
    result.push(logic(side[i]));
  }
  return result;
};

console.log("Area-", calculate(side, area));
console.log("Perimeter-", calculate(side, perimeter));
