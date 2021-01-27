const combination = (comboOptions, comboLength) => {
  if (comboLength === 1) {
    return comboOptions.map((comboOption) => [comboOption]);
  }

  const combos = [];
  comboOptions.forEach((currentOption, optionIndex) => {
    const smallerCombos = combination(
      comboOptions.slice(optionIndex + 1),
      comboLength - 1
    );

    smallerCombos.forEach((smallerCombo) => {
      combos.push([currentOption].concat(smallerCombo));
    });
  });

  return combos;
};

const solution = (orders, course) => {
  const temp = [];

  course.forEach((size) => {
    orders.forEach((order) => {
      temp.push(
        combination(order.split('').sort(), size).map((subset) =>
          subset.join('')
        )
      );
    });
  });

  const subset = temp.flat().reduce((state, k) => {
    state[k] = (state[k] || 0) + 1;
    return state;
  }, {});

  return course
    .reduce((state, size) => {
      const filtered = Object.entries(subset)
        .filter(([k, v]) => k.length === size && v >= 2)
        .reduce((filterState, [k, v]) => {
          filterState[k] = v;
          return filterState;
        }, {});

      const highest = Math.max(...Object.values(filtered));
      Object.entries(filtered).forEach(([k, v]) => {
        if (highest !== v) return;
        state.push(k);
      });

      return state;
    }, [])
    .sort((prev, next) => prev.localeCompare(next));
};

module.exports = solution;
