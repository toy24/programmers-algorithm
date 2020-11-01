const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('약수의 합', () => {
  const data = [
    [12, 28],
    [5, 6],
    [0, 0],
    [1, 1],
    [4, 7],
    [25, 31],
  ];

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (n, expected) => {
    expect(jhchoi(n)).toEqual(expected);
  });
});
