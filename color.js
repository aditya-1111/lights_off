const r = require("raylib");

const COLORS = {
  lightOn: { r: 253, g: 224, b: 71, a: 255 },
  lightOff: { r: 30, g: 41, b: 59, a: 255 },
  background: { r: 30, g: 41, b: 59, a: 255 },
  border: { r: 51, g: 65, b: 85, a: 255 },
  text: { r: 248, g: 250, b: 252, a: 200 },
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
