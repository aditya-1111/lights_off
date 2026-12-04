const r = require("raylib");

const drawCell = (row, col, grid) => {
  const cell = {
    x: grid.startX + row * grid.cellWidth,
    y: grid.startY + col * grid.cellHeight,
    width: grid.cellWidth,
    height: grid.cellHeight,
  }
  r.DrawRectangleRec(cell, r.YELLOW);
  r.DrawRectangleLinesEx(cell, 0.7, r.BLACK);
}

const drawGrid = (grid) => {
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      drawCell(row, col, grid);
    }
  }
}

module.exports = {
  drawGrid,
}