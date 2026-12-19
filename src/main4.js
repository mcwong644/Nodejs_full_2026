// https://youtu.be/VmQ6dHvnKIM?is=Q4BX2AYrKybpGpYj

// async/await

const myUsers = {
  userList: [],
};

// normal function
// async function myCoolFunction() {}

// arrow function
const myCoolFunction = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const jsonUserData = await response.json();
  // console.log(jsonUserData);
  return jsonUserData;
};

// myCoolFunction();

const anotherFunc = async () => {
  const data = await myCoolFunction();
  // console.log(data);
  myUsers.userList = data;
  console.log(myUsers.userList);
};

anotherFunc();
// dont work coz it's not awaiting
console.log(myUsers.userList);
