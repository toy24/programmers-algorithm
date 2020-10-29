const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('두 정수 사이의 합', () => {
  const data = [
    [3, 5, 12],
    [3, 3, 3],
    [5, 3, 12],
  ];

  it.each(cloneDeep(data))('@ekshin', (a, b, expected) => {
    expect(ekshin(a, b)).toEqual(expected);
  });
  
  it.each(cloneDeep(data))('@hykim', (a, b, expected) => {
    expect(hykim(a, b)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (a, b, expected) => {
    expect(jhchoi(a, b)).toEqual(expected);
  });
});
