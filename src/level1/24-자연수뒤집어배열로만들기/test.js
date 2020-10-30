const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('자연수 뒤집어 배열로 만들기', () => {
  const data = [[12345, [5, 4, 3, 2, 1]]];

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
