function solution(s) {
  const regex1 = s.match(new RegExp('p', 'gi'));
  const regex2 = s.match(new RegExp('y', 'gi'));

  if (regex1 === null || regex2 === null) {
    return regex1 === regex2;
  }

  return regex1.length === regex2.length;
}

module.exports = solution;
