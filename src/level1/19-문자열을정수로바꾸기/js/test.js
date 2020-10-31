const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('문자열을 정수로 바꾸기', () => {
  const data = [
    ['1234', 1234],
    ['-1234', -1234],
  ];

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (n, expected) => {
    expect(jhchoi(n)).toEqual(expected);
  });
});
