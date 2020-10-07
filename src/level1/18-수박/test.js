const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('수박수박수박수박수박수', () => {
  const data = [
    [3, '수박수'],
    [4, '수박수박'],
    [1, '수'],
  ];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });
});
