const solution = (seoul) => {
  if (!(1 <= seoul.length && seoul.length <= 1_000)) {
    throw new TypeError();
  }

  if (seoul.some((name) => name.length === 0 || name.length > 20)) {
    throw new TypeError();
  }

  const kimIdx = seoul.indexOf('Kim');
  if (kimIdx === -1) {
    throw new TypeError();
  }

  return `김서방은 ${kimIdx}에 있다`;
};

module.exports = solution;
