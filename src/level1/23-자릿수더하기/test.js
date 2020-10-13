const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('자릿수 더하기', () => {
  const data = [
    [123, 6],
    [0, 0],
    [1, 1],
    [987, 24],
    [10, 1],
  ];

  it.each(cloneDeep(data))('@hykim', (s, expected) => {
    expect(hykim(s)).toEqual(expected);
  });
});
