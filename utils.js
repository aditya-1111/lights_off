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
    if (x < 0 || x >= grid.length || y < 0 || y > grid[x].length) {
      return false;
    }
    return true;
  });

  return [clickedCell, ...neighbours];
};
