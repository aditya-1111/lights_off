const calcOffset = function (outer, inner) {
  return (outer - inner) / 2;
};

const getRandom = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};

const isInRange = ({ row, col }) => {
  return row >= 0 && row < 5 && col >= 0 && col < 5;
};

module.exports = {
  calcOffset,
  getRandom,
  isInRange,
};
