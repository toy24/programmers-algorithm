const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('행렬의 덧셈', () => {
  const data = [
    [
      [
        [1, 2],
        [2, 3],
      ],
      [
        [3, 4],
        [5, 6],
      ],
      [
        [4, 6],
        [7, 9],
      ],
    ],
    [
      [[1], [2]],
      [[3], [4]],
      [[4], [6]],
    ],
  ];

  it.each(cloneDeep(data))('@hykim', (arr1, arr2, expected) => {
    expect(hykim(arr1, arr2)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (arr1, arr2, expected) => {
    expect(ekshin(arr1, arr2)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (arr1, arr2, expected) => {
    expect(jhchoi(arr1, arr2)).toEqual(expected);
  });
});
