const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('이상한 문자 만들기', () => {
  const data = [['try hello world', 'TrY HeLlO WoRlD']];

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
