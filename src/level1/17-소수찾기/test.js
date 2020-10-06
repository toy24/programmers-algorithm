const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('소수 찾기', () => {
  const data = [
    [10, 4],
    [5, 3],
    [1_000_000, 78_498],
  ];

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });
});
