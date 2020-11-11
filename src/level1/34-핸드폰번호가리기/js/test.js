const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('핸드폰 번호 가리기', () => {
  const data = [
    ['01033334444', '*******4444'],
    ['027778888', '*****8888'],
  ];

  it.each(cloneDeep(data))('@hykim', (x, expected) => {
    expect(hykim(x)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (x, expected) => {
    expect(ekshin(x)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@jhchoi', (x, expected) => {
    expect(jhchoi(x)).toEqual(expected);
  });
});
