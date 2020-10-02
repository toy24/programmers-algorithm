const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');

describe('문자열 내 마음대로 정렬하기', () => {
  const data = [
    [["sun", "bed", "car"], 1, ["car", "bed", "sun"]],
    [["abce", "abcd", "cdx"], 2, ["abcd", "abce", "cdx"]],
  ];

  it.each(cloneDeep(data))('@ekshin', (strings, n, expected) => {
    expect(ekshin(strings, n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@hykim', (strings, n, expected) => {
    expect(hykim(strings, n)).toEqual(expected);
  });
});
