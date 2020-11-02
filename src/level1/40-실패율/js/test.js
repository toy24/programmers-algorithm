const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('실패율', () => {
  const data = [
    [5, [2, 1, 2, 6, 2, 4, 3, 3], [3, 4, 2, 1, 5]],
    [4, [4, 4, 4, 4, 4], [4, 1, 2, 3]],
  ];

  it.each(cloneDeep(data))('@hykim', (N, stages, expected) => {
    expect(hykim(N, stages)).toEqual(expected);
  });
});
