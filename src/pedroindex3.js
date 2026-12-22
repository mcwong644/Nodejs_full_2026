import axios from "axios";

//axios is already a Promise so it can use .then() and .catch()

// normal function declaration
// async function fetchData(){

// }

const fetchData = async () => {
  // it returns object below
  // data: {
  //     fact: 'In ancient Egypt, when a family cat died, all family members would shave their eyebrows as a sign of mourning.',
  //     length: 110
  //   },
  // so we use data.data.fact

  try {
    const data = await axios.get("https://catfact.ninja/factx");
    console.log(data.data.fact);
  } catch (err) {
    //err.status & err.code is avaliable
    console.log(err.code);
  } finally {
    console.log("Finally completed");
  }
};

fetchData();
