const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('정수 내림차순으로 배치하기', () => {
  const data = [[118372, 873211]];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });
});
