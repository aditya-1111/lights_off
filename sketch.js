const r = require("raylib");
const { getInitialGrid } = require("./initial");
const { generateColorGrid } = require("./color");
const { drawGrid, getGridPos } = require("./grid_utils");

const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const screen = {
    width: 800,
    height: 800,
    title: "Lights Out",
    fps: 60,
  };

  const gridConfig = Array.from({ length: 5 }, () => Array(5).fill(false));
  const initial = getInitialGrid(gridConfig);
  const coloredGrid = generateColorGrid(initial);

  const offset = 10 / 100;
  const grid = {
    startX: offset * screen.width,
    startY: offset * screen.height,
    width: (80 / 100) * screen.width,
    height: (80 / 100) * screen.width,
  }
  grid.cellWidth = grid.width / 5;
  grid.cellHeight = grid.height / 5;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, grid, coloredGrid };
};

const update = ({ screen, grid }) => {
  getGridPos(grid);
};

const draw = function ({ screen, grid, coloredGrid }) {

  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGrid(grid, coloredGrid);

  r.EndDrawing();
};

const teardown = function () {
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
