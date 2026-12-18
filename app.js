let f = new Pg(document.getElementById("p"));
let a = new Meter(document.getElementById("b"), 100);
let t = document.getElementById("t");
let s = 0;
let n = 0;
document.onclick = () => {
  if (s == 0) {
    n = a.get();
    s = 1;
  } else if (s == 1) {
    f.launch(n * Math.PI / 2, a.get());
    s = 2;
  }
};
setInterval(() => {
  if (s < 2) {
    a.step();
  } else {
    f.move();
    t.innerText = Math.round(f.x - 20);
  }
}, 20);
