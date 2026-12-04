const r = require("raylib");
const g = require("./geometry");
const { COLORS } = require("./color");

const drawCell = (row, col, grid, coloredGrid) => {
  const cell = {
    x: grid.startX + col * grid.cellHeight,
    y: grid.startY + row * grid.cellWidth,
    width: grid.cellWidth,
    height: grid.cellHeight,
  };

  r.DrawRectangleRounded(cell, 0.2, 4, coloredGrid[row][col]);
  r.DrawRectangleRoundedLines(cell, 0.2, 0, 2, COLORS.border);
};

const drawGrid = (grid, coloredGrid) => {
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      drawCell(row, col, grid, coloredGrid);
    }
  }
};

const getGridPos = (grid) => {
  const mouse = {
    x: r.GetMouseX(),
    y: r.GetMouseY(),
  };
  const gridPos = {
    row: Math.floor((mouse.y - grid.startY) / grid.cellHeight),
    col: Math.floor((mouse.x - grid.startX) / grid.cellWidth),
  };

  return gridPos;
};

module.exports = {
  drawGrid,
  getGridPos,
};
