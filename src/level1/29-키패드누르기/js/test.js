const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('키패드 누르기', () => {
  const data = [
    [[1, 3, 4, 5, 8, 2, 1, 4, 5, 9, 5], 'right', 'LRLLLRLLRRL'],
    [[7, 0, 8, 2, 8, 3, 1, 5, 7, 6, 2], 'left', 'LRLLRRLLLRR'],
    [[1, 2, 3, 4, 5, 6, 7, 8, 9, 0], 'right', 'LLRLLRLLRL'],
  ];

  it.each(cloneDeep(data))('@hykim', (numbers, hand, expected) => {
    expect(hykim(numbers, hand)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (numbers, hand, expected) => {
    expect(ekshin(numbers, hand)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (numbers, hand, expected) => {
    expect(jhchoi(numbers, hand)).toEqual(expected);
  });
});
