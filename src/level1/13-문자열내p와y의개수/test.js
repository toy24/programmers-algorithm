const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('문자열 내 p와 y의 개수', () => {
  const data = [
    ['pPoooyY', true],
    ['Pyy', false],
  ];

  it.each(cloneDeep(data))('@ekshin', (s, expected) => {
    expect(ekshin(s)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@hykim', (s, expected) => {
    expect(hykim(s)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@jhchoi', (s, expected) => {
    expect(jhchoi(s)).toEqual(expected);
  });
});
