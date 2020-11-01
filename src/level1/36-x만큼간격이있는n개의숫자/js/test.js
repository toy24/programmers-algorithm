const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');

describe('x만큼 간격이 있는 n개의 숫자', () => {
  const data = [
    [2, 5, [2, 4, 6, 8, 10]],
    [4, 3, [4, 8, 12]],
    [-4, 2, [-4, -8]],
  ];

  it.each(cloneDeep(data))('@hykim', (x, n, expected) => {
    expect(hykim(x, n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (x, n, expected) => {
    expect(ekshin(x, n)).toEqual(expected);
  });
});
