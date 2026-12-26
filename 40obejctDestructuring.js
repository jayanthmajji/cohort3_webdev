// object destructuring
// which allows to extract values and store them in other variable
// it only depends on the value, (property names) not the postion unlike in arrays

const User = {
  name: "jayanth",
  age: 25,
  role: "software dev",
};

const { name, age, role } = User;
console.log(name);
console.log(age);
console.log(role);

// renaming variables
// const { originalProperty: newVariable } = object;
// here only the variable name will be changed not the property
const employees = {
  name: "jayanth",
  id: 1,
  salary: 30000,
};

const { name: username, id: userId } = employees;
console.log(username);
console.log(userId);

// default values
// same as arrays we have other values to assign a undefinded value but not a null value

const cars = {
  company: "BMW",
  price: "2,00,00,000",
};

const { company, price, color = "black" } = cars;
console.log(color);

// Nested object destructuring
// This is very useful when working with API responses.

const products = {
  name2: "laptop",
  amount: 75000,
  info: {
    company2: "lenovo",
    category: "Electronics",
  },
};

const {
  name2,
  amount,
  info: { company2, category },
} = products;
console.log(name2);
console.log(amount);
console.log(company2);
console.log(category);

// Destructuring function parameters

// ex - 1
const fruits = {
  name3: "orange",
  price: 50,
};

const fruitsName = (fruits) => {
  console.log(fruits.name3);
  console.log(fruits.price);
};

fruitsName(fruits);

// ex - 2
const Players = {
  firstName: "virat",
  lastName: "Kohli",
};

function playersInfo({ firstName, lastName }) {
  console.log(firstName);
  console.log(lastName);
}
playersInfo(Players);

// Combining array and object destructuring
// Consider an array containing multiple user objects

const bats = [
  { id: 1, name4: "MRF", price: 50000 },
  { id: 2, name4: "SS", price: 45000 },
  { id: 3, name4: "SG", price: 40000 },
];

const [mrfbats, ssbats, sgbats] = bats;
console.log(mrfbats.name4);
console.log(ssbats.name4);
console.log(sgbats.name4);

bats.forEach((name4) => console.log(name4));

// practice examples

// ex -1
// Given an object with name, age, and email, extract all three properties.

const employeeInfo = {
  firstN: "jayanth",
  Age: 25,
  email: "jayanthmajji45@gmail.com",
};

const { firstN, Age, email } = employeeInfo;
console.log(firstN);
console.log(Age);
console.log(email);

// ex - 2
// Extract name into a variable called fullName.

const Greet = {
  Name: "jayanthKumar",
  Role: "developer",
};

const { Name: fullName, Role } = Greet;
console.log(fullName);

// ex - 3
// Given an object without a country property, assign "India" as its default.
const cricketer = {
  fName: "virat kohli",
  Type: "right handed batsman",
};

const { fName, Type, country = "india" } = cricketer;
console.log(country);

// ex - 4
// Given a nested employee object with department and manager details, extract the manager's name.
const details = {
  fullN: "jayanth",
  Id: 5,
  managerInfo: {
    managerName: "uday gupta",
    departMent: "CSE",
  },
};

const { fullN, Id, managerInfo } = details;
console.log(managerInfo.managerName);

// ex - 5
// 5. Write a React component called Product that receives name, price, and category through destructured props and displays them.
function Products({ Names, Ages, Category }) {
  return (
    <div>
      <h2>{Names}</h2>
      <p>{Ages}</p>
      <P>{Category}</P>
    </div>
  );
}

<Products Names="jayanth" Ages={25} Category="developer" />;
