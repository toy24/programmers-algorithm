const solution = (str) => {
  return str
    .split('')
    .sort((current, next) => next.charCodeAt() - current.charCodeAt())
    .join('');
};

module.exports = solution;
