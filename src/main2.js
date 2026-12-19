// https://youtu.be/VmQ6dHvnKIM?is=Q4BX2AYrKybpGpYj

// Promises
// 3 states : Pending, Fulfilled, Rejected

const myPromise = new Promise((resolve, reject) => {
  const error = false;
  if (!error) {
    resolve("yes! resolved the promise");
  } else {
    reject("No!rejected the promise");
  }
});

// won't work
console.log(myPromise);

myPromise
  .then((value) => {
    console.log(value);
    return value + "333"; //passed to next .then
  })
  .then((newValue) => {
    console.log(newValue);
    return newValue + "another new value"; //passed to next .then
  })
  .then((newvalue2) => {
    console.log(newvalue2);
  })
  .catch((error) => {
    console.log(error);
  });
