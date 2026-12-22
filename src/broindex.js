// https://youtu.be/lfmg-EJ8gm4?is=dBp2UOWnJ_ZVC23v
// start 34:55

// username = window.prompt("Whats your name?");

let username;
document.getElementById("mySubmit").onclick = function () {
  username = document.getElementById("myText").value;
  document.getElementById("myH1").textContent = username;
  // clear input
  document.getElementById("myText").value = "";
};
