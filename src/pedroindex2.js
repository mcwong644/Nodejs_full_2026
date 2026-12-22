import axios from "axios";

//axios is already a Promise so it can use .then() and .catch()
const data = axios.get("https://catfact.ninja/fact");
data
  .then((res) => {
    console.log(res.data);
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(() => {
    console.log("Promise Resolved");
  });
// console.log(data);
