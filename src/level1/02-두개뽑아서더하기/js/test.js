const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const ghkim = require('./ghkim');
const jhchoi = require('./jhchoi');

describe('두개뽑아서더하기 테스트', () => {
  const data = [
    [
      [2, 1, 3, 4, 1],
      [2, 3, 4, 5, 6, 7],
    ],
    [
      [5, 0, 2, 7],
      [2, 5, 7, 9, 12],
    ],
  ];

  it.each(cloneDeep(data))('@ekshin', (numbers, expected) => {
    expect(ekshin(numbers)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@hykim', (numbers, expected) => {
    expect(hykim(numbers)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ghkim', (numbers, expected) => {
    expect(ghkim(numbers)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (numbers, expected) => {
    expect(jhchoi(numbers)).toEqual(expected);
  });
});
