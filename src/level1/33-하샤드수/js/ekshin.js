const solution = (x) => {
  if (x < 1 || x > 10_000) {
    throw new TypeError(); 
  }
  
  return (
    x %
      x
        .toString()
        .split('')
        .reduce((state, num) => state + Number(num), 0) ===
    0
  );
};

module.exports = solution;
