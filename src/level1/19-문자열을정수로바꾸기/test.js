const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('문자열을 정수로 바꾸기', () => {
  const data = [
    ['1234', 1234],
    ['-1234', -1234],
  ];

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });
});
