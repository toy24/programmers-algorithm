const solution = (arr1, arr2) => {
  if (arr1.length > 500 || arr2.length > 500 || arr1.length !== arr2.length) {
    throw new TypeError();
  }

  return arr1.reduce((state, current, i) => {
    state.push(current.map((item, j) => item + arr2[i][j]));
    return state;
  }, []);
};

module.exports = solution;
