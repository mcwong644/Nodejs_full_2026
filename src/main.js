// https://youtu.be/VmQ6dHvnKIM?is=Q4BX2AYrKybpGpYj

function firstFunction(parameters, callback) {
  //do stuff
  callback();
}

// callback hell
firstFunction(para, function () {
  secondFunction(para, function () {
    thirdFunction(para, function () {
      //do stuff)
    });
  });
});
