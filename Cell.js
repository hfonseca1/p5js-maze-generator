class Cell {
  constructor(i, j) {
    this.i = i;
    this.j = j;
    this.walls = [true, true, true, true];
    this.visited = false;
  }
  show() {
    var x = this.i * w;
    var y = this.j * w;

    stroke(255);

    if (this.walls[0]) {
      //top
      line(x, y, x + w, y);
    }
    if (this.walls[1]) {
      //right
      line(x + w, y, x + w, y + w);
    }
    if (this.walls[2]) {
      //bottom
      line(x + w, y + w, x, y + w);
    }
    if (this.walls[3]) {
      line(x, y + w, x, y);
    }

    if (this.visited) {
      noStroke();
      fill(255, 0, 255, 100);
      rect(x, y, w, w);
    }
  }
  checkNeighbors() {
    var neighbors = [];

    var top = grid[index(this.i, this.j - 1)];
    var right = grid[index(this.i + 1, this.j)];
    var bottom = grid[index(this.i, this.j + 1)];
    var left = grid[index(this.i - 1, this.j)];

    if (top && !top.visited) {
      neighbors.push(top);
    }
    if (right && !right.visited) {
      neighbors.push(right);
    }
    if (bottom && !bottom.visited) {
      neighbors.push(bottom);
    }
    if (left && !left.visited) {
      neighbors.push(left);
    }

    if (neighbors.length > 0) {
      var r = floor(random(0, neighbors.length));
      return neighbors[r];
    } else {
      return undefined;
    }
  }
  highlight() {
    var x = this.i * w;
    var y = this.j * w;

    noStroke();
    fill(0, 0, 255, 100);
    rect(x, y, w, w);
  }
}
