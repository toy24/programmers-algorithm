const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('정수 제곱근 판별', () => {
  const data = [
    [121, 144],
    [3, -1]
  ];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (n, expected) => {
    expect(jhchoi(n)).toEqual(expected);
  });
});