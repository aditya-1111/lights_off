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

module.exports = { getInitialGrid, isAnyTrue };
