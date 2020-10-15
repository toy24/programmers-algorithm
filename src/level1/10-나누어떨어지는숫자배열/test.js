const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('나누어 떨어지는 숫자 배열', () => {
  const data = [
    [[5, 9, 7, 10], 5, [5, 10]],
    [[2, 36, 1, 3], 1, [1, 2, 3, 36]],
    [[3, 2, 6], 10, [-1]],
  ];

  it.each(cloneDeep(data))('@ekshin', (arr, divisor, expected) => {
    expect(ekshin(arr, divisor)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@hykim', (arr, divisor, expected) => {
    expect(hykim(arr, divisor)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (arr, divisor, expected) => {
    expect(jhchoi(arr, divisor)).toEqual(expected);
  });
});
