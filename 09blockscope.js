// {} - Block scope tells us like what are the variables we can access inside the block.
// Block in js definded as the compound statement in which multiple statements are grouped together to form a single statement.

// ex -1

let a = 5;
if (a % 2 == 0) {
  console.log("even");
} else {
  console.log("odd");
}

// it gives the single statement here

{
  var x = 100;
  let y = 200;
  const z = 300;
  console.log(x); // while var is global scope it can able to access throught the code.
  console.log(y); // let and const are block scoped as they can able to access within the block.
  console.log(z);
}

console.log(x);
// console.log(y);
// console.log(z);

// shawdoing
// where the inner scope variable shadows the outer scope variable.

// in case of var
var m = 2;

{
  var m = 5; // here the variable m = 7 which shadows the variable m = 2 which is outside the scope.
  let n = 7;
  const p = 9;
  console.log(m);
  console.log(n);
  console.log(p);
}

// in case of let
let k = 8;

{
  var j = 50; // here the variable k = 70 which shadows the variable k = 2 which is outside the scope.
  let k = 70;
  const l = 90;
  console.log(j);
  console.log(k);
  console.log(l);
}

console.log(k);

// in case of const
const s = 11;

{
  var t = 22; // here the variable s = 55 which shadows the variable s = 11 which is outside the scope.
  let v = 33;
  const s = 55;
  console.log(j);
  console.log(k);
  console.log(s);
}

console.log(s);
