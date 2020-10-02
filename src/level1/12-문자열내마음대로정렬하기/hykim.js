function solution(strings, n) {
  return strings.sort((a, b) => {
    const sortKey = a.charCodeAt(n) - b.charCodeAt(n);
    if (sortKey === 0 && a < b) {
      return -1;
    }
    return sortKey;
  });
}

module.exports = solution;
