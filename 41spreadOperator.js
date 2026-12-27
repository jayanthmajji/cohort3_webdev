// spread operator
// which basically takes the existing values of an array or object and spreads them into a new array or object.

// Copying an array

const nums = [10, 20, 30, 40, 50];
const copyNums = [...nums, 60];
console.log(copyNums);

console.log(nums === copyNums);

// merge two arrays using spread operator
const names = ["jayanth", "vartika", "vaibhav", "uday"];
const age = [25, 24, 25, 24];

const mergeArray = [...names, ...age];
console.log(mergeArray);

// adding elements to an array
// we can add elements before and after the spread operator
const numbers = [1, 2, 3, 4];
const newNumber = [0, ...numbers, 5];
console.log(newNumber);

// Copying an object
// it copies the same properties
// we can update any of the properties also after the spread operator in the objects.
// where the original object is unchanged
const user = {
  name: "jayanth",
  age: 25,
  role: "developer",
};

const output = { ...user, name: "jayanthkumar" };
console.log(output);

// merging object
const personalDetails = {
  employeName: "jayanth",
  employeAge: 25,
  salary: 30000,
};

const companyDetails = {
  companyName: "Accenture",
  role: "Associate engineer",
};

const myInfo = { ...personalDetails, ...companyDetails };
console.log(myInfo);

// shallow coping
const userInfo = {
  Fname: "jayanth",
  Age: 25,
  companyInfo: {
    cName: "Accenture",
    location: "Hyderabad",
  },
};

const userOutput = { ...userInfo };
console.log(userOutput);

userOutput.companyInfo.location = "odisha";
console.log(userInfo.companyInfo.location);
console.log(userOutput);

const updateUser = {
  ...userInfo,
  companyInfo2: {
    ...userInfo.location,
    city: "banglore",
  },
};

// ex - 1
// Copy an array of five numbers into a new array.

const Numbers = [1, 3, 5, 7, 9];
const newArray = [...Numbers];
console.log(newArray);

// ex - 2
// Merge two arrays of fruits.
// ex -3 also add the other fruit in the beginning of the array without modifying
const fruits = ["apple", "guava", "banana"];

const newFruits = ["orange", "pineapple", "kiwi"];

const mergeFruits = ["mango", ...fruits, ...newFruits];
console.log(mergeFruits);

// ex - 4
// Copy a user object and update only its age

const objUser = {
  userName: "jayanth",
  userAge: 24,
  userCountry: "india",
};

const updatedUser2 = { ...objUser, userAge: 25 };
console.log(updatedUser2);

// ex -5
// Given a nested employee object, update the employee's city without changing the original object.

const nestedEmployee = {
  empName: "jayanth",
  empAge: 25,
  updateCity: {
    empCity: "odisha",
  },
};

const returnDetials = {
  ...nestedEmployee,
  updateCity: {
    ...nestedEmployee.updateCity,
    empCity: "Hyderabad",
  },
};
console.log(returnDetials);
