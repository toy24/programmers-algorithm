const solution = (d, budget) => {
  if (!(1 <= d.length && d.length <= 100)) {
    throw new TypeError();
  }

  if (
    d.some((requestBudget) => !(1 <= requestBudget && requestBudget <= 100_000))
  ) {
    throw new TypeError();
  }

  if (!(1 <= budget && budget <= 10_000_000)) {
    throw new TypeError();
  }

  return d
    .sort((current, next) => current - next)
    .reduce((state, requestBudget) => {
      if (budget >= requestBudget) {
        state = state + 1;
        budget = budget - requestBudget;
      }

      return state;
    }, 0);
};

module.exports = solution;
