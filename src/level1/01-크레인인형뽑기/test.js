const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const ghkim = require('./ghkim');
const jhchoi = require('./jhchoi');

describe('크레인인형뽑기 테스트', () => {
  const data = [
    [
      [
        [0, 0, 0, 0, 0],
        [0, 0, 1, 0, 3],
        [0, 2, 5, 0, 1],
        [4, 2, 4, 4, 2],
        [3, 5, 1, 3, 1],
      ],
      [1, 5, 3, 5, 1, 2, 1, 4],
      4,
    ],
  ];

  it.each(cloneDeep(data))('@ekshin', (board, moves, expected) => {
    expect(ekshin(board, moves)).toBe(expected);
  });

  it.each(cloneDeep(data))('@hykim', (board, moves, expected) => {
    expect(hykim(board, moves)).toBe(expected);
  });

  it.each(cloneDeep(data))('@ghkim', (board, moves, expected) => {
    expect(ghkim(board, moves)).toBe(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (board, moves, expected) => {
    expect(jhchoi(board, moves)).toBe(expected);
  });
});
