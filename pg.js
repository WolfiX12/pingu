class Pg {
  constructor(el) {
    this.el = el;
    this.x = 20;
    this.y = 240;
    this.vx = 0;
    this.vy = 0;
  }
  launch(a, p) {
    this.vx = Math.cos(a) * p * 12;
    this.vy = -Math.sin(a) * p * 12;
  }
  move() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.5;
    if (this.y > 240) {
      this.y = 240;
      this.vx = 0;
      this.vy = 0;
    }
    this.el.style.left = this.x + "px";
    this.el.style.top = this.y + "px";
  }
}
