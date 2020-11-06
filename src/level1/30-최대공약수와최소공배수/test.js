const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('최대공약수와 최소공배수', () => {
  const data = [
    [3, 12, [3, 12]],
    [2, 5, [1, 10]],
  ];

  it.each(cloneDeep(data))('@hykim', (n, m, expected) => {
    expect(hykim(n, m)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (n, m, expected) => {
    expect(ekshin(n, m)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (n, m, expected) => {
    expect(jhchoi(n, m)).toEqual(expected);
  });
});
