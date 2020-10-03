const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('문자열 내 p와 y의 개수', () => {
  const data = [
    ["pPoooyY", true],
    ["Pyy", false],
  ];

  it.each(cloneDeep(data))('@ekshin', (s, expected) => {
    expect(ekshin(s)).toEqual(expected);
  });

});
