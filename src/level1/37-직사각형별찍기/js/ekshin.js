const solution = (data) => {
  const [repeator, line] = data.split(' ');
  console.log(
    Array.from(
      {
        length: line,
      },
      (_) => '*'.repeat(repeator)
    ).join('\n')
  );
};

module.exports = solution;
