function solution(phone_number) {
  const regexp = /\d(?=\d{4})/g
  return phone_number.replace(regexp, '*');
}

module.exports = solution;
