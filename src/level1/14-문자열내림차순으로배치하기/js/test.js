const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('문자열 내림차순으로 배치하기', () => {
  const data = [
    ['Zbcdefg', 'gfedcbZ'],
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
