const solution = (N, stages) => {
  if (!(1 <= N && N <= 500)) {
    throw new TypeError();
  }

  if (!(1 <= stages.length && stages.length <= 200_000)) {
    throw new TypeError();
  }

  if (stages.some((stage) => stage < 1 || stage > N + 1)) {
    throw new TypeError();
  }

  return Array.from(
    {
      length: N,
    },
    (_, i) => i + 1
  )
    .reduce((state, round) => {
      return [
        ...state,
        {
          round,
          rate:
            stages.filter((stage) => stage === round).length /
            stages.filter((stage) => stage >= round).length,
        },
      ];
    }, [])
    .sort((current, next) => {
      if (current.rate === next.rate) {
        return current.round - next.round;
      }

      return next.rate - current.rate;
    })
    .map(({ round }) => round);
};

module.exports = solution;
