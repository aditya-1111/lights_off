const r = require("raylib");

const palette = {
  false: r.DARKBLUE,
  true: r.YELLOW,
};

const generateColorGrid = (grid) => {
  return grid.map((cells) => {
    return cells.map((cell) => palette[cell]);
  });
};

module.exports = { generateColorGrid };
