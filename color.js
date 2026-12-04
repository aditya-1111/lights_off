const r = require("raylib");

const COLORS = {
  background: { r: 15, g: 23, b: 42, a: 255 },
  lightOn: { r: 253, g: 224, b: 71, a: 255 },
  lightOff: { r: 30, g: 41, b: 59, a: 255 },
  border: { r: 51, g: 65, b: 85, a: 255 },
};

const palette = {
  false: COLORS.lightOff,
  true: COLORS.lightOn,
};

const generateColorGrid = (grid) => {
  return grid.map((cells) => {
    return cells.map((cell) => palette[cell]);
  });
};

module.exports = { generateColorGrid, COLORS };
