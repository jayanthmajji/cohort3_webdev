// some examples on map , reduce and filter

// ex - 1
// to find the max value of the array

const arr = [1, 3, 5, 7];

const res = arr.reduce((acc, curr) => {
  if (curr > acc) {
    acc = curr;
  }
  return acc;
}, 0);

console.log("the max value is: ", res);

// ex - 2

const users = [
  { name: "jayanth", age: "25", profession: "developer" },
  { name: "ayan", age: "22", profession: "tester" },
  { name: "vartika", age: "24", profession: "UI/UX Developer" },
];

// const output = users.filter((x) => x.age > 24).map((x) => x.name);
// console.log(output);

const output = users.reduce((acc, curr) => {
  if (curr.age < 25) {
    acc.push(curr.name);
  }
  return acc;
}, []);

console.log(output);
