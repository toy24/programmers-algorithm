const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('자릿수 더하기', () => {
  const data = [
    [123, 6],
    [987, 24],
  ];

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });

});
