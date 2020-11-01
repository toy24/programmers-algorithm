const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('체육복 테스트', () => {
  const data = [
    [5, [2, 4], [1, 3, 5], 5],
    [5, [2, 4], [3], 4],
    [3, [3], [1], 2],
  ];

  it.each(cloneDeep(data))('@ekshin', (n, lost, reserve, expected) => {
    expect(ekshin(n, lost, reserve)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@hykim', (n, lost, reserve, expected) => {
    expect(hykim(n, lost, reserve)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@jhchoi', (n, lost, reserve, expected) => {
    expect(jhchoi(n, lost, reserve)).toEqual(expected);
  });
});
