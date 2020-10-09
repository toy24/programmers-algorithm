const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('약수의 합', () => {
  const data = [
    [12, 28],
    [5, 6],
  ];

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });
});
