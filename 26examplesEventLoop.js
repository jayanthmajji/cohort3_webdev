// rules for Event loop and call stack
/*
- Synchronous code executes first.
- Microtasks (Promises, queueMicrotask) execute before macrotasks.
- Macrotasks (such as setTimeout) wait in the task/callback queue.
- The event loop checks whether the call stack is empty before scheduling queued callbacks.
*/

// ex - 1
// console.log("A");

// setTimeout(() => {
//   console.log("B");
// }, 0);

// console.log("C");

// // ex - 2
// console.log("Start");

// Promise.resolve().then(() => {
//   console.log("Promise");
// });

// console.log("End");

// // ex - 3
// console.log(1);

// setTimeout(() => console.log(2), 0);

// Promise.resolve().then(() => console.log(3));

// console.log(4);

// // ex - 4
/*
Which queue gets processed first after the synchronous call stack becomes empty?
- A) Callback queue
- B) Microtask queue
- C) Both execute simultaneously
- D) Call stack executes queued callbacks directly

ans - Microtask queue
*/

//ex - 5
console.log("A");

queueMicrotask(() => {
  console.log("B");
});

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");

// ex - 6

console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");
});

setTimeout(() => {
  console.log("Timeout 2");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 2");
});

console.log("End");

//ex - 7
console.log("A");

setTimeout(() => {
  Promise.resolve().then(() => {
    console.log("C");
  });
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("D");

  setTimeout(() => {
    console.log("E");
  }, 0);
});

console.log("F");

// ex - 8

console.log("1");

Promise.resolve().then(() => {
  console.log("2");

  Promise.resolve().then(() => {
    console.log("3");
  });
});

Promise.resolve().then(() => {
  console.log("4");
});

console.log("5");

// ex - 9
setTimeout(() => {
  console.log("Timeout");

  Promise.resolve().then(() => {
    console.log("Promise inside timeout");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("Sync");

// ex - 10
console.log("Start");

setTimeout(() => console.log("Timeout"), 0);

Promise.resolve().then(() => {
  console.log("Promise 1");

  Promise.resolve().then(() => {
    console.log("Promise 2");
  });

  console.log("Promise 3");
});

console.log("End");

//ex - 11

console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => {
  console.log("C");

  setTimeout(() => console.log("D"), 0);

  Promise.resolve().then(() => {
    console.log("E");
  });
});

console.log("F");

//ex - 12

console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");

  Promise.resolve().then(() => {
    console.log("Microtask 1");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");

  setTimeout(() => {
    console.log("Timeout 2");
  }, 0);
});

Promise.resolve().then(() => {
  console.log("Promise 2");
});

console.log("End");

// ex - 13

console.log("A");

Promise.resolve().then(() => {
  console.log("B");

  queueMicrotask(() => {
    console.log("C");
  });
});

queueMicrotask(() => {
  console.log("D");

  Promise.resolve().then(() => {
    console.log("E");
  });
});

console.log("F");

//ex - 14

console.log("Start");

setTimeout(() => {
  console.log("Timeout");

  Promise.resolve().then(() => {
    console.log("Promise inside timeout");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");

  queueMicrotask(() => {
    console.log("Microtask inside Promise");
  });
});

queueMicrotask(() => {
  console.log("Microtask 1");
});

console.log("End");

// ex - 15

console.log("1");

setTimeout(() => {
  console.log("2");

  Promise.resolve().then(() => {
    console.log("3");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("4");

  setTimeout(() => {
    console.log("5");
  }, 0);

  Promise.resolve().then(() => {
    console.log("6");
  });
});

setTimeout(() => {
  console.log("7");
}, 0);

console.log("8");
