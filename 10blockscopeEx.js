// ex -1

var a = 14;
{
  var a = 12; // it shadows the varaible a = 12 which shadows the variable a = 14
  console.log(a);
}

// ex -2

var x = 22;
{
  let x = 33; // here the var x later on which changes inside the scope to let x as per the shadowing
  console.log(x);
}

// ex - 3

let b = 30; // incase of let we can't re-declare the block scope value.
{
  var b = 40;
  console.log(b);
}

// ex - 4

const c = 50;
{
  var c = 80; // incase of const also we can't re-declare the block scope value.
  console.log(c);
}

console.log(c);
