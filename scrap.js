const { getInitialState } = require("./initial");
const { getNextState } = require("./utils");
const { generateColorGrid } = require("./color");

const grid = Array.from({ length: 5 }, () => Array(5).fill(false));
// grid[2][2] = true;
const initialGrid = getInitialState(grid);
// console.log("Next State: ", getNextState(position, grid));
// console.log(grid);
// const position = { row: 0, col: 4 };
const coloredGrid = generateColorGrid(initialGrid);
console.log("i", initialGrid);
console.log("c", coloredGrid);
