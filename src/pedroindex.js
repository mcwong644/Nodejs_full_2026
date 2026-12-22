// use Promise

const myEvent = new Promise((resolve, reject) => {
  let name = "Pedro";

  if (name === "Pedro") {
    resolve("Resolved " + name);
  } else {
    reject("Rejected Not " + name);
  }
});

myEvent
  .then((xxx) => {
    //xxx passed from resolve("success")
    console.log(xxx);
  })
  .catch((err) => {
    // err passed from reject()
    console.log(err);
  })
  .finally(() => {
    console.log("Finally completed");
  });
