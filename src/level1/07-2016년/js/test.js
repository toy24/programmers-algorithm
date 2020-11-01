const cloneDeep = require('lodash.clonedeep');

const ekshin = require('./ekshin');
const hykim = require('./hykim');
const jhchoi = require('./jhchoi');

describe('2016년', () => {
  const data = [[5, 24, 'TUE']];

  it.each(cloneDeep(data))('@ekshin', (array, commands, expected) => {
    expect(ekshin(array, commands)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@hykim', (array, commands, expected) => {
    expect(hykim(array, commands)).toEqual(expected);
  });
  it.each(cloneDeep(data))('@jhchoi', (array, commands, expected) => {
    expect(jhchoi(array, commands)).toEqual(expected);
  });
});
