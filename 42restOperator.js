// rest operator
// which basically adds the remaining values to the array or objects.

// ex
// Collecting remaining array elements
const numbers = [1, 2, 3, 4, 5];
const [a, b, c, ...reamining] = numbers;

console.log(a);
console.log(b);
console.log(reamining);

// Collecting remaining object properties
const obj = {
  name: "jayanth",
  age: 25,
  country: "india",
};

const { name, age, ...remainingObj } = obj;
console.log(name);
console.log(age);
console.log(remainingObj);

// Rest parameters in functions
// function that accepts any number of arguments.
// The rest parameter collects all arguments into an array.
// note : A rest parameter must be the last parameter in a function.

function add(...numbers) {
  return numbers.reduce((total, sum) => total + sum, 0);
}

console.log(add(10, 20));
console.log(add(10, 20, 30));
console.log(add(10, 20, 30));
console.log(add(10, 20, 30, 40));

// rest vs spread
// rest - collect the remaining values in an array or object
// ex -
const nums = [1, 4, 6, 7, 8];
const [x, y, ...integers] = nums;
console.log(integers);

// spread - spreads or expands the existing values.
const elements = { one: 1, two: 2, three: 3, four: 4 };
const { one, two, ...factors } = elements;
console.log(factors);

// final practice questions
// ex -1
// Given [10, 20, 30, 40, 50], extract the first two values and collect the remaining values.
const array = [10, 20, 30, 40, 50];
const [a1, b1, ...remainingValues] = array;
console.log(a1);
console.log(b1);
console.log(remainingValues);

// ex - 2
// Given a user object, extract name and collect all other properties
const Obj = {
  userName: "jayanth",
  userAge: 25,
  city: "hyderabad",
};

const { userName, ...extractObj } = Obj;
console.log(userName);
console.log(extractObj);

// ex - 3
// Write a function that accepts any number of numbers and returns their sum.
function sumOfNums(...sumValues) {
  return sumValues.reduce((acc, curr) => {
    acc += curr;
    return acc;
  }, 0);
}

console.log(sumOfNums(1, 2));
console.log(sumOfNums(1, 2, 3));
console.log(sumOfNums(1, 2, 3, 4));
console.log(sumOfNums(1, 2, 3, 4, 5));

// ex -4
// Write a React Input component that receives label separately and passes all remaining props to the HTML input.

function Input({ label, ...inputProps }) {
  return (
    <label>
      <Input {...inputProps} />
    </label>
  );
}

function App() {
  return (
    <div>
      <Input label="name:" type="text" placeholder="enter your name" />
    </div>
  );
}

// ex - 5
// Create a React Button component that receives title, variant, and all remaining button props.

function Button(title, variant, ...buttonprops) {
  return (
    <Button className={variant} {...buttonprops}>
      {title}
    </Button>
  );
}

function App() {
  return (
    <div>
      <Button
        title="clickme"
        variant="primary"
        type="button"
        onClick={() => console.log("button clicked")}
      />
    </div>
  );
}

// displaying the values from the api
user.map((product) => {
  <div key={product.id}>{product.name}</div>;
});
