let h1 = document.querySelector("h1");
let i = 1;
let t = setInterval(function() {
i++;
h1.innerHTML = i;
if (i == 20) h1.style.color = "yellow";
if (i == 40) h1.style.color = "orange";
if (i == 60) h1.style.color = "red";
if (i == 80) h1.style.color = "purple";
if (i == 100) {
h1.style.color = "black";
clearInterval(t);
h1.innerHTML = "100lvl";
  }
}, 50);
