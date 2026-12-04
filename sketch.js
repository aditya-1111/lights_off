const r = require("raylib");
const { drawGrid, getGridPos } = require("./grid_utils");

const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const screen = {
    width: 400,
    height: 400,
    title: "Lights Out",
    fps: 60,
  };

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

  return { screen, grid };
};

const update = ({ screen, grid }) => {
  getGridPos(grid);
};

const draw = function ({ screen, grid }) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawGrid(grid);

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
