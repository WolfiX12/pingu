class Meter {
  constructor(el, max) {
    this.el = el;
    this.max = max;
    this.v = 0;
    this.d = 1;
  }
  step() {
    this.v += this.d * 2;
    if (this.v >= this.max || this.v <= 0) this.d *= -1;
    this.el.style.width = this.v / this.max * 100 + "%";
  }
  get() {
    return this.v / this.max;
  }
}
