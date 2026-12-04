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

// module.exports = { getNextState };
