const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('자릿수 더하기', () => {
  const data = [
    [123, 6],
    [1, 1],
    [987, 24],
    [10, 1],
  ];

  it.each(cloneDeep(data))('@hykim', (s, expected) => {
    expect(hykim(s)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (s, expected) => {
    expect(jhchoi(s)).toEqual(expected);
  });
});
