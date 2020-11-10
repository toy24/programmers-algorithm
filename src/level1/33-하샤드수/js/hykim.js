function solution(x) {
  if (x < 1 || x > 10000) {
    return false;
  }

  let divide = 0;
  let origin = x;

  while (x > 0) {
    divide += Math.floor(x % 10);
    x = x / 10;
  }

  return origin % divide === 0;
}

module.exports = solution;
