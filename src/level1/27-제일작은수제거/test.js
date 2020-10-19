const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('제일 작은 수 제거하기', () => {
  const data = [
    [[4,3,2,1], [4,3,2]],
    [[10], [-1]]
  ];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });
});