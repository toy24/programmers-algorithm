const solution = (strings, n) => {
  if (!(strings.length >= 1 && strings.length <= 50)) {
    throw new TypeError();
  }

  if (strings.some((str) => str.length <= n || !/[a-z]{1,100}/.test(str))) {
    throw new TypeError();
  }

  return strings.sort((current, next) => {
    if (current[n] === next[n]) {
      return current.localeCompare(next);
    }

    return current[n].localeCompare(next[n]);
  });
};

module.exports = solution;
