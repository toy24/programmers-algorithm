const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('하샤드 수', () => {
  const data = [
    [10, true],
    [12, true],
    [11, false],
    [13, false],
  ];

  it.each(cloneDeep(data))('@hykim', (x, expected) => {
    expect(hykim(x)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (x, expected) => {
    expect(ekshin(x)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (x, expected) => {
    expect(jhchoi(x)).toEqual(expected);
  });
});
