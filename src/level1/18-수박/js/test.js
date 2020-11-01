const cloneDeep = require('lodash.clonedeep');

const hykim = require('./hykim');
const ekshin = require('./ekshin');
const jhchoi = require('./jhchoi');

describe('수박수박수박수박수박수', () => {
  const data = [
    [3, '수박수'],
    [4, '수박수박'],
    [1, '수'],
  ];

  it.each(cloneDeep(data))('@hykim', (n, expected) => {
    expect(hykim(n)).toEqual(expected);
  });

  it.each(cloneDeep(data))('@ekshin', (n, expected) => {
    expect(ekshin(n)).toEqual(expected);
  });
  
  it.each(cloneDeep(data))('@jhchoi', (n, expected) => {
    expect(jhchoi(n)).toEqual(expected);
  });
});
