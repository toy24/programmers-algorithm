const solution = (arr) => {
  if (arr.length === 0 || arr.length > 100) {
    throw new TypeError();
  }

  if (arr.some(num => num < -10_000 || num > 10_000)) {
    throw new TypeError();
  }
    
  return arr.reduce((state, num) => state + num) / arr.length;
}

module.exports = solution;
