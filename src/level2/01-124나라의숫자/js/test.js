const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('124 나라의 숫자', () => {
  const data = [
    [1, '1'],
    [2, '2'],
    [3, '4'],
    [4, '11']
  ];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });
});
