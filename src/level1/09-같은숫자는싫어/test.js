const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('같은 숫자는 싫어', () => {
  const data = [
    [
      [1, 1, 3, 3, 0, 1, 1],
      [1, 3, 0, 1],
    ],
    [
      [4, 4, 4, 3, 3],
      [4, 3],
    ],
  ];

  it.each(cloneDeep(data))('@ekshin', (arr, expected) => {
    expect(ekshin(arr)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@hykim', (arr, expected) => {
    expect(hykim(arr)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@jhchoi', (arr, expected) => {
    expect(jhchoi(arr)).toEqual(expected);
  });
});
