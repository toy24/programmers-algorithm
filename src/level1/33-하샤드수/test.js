const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('하샤드 수', () => {
  const data = [
    [10, true],
    [12, true],
    [11, false],
    [13, false],
  ];

  it.each(cloneDeep(data))('@hykim', (x, expected) => {
    expect(hykim(x)).toEqual(expected);
  });
});
