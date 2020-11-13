const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('예산', () => {
  const data = [
    [[1, 3, 2, 5, 4], 9, 3],
    [[2, 2, 3, 3], 10, 4],
  ];

  it.each(cloneDeep(data))('@hykim', (d, budget, expected) => {
    expect(hykim(d, budget)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (d, budget, expected) => {
    expect(ekshin(d, budget)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (d, budget, expected) => {
    expect(jhchoi(d, budget)).toEqual(expected);
  });
});
