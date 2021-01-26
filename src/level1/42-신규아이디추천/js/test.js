const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');

describe('신규 아이디 추천', () => {
  const data = [
    ['...!@BaT#*..y.abcdefghijklm', 'bat.y.abcdefghi'],
    ['z-+.^.', 'z--'],
    ['=.=', 'aaa'],
    ['123_.def', '123_.def'],
    ['abcdefghijklmn.p', 'abcdefghijklmn'],
  ];

  it.each(cloneDeep(data))('@ekshin', (dartResult, expected) => {
    expect(ekshin(dartResult)).toEqual(expected);
  });
});
