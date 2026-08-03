# Maze Generator

An interactive maze generator built with **JavaScript** and **p5.js** using the **Recursive Backtracking (Depth-First Search)** algorithm.

Users can customize the maze dimensions and generation speed, visualize the generation process in real time, and export the generated maze as a JSON file for use in other applications such as games, simulations, or pathfinding algorithms.

---

## Features

* Generate random mazes using the Recursive Backtracking algorithm.
* Customize the maze width and height.
* Adjust the maze generation speed.
* Real-time visualization of the generation process.
* Export the generated maze as a JSON grid.
* Simple and responsive interface.

---

## Technologies

* JavaScript
* p5.js
* HTML5
* CSS3

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/your-username/maze-generator.git
```

Open the project folder:

```bash
cd maze-generator
```

Run the project using a local server.

For example, with **VS Code**:

1. Install the **Live Server** extension.
2. Open `index.html`.
3. Click **Open with Live Server**.

---

## How It Works

The maze is generated using the **Recursive Backtracking** algorithm (Depth-First Search).

The algorithm:

1. Starts from an initial cell.
2. Randomly selects one of its unvisited neighbors.
3. Removes the wall between the two cells.
4. Pushes the current cell onto a stack.
5. Repeats the process until there are no unvisited neighbors.
6. Backtracks using the stack until every cell has been visited.

This approach guarantees that every generated maze is fully connected and has exactly one valid path between any two cells.

---

## Exporting the Maze

After the maze generation is complete, a **Download Grid** button becomes available.

The exported JSON contains every cell in the grid with its position and wall information:

```json
[
  {
    "i": 0,
    "j": 0,
    "walls": [true, false, true, true]
  }
]
```

This format can be easily imported into other projects.

---

## Preview

<img width="800" height="450" alt="maze-gif" src="https://github.com/user-attachments/assets/ba5245f8-f0b0-46cf-8aaa-e69536aa4a60" />

---
