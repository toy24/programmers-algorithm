function solution(s) {
  return s
    .toUpperCase()
    .split(' ')
    .map(function (v) {
      let a = v.split('');
      const aLength = a.length;
      for (let i = 1; i < aLength; i = i + 2) {
        a[i] = a[i].toLowerCase();
      }
      return a.join('');
    })
    .join(' ');
}

module.exports = solution;
