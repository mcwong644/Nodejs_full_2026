// https://youtu.be/VmQ6dHvnKIM?is=Q4BX2AYrKybpGpYj

// 2nd parameter of fetch is an object

const getDadJoke = async () => {
  const response = await fetch("https://icanhazdadjoke.com", {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });
  const jsonJokeData = await response.json();
  console.log(jsonJokeData);
  // added by mcwong
  const el = document.getElementById("myH1");
  el.innerText = jsonJokeData.joke;
  document.getElementById("myH3").textContent = "Id: " + jsonJokeData.id;
};

getDadJoke();
