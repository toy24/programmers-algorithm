const WALL = '#';
const SPACE = ' ';

const solution = (n, arr1, arr2) => {
  if (!(1 <= n && n <= 16)) {
    throw new TypeError();
  }

  if (!(arr1.length === n && arr2.length === n)) {
    throw new TypeError();
  }

  return arr1.map((num, i) =>
    Number(num | arr2[i])
      .toString(2)
      .padStart(n, '0')
      .replace(/0/g, SPACE)
      .replace(/1/g, WALL)
  );
};

module.exports = solution;
