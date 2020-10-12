const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');

describe('이상한 문자 만들기', () => {
  const data = [['try hello world', 'TrY HeLlO WoRlD']];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });
});
