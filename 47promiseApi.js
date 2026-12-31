// promise api's
// there are 4 types of promise api's

/*
-> promise.all()
-> promise.allSettled()
-> promise.race()
-> promise.any()
*/

// promise.all()
// it gives the relavant result either in case of success or failure.
// it will give an object
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("p1 is success");
  }, 3000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("p2 is failed");
  }, 1000);
});

const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("p3 is sucess");
  }, 2000);
});

Promise.all([p1, p2, p3])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.error(err);
  });

// promise.allSettled()
// it will wait for all the promises to be settled
const x1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("x1 is failed");
  }, 3000);
});

const x2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("x2 is success");
  }, 1000);
});

const x3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("x3 is failed");
  }, 2000);
});

Promise.allSettled([x1, x2, x3])
  .then((res) => {
    console.log(res);
  })
  .then((err) => {
    console.error(err);
  });

// promise.race()
// it will wait for the first setteld promise and retuns weather it is success or failure

const z1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("z1 is success");
  }, 3000);
});

const z2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("z2 is success");
  }, 1000);
});

const z3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("z3 is failed");
  }, 2000);
});

Promise.race([z1, z2, z3])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.error(err);
  });

// promise.any()
// it will wait for the first settled success promise

const y1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("y1 is failed");
  }, 3000);
});

const y2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("y2 is failed");
  }, 4000);
});

const y3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("y3 is failed");
  }, 2000);
});

Promise.any([y1, y2, y3])
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.error(err);
  });
