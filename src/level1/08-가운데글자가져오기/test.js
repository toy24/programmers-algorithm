const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('가운데 글자 가져오기', () => {
  const data = [
    ['abcde', 'c'],
    ['qwer', 'we'],
  ];

  it.each(cloneDeep(data))('@hykim', (s, expected) => {
    expect(hykim(s)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (s, expected) => {
    expect(ekshin(s)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (s, expected) => {
    expect(jhchoi(s)).toEqual(expected);
  });
});
