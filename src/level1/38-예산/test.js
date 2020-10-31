const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('예산', () => {
  const data = [
    [[1, 3, 2, 5, 4], 9, 3],
    [[2, 2, 3, 3], 10, 4],
  ];

  it.each(cloneDeep(data))('@hykim', (d, budget, expected) => {
    expect(hykim(d, budget)).toEqual(expected);
  });
});
