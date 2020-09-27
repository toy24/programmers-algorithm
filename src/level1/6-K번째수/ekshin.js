const solution = (array, commands) => {
  if (
    !(1 <= array.length && array.length <= 100) ||
    array.some((item) => item < 1 || item > 100)
  ) {
    throw new TypeError();
  }

  if (
    !(1 <= commands.length && commands.length <= 50) ||
    commands.some((command) => command.length !== 3)
  ) {
    throw new TypeError();
  }

  return commands.reduce((state, command) => {
    const [sliceStart, sliceEnd, idx] = command;
    const result = array
      .slice(sliceStart - 1, sliceEnd)
      .sort((current, next) => current - next);

    return [...state, result[idx - 1]];
  }, []);
};

module.exports = solution;
