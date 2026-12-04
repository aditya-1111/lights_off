const { getRandom } = require("./geometry");
const { getNextState } = require("./utils");

const isAnyTrue = (grid) => {
  return grid.some((cells) => {
    return cells.some((cell) => cell);
  });
};

const getInitialGrid = (grid) => {
  const totalPresses = getRandom(1, 7);

  for (let press = 0; press < totalPresses; press++) {
    const position = {
      row: getRandom(0, 4),
      col: getRandom(0, 4),
    };

    grid = getNextState(position, grid);
  }

  if (isAnyTrue(grid)) {
    return grid;
  }

  return getInitialGrid(grid);
};

const reset = (w) => {
  const gridConfig = Array.from({ length: 5 }, () => Array(5).fill(false));
  w.game.moves = 0;
  w.initial = getInitialGrid(gridConfig);
};

const restart = (w) => {
  const gridConfig = Array.from({ length: 5 }, () => Array(5).fill(false));
  w.game.score = 0;
  w.game.moves = 0;
  w.initial = getInitialGrid(gridConfig);
};

module.exports = { getInitialGrid, isAnyTrue, reset, restart };
