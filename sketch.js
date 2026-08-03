var cols, rows;
var w = 50;
var grid = [];
var stack = [];
var current;

function setup() {
  canvas = createCanvas(500, 500);
  canvas.parent("canvas-container");

  createMaze(20, 20, 30);

  document
    .getElementById("mazeForm")
    .addEventListener("submit", function (event) {

      event.preventDefault();

      const cols = Number(document.getElementById("width").value);
      const rows = Number(document.getElementById("height").value);
      const speed = Number(document.getElementById("speed").value);

      createMaze(cols, rows, speed);
    });
}

function draw() {
  background(51);

  for (let i in grid) {
    grid[i].show();
  }

  current.visited = true;
  current.highlight();
  var next = current.checkNeighbors();
  if (next) {
    next.visited = true;

    stack.push(current);

    removeWalls(current, next);

    current = next;
  } else if (stack.length > 0) {
    current = stack.pop();
  } else {
    end(grid);
  }
}

function createMaze(colsInput, rowsInput, speedInput) {
  document.getElementById("downloadBtn").style.display = "none";
  noLoop()
  cols = colsInput;
  rows = rowsInput;

  frameRate(speedInput);

  grid = [];
  stack = [];

  w = min(width / cols, height / rows);

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      grid.push(new Cell(i, j));
    }
  }

  current = grid[0];

  loop();
}

function index(i, j) {
  if (i < 0 || j < 0 || i > cols - 1 || j > rows - 1) {
    return -1;
  }

  return i + j * cols;
}

function removeWalls(a, b) {
  var x = a.i - b.i;

  if (x === 1) {
    a.walls[3] = false;
    b.walls[1] = false;
  } else if (x === -1) {
    a.walls[1] = false;
    b.walls[3] = false;
  }

  var y = a.j - b.j;

  if (y === 1) {
    a.walls[0] = false;
    b.walls[2] = false;
  } else if (y === -1) {
    a.walls[2] = false;
    b.walls[0] = false;
  }
}

function end(list) {

  noLoop();

  document.getElementById("downloadBtn").style.display = "block";
}

document.getElementById("downloadBtn").addEventListener("click", function () {
  const data = grid.map(cell => ({
    i: cell.i,
    j: cell.j,
    walls: cell.walls
  }));

  saveJSON(data, "grid.json");
});