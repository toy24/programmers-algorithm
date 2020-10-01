const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('두 정수 사이의 합', () => {
  const data = [
    [3, 5, 12],
    [3, 3, 3],
    [5, 3, 12],
  ];

  it.each(cloneDeep(data))('@ekshin', (a, b, expected) => {
    expect(ekshin(a, b)).toEqual(expected);
  });
});
