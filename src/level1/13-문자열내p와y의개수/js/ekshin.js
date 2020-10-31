const charCounter = (char) => (state, current) => {
  if (current === char) {
    state = state + 1;
  }

  return state;
};

const INITIAL_STATE = 0;
const solution = (s) => {
  if (!/[a-zA-Z]{1,50}/.test(s)) {
    throw new TypeError();
  }

  const chars = s.toLowerCase().split('');
  const pCount = chars.reduce(charCounter('p'), INITIAL_STATE);
  const yCount = chars.reduce(charCounter('y'), INITIAL_STATE);

  return pCount === yCount;
};

module.exports = solution;
