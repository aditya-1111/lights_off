const getAffectedCells = (position, grid) => {
  const { row, col } = position;
  const clickedCell = [row, col];

  const directions = [
    [row - 1, col],
    [row + 1, col],
    [row, col - 1],
    [row, col + 1],
  ];

  const neighbours = directions.filter(([x, y]) => {
    if (x < 0 || x >= grid.length || y < 0 || y >= grid[0].length) {
      return false;
    }
    return true;
  });

  return [clickedCell, ...neighbours];
};

const changeAffectCellState = (affectedCells, grid) => {
  for (let i = 0; i < affectedCells.length; i++) {
    const [row, col] = affectedCells[i];
    grid[row][col] = !grid[row][col];
  }

  return grid;
};

const getNextState = (position, grid) => {
  const cellsToToggle = getAffectedCells(position, grid);

  return changeAffectCellState(cellsToToggle, grid);
};

module.exports = { getNextState };
