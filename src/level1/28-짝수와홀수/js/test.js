const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('짝수와 홀수', () => {
  const data = [
    [3, "Odd"],
    [4, "Even"],
    [0, "Even"]
  ];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (n, expected) => {
    expect(jhchoi(n)).toEqual(expected);
  });
});
