const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('문자열 내 마음대로 정렬하기', () => {
  const data = [
    [["sun", "bed", "car"], 1, ["car", "bed", "sun"]],
    [["abce", "abcd", "cdx"], 2, ["abcd", "abce", "cdx"]],
  ];

  it.each(cloneDeep(data))('@ekshin', (a, b, expected) => {
    expect(ekshin(a, b)).toEqual(expected);
  });

});
