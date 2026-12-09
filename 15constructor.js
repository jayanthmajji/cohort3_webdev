// constructor in js

function Counter() {
  let count = 0;
  this.increaseCount = () => {
    count++;
    console.log(count);
  };
  this.decreaseCount = () => {
    count--;
    console.log(count);
  };
}

var counted = new Counter();
counted.increaseCount();
counted.increaseCount();
counted.decreaseCount();
