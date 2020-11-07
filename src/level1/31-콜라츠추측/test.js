const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('콜라츠 추측', () => {
  const data = [
    [6, 8],
    [16, 4],
    [626331, -1],
  ];

  it.each(cloneDeep(data))('@hykim', (num, expected) => {
    expect(hykim(num)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (num, expected) => {
    expect(ekshin(num)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (num, expected) => {
    expect(jhchoi(num)).toEqual(expected);
  });
});
