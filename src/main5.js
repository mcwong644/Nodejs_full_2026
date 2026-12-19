// https://youtu.be/VmQ6dHvnKIM?is=Q4BX2AYrKybpGpYj

// workflow function
const getAllUserEmails = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const jsonUserData = await response.json();
  // const jsonUserData = response.json();
  const userEmailArray = jsonUserData.map((user) => {
    return user.email;
  });
  console.log(userEmailArray);
  postToWebPage(userEmailArray);
};

const postToWebPage = (data1) => {
  console.log(data1);
};

getAllUserEmails();
