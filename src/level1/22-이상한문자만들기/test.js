const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('이상한 문자 만들기', () => {
  const data = [['try hello world', 'TrY HeLlO WoRlD']];

  it.each(cloneDeep(data))('@ekshin', (s, expected) => {
    expect(ekshin(s)).toEqual(expected);
  });
});
