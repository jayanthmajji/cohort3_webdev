// some more examples on event loop and call stack

// ex - 1
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

queueMicrotask(() => console.log("D"));

console.log("E");

// ex - 2
console.log(1);

Promise.resolve().then(() => {
  console.log(2);
});

setTimeout(() => {
  console.log(3);
}, 0);

Promise.resolve().then(() => {
  console.log(4);
});

console.log(5);

// ex - 3
console.log("Start");

setTimeout(() => {
  console.log("Timeout");

  setTimeout(() => {
    console.log("Nested Timeout");
  }, 0);
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");

//ex - 4;

console.log("A");

queueMicrotask(() => {
  console.log("B");

  queueMicrotask(() => {
    console.log("C");
  });
});

queueMicrotask(() => {
  console.log("D");
});

console.log("E");

// ex - 5
console.log("1");

Promise.resolve().then(() => {
  console.log("2");

  setTimeout(() => {
    console.log("3");
  }, 0);
});

setTimeout(() => {
  console.log("4");

  Promise.resolve().then(() => {
    console.log("5");
  });
}, 0);

console.log("6");

//ex - 6;
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");

  Promise.resolve().then(() => {
    console.log("D");
  });

  console.log("E");
});

console.log("F");

//ex - 7;
console.log("Start");

setTimeout(() => {
  console.log("Timeout 1");
}, 0);

queueMicrotask(() => {
  console.log("Microtask 1");

  setTimeout(() => {
    console.log("Timeout 2");
  }, 0);

  queueMicrotask(() => {
    console.log("Microtask 2");
  });
});

Promise.resolve().then(() => {
  console.log("Promise 1");
});

console.log("End");

//ex - 8;
console.log("1");

setTimeout(() => {
  console.log("2");

  queueMicrotask(() => {
    console.log("3");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("4");

  setTimeout(() => {
    console.log("5");
  }, 0);
});

queueMicrotask(() => {
  console.log("6");
});

console.log("7");

// ex - 9
console.log("A");

Promise.resolve().then(() => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });

  queueMicrotask(() => {
    console.log("D");
  });
});

Promise.resolve().then(() => {
  console.log("E");
});

console.log("F");

// ex -10

console.log("Start");

setTimeout(() => {
  console.log("Timeout");

  Promise.resolve().then(() => {
    console.log("Promise inside timeout");

    queueMicrotask(() => {
      console.log("Nested microtask");
    });
  });
}, 0);

Promise.resolve().then(() => {
  console.log("Promise 1");
});

console.log("End");

// ex - 11
console.log("A");

setTimeout(() => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");
  });
}, 0);

Promise.resolve().then(() => {
  console.log("D");

  queueMicrotask(() => {
    console.log("E");
  });

  setTimeout(() => {
    console.log("F");
  }, 0);
});

queueMicrotask(() => {
  console.log("G");
});

console.log("H");

//ex - 12
console.log("1");

Promise.resolve().then(() => {
  console.log("2");

  Promise.resolve().then(() => {
    console.log("3");

    setTimeout(() => {
      console.log("4");
    }, 0);
  });
});

setTimeout(() => {
  console.log("5");

  Promise.resolve().then(() => {
    console.log("6");
  });
}, 0);

console.log("7");

//ex - 13
console.log("Start");

queueMicrotask(() => {
  console.log("A");

  Promise.resolve().then(() => {
    console.log("B");
  });
  Promise.resolve().then(() => {
    console.log("J");
  });
});

Promise.resolve().then(() => {
  console.log("C");

  queueMicrotask(() => {
    console.log("D");
  });
});

queueMicrotask(() => {
  console.log("E");
});
queueMicrotask(() => {
  console.log("P");
});

console.log("End");

//ex - 14;
console.log("1");

setTimeout(() => {
  console.log("2");

  Promise.resolve().then(() => {
    console.log("3");
  });

  setTimeout(() => {
    console.log("4");
  }, 0);
}, 0);

Promise.resolve().then(() => {
  console.log("5");

  queueMicrotask(() => {
    console.log("6");
  });

  Promise.resolve().then(() => {
    console.log("7");
  });
});

console.log("8");

// ex- 15
console.log("A");

setTimeout(() => {
  console.log("B");

  Promise.resolve().then(() => {
    console.log("C");

    queueMicrotask(() => {
      console.log("D");
    });
  });
}, 0);

Promise.resolve().then(() => {
  console.log("E");

  setTimeout(() => {
    console.log("F");
  }, 0);

  Promise.resolve().then(() => {
    console.log("G");
  });
});

queueMicrotask(() => {
  console.log("H");

  setTimeout(() => {
    console.log("I");
  }, 0);
});

console.log("J");
