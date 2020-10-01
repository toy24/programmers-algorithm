const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('두 정수 사이의 합', () => {
  const data = [
    [3, 5, 12],
    [3, 3, 3],
    [5, 3, 12],
  ];

  it.each(cloneDeep(data))('@hykim', (a, b, expected) => {
    expect(hykim(a, b)).toEqual(expected);
  });
});
