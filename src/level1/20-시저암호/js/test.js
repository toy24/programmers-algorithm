const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('시저 암호', () => {
  const data = [
    ['AB', 1, 'BC'],
    ['z', 1, 'a'],
    ['a B z', 4, 'e F d'],
  ];

  it.each(cloneDeep(data))('@ekshin', (s, n, expected) => {
    expect(ekshin(s, n)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@hykim', (s, n, expected) => {
    expect(hykim(s, n)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@jhchoi', (s, n, expected) => {
    expect(jhchoi(s, n)).toEqual(expected);
  });
});
