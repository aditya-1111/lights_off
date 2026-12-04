const r = require("raylib");
const { getInitialGrid, isAnyTrue, reset, restart } = require("./initial");
const g = require("./geometry");
const { getNextState } = require("./utils");
const { generateColorGrid, COLORS } = require("./color");
const { drawGrid, getGridPos } = require("./grid_utils");
const running = function () {
  return !r.WindowShouldClose();
};

const setup = function () {
  const screen = {
    width: 1200,
    height: 900,
    title: "Lights Off",
    fps: 60,
  };

  const game = {
    score: 0,
    moves: 0,
  };

  const gridConfig = Array.from({ length: 5 }, () => Array(5).fill(false));
  const initial = getInitialGrid(gridConfig);
  const coloredGrid = generateColorGrid(initial);

  const offsetY = 20 / 100;
  const offsetX = 27 / 100;

  const grid = {
    startX: offsetX * screen.width,
    startY: offsetY * screen.height,
    width: (60 / 100) * screen.height,
    height: (60 / 100) * screen.height,
  };

  grid.cellWidth = grid.width / 5;
  grid.cellHeight = grid.height / 5;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitAudioDevice();

  const sounds = {
    clickSound: r.LoadSound("./audio/onOrOff.wav"),
    levelCleared: r.LoadSound("./audio/level-up.mp3"),
  };
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);

  return { screen, grid, coloredGrid, initial, gridConfig, game, sounds };
};

const hasLevelFinished = (initial) => {
  return !isAnyTrue(initial);
};

const handleNextState = (w) => {
  {
    const pos = getGridPos(w.grid);
    if (g.isInRange(pos)) {
      r.PlaySound(w.sounds.clickSound);
      w.game.moves++;
      w.initial = getNextState(pos, w.initial);
    }
    if (hasLevelFinished(w.initial)) {
      r.PlaySound(w.sounds.levelCleared);
      w.game.score++;
      reset(w);
    }
  }
  return generateColorGrid(w.initial);
};

const update = (w) => {
  if (r.IsKeyPressed(r.KEY_R)) {
    reset(w);
    w.coloredGrid = generateColorGrid(w.initial);
  }

  if (
    r.IsKeyPressed(r.KEY_RIGHT_CONTROL) ||
    r.IsKeyPressed(r.KEY_LEFT_CONTROL)
  ) {
    restart(w);
    w.coloredGrid = generateColorGrid(w.initial);
  }

  if (r.IsGestureDetected(r.GESTURE_TAP)) {
    w.coloredGrid = handleNextState(w);
  }
};

const draw = (w) => {
  r.BeginDrawing();
  r.ClearBackground(COLORS.background);
  const gameStat = {
    x: w.grid.startX,
    y: w.grid.startY + w.grid.height + 20,
    width: w.grid.width,
    height: 50,
  };

  r.DrawRectangleRounded(gameStat, 0.2, 4, COLORS.background);
  r.DrawText(
    `SCORE:${w.game.score}`,
    gameStat.x,
    gameStat.y + 12,
    30,
    COLORS.text,
  );
  r.DrawText(
    `MOVES:${w.game.moves}`,
    gameStat.x + 410,
    gameStat.y + 12,
    30,
    COLORS.text,
  );
  r.DrawText(`RESET (R)`, gameStat.x, gameStat.y + 100, 20, COLORS.text);
  r.DrawText(
    `RESTART (CTRL)`,
    gameStat.x + 380,
    gameStat.y + 100,
    20,
    COLORS.text,
  );

  drawGrid(w.grid, w.coloredGrid);

  r.EndDrawing();
  if (r.IsKeyPressed(r.KEY_SPACE)) {
    r.TakeScreenshot("h1.png");
  }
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
