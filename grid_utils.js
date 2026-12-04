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

const isInRange = (row, col) => {
  return row >= 0 && row < 5 && col >= 0 && col < 5;
}

const getGridPos = (grid) => {
  const mouse = {
    x: r.GetMouseX(),
    y: r.GetMouseY(),
  }
  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const gridPos = {
      row: Math.floor((mouse.y - grid.startY) / grid.cellHeight),
      col: Math.floor((mouse.x - grid.startX) / grid.cellWidth),
    }
  }
}

module.exports = {
  drawGrid, getGridPos,
}