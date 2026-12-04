const { getInitialState } = require("./initial");
const { getNextState } = require("./utils");

const grid = Array.from({ length: 5 }, () => Array(5).fill(false));
// grid[2][2] = true;
const position = { row: 0, col: 4 };

// console.log("Next State: ", getNextState(position, grid));
// console.log(grid);

console.log(getInitialState(grid));
