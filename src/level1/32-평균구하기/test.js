const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('평균 구하기', () => {
  const data = [
    [[1, 2, 3, 4], 2.5],
    [[5, 5], 5],
  ];

  it.each(cloneDeep(data))('@hykim', (arr, expected) => {
    expect(hykim(arr)).toEqual(expected);
  });
});
