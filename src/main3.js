// https://youtu.be/VmQ6dHvnKIM?is=Q4BX2AYrKybpGpYj

// Promises
// 3 states : Pending, Fulfilled, Rejected

const users = fetch("https://jsonplaceholder.typicode.com/users");

// pending
// console.log(users);

const users2 = fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    // console.log(response);
    return response.json(); //convert to json and return (pass to next .then)
  })
  .then((data) => {
    // now we get the data but still not available globally
    // console.log(data);

    data.forEach((element) => {
      // console.log(element);
    });
  });

//dont work because it's pending globally
console.log(users2);
